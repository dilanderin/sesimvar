import type { CapacitorConfig } from '@capacitor/cli';

/** The App Store version: the same app, with every picture and voice clip
 *  inside it (webDir), so it works fully offline. See docs/app-store.md. */
const config: CapacitorConfig = {
  appId: 'com.d3asoft.sesimvar',
  appName: 'Sesim Var',
  webDir: 'dist',
  backgroundColor: '#FFE9DA',
  ios: {
    contentInset: 'never',
    backgroundColor: '#FFE9DA',
    // Messages links (Gönder) and the ARASAAC site open outside the app.
    limitsNavigationsToAppBoundDomains: false,
  },
};

export default config;
