# CRIC EXCHANGE WORLD — Android APK build package

This package wraps the full CRIC EXCHANGE WORLD website bundle in Capacitor and
generates Android launcher icons from the selected second black-and-gold logo.

## Build APK with GitHub Actions
1. Upload the contents of this folder to the root of a GitHub repository (branch `main`).
2. Open the repository's Actions tab.
3. Run **Build CRIC EXCHANGE WORLD APK** (or wait for the push build).
4. Open the successful run and download artifact `CRIC-EXCHANGE-WORLD-debug-apk`.
5. Extract the artifact ZIP; it contains `app-debug.apk`.

## Firebase
The web app and messaging worker retain the Firebase project configuration from
the supplied full bundle (`cric-exchange-9e455`). Do not replace it with a
placeholder API key. Confirm Email/Password is enabled and add `localhost` to
Firebase Authentication > Settings > Authorized domains if Firebase rejects
the Capacitor WebView origin. Keep Firestore rules deployed and verify the admin
email configured in the source is the intended account.

## Important release notes
- This creates a **debug/testing APK**, not a Play Store-ready signed release.
- The existing bundle does not include a licensed live-cricket data API key or
  a live-score backend. Live scores cannot be truthfully shown until a provider
  and secure backend are configured.
- Ad slots in the supplied app are not live AdMob/AdSense placements.
- Web push via Firebase Messaging service workers is not equivalent to native
  Android push notifications; native FCM integration is a separate step.
- Before Play Store upload, configure a unique signing key, generate a signed
  Android App Bundle (AAB), add privacy policy/data-safety disclosures, and
  complete Play Console testing and review.
- Test Firebase login on the installed APK before public release.

## Package identity
Application ID: `com.cricexchange.world`
Display name: `CRIC EXCHANGE WORLD`
