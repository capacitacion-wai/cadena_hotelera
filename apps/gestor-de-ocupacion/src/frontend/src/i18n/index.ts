import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './es'
import en from './en'
import pt from './pt'

void i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
    pt: { translation: pt },
  },
  lng: 'es',
  fallbackLng: 'es',
  supportedLngs: ['es', 'en', 'pt'],
  interpolation: { escapeValue: false },
})

export default i18n
