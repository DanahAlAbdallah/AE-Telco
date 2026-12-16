"use client";

import { useEffect, useState } from "react";
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
type CookieConsent = {
  necessary: true;
  analytics: boolean;
};

const CONSENT_KEY = "ae-telco-cookie-consent";

export default function CookieConsent() {
  const [consent, setConsent] = useState<CookieConsent | null>(null);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem(CONSENT_KEY);

    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent);

        if (
          parsed.necessary === true &&
          typeof parsed.analytics === "boolean"
        ) {
          setConsent(parsed);
          setAnalyticsEnabled(parsed.analytics);
          window.gtag?.("consent", "update", {
            analytics_storage: parsed.analytics ? "granted" : "denied",
          });
        }
      } catch {
        localStorage.removeItem(CONSENT_KEY);
      }
    }
  }, []);

  function saveConsent(analytics: boolean) {
    const newConsent: CookieConsent = {
      necessary: true,
      analytics,
    };

    localStorage.setItem(CONSENT_KEY, JSON.stringify(newConsent));

    window.gtag?.("consent", "update", {
      analytics_storage: analytics ? "granted" : "denied",
    });

    setConsent(newConsent);
    setAnalyticsEnabled(analytics);
    setShowSettings(false);
  }

  const showBanner = consent === null || showSettings;

  return (
    <>
      {showBanner ? (
        <section
          role="region"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-2xl rounded-2xl border border-white/10 bg-[#000432] p-5 text-white shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:p-6"
        >
          <div className="mb-4">
            <p className="mb-2 text-lg font-semibold">Your privacy matters</p>

            <p className="text-sm leading-relaxed text-white/70">
              We use essential cookies to make this website work. With your
              permission, we may also use analytics cookies to understand how
              visitors use our website and improve their experience.
            </p>
          </div>

          <div className="mb-5 flex items-center justify-between rounded-xl bg-white/5 p-3">
            <div>
              <p className="text-sm font-medium">Essential cookies</p>
              <p className="text-xs text-white/50">
                Required for website functionality
              </p>
            </div>

            <span className="text-xs font-semibold text-white/60">
              Always active
            </span>
          </div>

          {showSettings && (
            <div className="mb-5 flex items-center justify-between gap-4 rounded-xl border border-white/10 p-3">
              <div>
                <p className="text-sm font-medium">Analytics cookies</p>
                <p className="text-xs text-white/50">
                  Help us understand website usage
                </p>
              </div>

              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                aria-label="Allow analytics cookies"
                className="h-5 w-5 accent-[#E73476]"
              />
            </div>
          )}

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              onClick={() => saveConsent(true)}
              className="rounded-full bg-[#E73476] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d32d68]"
            >
              Accept all
            </button>

            <button
              onClick={() => saveConsent(false)}
              className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Reject optional
            </button>

            {showSettings ? (
              <button
                onClick={() => saveConsent(analyticsEnabled)}
                className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Save preferences
              </button>
            ) : (
              <button
                onClick={() => setShowSettings(true)}
                className="rounded-full px-5 py-3 text-sm text-white/70 transition hover:text-white"
              >
                Cookie settings
              </button>
            )}
          </div>

          <p className="mt-4 text-xs text-white/40">
            You can change your preferences at any time. Read our Privacy Policy
            for more information.
          </p>
        </section>
      ) : (
        <button
          onClick={() => {
            setAnalyticsEnabled(consent.analytics);
            setShowSettings(true);
          }}
          className="fixed bottom-4 left-4 z-[99] rounded-full border border-white/20 bg-[#000432] px-4 py-2 text-xs font-medium text-white shadow-lg transition hover:bg-[#151b50]"
        >
          Cookie settings
        </button>
      )}
    </>
  );
}
