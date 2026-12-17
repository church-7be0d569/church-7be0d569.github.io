#!/usr/bin/env python3
"""Build a church app APK from the existing base APK.

- patches android:versionCode in the binary AndroidManifest.xml
- replaces assets/www with the given web directory
- repacks choosing compression per entry (resources.arsc and media stored)
"""
import io
import os
import struct
import sys
import zipfile

RES_VERSIONCODE = 0x0101021B
TYPE_INT_DEC = 0x10
STORED_EXT = {".arsc", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".mp3", ".ogg",
              ".mp4", ".wav", ".ttf", ".otf", ".woff", ".woff2", ".zip", ".so"}


def read_string_pool(buf, off):
    # chunk header
    _type, hsize, size = struct.unpack_from("<HHI", buf, off)
    count, _styles, flags, strings_start, _styles_start = struct.unpack_from("<IIIII", buf, off + 8)
    utf8 = bool(flags & (1 << 8))
    offsets = struct.unpack_from("<%dI" % count, buf, off + hsize)
    base = off + strings_start
    out = []
    for o in offsets:
        p = base + o
        if utf8:
            # two lengths (chars, bytes) then data
            n = buf[p]
            p += 2 if n & 0x80 else 1
            ln = buf[p]
            if ln & 0x80:
                ln = ((ln & 0x7F) << 8) | buf[p + 1]
                p += 2
            else:
                p += 1
            out.append(buf[p:p + ln].decode("utf-8", "replace"))
        else:
            ln = struct.unpack_from("<H", buf, p)[0]
            p += 2
            if ln & 0x8000:
                ln = ((ln & 0x7FFF) << 16) | struct.unpack_from("<H", buf, p)[0]
                p += 2
            out.append(buf[p:p + ln * 2].decode("utf-16-le", "replace"))
    return out


def patch_manifest(data, new_version):
    buf = bytearray(data)
    if struct.unpack_from("<H", buf, 0)[0] != 0x0003:
        raise SystemExit("not a binary XML manifest")
    _t, hsize, total = struct.unpack_from("<HHI", buf, 0)
    off = hsize
    strings = []
    resmap = []
    while off < total:
        ctype, chsize, csize = struct.unpack_from("<HHI", buf, off)
        if csize == 0:
            break
        if ctype == 0x0001:
            strings = read_string_pool(buf, off)
        elif ctype == 0x0180:
            n = (csize - chsize) // 4
            resmap = list(struct.unpack_from("<%dI" % n, buf, off + chsize))
        elif ctype == 0x0102:  # START_TAG
            name_idx = struct.unpack_from("<I", buf, off + 8 + 4 + 4 + 4)[0]
            attr_start, attr_size, attr_count = struct.unpack_from("<HHH", buf, off + 8 + 4 + 4 + 4 + 4)
            if name_idx < len(strings) and strings[name_idx] == "manifest":
                abase = off + 16 + attr_start
                for i in range(attr_count):
                    a = abase + i * attr_size
                    aname = struct.unpack_from("<I", buf, a + 4)[0]
                    res_id = resmap[aname] if aname < len(resmap) else 0
                    if res_id == RES_VERSIONCODE:
                        vsize, _res0, dtype, _d = struct.unpack_from("<HBBI", buf, a + 12)
                        if dtype != TYPE_INT_DEC:
                            raise SystemExit("versionCode is not an int (type %d)" % dtype)
                        struct.pack_into("<I", buf, a + 16, new_version)
                        return bytes(buf)
                raise SystemExit("versionCode attribute not found")
        off += csize
    raise SystemExit("manifest start tag not found")


def stored(name):
    low = name.lower()
    if low.endswith("resources.arsc"):
        return True
    return os.path.splitext(low)[1] in STORED_EXT


def main():
    if len(sys.argv) < 5:
        raise SystemExit("usage: build_apk.py BASE.apk WWW_DIR OUT.apk VERSION")
    base, www, out, version = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
    with zipfile.ZipFile(base) as zin:
        names = zin.namelist()
        manifest = patch_manifest(zin.read("AndroidManifest.xml"), version)
        skip = set(n for n in names if n.startswith("assets/www/"))
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as zout:
            for item in zin.infolist():
                if item.filename in skip or item.filename == "AndroidManifest.xml":
                    continue
                info = zipfile.ZipInfo(item.filename, date_time=item.date_time)
                info.external_attr = item.external_attr
                comp = zipfile.ZIP_STORED if stored(item.filename) else zipfile.ZIP_DEFLATED
                zout.writestr(info, zin.read(item.filename), compress_type=comp)
            info = zipfile.ZipInfo("AndroidManifest.xml")
            info.date_time = (2026, 1, 1, 0, 0, 0)
            zout.writestr(info, manifest, compress_type=zipfile.ZIP_DEFLATED)
            for root, _dirs, files in os.walk(www):
                for f in sorted(files):
                    p = os.path.join(root, f)
                    rel = os.path.relpath(p, www).replace(os.sep, "/")
                    arc = "assets/www/" + rel
                    with open(p, "rb") as fh:
                        data = fh.read()
                    info = zipfile.ZipInfo(arc)
                    info.date_time = (2026, 1, 1, 0, 0, 0)
                    comp = zipfile.ZIP_STORED if stored(arc) else zipfile.ZIP_DEFLATED
                    zout.writestr(info, data, compress_type=comp)
    print("wrote", out, os.path.getsize(out), "versionCode", version)


if __name__ == "__main__":
    main()
