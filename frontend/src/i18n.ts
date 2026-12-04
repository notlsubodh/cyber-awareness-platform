import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

void i18n.use(initReactI18next).init({resources:{en:{translation:{explore:'Explore threats',learn:'How to stay safer',home:'Home'}},ne:{translation:{explore:'जोखिमहरू हेर्नुहोस्',learn:'कसरी सुरक्षित रहने',home:'गृहपृष्ठ'}},hi:{translation:{explore:'खतरों को देखें',learn:'सुरक्षित कैसे रहें',home:'होम'}}},lng:localStorage.getItem('cyberlens-language')||'en',fallbackLng:'en',interpolation:{escapeValue:false}});
export default i18n;
