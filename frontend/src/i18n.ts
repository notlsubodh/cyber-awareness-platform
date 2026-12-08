import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

function readLanguage(): string {
  try {
    const language = window.localStorage.getItem('cyberlens-language');
    return language === 'ne' || language === 'hi' ? language : 'en';
  } catch {
    return 'en';
  }
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: {
      explore: 'Explore threats', learn: 'How to stay safer', home: 'Home',
      markLessonComplete: 'Mark lesson as complete', lessonCompleted: 'Lesson completed',
      lessonCompletedSaved: 'Lesson completed. Your progress has been saved.', lessonAlreadyCompleted: 'This lesson was already completed.',
      markTopicExplored: 'Mark topic as explored', topicExplored: 'Topic explored',
      topicExploredSaved: 'Topic explored. Your progress has been saved.', topicAlreadyExplored: 'This topic was already explored.',
      reviewedLesson: 'Reviewed lesson', topicOverview: 'Topic overview', saveTopic: 'Save topic',
      englishContentNotice: 'This learning content is currently available in English only. Navigation and progress controls may use your selected language.',
    } },
    ne: { translation: {
      explore: 'जोखिमहरू हेर्नुहोस्', learn: 'कसरी सुरक्षित रहने', home: 'गृहपृष्ठ',
      markLessonComplete: 'पाठ पूरा भएको रूपमा चिन्ह लगाउनुहोस्', lessonCompleted: 'पाठ पूरा भयो',
      lessonCompletedSaved: 'पाठ पूरा भयो। तपाईंको प्रगति सुरक्षित गरिएको छ।', lessonAlreadyCompleted: 'यो पाठ पहिले नै पूरा गरिएको थियो।',
      markTopicExplored: 'विषय अन्वेषण गरेको रूपमा चिन्ह लगाउनुहोस्', topicExplored: 'विषय अन्वेषण गरियो',
      topicExploredSaved: 'विषय अन्वेषण गरियो। तपाईंको प्रगति सुरक्षित गरिएको छ।', topicAlreadyExplored: 'यो विषय पहिले नै अन्वेषण गरिएको थियो।',
      reviewedLesson: 'समीक्षा गरिएको पाठ', topicOverview: 'विषयको परिचय', saveTopic: 'विषय बचत गर्नुहोस्',
      englishContentNotice: 'यो शैक्षिक सामग्री हाल अङ्ग्रेजीमा मात्र उपलब्ध छ। नेभिगेसन र प्रगति नियन्त्रणहरू तपाईंले छानेको भाषामा देखिन सक्छन्।',
    } },
    hi: { translation: {
      explore: 'खतरों को देखें', learn: 'सुरक्षित कैसे रहें', home: 'होम',
      markLessonComplete: 'पाठ को पूरा चिह्नित करें', lessonCompleted: 'पाठ पूरा हुआ',
      lessonCompletedSaved: 'पाठ पूरा हुआ। आपकी प्रगति सहेजी गई है।', lessonAlreadyCompleted: 'यह पाठ पहले ही पूरा किया जा चुका है।',
      markTopicExplored: 'विषय को देखा हुआ चिह्नित करें', topicExplored: 'विषय देखा गया',
      topicExploredSaved: 'विषय देखा गया। आपकी प्रगति सहेजी गई है।', topicAlreadyExplored: 'यह विषय पहले ही देखा जा चुका है।',
      reviewedLesson: 'समीक्षित पाठ', topicOverview: 'विषय परिचय', saveTopic: 'विषय सहेजें',
      englishContentNotice: 'यह शिक्षण सामग्री अभी केवल अंग्रेज़ी में उपलब्ध है। नेविगेशन और प्रगति नियंत्रण आपकी चुनी भाषा में दिख सकते हैं।',
    } },
  },
  lng: readLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
