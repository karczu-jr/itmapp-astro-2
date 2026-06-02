// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
   // Twoje dotychczasowe konfiguracje (np. dla scss)
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: {
      prefixDefaultLocale: false // Dzięki temu polska strona będzie pod "/" a angielska pod "/en/"
    }
  } 
});
