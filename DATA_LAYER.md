# Data-only remote layer (Plan A) — design notes, 2026-12-18

Goal: changes reach installed apps with no build and no code execution.
A tampered file can only show wrong content, never run code.

## What the app already reads remotely today (v110 bundle)
- news: `/news.json` (+ images `/nimg/...`)
- verse: `/verse.json` (time), vod.json (text)
- podcast: `/podlist`, `/pod/counts`
- candles: `/candle/state`
- notifications: `/n/...`, notifications.json
- ss videos: `/ss/vid/*.mp4`
- points/reading: `/rd`, `/dev/pts`, `/dev/ping`

So content and media are already remote. The gap is **layout and wording**, which are baked into JS.

## What a data file can drive without code execution
1. Home tiles: label, icon, order, visibility, target (existing router keys only)
2. Section rows: which rows show, their titles, their order, their cover images
3. Theme: colours, radii, fonts sizes as CSS variables applied to existing classes
4. Text strings: any label currently hardcoded (title, subtitle, empty states)
5. Banner/announcement block: text, image, link, show/hide, date window
6. Feature switches: hide a section, disable a button, show a notice instead

## What it cannot do (needs code → Plan B with a pinned key)
- new interaction or new screen that does not exist in the bundle
- changing behaviour of an existing control (e.g. what a tap does beyond the existing router)
- new data source wiring

## Contract
- bundled default file ships inside the APK (`ui-data.json`)
- on boot: render from last-good cache, then fetch, validate, apply if valid
- validation: strict schema (known keys only, types, length caps, allowed targets), version integer must increase
- any failure: keep last good, never blank
- kill switch: unreachable / non-200 / malformed → behave exactly like the bundled build
- storage: localStorage `ui_data_v1` {v, data, h}

## Open questions for Peter
- signing key for Plan B (executable patches): (a) key on his device, (b) one-use signing in the vault, (c) one-tap sign in the admin page
