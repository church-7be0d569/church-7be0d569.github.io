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

## 4. Preset amen counts on the candle page are not real
Found 2026-12-19. shamaa.html carries a hard-coded starter list of candles with fixed counts
(amens 14, 9, 7, 11, 18, 6, 8, 21). Those numbers come from nowhere: no server record backs them, and a
press of آمين on one of those cards records nothing. On the screen they look exactly like a real count,
which is how a member can read 7 or 3 where the server holds zero - that is what confused the candle
report on 19 Dec (the real stored value for his two candles was 0, and `by` was empty).

What the build/fix needs: a count that is not from the server must not be shown as a count. Either the
starter candles carry no number until the server gives one, or they are not shown as candles at all.

## 5. Every page that can fail must be able to tell us it did
2026-12-19. shamaa.html has no error reporting at all (zero references to /patch/diag), so when that page
breaks we are blind: the home screen reports, the candle page does not, and we had to reconstruct what
happened from KV and from what the page sends.

What it needs: the same error beacon the home page uses, on every page that can fail, carrying the page
name, the file and the line. The member sees only a neutral line («حصل خطأ غير متوقع في الشاشة دي»);
the file, the line and the original message stay in D1 for us. The wording must never invent a cause -
on 19 Dec the app told us a missing-file story when the truth was an uncaught TypeError.

## 6. One person, two phone formats = two identities
2026-12-19. acctNormPhone turns "+201551966162" into "01551966162", which is a different hash from
"01206588055" for the same person. The candle owner check compares those hashes, so a page that sends the
+20 form is treated as a stranger: the owner stops seeing his own count, and his own amen is counted as
someone else's (proved on 19 Dec - a test press in the +20 form wrote amens 1 on his candle and had to be
undone). The same split will hit points, Sunday-school tracking and any per-person record keyed by number.

What it needs: one normaliser for every phone that enters the worker - the same canonical 11-digit local
form - and a one-off pass over the stored keys that maps the +20 form onto the local one. No data loss:
the local form wins, and nothing is deleted.

## 7. pray:candles is read-modify-write, not atomic
2026-12-19. Every candle write loads the whole `pray:candles` object from KV, changes one entry and writes the
whole thing back. Two presses that overlap (two people, or a press during any other write) can both read the
old value and one of them is lost: the count under-reports. It never over-reports, so nobody's number is
inflated - but the number can be quietly low, and the same pattern is used by the points path.

What it needs: one entry per candle instead of one blob for all of them (`candle:<id>`), so a press touches only
its own candle; the list is then assembled from the keys on read. That removes the shared-blob race without
adding a database.

## 8. Stamp the home cache instead of guessing at its contents
2026-12-19. The home cache (home_html_v1) is validated by looking for strings inside it - the new home's
marker b79, and the old home's signatures (<header>, «نسخة تجريبية», logo-mark). That works, but it is
inference: a future home that happens to contain one of those strings would lose its cache, and a mixed
cache with no header at all still paints.

What it needs: write the cache under a stamped key (home_html_v2) or prefix it with a version marker the
writer controls, and paint only a stamped cache. Then the check is exact instead of a guess. Deliberately
NOT done on 19 Dec: a new key means the first open after the update paints nothing from cache, and that
was not a change to stack on top of a fix whose whole job was to stop something painting.

## 9. RULE: the APK goes up first, version.json moves last
Never in the same commit. A phone that reads a version.json announcing N+1 while the file for N+1 is not yet
reachable on its edge gets badfile, then retry, then a browser tab - which is exactly what his phone did at
20:17 on 19 Dec, and it cost a build that never installed.

The order, every release:
1. Upload the APK to the site and commit it.
2. Fetch it back over the public URL and check: HTTP 200, content-type application/vnd.android.package-archive,
   content-length equal to the file size, and a Range request returning 206.
3. Only then change version.json (apk, url, path, size, sha256) and commit that.
4. Verify version.json live, then read the file back once more.

## 10. The home takes about eight seconds to draw from scratch on his phone
2026-12-19, seen in his 38-second recording: after a return, with no cached home to paint, #app stayed empty
with only the bottom nav for roughly eight seconds before the home appeared. That is not a cache problem -
it is how long the fresh render takes on an RMX1801.

What it needs: the home must not depend on a chain of scripts finishing before anything appears. Either it
draws its shell first and fills the cards in afterwards, or the work that blocks it moves off the critical
path. Whatever we do around it, a phone that takes eight seconds to draw its home screen will feel broken.
