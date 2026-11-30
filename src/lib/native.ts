/** True inside the App Store app (Capacitor), false on the website. */
export function isNativeApp(): boolean {
  const cap = (globalThis as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
  return !!cap?.isNativePlatform?.();
}

/** The website, for the few things the app asks it (anonymous usage counts). */
export const SITE = 'https://sesimvar.d3asoft.com';
