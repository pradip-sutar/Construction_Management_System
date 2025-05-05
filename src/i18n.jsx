import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from '../src/assets/i18n/en.json';
import fr from '../src/assets/i18n/fr.json';
import es from '../src/assets/i18n/es.json';
import de from '../src/assets/i18n/de.json';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      es: { translation: es },
      de: { translation: de }
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
