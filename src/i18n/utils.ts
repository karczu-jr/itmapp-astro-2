import { pl } from '../i18n/pl';
import { en } from '../i18n/en';

const ui = { pl, en } as const;

export function useTranslations(lang: 'pl' | 'en') {
  return function t(key: keyof typeof pl) {
    // Zwraca tekst dla wybranego języka, a w razie braku – z polskiego słownika
    return ui[lang][key] || ui['pl'][key];
  }
}