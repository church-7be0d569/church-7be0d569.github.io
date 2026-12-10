# Next APK build - items to include

Batched with whatever else changes; not its own version.

## 1. Podcast share caption from inside the app
Peter's word (relayed by main, 2026-12-05 9:58 AM): sharing a podcast video from inside the APK must carry

    كنيسة مارجرجس للأقباط الكاثوليك بجهينة
    تطبيق الكنيسة

same as the browser share.

State today: the web/PWA path already sends it - pod2.js does
`navigator.share({files:[f],title:SHN,text:SHN+"\n"+SHS})` (live since sw v415).
The APK path calls `NativePh.shareVideo(base64)` which takes only the video and cannot add a caption.

What the APK build needs: the native bridge's shareVideo takes a caption string (extra param) and sets it as
EXTRA_TEXT on the ACTION_SEND video intent. Then pod2.js passes SHN+"\n"+SHS as the second argument on the
native branch (guard it so an old APK with the one-arg signature still shares the video alone, not an error).

## 2. آية اليوم notification must show the verse text
Peter: «لا مش عايزه كده أنا عايزه زي ما كان بيظهر الآية» (5 Dec) - the daily verse notification must carry
the verse itself, as it used to, not just the title.

State today: the app builds this notification itself. It fetches https://church-7be0d569.github.io/vod.json
for the text and the worker's /verse.json for the time; both answer correctly. When it has no text at fire
time it shows «افتح التطبيق لقراءة آية اليوم», which is what he is seeing. The server push already carries
the verse in data.body (title «آية اليوم», body = verse), so the server side needs no change.

What the APK build needs: the verse notification shows the text the app already fetches, and the
«افتح التطبيق» line only when there is genuinely no text.

## 3. مشاركة صورة الإعلان من داخل الأبك
Peter, 2026-12-10: pressing «مشاركة الصورة» on a news item either downloads the image or shares it
without the app name.

State today (live since sw v696): plus.js builds the final image itself. It draws the poster at its own size,
adds a 48px strip at the bottom in the poster's own bottom colour, writes
«تطبيق كنيسة مارجرجس للأقباط الكاثوليك بجهينة» in the middle of that strip, and sends **those bytes** to
`Native.shareImage(base64, "news.png")`. No URL is passed to the bridge, so blob:/data: URLs change nothing.
In a browser it uses `navigator.share({files:[f],text:...})` first; inside the WebView that is unavailable, so the
native branch is what runs.

So if the shared image still has no name, one of two things is true:
1. The WebView is still running an older plus.js. Fix without a build: force a reload - plus.js is now
   requested as `plus.js?v=124` (bumped in extras48.js, itself bumped in index.html, sw v696), so a full
   app restart fetches the new file. Test: open the app, share a news item, check the shared image.
2. The bridge ignores the bytes it is given (or the share button is handled natively without calling
   `window.shni`). That needs a new build.

What the APK build needs:
- `shareImage(base64, filename)` must decode the base64 to a file, expose it through the existing FileProvider,
  and fire ACTION_SEND with type image/png and EXTRA_STREAM = that content URI (the same route
  shareVideoWithText already uses). It must NOT download the file or fall back to the image URL.
- Optional but wanted: a third argument `caption` (EXTRA_TEXT) so the share sheet also carries
  the news title and the link. Guard it so the current two-argument call still works.
- The share button in the news card must call the page's `shni(i)` (window.shni in plus.js), not a native
  shortcut, so the page decides what to share.
