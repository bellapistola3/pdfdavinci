'use client';

import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/lib/siteConfig';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  ads: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'pdfdavinci_consent_v1';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function applyConsentToGtag(prefs: ConsentPreferences) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag('consent', 'update', {
    ad_storage: prefs.ads ? 'granted' : 'denied',
    ad_user_data: prefs.ads ? 'granted' : 'denied',
    ad_personalization: prefs.ads ? 'granted' : 'denied',
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
  });

  if (prefs.ads && !document.getElementById('pdfdavinci-adsense-script')) {
    const script = document.createElement('script');
    script.id = 'pdfdavinci-adsense-script';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE_CONFIG.adsenseClientId}`;
    document.head.appendChild(script);
  }
}

export default function ConsentBanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(false);
  const [isBg, setIsBg] = useState(false);

  useEffect(() => {
    setIsBg(/\/bg(\/|$)/.test(window.location.pathname));
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ConsentPreferences;
        setAnalyticsEnabled(Boolean(parsed.analytics));
        setAdsEnabled(Boolean(parsed.ads));
        applyConsentToGtag(parsed);
      } else {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }

    const handleOpenSettings = () => {
      setIsBg(/\/bg(\/|$)/.test(window.location.pathname));
      setShowSettings(true);
      setIsOpen(true);
    };
    window.addEventListener('pdfdavinci:open-consent', handleOpenSettings);
    return () => window.removeEventListener('pdfdavinci:open-consent', handleOpenSettings);
  }, []);

  const savePreferences = (analytics: boolean, ads: boolean) => {
    const prefs: ConsentPreferences = {
      necessary: true,
      analytics,
      ads,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
    setAnalyticsEnabled(analytics);
    setAdsEnabled(ads);
    applyConsentToGtag(prefs);
    setIsOpen(false);
    setShowSettings(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isBg ? 'Настройки за поверителност и бисквитки' : 'Privacy and cookie preferences'}
      className="fixed inset-x-0 bottom-0 z-50 max-h-[120px] overflow-y-auto border-t border-slate-200 bg-white px-2.5 py-2 shadow-2xl sm:max-h-none sm:p-4"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-sm font-bold text-slate-900">
              {isBg ? 'Настройки на бисквитките и рекламите' : 'Cookie & Privacy Preferences'}
            </h2>
            <p className="mt-0.5 line-clamp-1 text-xs leading-snug text-slate-700 sm:line-clamp-none sm:text-sm">
              {isBg
                ? 'Файловете ти се обработват локално в браузъра и не се изпращат до сървъри. С твое съгласие можем да зареждаме измерване на посещаемостта и Google AdSense реклами.'
                : 'Your PDF files are processed locally in your browser and never leave your device. With your consent, we may load privacy-respecting analytics and Google AdSense.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              className="min-h-8 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 sm:px-3 sm:text-sm"
            >
              {isBg ? 'Настройки' : 'Settings'}
            </button>
            <button
              type="button"
              data-testid="consent-reject"
              onClick={() => savePreferences(false, false)}
              className="min-h-8 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-900 transition hover:bg-slate-200 sm:px-3 sm:text-sm"
            >
              {isBg ? 'Откажи незадължителните' : 'Reject Non-Essential'}
            </button>
            <button
              type="button"
              onClick={() => savePreferences(true, true)}
              className="min-h-8 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-bold text-white transition hover:bg-indigo-700 sm:px-4 sm:text-sm"
            >
              {isBg ? 'Приеми всички' : 'Accept All'}
            </button>
          </div>
        </div>

        {showSettings && (
          <div className="mt-4 grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-sm font-bold text-slate-900">
                {isBg ? 'Задължителни (винаги активни)' : 'Strictly Necessary (Always On)'}
              </div>
              <p className="mt-1 text-xs text-slate-700">
                {isBg
                  ? 'Запомнят избора ти за поверителност.'
                  : 'Stores your consent preference locally.'}
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {isBg ? 'Аналитика' : 'Analytics'}
                </div>
                <p className="mt-0.5 text-xs text-slate-700">
                  {isBg
                    ? 'Анонимна статистика за използваните инструменти.'
                    : 'Aggregated tool usage counts without file data.'}
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-white p-3">
              <input
                type="checkbox"
                checked={adsEnabled}
                onChange={(e) => setAdsEnabled(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600"
              />
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {isBg ? 'Реклами (AdSense)' : 'Advertising (AdSense)'}
                </div>
                <p className="mt-0.5 text-xs text-slate-700">
                  {isBg
                    ? 'Позволява показване на реклами, които поддържат сайта безплатен.'
                    : 'Allows Google AdSense to fund free tools.'}
                </p>
              </div>
            </label>

            <div className="sm:col-span-3 flex justify-end">
              <button
                type="button"
                onClick={() => savePreferences(analyticsEnabled, adsEnabled)}
                className="min-h-[36px] rounded-xl bg-indigo-600 px-4 py-1.5 text-sm font-bold text-white hover:bg-indigo-700"
              >
                {isBg ? 'Запази избора' : 'Save Preferences'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
