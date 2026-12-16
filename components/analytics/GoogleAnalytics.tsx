"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const CONSENT_KEY = "ae-telco-cookie-consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function GoogleAnalytics() {
  const pathname = usePathname();

  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const initialized = useRef(false);

  // CHECK THE SAVED COOKIE PREFERENCE
  useEffect(() => {
    function checkConsent() {
      const saved = localStorage.getItem(CONSENT_KEY);

      try {
        const parsed = saved ? JSON.parse(saved) : null;
        setAnalyticsAllowed(parsed?.analytics === true);
      } catch {
        setAnalyticsAllowed(false);
      }
    }

    checkConsent();

    // LISTEN FOR CONSENT CHANGES
    window.addEventListener("ae-cookie-consent-updated", checkConsent);

    return () => {
      window.removeEventListener("ae-cookie-consent-updated", checkConsent);
    };
  }, []);

  // PREVENT TRACKING WHEN ANALYTICS CONSENT IS DENIED
  useEffect(() => {
    if (!GA_ID) return;

    const disableKey = `ga-disable-${GA_ID}`;

    (window as unknown as Record<string, boolean>)[disableKey] =
      !analyticsAllowed;
  }, [analyticsAllowed]);

  // INITIALIZE GOOGLE ANALYTICS
  const initializeAnalytics = useCallback(() => {
    if (!window.gtag || !GA_ID || initialized.current) return;

    initialized.current = true;

    window.gtag("js", new Date());

    window.gtag("config", GA_ID, {
      send_page_view: false,
    });

    // RECORD THE FIRST PAGE VIEW
    window.gtag("event", "page_view", {
      page_path: window.location.pathname + window.location.search,
    });
  }, []);

  // TRACK PAGE CHANGES
  useEffect(() => {
    if (!analyticsAllowed || !initialized.current || !window.gtag) return;

    window.gtag("event", "page_view", {
      page_path: pathname + window.location.search,
    });
  }, [pathname, analyticsAllowed]);

  // DO NOT LOAD GOOGLE ANALYTICS WITHOUT CONSENT OR A MEASUREMENT ID
  if (!analyticsAllowed || !GA_ID) return null;

  return (
    <Script
      id="google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      strategy="afterInteractive"
      onReady={initializeAnalytics}
    />
  );
}
