const measurementIdPattern = /^G-[A-Z0-9]+$/;

export function initializeAnalytics() {
  const measurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim();
  if (!measurementIdPattern.test(measurementId || '') || window.__portfolioGa4Id === measurementId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);
  window.__portfolioGa4Id = measurementId;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}
