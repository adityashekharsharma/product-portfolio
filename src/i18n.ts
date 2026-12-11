import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enCommon from './locales/en/common.json';
import enProducts from './locales/en/products.json';
import enCatalog from './locales/en/catalog.json';

import hiCommon from './locales/hi/common.json';
import hiProducts from './locales/hi/products.json';
import hiCatalog from './locales/hi/catalog.json';

import deCommon from './locales/de/common.json';
import deProducts from './locales/de/products.json';
import deCatalog from './locales/de/catalog.json';

export interface LanguageOption {
  code: 'en' | 'hi' | 'de';
  shortLabel: string;
  nativeLabel: string;
  regionLabel: string;
}

/**
 * Single source of truth for all UI-selectable languages.
 * Add a locale folder under src/locales/<code>/ and append an entry here to scale to any language.
 */
export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', regionLabel: 'International' },
  { code: 'hi', shortLabel: 'हिं', nativeLabel: 'हिन्दी', regionLabel: 'Hindi · भारत' },
  { code: 'de', shortLabel: 'DE', nativeLabel: 'Deutsch', regionLabel: 'German · DACH' },
];

export type SupportedLangCode = LanguageOption['code'];

export function resolveActiveLanguage(rawLng?: string): SupportedLangCode {
  const normalized = rawLng?.split('-')[0].toLowerCase();
  const match = SUPPORTED_LANGUAGES.find((entry) => entry.code === normalized);
  return match ? match.code : 'en';
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: enCommon,
        products: enProducts,
        catalog: enCatalog,
      },
      hi: {
        common: hiCommon,
        products: hiProducts,
        catalog: hiCatalog,
      },
      de: {
        common: deCommon,
        products: deProducts,
        catalog: deCatalog,
      },
    },
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES.map((entry) => entry.code),
    load: 'languageOnly',
    returnEmptyString: true,
    defaultNS: 'common',
    ns: ['common', 'products', 'catalog'],
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'saral_lang',
    },
    interpolation: {
      escapeValue: false,
    },
  });

const syncHtmlLang = (lng: string) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = resolveActiveLanguage(lng);
  }
};

syncHtmlLang(i18n.language || 'en');
i18n.on('languageChanged', syncHtmlLang);

export default i18n;
