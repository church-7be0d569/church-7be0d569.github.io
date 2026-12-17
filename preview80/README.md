# Church app (Mar Girgis, Juhayna): maintenance notes

No secrets are in this repo.

## What is here
- The website (GitHub Pages) at https://church-7be0d569.github.io/ . Android APKs are files in this repo (church-app-vNN.apk) that wrap the live site.
- version.json: {"apk": N, "url": "church-app-vNN.apk"}. The app shows an update banner when N is higher than the installed app version.
- .github/workflows/push.yml sends push notifications through Firebase (project church-georgios, topic "all"). It uses the secret FCM_SA.

## Signing key (do not lose it)
Android only installs an update over an app if it is signed with the SAME key. The key is:
- Actions secrets in this repo: KS_B64 (keystore, base64) and KS_PW (password).
- A copy in the private repo church-7be0d569/church-app-keys (file church.p12.b64, a password-protected PKCS12 keystore, alias "church").
- The password is also stored in the owner's password vault.
Certificate SHA-256: 3bd277d6adc40b6cae0c5dc6365f1665d0cae37a180cb764dd1230b8dca44f7e

### Recover the key file
1. Open the private repo church-app-keys and download church.p12.b64.
2. Decode: `base64 -d church.p12.b64 > church.p12`
3. Check: `keytool -list -keystore church.p12 -storetype PKCS12` (asks for the password, alias should be "church").

### Sign an APK by hand
```
zipalign -p 4 app-unsigned.apk app-aligned.apk
apksigner sign --ks church.p12 --ks-pass pass:PASSWORD --out church-app-vNN.apk app-aligned.apk
apksigner verify --print-certs church-app-vNN.apk
```
The certificate SHA-256 must match the one above.

## Publish a new APK
1. Add church-app-vNN.apk to the repo root.
2. Change version.json to {"apk": N, "url": "church-app-vNN.apk"} (N higher than before).
3. Optionally run the "push" workflow (Actions tab) with kind=update to tell users.

## If the key is ever lost
A new key means users must uninstall the old app first (Android refuses the update). Create a new key, store it in all three places above, and publish a new APK.
