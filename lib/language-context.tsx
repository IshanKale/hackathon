"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type Language = "en" | "hi" | "pa"

type Translations = {
  [key: string]: {
    en: string
    hi: string
    pa: string
  }
}

export const translations: Translations = {
  // Common
  appName: { en: "GramShiksha", hi: "ग्रामशिक्षा", pa: "ਗ੍ਰਾਮਸਿੱਖਿਆ" },
  startLearning: { en: "Start Learning", hi: "सीखना शुरू करें", pa: "ਸਿੱਖਣਾ ਸ਼ੁਰੂ ਕਰੋ" },
  joinLiveClass: { en: "Join Live Class", hi: "लाइव क्लास जुड़ें", pa: "ਲਾਈਵ ਕਲਾਸ ਜੁੜੋ" },
  downloadOffline: { en: "Download for Offline", hi: "ऑफ़लाइन डाउनलोड", pa: "ਆਫ਼ਲਾਈਨ ਡਾਊਨਲੋਡ" },
  login: { en: "Login", hi: "लॉगिन", pa: "ਲੌਗਇਨ" },
  register: { en: "Register", hi: "रजिस्टर", pa: "ਰਜਿਸਟਰ" },
  guestAccess: { en: "Continue as Guest", hi: "अतिथि के रूप में जारी रखें", pa: "ਮਹਿਮਾਨ ਵਜੋਂ ਜਾਰੀ ਰੱਖੋ" },
  phoneNumber: { en: "Phone Number", hi: "फ़ोन नंबर", pa: "ਫ਼ੋਨ ਨੰਬਰ" },
  sendOTP: { en: "Send OTP", hi: "OTP भेजें", pa: "OTP ਭੇਜੋ" },
  verifyOTP: { en: "Verify OTP", hi: "OTP सत्यापित करें", pa: "OTP ਪੁਸ਼ਟੀ ਕਰੋ" },
  enterOTP: { en: "Enter OTP", hi: "OTP दर्ज करें", pa: "OTP ਦਰਜ ਕਰੋ" },
  name: { en: "Full Name", hi: "पूरा नाम", pa: "ਪੂਰਾ ਨਾਮ" },
  // Landing
  heroTitle: { en: "Learn Anywhere, Even Offline", hi: "कहीं भी सीखें, ऑफ़लाइन भी", pa: "ਕਿਤੇ ਵੀ ਸਿੱਖੋ, ਆਫ਼ਲਾਈਨ ਵੀ" },
  heroSubtitle: {
    en: "Quality education for every student. Download lessons, attend live classes, and learn at your own pace - even without internet.",
    hi: "हर छात्र के लिए गुणवत्तापूर्ण शिक्षा। पाठ डाउनलोड करें, लाइव क्लास में भाग लें, और अपनी गति से सीखें - बिना इंटरनेट के भी।",
    pa: "ਹਰ ਵਿਦਿਆਰਥੀ ਲਈ ਗੁਣਵੱਤਾ ਵਾਲੀ ਸਿੱਖਿਆ। ਪਾਠ ਡਾਊਨਲੋਡ ਕਰੋ, ਲਾਈਵ ਕਲਾਸ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ, ਅਤੇ ਆਪਣੀ ਰਫ਼ਤਾਰ ਨਾਲ ਸਿੱਖੋ।"
  },
  offlineFirst: { en: "Offline-First Learning", hi: "ऑफ़लाइन-प्रथम शिक्षा", pa: "ਆਫ਼ਲਾਈਨ-ਪਹਿਲੀ ਸਿੱਖਿਆ" },
  offlineDesc: {
    en: "Download lessons once and learn anytime without internet connection.",
    hi: "एक बार पाठ डाउनलोड करें और बिना इंटरनेट कभी भी सीखें।",
    pa: "ਇੱਕ ਵਾਰ ਪਾਠ ਡਾਊਨਲੋਡ ਕਰੋ ਅਤੇ ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਕਿਸੇ ਵੀ ਸਮੇਂ ਸਿੱਖੋ।"
  },
  liveClasses: { en: "Live Classes", hi: "लाइव कक्षाएं", pa: "ਲਾਈਵ ਕਲਾਸਾਂ" },
  liveDesc: {
    en: "Join real-time classes with teachers. Works even on slow internet with audio-only mode.",
    hi: "शिक्षकों के साथ रीयल-टाइम कक्षाओं में शामिल हों। धीमे इंटरनेट पर भी ऑडियो मोड में काम करता है।",
    pa: "ਅਧਿਆਪਕਾਂ ਨਾਲ ਰੀਅਲ-ਟਾਈਮ ਕਲਾਸਾਂ ਵਿੱਚ ਸ਼ਾਮਲ ਹੋਵੋ। ਹੌਲੀ ਇੰਟਰਨੈੱਟ 'ਤੇ ਵੀ ਆਡੀਓ ਮੋਡ ਵਿੱਚ ਕੰਮ ਕਰਦਾ ਹੈ।"
  },
  multiLanguage: { en: "Multi-Language", hi: "बहु-भाषा", pa: "ਬਹੁ-ਭਾਸ਼ਾ" },
  multiLangDesc: {
    en: "Learn in Punjabi, Hindi, or English. Switch languages anytime.",
    hi: "पंजाबी, हिंदी या अंग्रेजी में सीखें। कभी भी भाषा बदलें।",
    pa: "ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਿੱਖੋ। ਕਿਸੇ ਵੀ ਸਮੇਂ ਭਾਸ਼ਾ ਬਦਲੋ।"
  },
  // Dashboard
  dashboard: { en: "Dashboard", hi: "डैशबोर्ड", pa: "ਡੈਸ਼ਬੋਰਡ" },
  continueLearning: { en: "Continue Learning", hi: "सीखना जारी रखें", pa: "ਸਿੱਖਣਾ ਜਾਰੀ ਰੱਖੋ" },
  downloadedLessons: { en: "Downloaded Lessons", hi: "डाउनलोड किए गए पाठ", pa: "ਡਾਊਨਲੋਡ ਕੀਤੇ ਪਾਠ" },
  upcomingClasses: { en: "Upcoming Live Classes", hi: "आगामी लाइव कक्षाएं", pa: "ਆਉਣ ਵਾਲੀਆਂ ਲਾਈਵ ਕਲਾਸਾਂ" },
  progress: { en: "Progress", hi: "प्रगति", pa: "ਤਰੱਕੀ" },
  messages: { en: "Teacher Messages", hi: "शिक्षक संदेश", pa: "ਅਧਿਆਪਕ ਸੁਨੇਹੇ" },
  recommended: { en: "Recommended for You", hi: "आपके लिए अनुशंसित", pa: "ਤੁਹਾਡੇ ਲਈ ਸਿਫ਼ਾਰਸ਼ੀ" },
  // Courses
  courses: { en: "Courses", hi: "पाठ्यक्रम", pa: "ਕੋਰਸ" },
  filterBySubject: { en: "Filter by Subject", hi: "विषय द्वारा फ़िल्टर", pa: "ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਫ਼ਿਲਟਰ" },
  filterByClass: { en: "Filter by Class", hi: "कक्षा द्वारा फ़िल्टर", pa: "ਕਲਾਸ ਅਨੁਸਾਰ ਫ਼ਿਲਟਰ" },
  offlineAvailable: { en: "Available Offline", hi: "ऑफ़लाइन उपलब्ध", pa: "ਆਫ਼ਲਾਈਨ ਉਪਲਬਧ" },
  allSubjects: { en: "All Subjects", hi: "सभी विषय", pa: "ਸਾਰੇ ਵਿਸ਼ੇ" },
  mathematics: { en: "Mathematics", hi: "गणित", pa: "ਗਣਿਤ" },
  science: { en: "Science", hi: "विज्ञान", pa: "ਵਿਗਿਆਨ" },
  english: { en: "English", hi: "अंग्रेजी", pa: "ਅੰਗਰੇਜ਼ੀ" },
  hindi: { en: "Hindi", hi: "हिंदी", pa: "ਹਿੰਦੀ" },
  punjabi: { en: "Punjabi", hi: "पंजाबी", pa: "ਪੰਜਾਬੀ" },
  socialStudies: { en: "Social Studies", hi: "सामाजिक अध्ययन", pa: "ਸਮਾਜਿਕ ਅਧਿਐਨ" },
  // Lesson
  lesson: { en: "Lesson", hi: "पाठ", pa: "ਪਾਠ" },
  audioOnly: { en: "Audio Only", hi: "केवल ऑडियो", pa: "ਸਿਰਫ਼ ਆਡੀਓ" },
  lowRes: { en: "Low Quality (144p)", hi: "कम गुणवत्ता (144p)", pa: "ਘੱਟ ਕੁਆਲਿਟੀ (144p)" },
  downloadLesson: { en: "Download Lesson", hi: "पाठ डाउनलोड करें", pa: "ਪਾਠ ਡਾਊਨਲੋਡ ਕਰੋ" },
  askTeacher: { en: "Ask Teacher", hi: "शिक्षक से पूछें", pa: "ਅਧਿਆਪਕ ਨੂੰ ਪੁੱਛੋ" },
  quiz: { en: "Quiz", hi: "प्रश्नोत्तरी", pa: "ਕੁਇਜ਼" },
  // Live Class
  liveClass: { en: "Live Class", hi: "लाइव कक्षा", pa: "ਲਾਈਵ ਕਲਾਸ" },
  raiseHand: { en: "Raise Hand", hi: "हाथ उठाएं", pa: "ਹੱਥ ਚੁੱਕੋ" },
  chat: { en: "Chat", hi: "चैट", pa: "ਚੈਟ" },
  sendMessage: { en: "Send", hi: "भेजें", pa: "ਭੇਜੋ" },
  downloadRecording: { en: "Download Recording", hi: "रिकॉर्डिंग डाउनलोड", pa: "ਰਿਕਾਰਡਿੰਗ ਡਾਊਨਲੋਡ" },
  videoMode: { en: "Video Mode", hi: "वीडियो मोड", pa: "ਵੀਡੀਓ ਮੋਡ" },
  attendees: { en: "Attendees", hi: "उपस्थित", pa: "ਹਾਜ਼ਰੀ" },
  // Assignments
  assignments: { en: "Assignments", hi: "असाइनमेंट", pa: "ਅਸਾਈਨਮੈਂਟ" },
  uploadPhoto: { en: "Upload Photo", hi: "फ़ोटो अपलोड करें", pa: "ਫ਼ੋਟੋ ਅੱਪਲੋਡ ਕਰੋ" },
  submissionQueue: { en: "Offline Queue", hi: "ऑफ़लाइन कतार", pa: "ਆਫ਼ਲਾਈਨ ਕਤਾਰ" },
  submitted: { en: "Submitted", hi: "जमा किया", pa: "ਜਮ੍ਹਾ ਕੀਤਾ" },
  pending: { en: "Pending", hi: "लंबित", pa: "ਬਕਾਇਆ" },
  graded: { en: "Graded", hi: "ग्रेड किया", pa: "ਗ੍ਰੇਡ ਕੀਤਾ" },
  // Teacher
  teacherDashboard: { en: "Teacher Dashboard", hi: "शिक्षक डैशबोर्ड", pa: "ਅਧਿਆਪਕ ਡੈਸ਼ਬੋਰਡ" },
  studentProgress: { en: "Student Progress", hi: "छात्र प्रगति", pa: "ਵਿਦਿਆਰਥੀ ਤਰੱਕੀ" },
  atRiskStudents: { en: "At-Risk Students", hi: "जोखिम वाले छात्र", pa: "ਖ਼ਤਰੇ ਵਾਲੇ ਵਿਦਿਆਰਥੀ" },
  scheduleClass: { en: "Schedule Class", hi: "कक्षा शेड्यूल करें", pa: "ਕਲਾਸ ਤਹਿ ਕਰੋ" },
  uploadContent: { en: "Upload Content", hi: "सामग्री अपलोड करें", pa: "ਸਮੱਗਰੀ ਅੱਪਲੋਡ ਕਰੋ" },
  performance: { en: "Performance", hi: "प्रदर्शन", pa: "ਪ੍ਰਦਰਸ਼ਨ" },
  // Analytics
  analytics: { en: "Analytics", hi: "विश्लेषण", pa: "ਵਿਸ਼ਲੇਸ਼ਣ" },
  attendanceTrends: { en: "Attendance Trends", hi: "उपस्थिति रुझान", pa: "ਹਾਜ਼ਰੀ ਰੁਝਾਨ" },
  performanceAnalytics: { en: "Performance Analytics", hi: "प्रदर्शन विश्लेषण", pa: "ਪ੍ਰਦਰਸ਼ਨ ਵਿਸ਼ਲੇਸ਼ਣ" },
  interventions: { en: "Recommended Interventions", hi: "अनुशंसित हस्तक्षेप", pa: "ਸਿਫ਼ਾਰਸ਼ੀ ਦਖ਼ਲ" },
  // Settings
  settings: { en: "Settings", hi: "सेटिंग्स", pa: "ਸੈਟਿੰਗਾਂ" },
  language: { en: "Language", hi: "भाषा", pa: "ਭਾਸ਼ਾ" },
  dataSaver: { en: "Data Saver", hi: "डेटा सेवर", pa: "ਡੇਟਾ ਸੇਵਰ" },
  videoQuality: { en: "Video Quality", hi: "वीडियो गुणवत्ता", pa: "ਵੀਡੀਓ ਕੁਆਲਿਟੀ" },
  offlineStorage: { en: "Offline Storage", hi: "ऑफ़लाइन स्टोरेज", pa: "ਆਫ਼ਲਾਈਨ ਸਟੋਰੇਜ" },
  darkMode: { en: "Dark Mode", hi: "डार्क मोड", pa: "ਡਾਰਕ ਮੋਡ" },
  home: { en: "Home", hi: "होम", pa: "ਘਰ" },
  back: { en: "Back", hi: "वापस", pa: "ਵਾਪਸ" },
  search: { en: "Search", hi: "खोजें", pa: "ਖੋਜੋ" },
  offline: { en: "Offline", hi: "ऑफ़लाइन", pa: "ਆਫ਼ਲਾਈਨ" },
  online: { en: "Online", hi: "ऑनलाइन", pa: "ਆਨਲਾਈਨ" },
}

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    const entry = translations[key]
    if (!entry) return key
    return entry[language] || entry.en
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage must be used within LanguageProvider")
  return context
}
