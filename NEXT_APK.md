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
Peter, 2026-12-10 (relayed by main): pressing «مشاركة الصورة» on a news item shows
«المشاركة مش متاحة هنا، اتحملت الصورة على الجهاز تقدر تبعتها من هناك» and downloads the image instead of opening the share sheet.

State today: the web side (app201.js, shni) now builds the image with a footer bar
(«كنيسة مارجرجس للأقباط الكاثوليك بجهينة» / «تطبيق الكنيسة») and tries
`navigator.share({files:[f],text:...})` first. In the app's WebView navigator.share is not available, so it falls to
`Native.shareImage(base64, "news.png")`, which takes no caption and currently downloads.

What the APK build needs: a bridge method like `shareImageWithText(base64, filename, caption)` that does
ACTION_SEND with type image/png, EXTRA_TEXT = caption, and the image as a FileProvider content URI (the same
route shareVideoWithText already uses). Until then the in-app button downloads the image (now with the footer) and
copies the caption, with a neutral message.
