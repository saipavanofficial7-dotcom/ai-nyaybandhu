import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'gu' | 'pa' | 'ml' | 'kn' | 'or' | 'ur';

interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
}

export const languages: LanguageOption[] = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو' },
];

type TranslationKey = keyof typeof translations.en;

const translations = {
  en: {
    appName: 'NyayMitra',
    appTagline: 'Your AI Legal Assistant',
    selectLanguage: 'Select Your Language',
    continue: 'Continue',
    verify: 'Verify',
    verifying: 'Verifying...',
    verified: 'Verified Successfully!',
    invalidOTP: 'Invalid OTP. Please try again.',
    welcome: 'Welcome',
    dashboard: 'Dashboard',
    legalGuidance: 'Legal Guidance Wizard',
    legalGuidanceDesc: 'Get step-by-step guidance for your legal issues',
    documentGenerator: 'Document Generator',
    documentGeneratorDesc: 'Create legal documents and templates',
    legalResearch: 'Legal Research Assistant',
    legalResearchDesc: 'AI-powered legal Q&A and case research',
    home: 'Home',
    back: 'Back',
    logout: 'Logout',
    describeIncident: 'Describe your incident',
    incidentPlaceholder: 'Describe what happened in detail...',
    selectIncidentType: 'Select incident type',
    generateGuide: 'Generate Legal Guide',
    relevantLaws: 'Relevant Laws',
    requiredDocuments: 'Required Documents',
    authority: 'Authority to Approach',
    timeline: 'Estimated Timeline',
    nextSteps: 'Next Steps',
    selectTemplate: 'Select a Template',
    generateDocument: 'Generate Document',
    download: 'Download',
    print: 'Print',
    askQuestion: 'Ask any legal question...',
    commonQueries: 'Common Legal Queries',
    knowYourRights: 'Know Your Rights',
    fileFIR: 'File FIR Online',
    legalAid: 'Legal Aid Centers',
    emergency: 'Emergency Helplines',
  },
  hi: {
    appName: 'न्यायमित्र',
    appTagline: 'आपका AI कानूनी सहायक',
    selectLanguage: 'अपनी भाषा चुनें',
    continue: 'आगे बढ़ें',
    verify: 'सत्यापित करें',
    verifying: 'सत्यापित हो रहा है...',
    verified: 'सफलतापूर्वक सत्यापित!',
    invalidOTP: 'अमान्य OTP। कृपया पुनः प्रयास करें।',
    welcome: 'स्वागत है',
    dashboard: 'डैशबोर्ड',
    legalGuidance: 'कानूनी मार्गदर्शन',
    legalGuidanceDesc: 'अपने कानूनी मुद्दों के लिए चरण-दर-चरण मार्गदर्शन प्राप्त करें',
    documentGenerator: 'दस्तावेज़ जनरेटर',
    documentGeneratorDesc: 'कानूनी दस्तावेज़ और टेम्पलेट बनाएं',
    legalResearch: 'कानूनी अनुसंधान सहायक',
    legalResearchDesc: 'AI-संचालित कानूनी प्रश्न-उत्तर और केस रिसर्च',
    home: 'होम',
    back: 'वापस',
    logout: 'लॉग आउट',
    describeIncident: 'अपनी घटना का वर्णन करें',
    incidentPlaceholder: 'विस्तार से बताएं कि क्या हुआ...',
    selectIncidentType: 'घटना का प्रकार चुनें',
    generateGuide: 'कानूनी गाइड बनाएं',
    relevantLaws: 'संबंधित कानून',
    requiredDocuments: 'आवश्यक दस्तावेज़',
    authority: 'संपर्क करने का प्राधिकारी',
    timeline: 'अनुमानित समय',
    nextSteps: 'अगले कदम',
    selectTemplate: 'टेम्पलेट चुनें',
    generateDocument: 'दस्तावेज़ बनाएं',
    download: 'डाउनलोड',
    print: 'प्रिंट',
    askQuestion: 'कोई कानूनी प्रश्न पूछें...',
    commonQueries: 'सामान्य कानूनी प्रश्न',
    knowYourRights: 'अपने अधिकार जानें',
    fileFIR: 'ऑनलाइन FIR दर्ज करें',
    legalAid: 'कानूनी सहायता केंद्र',
    emergency: 'आपातकालीन हेल्पलाइन',
  },
  ta: {
    appName: 'நீதிநண்பன்',
    appTagline: 'உங்கள் AI சட்ட உதவியாளர்',
    selectLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    continue: 'தொடரவும்',
    verify: 'சரிபார்க்கவும்',
    verifying: 'சரிபார்க்கிறது...',
    verified: 'வெற்றிகரமாக சரிபார்க்கப்பட்டது!',
    invalidOTP: 'தவறான OTP. மீண்டும் முயற்சிக்கவும்.',
    welcome: 'வரவேற்கிறோம்',
    dashboard: 'டாஷ்போர்டு',
    legalGuidance: 'சட்ட வழிகாட்டி',
    legalGuidanceDesc: 'உங்கள் சட்ட சிக்கல்களுக்கு படிப்படியான வழிகாட்டுதல்',
    documentGenerator: 'ஆவண உருவாக்கி',
    documentGeneratorDesc: 'சட்ட ஆவணங்கள் மற்றும் வார்ப்புருக்களை உருவாக்கவும்',
    legalResearch: 'சட்ட ஆராய்ச்சி உதவியாளர்',
    legalResearchDesc: 'AI சக்தியுடன் சட்ட கேள்வி-பதில் மற்றும் வழக்கு ஆராய்ச்சி',
    home: 'முகப்பு',
    back: 'பின்செல்',
    logout: 'வெளியேறு',
    describeIncident: 'சம்பவத்தை விவரிக்கவும்',
    incidentPlaceholder: 'என்ன நடந்தது என்பதை விரிவாக விவரிக்கவும்...',
    selectIncidentType: 'சம்பவ வகையைத் தேர்ந்தெடுக்கவும்',
    generateGuide: 'சட்ட வழிகாட்டியை உருவாக்கு',
    relevantLaws: 'தொடர்புடைய சட்டங்கள்',
    requiredDocuments: 'தேவையான ஆவணங்கள்',
    authority: 'அணுக வேண்டிய அதிகாரி',
    timeline: 'மதிப்பிடப்பட்ட காலக்கெடு',
    nextSteps: 'அடுத்த படிகள்',
    selectTemplate: 'வார்ப்புருவைத் தேர்ந்தெடுக்கவும்',
    generateDocument: 'ஆவணத்தை உருவாக்கு',
    download: 'பதிவிறக்கம்',
    print: 'அச்சிடு',
    askQuestion: 'எந்த சட்ட கேள்வியையும் கேளுங்கள்...',
    commonQueries: 'பொதுவான சட்ட கேள்விகள்',
    knowYourRights: 'உங்கள் உரிமைகளை அறியுங்கள்',
    fileFIR: 'ஆன்லைன் FIR பதிவு',
    legalAid: 'சட்ட உதவி மையங்கள்',
    emergency: 'அவசர ஹெல்ப்லைன்கள்',
  },
  te: {
    appName: 'న్యాయమిత్ర',
    appTagline: 'మీ ఏఐ న్యాయ సహాయకుడు',
    selectLanguage: 'మీ భాషను ఎంచుకోండి',
    continue: 'కొనసాగించండి',
    verify: 'ధృవీకరించండి',
    verifying: 'ధృవీకరిస్తోంది...',
    verified: 'విజయవంతంగా ధృవీకరించబడింది!',
    invalidOTP: 'చెల్లని OTP. మళ్ళీ ప్రయత్నించండి.',
    welcome: 'స్వాగతం',
    dashboard: 'డ్యాష్‌బోర్డ్',
    legalGuidance: 'న్యాయ మార్గదర్శకత్వం',
    legalGuidanceDesc: 'మీ న్యాయ సమస్యల కోసం దశల వారీ మార్గదర్శకత్వం పొందండి',
    documentGenerator: 'పత్రాల తయారీ',
    documentGeneratorDesc: 'న్యాయ పత్రాలు మరియు టెంప్లేట్‌లను సృష్టించండి',
    legalResearch: 'న్యాయ పరిశోధన సహాయకుడు',
    legalResearchDesc: 'ఏఐ ఆధారిత న్యాయ ప్రశ్నలు మరియు సమాధానాలు',
    home: 'హోమ్',
    back: 'వెనుకకు',
    logout: 'లాగ్ అవుట్',
    describeIncident: 'మీ సమస్యను వివరించండి',
    incidentPlaceholder: 'ఏమి జరిగిందో వివరంగా వివరించండి...',
    selectIncidentType: 'సమస్య రకాన్ని ఎంచుకోండి',
    generateGuide: 'న్యాయ మార్గదర్శిని సృష్టించండి',
    relevantLaws: 'సంబంధిత చట్టాలు',
    requiredDocuments: 'అవసరమైన పత్రాలు',
    authority: 'సంప్రదించవలసిన అధికారి',
    timeline: 'అంచనా వేసిన సమయం',
    nextSteps: 'తదుపరి దశలు',
    selectTemplate: 'టెంప్లేట్‌ను ఎంచుకోండి',
    generateDocument: 'పత్రాన్ని సృష్టించండి',
    download: 'డౌన్‌లోడ్',
    print: 'ప్రింట్',
    askQuestion: 'ఏదైనా న్యాయ ప్రశ్న అడగండి...',
    commonQueries: 'సాధారణ న్యాయ ప్రశ్నలు',
    knowYourRights: 'మీ హక్కులను తెలుసుకోండి',
    fileFIR: 'ఆన్‌లైన్ ఎఫ్ఐఆర్ (FIR)',
    legalAid: 'న్యాయ సహాయ కేంద్రాలు',
    emergency: 'అత్యవసర హెల్ప్‌లైన్లు',
  },
  bn: {} as typeof translations.en,
  mr: {} as typeof translations.en,
  gu: {} as typeof translations.en,
  pa: {} as typeof translations.en,
  ml: {} as typeof translations.en,
  kn: {} as typeof translations.en,
  or: {} as typeof translations.en,
  ur: {} as typeof translations.en,
};

// Fill in missing translations with English fallbacks
Object.keys(translations).forEach((lang) => {
  if (lang !== 'en') {
    const typedLang = lang as Language;
    translations[typedLang] = { ...translations.en, ...translations[typedLang] };
  }
});

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
  languages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('nyaymitra-language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('nyaymitra-language', lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};