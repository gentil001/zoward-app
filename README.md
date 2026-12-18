# Zoward — Android app

The Zoward website, packaged as a native Android app with Capacitor. The whole
site is bundled inside the APK, so the app opens and works with no connection
from the very first launch — nothing has to be downloaded first.

- App name: **Zoward**
- Package id: **org.zoward.app**
- Web content: `www/` (a copy of the built site)

## Getting an APK

The project is ready to build. It was generated but not compiled, because
building needs the Android SDK. Pick whichever route suits you.

### Route 1 — GitHub Actions (nothing to install)

1. Create a repository on GitHub and push this folder to it.
2. Open the **Actions** tab. The *Build Android APK* workflow runs on its own.
3. When it finishes, open the run and download **zoward-apk** from Artifacts.

The workflow is `.github/workflows/build-apk.yml`. It also runs on demand from
the Actions tab, so you can rebuild after changing the site without pushing.

### Route 2 — Android Studio

1. Install Android Studio (it brings the SDK with it).
2. `npm install`
3. `npx cap open android`
4. **Build → Build Bundle(s) / APK(s) → Build APK(s)**

### Route 3 — command line

With the Android SDK installed and `ANDROID_HOME` set:

```
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
```

The APK lands at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Installing the APK on a phone

A debug APK is not from the Play Store, so Android asks for permission the
first time: copy the file to the phone, open it, and allow installing from
that source when prompted.

## After you change the website

The app carries its own copy of the site. To refresh it:

1. Rebuild the site: `python3 build-live.py` in `1-website-source`.
2. Copy the result over `www/` here, leaving out `_headers`, `netlify.toml`,
   `DEPLOY.txt`, `robots.txt` and `sitemap.xml` — those are for a web host.
3. `npx cap sync android`
4. Build again.

Raise `versionCode` and `versionName` in `android/app/build.gradle` each time,
or Android will refuse to install the new build over the old one.

## For the Play Store

A debug APK is for testing and sideloading. A Play listing needs a signed
release bundle:

```
cd android && ./gradlew bundleRelease
```

That produces an `.aab`, which has to be signed with a keystore you create and
keep — if it is lost, you cannot update the app. Google's documentation covers
the signing step; the Play Console also offers to manage the key for you.

## Icons and splash screens

Generated from `assets/` into every density Android asks for. To change them,
replace `assets/icon.png` (1024×1024) and `assets/splash.png` (2732×2732), then
run `npx @capacitor/assets generate --android`.

## What is not in the app

Backdrop videos stream rather than ship, same as on the web: offline they fall
back to their still images. The registration form needs a backend to deliver
to, so it behaves exactly as it does on the website.

## Changing the app icon

Replace one file: **`assets/icon.png`**, a square PNG, 1024×1024.

From GitHub, with nothing installed:

1. Open `assets/icon.png` in the repository.
2. Click the pencil, or **Add file → Upload files** and drop in a replacement
   named `icon.png`, overwriting the existing one.
3. Commit to `main`.
4. The build runs on its own. Download the new APK from the run's Artifacts.

The build derives the rest from that one file: the full-bleed icon for older
Android, and the two layers a modern launcher needs.

Keep the artwork inside the middle two-thirds. Android crops a launcher icon to
a circle, a squircle or a teardrop depending on the phone, and anything near the
edge is cut off. The plate behind the icon is taken from the colour of its
top-left pixel, so a flat border around the art gives a clean result.

To change the loading screen as well, replace `assets/splash.png` (and
`assets/splash-dark.png`), 2732×2732.

Bump `versionCode` in `android/app/build.gradle` before building, or Android
will refuse to install the new APK over the one already on the phone.
