# Sesim Var on the App Store

The App Store version is the same app inside a native iOS shell (Capacitor 8). Every picture and voice clip is bundled, so it works fully offline. iPhone and iPad, iOS 15+. Bundle ID `com.d3asoft.sesimvar`.

## What is in the repo

- `capacitor.config.ts`, `ios/` (Xcode project, Swift Package Manager; the web build is copied into `ios/App/App/public` by `npx cap sync ios` and is not committed).
- Native differences, all behind `isNativeApp()` (`src/lib/native.ts`): no service worker; backups go through the iOS share sheet (`@capacitor/share`, `@capacitor/filesystem`); usage counts are sent to `https://sesimvar.d3asoft.com/api/usage` (the function answers CORS for the app).
- `ios/App/App/AppDelegate.swift`: audio session `.playback` (speaks even with the silent switch on), mixes with music.
- `Info.plist`: Turkish texts for microphone, camera and photos; status bar hidden (it covered the Ayarlar gear); `ITSAppUsesNonExemptEncryption = NO`.
- App icon and launch screen from `public/icon.svg`.
- Privacy policy: https://sesimvar.d3asoft.com/gizlilik.html (`public/gizlilik.html`).
- Screenshots in the sizes App Store Connect asks for: `docs/app-store/screenshots/` (iPhone 6.9" 1320×2868, iPad 13" 2048×2732 and 2732×2048), made by `scripts/app-store-screenshots.cjs`.
- `.github/workflows/ios-testflight.yml`: builds and uploads to TestFlight on GitHub's Mac runners, so no Mac is needed.

## Steps only the owner can do

1. **Apple Developer Program** (99 USD a year): https://developer.apple.com/programs/enroll/ . As an individual, the App Store shows your own name as the seller. As an organization (e.g. d3asoft), it needs a D-U-N-S number.
2. **App Store Connect → Apps → +**: platform iOS, name *Sesim Var*, primary language Turkish, bundle ID `com.d3asoft.sesimvar` (register it first under Certificates, Identifiers & Profiles → Identifiers if it is not listed), SKU `sesimvar`.
3. **API key for the automatic build**: App Store Connect → Users and Access → Integrations → App Store Connect API → generate a key with the **Admin** role (needed so the build can create its signing certificate). Download the `.p8` file once; note the Key ID and the Issuer ID. Your Team ID is under developer.apple.com → Membership.
4. **GitHub → dilanderin/sesimvar → Settings → Secrets and variables → Actions**, add:
   - `APPLE_TEAM_ID`
   - `APP_STORE_CONNECT_KEY_ID`
   - `APP_STORE_CONNECT_ISSUER_ID`
   - `APP_STORE_CONNECT_KEY_P8`: the `.p8` file as base64. On a Mac: `base64 -i AuthKey_XXXX.p8 | pbcopy`. On Windows PowerShell: `[Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_XXXX.p8")) | Set-Clipboard`.
5. **GitHub → Actions → "iOS: TestFlight" → Run workflow.** About 15 minutes later the build appears in App Store Connect → TestFlight. Install the TestFlight app on the iPad and try it.
6. **Submit for review** with the texts below.

With a Mac instead: `npm install && npm run ios && npm run ios:open`, then in Xcode choose your team, Product → Archive → Distribute.

## Store listing (Turkish)

- **Name:** Sesim Var
- **Subtitle:** Resimlerle konuşma tahtası
- **Category:** Education (secondary: Medical)
- **Price:** Free (required anyway: some pictograms are ARASAAC, CC BY-NC-SA)
- **Age rating:** 4+
- **Keywords:** konuşma,iletişim,AAC,resim,piktogram,otizm,afazi,engelli,konuşamayan,tahta,ses,kelime
- **Privacy policy URL:** https://sesimvar.d3asoft.com/gizlilik.html
- **Support URL:** needs a page with a way to contact you (to be decided by the owner).

**Description:**

> Sesim Var, konuşmakta zorlanan biri için resimlerle konuşma tahtasıdır. Bir resme dokunun, kelime cümleye eklensin ve genç bir erkek sesiyle söylensin. Oku ile cümleyi okutun, Gönder ile ailenize Mesajlar'dan gönderin.
>
> • 200'den fazla resimli ve sesli kelime; internetsiz çalışır
> • Kelime önerileri: "Su"ya dokununca "istiyorum, ver" hazır gelir; kullandıkça öğrenir
> • "Kol" + "acıyor" kendiliğinden "Kolum acıyor" olur
> • Kelime çekimleri: suya, annem, geliyorum…
> • Kartların yeri hiç değişmez; her kategoride ikinci sayfa
> • Aile kelime ekler, fotoğraf koyar, kendi sesiyle kaydeder
> • Gündüz ve gece görünümü, sakin mod, yanlışlıkla dokunma koruması
> • iPad ve iPhone, dikey ve yatay
>
> Reklam yok, hesap yok. Kelimeler, cümleler ve kayıtlar cihazda kalır.

## App Privacy answers (App Store Connect → App Privacy)

- Data collected: **Usage Data → Product Interaction** only.
- Linked to the user: **No**. Used for tracking: **No**. Purpose: **Analytics**.
- Everything else: not collected. Recordings and photos never leave the device. The word typed for picture search goes to ARASAAC and is not kept by us; the privacy policy says so.

## Notes for App Review

> Sesim Var is an AAC (augmentative and alternative communication) board. Tap pictures to build a sentence; Oku reads it aloud, Gönder opens Messages with the sentence. Settings are protected for the family: **press and hold the gear (top right) for 2 seconds** to open Ayarlar. No account or login. The app works offline.

## Open questions and risks

- **Voice licence.** The bundled voice clips were made with Microsoft's Edge read-aloud voice ("Ahmet"). For a store app it is safer to make them again with Azure Speech, which licenses the same Ahmet voice for use in apps (the free tier covers all clips). This needs an Azure Speech key; `scripts/make-voice.py` can be switched to it.
- **Name.** "Sesim Var" may already be taken on the App Store; App Store Connect says so when the app record is created.
- **Seller name.** Individual (your name is shown) or organization (d3asoft, needs D-U-N-S).
- Test on a real iPad through TestFlight before submitting: recording, photos, Gönder → Messages, backup → Files.
