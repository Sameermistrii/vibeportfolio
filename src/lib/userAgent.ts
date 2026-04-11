type NavigatorWithUAData = Navigator & {
  userAgentData?: { brands?: readonly { brand: string }[] };
};

/**
 * True only on Android in WebView / hybrid shells.
 * Desktop browsers are always false (including `?wv=1` on desktop), so layout
 * and the custom cursor stay unchanged there.
 *
 * If the WebView uses a plain Chrome UA, load with `?wv=1` or `?minimal=1`
 * (still Android-only) or set `sessionStorage.vibe_minimal_about = '1'` before navigation.
 */
export function isAndroidWebViewProfile(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;

  const ua = navigator.userAgent;
  if (!/Android/i.test(ua)) return false;

  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get('wv') === '1' || q.get('minimal') === '1') return true;
    if (window.sessionStorage.getItem('vibe_minimal_about') === '1') return true;
  } catch {
    /* storage blocked */
  }

  if (/; wv\)/i.test(ua)) return true;
  if (/\bwv\b/i.test(ua)) return true;
  if (/Cordova|Capacitor|IonicWebView/i.test(ua)) return true;

  try {
    const brands = (navigator as NavigatorWithUAData).userAgentData?.brands;
    if (brands?.some((b) => /webview/i.test(b.brand))) return true;
  } catch {
    /* ignore */
  }

  return false;
}
