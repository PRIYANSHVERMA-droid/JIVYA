"use client";

import * as React from "react";

export type LanguageCode =
  | "en"
  | "hi"
  | "bn"
  | "te"
  | "mr"
  | "ta"
  | "gu"
  | "kn"
  | "ml"
  | "pa"
  | "or"
  | "as";

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  region: string;
}

export const INDIAN_LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", region: "Global / India" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी", region: "North / Central" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা", region: "West Bengal / East" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు", region: "Andhra / Telangana" },
  { code: "mr", name: "Marathi", nativeName: "मराठी", region: "Maharashtra" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்", region: "Tamil Nadu / South" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", region: "Gujarat" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", region: "Karnataka" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം", region: "Kerala" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", region: "Punjab / North" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ", region: "Odisha" },
  { code: "as", name: "Assamese", nativeName: "অসমীয়া", region: "Assam / North East" },
];

export interface TranslationDict {
  nav_platform: string;
  nav_for_patients: string;
  nav_for_doctors: string;
  nav_hospitals: string;
  nav_security: string;
  nav_comfort_mode: string;
  nav_sign_in: string;
  nav_get_started: string;
  nav_dashboard: string;
  hero_badge: string;
  hero_title_part1: string;
  hero_title_part2: string;
  hero_description: string;
  hero_cta_primary: string;
  hero_cta_doctor: string;
  trust_abdm: string;
  trust_time_saved: string;
  trust_security: string;
  trust_cross_platform: string;
  card_core_badge: string;
  card_physician_brief: string;
  card_brief_summary: string;
  card_symptom_vector: string;
  card_confidence: string;
  card_memory: string;
  card_memory_status: string;
  card_specialty: string;
  card_specialty_val: string;
  card_voice_extraction: string;
  card_latency: string;
  demo_voice_btn: string;
  demo_voice_prompt: string;
  demo_listening: string;
  demo_extracted: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    nav_platform: "Platform",
    nav_for_patients: "For Patients",
    nav_for_doctors: "For Doctors",
    nav_hospitals: "Hospital Admin",
    nav_security: "Security & Privacy",
    nav_comfort_mode: "Comfort",
    nav_sign_in: "Sign In",
    nav_get_started: "Get Started",
    nav_dashboard: "Dashboard",
    hero_badge: "Unified Healthcare Operating System & ABDM-Ready",
    hero_title_part1: "Modern Healthcare.",
    hero_title_part2: "Connected In Real-Time.",
    hero_description:
      "From patient check-in on the JIVYYA Mobile App to live clinician queues, ABDM longitudinal health records, and hospital administration—JIVYYA unifies consultations, records, and clinical intelligence.",
    hero_cta_primary: "Get Started with JIVYYA",
    hero_cta_doctor: "For Doctors & Clinicians",
    trust_abdm: "DPDP Act 2023 & ABDM Level-2",
    trust_time_saved: "~6.5 Min Saved Per Consult",
    trust_security: "Clerk RBAC Protected",
    trust_cross_platform: "Cross-Platform Flutter & Web",
    card_core_badge: "JIVYYA CORE • CLINICAL INTELLIGENCE",
    card_physician_brief: "CLINICAL BRIEF",
    card_brief_summary: "Real-Time AI Summary",
    card_symptom_vector: "Real-Time Triage Vector",
    card_confidence: "Confidence 99.4%",
    card_memory: "Longitudinal ABDM Memory",
    card_memory_status: "Synchronized",
    card_specialty: "Smart OPD Queue Matching",
    card_specialty_val: "Cardiology / General OPD",
    card_voice_extraction: "Live Intake Stream",
    card_latency: "1.84s Latency",
    demo_voice_btn: "Try 5-Sec Voice Intake Demo",
    demo_voice_prompt: "Patient reports retrosternal chest pain with left arm radiation after exertion...",
    demo_listening: "Listening & Transcribing Narrative...",
    demo_extracted: "Clinical Vector Synthesized (Priority: Urgent)",
  },
  hi: {
    nav_platform: "प्लेटफ़ॉर्म",
    nav_for_patients: "मरीजों के लिए",
    nav_for_doctors: "डॉक्टरों के लिए",
    nav_hospitals: "अस्पताल प्रबंधन",
    nav_security: "सुरक्षा एवं गोपनीयता",
    nav_comfort_mode: "कम्फर्ट मोड",
    nav_sign_in: "साइन इन",
    nav_get_started: "शुरू करें",
    nav_dashboard: "डैशबोर्ड",
    hero_badge: "एकीकृत हेल्थकेयर ऑपरेटिंग सिस्टम एवं ABDM-सक्षम",
    hero_title_part1: "आधुनिक स्वास्थ्य सेवा।",
    hero_title_part2: "रियल-टाइम में जुड़ी हुई।",
    hero_description:
      "JIVYYA मोबाइल ऐप पर मरीज के चेक-इन से लेकर डॉक्टर की लाइव ओपीडी कतार, ABDM मेडिकल रिकॉर्ड और अस्पताल प्रबंधन तक—JIVYYA सभी सेवाओं को एक साथ जोड़ता है।",
    hero_cta_primary: "JIVYYA शुरू करें",
    hero_cta_doctor: "डॉक्टरों एवं ओपीडी के लिए",
    trust_abdm: "DPDP 2023 एवं ABDM लेवल-2",
    trust_time_saved: "~6.5 मिनट प्रति परामर्श बचत",
    trust_security: "Clerk RBAC सुरक्षित",
    trust_cross_platform: "क्रॉस-प्लेटफ़ॉर्म Flutter एवं Web",
    card_core_badge: "JIVYYA कोर • क्लिनिकल इंटेलिजेंस",
    card_physician_brief: "क्लिनिकल ब्रीफ",
    card_brief_summary: "रियल-टाइम AI सारांश",
    card_symptom_vector: "रियल-टाइम ट्रायज वेक्टर",
    card_confidence: "सटीकता 99.4%",
    card_memory: "दीर्घकालिक ABDM मेमोरी",
    card_memory_status: "सिंक्रनाइज़्ड",
    card_specialty: "स्मार्ट ओपीडी कतार मिलान",
    card_specialty_val: "कार्डियोलॉजी / जनरल ओपीडी",
    card_voice_extraction: "लाइव इनटेक स्ट्रीम",
    card_latency: "1.84s लेटेंसी",
    demo_voice_btn: "5-सेकंड वॉयस इनटेक आज़माएं",
    demo_voice_prompt: "सीने में तेज दर्द और बाएं हाथ में खिंचाव हो रहा है...",
    demo_listening: "आवाज़ रिकॉर्ड और समझी जा रही है...",
    demo_extracted: "क्लिनिकल वेक्टर तैयार (प्राथमिकता: अति आवश्यक)",
  },
  bn: {
    nav_platform: "প্ল্যাটফর্ম",
    nav_for_patients: "রোগীদের জন্য",
    nav_for_doctors: "ডাক্তারদের জন্য",
    nav_hospitals: "হাসপাতাল প্রশাসন",
    nav_security: "নিরাপত্তা ও গোপনীয়তা",
    nav_comfort_mode: "কমফোর্ট মোড",
    nav_sign_in: "সাইন ইন",
    nav_get_started: "শুরু করুন",
    nav_dashboard: "ড্যাশবোর্ড",
    hero_badge: "সমন্বিত স্বাস্থ্যসেবা অপারেটিং সিস্টেম ও ABDM",
    hero_title_part1: "আধুনিক স্বাস্থ্যসেবা।",
    hero_title_part2: "রিয়েল-টাইমে সংযুক্ত।",
    hero_description:
      "JIVYYA অ্যাপে রোগীর চেক-ইন থেকে শুরু করে চিকিৎসকের লাইভ কিউ, ABDM রেকর্ড এবং হাসপাতাল প্রশাসন—JIVYYA সবকিছু এক সূত্রে বাঁধে।",
    hero_cta_primary: "JIVYYA শুরু করুন",
    hero_cta_doctor: "ডাক্তার ও ওপিডির জন্য",
    trust_abdm: "DPDP ২০২৩ ও ABDM লেভেল-২",
    trust_time_saved: "~৬.৫ মিনিট সাশ্রয়",
    trust_security: "Clerk RBAC সুরক্ষিত",
    trust_cross_platform: "Flutter ও Web সমন্বয়",
    card_core_badge: "JIVYYA কোর • ক্লিনিক্যাল ইন্টেলিজেন্স",
    card_physician_brief: "ক্লিনিক্যাল ব্রিফ",
    card_brief_summary: "রিয়েল-টাইম AI সারাংশ",
    card_symptom_vector: "রিয়েল-টাইম ট্রায়াজ ভেক্টর",
    card_confidence: "নির্ভুলতা ৯৯.৪%",
    card_memory: "ABDM মেডিক্যাল মেমোরি",
    card_memory_status: "সিঙ্ক্রোনাইজড",
    card_specialty: "স্মার্ট ওপিডি কিউ ম্যাচিং",
    card_specialty_val: "কার্ডিওলজি / জেনারেল ওপিডি",
    card_voice_extraction: "লাইভ ইনটেক স্ট্রিম",
    card_latency: "১.৮৪ সেকেন্ড",
    demo_voice_btn: "ভয়েস ইনটেক ডেমো দেখুন",
    demo_voice_prompt: "বুকের মাঝে চাপ ও বাঁহাতে ব্যথা অনুভব হচ্ছে...",
    demo_listening: "ভয়েস প্রসেসিং চলছে...",
    demo_extracted: "ক্লিনিক্যাল ব্রিফ তৈরি (জরুরি অবস্থা)",
  },
  te: {
    nav_platform: "ప్లాట్‌ఫాం",
    nav_for_patients: "రోగులకు",
    nav_for_doctors: "వైద్యులకు",
    nav_hospitals: "హాస్పిటల్ అడ్మిన్",
    nav_security: "భద్రత & గోప్యత",
    nav_comfort_mode: "కంఫర్ట్ మోడ్",
    nav_sign_in: "సైన్ ఇన్",
    nav_get_started: "ప్రారంభించండి",
    nav_dashboard: "డ్యాష్‌బోర్డ్",
    hero_badge: "ఏకీకృత హెల్త్‌కేర్ ఆపరేటింగ్ సిస్టమ్ & ABDM",
    hero_title_part1: "ఆధునిక వైద్యసేవ.",
    hero_title_part2: "రియల్ టైమ్‌లో కనెక్ట్ చేయబడింది.",
    hero_description:
      "JIVYYA యాప్‌లో పేషెంట్ చెక్-ఇన్ నుండి డాక్టర్ లైవ్ క్యూలు, ABDM రికార్డులు మరియు హాస్పిటల్ నిర్వహణ వరకు—JIVYYA అన్నింటినీ ఏకీకృతం చేస్తుంది.",
    hero_cta_primary: "JIVYYA ప్రారంభించండి",
    hero_cta_doctor: "వైద్యులు & OPD ల కోసం",
    trust_abdm: "DPDP 2023 & ABDM లెవల్-2",
    trust_time_saved: "~6.5 నిమిషాల సమయం ఆదా",
    trust_security: "Clerk RBAC సురక్షితం",
    trust_cross_platform: "Flutter & Web ప్లాట్‌ఫారమ్",
    card_core_badge: "JIVYYA కోర్ • క్లినికల్ ఇంటెలిజెన్స్",
    card_physician_brief: "క్లినికల్ బ్రీఫ్",
    card_brief_summary: "రియల్-టైమ్ AI సారాంశం",
    card_symptom_vector: "ట్రయాజ్ వెక్టర్",
    card_confidence: "ఖచ్చితత్వం 99.4%",
    card_memory: "ABDM మెడికల్ మెమరీ",
    card_memory_status: "సింక్రొనైజ్డ్",
    card_specialty: "స్మార్ట్ OPD క్యూ మ్యాచింగ్",
    card_specialty_val: "కార్డియాలజీ / జనరల్ OPD",
    card_voice_extraction: "లైవ్ ఇన్‌టేక్ స్ట్రీమ్",
    card_latency: "1.84s వేగం",
    demo_voice_btn: "వాయిస్ ఇన్‌టేక్ ప్రయత్నించండి",
    demo_voice_prompt: "ఛాతీలో తీవ్రమైన నొప్పి మరియు ఎడమ చేతికి వ్యాపిస్తోంది...",
    demo_listening: "వాయిస్ విశ్లేషిస్తోంది...",
    demo_extracted: "క్లినికల్ బ్రీఫ్ సిద్ధం (అత్యవసరం)",
  },
  mr: {
    nav_platform: "प्लॅटफॉर्म",
    nav_for_patients: "रुग्णांसाठी",
    nav_for_doctors: "डॉक्टरांसाठी",
    nav_hospitals: "रुग्णालय प्रशासन",
    nav_security: "सुरक्षा आणि गोपनीयता",
    nav_comfort_mode: "कम्फर्ट मोड",
    nav_sign_in: "साइन इन",
    nav_get_started: "सुरू करा",
    nav_dashboard: "डॅशबोर्ड",
    hero_badge: "एकात्मिक हेल्थकेअर ऑपरेटिंग सिस्टम आणि ABDM",
    hero_title_part1: "आधुनिक आरोग्यसेवा.",
    hero_title_part2: "रिअल-टाइममध्ये जोडलेली.",
    hero_description:
      "JIVYYA ॲपवरील पेशंट चेक-इनपासून ते डॉक्टरांची थेट रांग, ABDM रेकॉर्ड आणि हॉस्पिटल ॲडमिनिस्ट्रेशनपर्यंत—JIVYYA सर्व सेवा एकाच ठिकाणी जोडते.",
    hero_cta_primary: "JIVYYA सुरू करा",
    hero_cta_doctor: "डॉक्टर आणि ओपीडीसाठी",
    trust_abdm: "DPDP २०२३ आणि ABDM लेव्हल-२",
    trust_time_saved: "~6.5 मिनिटे बचत",
    trust_security: "Clerk RBAC सुरक्षित",
    trust_cross_platform: "Flutter आणि Web प्लॅटफॉर्म",
    card_core_badge: "JIVYYA कोअर • क्लिनिकल इंटेलिजन्स",
    card_physician_brief: "क्लिनिकल ब्रीफ",
    card_brief_summary: "रिअल-टाइम AI सारांश",
    card_symptom_vector: "ट्रायज व्हेक्टर",
    card_confidence: "अचूकता 99.4%",
    card_memory: "ABDM मेडिकल मेमरी",
    card_memory_status: "सिंक्रोनाइझ्ड",
    card_specialty: "स्मार्ट ओपीडी रांग मॅचिंग",
    card_specialty_val: "कार्डिओलॉजी / जनरल ओपीडी",
    card_voice_extraction: "थेट इनटेक प्रवाह",
    card_latency: "1.84s लेटन्सी",
    demo_voice_btn: "व्हॉइस इनटेक तपासा",
    demo_voice_prompt: "छातीत तीव्र कळ आणि डाव्या हातात वेदना जाणवत आहे...",
    demo_listening: "व्हॉइस प्रक्रिया सुरू आहे...",
    demo_extracted: "क्लिनिकल अहवाल तयार (तातडीचे)",
  },
  ta: {
    nav_platform: "தளம்",
    nav_for_patients: "நோயாளிகளுக்கு",
    nav_for_doctors: "மருத்துவர்களுக்கு",
    nav_hospitals: "மருத்துவமனை நிர்வாகம்",
    nav_security: "பாதுகாப்பு & தனியுரிமை",
    nav_comfort_mode: "கம்ஃபோர்ட் பயன்முறை",
    nav_sign_in: "உள்நுழைக",
    nav_get_started: "தொடங்குக",
    nav_dashboard: "டாஷ்போர்டு",
    hero_badge: "ஒருங்கிணைந்த மருத்துவ இயக்க முறைமை & ABDM",
    hero_title_part1: "நவீன சுகாதாரம்.",
    hero_title_part2: "நிகழ்நேரத்தில் இணைக்கப்பட்டது.",
    hero_description:
      "JIVYYA செயலி வழி நோயாளி பதிவு முதல் மருத்துவர் வரிசை, ABDM பதிவுகள் மற்றும் மருத்துவமனை நிர்வாகம் வரை—JIVYYA அனைத்தையும் இணைக்கிறது.",
    hero_cta_primary: "JIVYYA-வை தொடங்குங்கள்",
    hero_cta_doctor: "மருத்துவர்கள் & OPD-களுக்கு",
    trust_abdm: "DPDP 2023 & ABDM நிலை-2",
    trust_time_saved: "~6.5 நிமிடம் மிச்சம்",
    trust_security: "Clerk RBAC பாதுகாப்பு",
    trust_cross_platform: "Flutter & Web தளம்",
    card_core_badge: "JIVYYA கோர் • கிளினிக்கல் நுண்ணறிவு",
    card_physician_brief: "கிளினிக்கல் சுருக்கம்",
    card_brief_summary: "நிகழ்நேர AI சுருக்கம்",
    card_symptom_vector: "ட்ரையേജ് வெக்டார்",
    card_confidence: "துல்லியம் 99.4%",
    card_memory: "ABDM மருத்துவ நினைவகம்",
    card_memory_status: "ஒத்திசைக்கப்பட்டது",
    card_specialty: "ஸ்மார்ட் OPD பொருத்தம்",
    card_specialty_val: "இதயவியல் / பொது OPD",
    card_voice_extraction: "நேரலை தகவல் பதிவு",
    card_latency: "1.84s வேகம்",
    demo_voice_btn: "குரல் பரிசோதனை முயற்சிக்கவும்",
    demo_voice_prompt: "நெஞ்சுப் பகுதியில் கடுமையான வலி மற்றும் இடது கையில் பரவுகிறது...",
    demo_listening: "குரல் பகுப்பாய்வு செய்யப்படுகிறது...",
    demo_extracted: "மருத்துவ சுருக்கம் தயார் (அவசரம்)",
  },
  gu: {
    nav_platform: "પ્લેટફોર્મ",
    nav_for_patients: "દર્દીઓ માટે",
    nav_for_doctors: "ડોક્ટરો માટે",
    nav_hospitals: "હોસ્પિટલ એડમિન",
    nav_security: "સુરક્ષા અને ગોપનીયતા",
    nav_comfort_mode: "કમ્ફર્ટ મોડ",
    nav_sign_in: "સાઇન ઇન",
    nav_get_started: "શરૂ કરો",
    nav_dashboard: "ડેશબોર્ડ",
    hero_badge: "યુનિફાઇડ હેલ્થકેર ઓપરેટિંગ સિસ્ટમ અને ABDM",
    hero_title_part1: "આધુનિક હેલ્થકેર.",
    hero_title_part2: "રિયલ-ટાઇમમાં જોડાયેલું.",
    hero_description:
      "JIVYYA એપ પર દર્દીના ચેક-ઇનથી લઈને ડોક્ટરની લાઇવ કતાર, ABDM રેકોર્ડ્સ અને હોસ્પિટલ વહીવટ—JIVYYA દરેક સેવાને એકસૂત્રે જોડે છે.",
    hero_cta_primary: "JIVYYA શરૂ કરો",
    hero_cta_doctor: "ડોક્ટરો અને OPD માટે",
    trust_abdm: "DPDP 2023 અને ABDM લેવલ-2",
    trust_time_saved: "~6.5 મિનિટ બચત",
    trust_security: "Clerk RBAC સુરક્ષિત",
    trust_cross_platform: "Flutter અને Web પ્લેટફોર્મ",
    card_core_badge: "JIVYYA કોર • ક્લિનિકલ ઇન્ટેલિજન્સ",
    card_physician_brief: "ક્લિનિકલ બ્રીફ",
    card_brief_summary: "રિયલ-ટાઇમ AI સારાંશ",
    card_symptom_vector: "ટ્રાયાજ વેક્ટર",
    card_confidence: "ચોકસાઈ 99.4%",
    card_memory: "ABDM મેડિકલ મેમરી",
    card_memory_status: "સિંક્રનાઇઝ્ડ",
    card_specialty: "સ્માર્ટ OPD કતાર મેચિંગ",
    card_specialty_val: "કાર્ડિયોલોજી / જનરલ OPD",
    card_voice_extraction: "લાઇવ ઇનટેક પ્રવાહ",
    card_latency: "1.84s લેટન્સી",
    demo_voice_btn: "વોઇસ ઇનટેક અજમાવો",
    demo_voice_prompt: "છાતીમાં તીવ્ર દુખાવો અને ડાબા હાથમાં ખેંચાણ થાય છે...",
    demo_listening: "વોઇસ પ્રોસેસિંગ ચાલુ છે...",
    demo_extracted: "ક્લિનિકલ વેક્ટર તૈયાર (તાત્કાલિક)",
  },
  kn: {
    nav_platform: "ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
    nav_for_patients: "ರೋಗಿಗಳಿಗೆ",
    nav_for_doctors: "ವೈದ್ಯರಿಗೆ",
    nav_hospitals: "ಆಸ್ಪತ್ರೆ ಆಡಳಿತ",
    nav_security: "ಭದ್ರತೆ & ಗೌಪ್ಯತೆ",
    nav_comfort_mode: "ಕಂಫರ್ಟ್ ಮೋಡ್",
    nav_sign_in: "ಸೈನ್ ಇನ್",
    nav_get_started: "ಪ್ರಾರಂಭಿಸಿ",
    nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    hero_badge: "ಏಕೀಕೃತ ಆರೋಗ್ಯ ಕಾರ್ಯಾಚರಣಾ ವ್ಯವಸ್ಥೆ & ABDM",
    hero_title_part1: "ಆಧುನಿಕ ಆರೋಗ್ಯ ಸೇವೆ.",
    hero_title_part2: "ರಿಯಲ್-ಟೈಮ್‌ನಲ್ಲಿ ಸಂಪರ್ಕಿಸಲಾಗಿದೆ.",
    hero_description:
      "JIVYYA ಆ್ಯಪ್‌ನಲ್ಲಿ ರೋಗಿಯ ನೋಂದಣಿಯಿಂದ ಹಿಡಿದು ವೈದ್ಯರ ಲೈವ್ ಕ್ಯೂ, ABDM ದಾಖಲೆಗಳು ಮತ್ತು ಆಸ್ಪತ್ರೆ ನಿರ್ವಹಣೆಯವರೆಗೆ—JIVYYA ಎಲ್ಲವನ್ನೂ ಸಂಯೋಜಿಸುತ್ತದೆ.",
    hero_cta_primary: "JIVYYA ಪ್ರಾರಂಭಿಸಿ",
    hero_cta_doctor: "ವೈದ್ಯರು ಮತ್ತು OPD ಗಳಿಗಾಗಿ",
    trust_abdm: "DPDP 2023 & ABDM ಹಂತ-2",
    trust_time_saved: "~6.5 ನಿಮಿಷ ಉಳಿತಾಯ",
    trust_security: "Clerk RBAC ಸುರಕ್ಷಿತ",
    trust_cross_platform: "Flutter & Web ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
    card_core_badge: "JIVYYA ಕೋರ್ • ಕ್ಲಿನಿಕಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್",
    card_physician_brief: "ಕ್ಲಿನಿಕಲ್ ಬ್ರೀಫ್",
    card_brief_summary: "ರಿಯಲ್-ಟೈಮ್ AI ಸಾರಾಂಶ",
    card_symptom_vector: "ಟ್ರಯಾಜ್ ವೆಕ್ಟರ್",
    card_confidence: "ನಿಖರತೆ 99.4%",
    card_memory: "ABDM ಮೆಡಿಕಲ್ ಮೆಮೊರಿ",
    card_memory_status: "ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಲಾಗಿದೆ",
    card_specialty: "ಸ್ಮಾರ್ಟ್ OPD ಕ್ಯೂ ಮ್ಯಾಚಿಂಗ್",
    card_specialty_val: "ಕಾರ್ಡಿಯಾಲಜಿ / ಜನರಲ್ OPD",
    card_voice_extraction: "ಲೈವ್ ಇನ್‌ಟೇಕ್ ಸ್ಟ್ರೀಮ್",
    card_latency: "1.84s ಲೇಟೆನ್ಸಿ",
    demo_voice_btn: "ಧ್ವನಿ ಇನ್‌ಟೇಕ್ ಪ್ರಯತ್ನಿಸಿ",
    demo_voice_prompt: "ಎದೆಯಲ್ಲಿ ತೀವ್ರ ನೋವು ಮತ್ತು ಎಡತೋಳಿಗೆ ಹರಡುತ್ತಿದೆ...",
    demo_listening: "ಧ್ವನಿ ವಿಶ್ಲೇಷಣೆ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...",
    demo_extracted: "ಕ್ಲಿನಿಕಲ್ ಬ್ರೀಫ್ ಸಿದ್ಧವಾಗಿದೆ (ತುರ್ತು)",
  },
  ml: {
    nav_platform: "പ്ലാറ്റ്ഫോം",
    nav_for_patients: "രോഗികൾക്കായി",
    nav_for_doctors: "ഡോക്ടർമാർക്കായി",
    nav_hospitals: "ഹോസ്പിറ്റൽ അഡ്മിൻ",
    nav_security: "സുരക്ഷ & സ്വകാര്യത",
    nav_comfort_mode: "കംഫർട്ട് മോഡ്",
    nav_sign_in: "സൈൻ ഇൻ",
    nav_get_started: "ആരംഭിക്കുക",
    nav_dashboard: "ഡാഷ്‌ബോർഡ്",
    hero_badge: "ഏകീകൃത ആരോഗ്യ സംരക്ഷണ ഓപ്പറേറ്റിംഗ് സിസ്റ്റം & ABDM",
    hero_title_part1: "ആധുനിക ആരോഗ്യ സംരക്ഷണം.",
    hero_title_part2: "തത്സമയം ബന്ധിപ്പിച്ചിരിക്കുന്നു.",
    hero_description:
      "JIVYYA ആപ്പിലെ രോഗി രജിസ്ട്രേഷൻ മുതൽ ഡോക്ടർമാരുടെ ക്യൂ, ABDM റെക്കോർഡുകൾ, ആശുപത്രി മാനേജ്മെന്റ് വരെ—JIVYYA എല്ലാം ഒരുമിപ്പിക്കുന്നു.",
    hero_cta_primary: "JIVYYA ആരംഭിക്കുക",
    hero_cta_doctor: "ഡോക്ടർമാർക്കും OPD കൾക്കും",
    trust_abdm: "DPDP 2023 & ABDM ലെവൽ-2",
    trust_time_saved: "~6.5 മിനിറ്റ് ലാഭിക്കുന്നു",
    trust_security: "Clerk RBAC സുരക്ഷിതം",
    trust_cross_platform: "Flutter & Web പ്ലാറ്റ്‌ഫോം",
    card_core_badge: "JIVYYA കോർ • ക്ലിനിക്കൽ ഇന്റലിജൻസ്",
    card_physician_brief: "ക്ലിനിക്കൽ സംഗ്രഹം",
    card_brief_summary: "തത്സമയ AI സംഗ്രഹം",
    card_symptom_vector: "ട്രയേജ് വെക്റ്റർ",
    card_confidence: "കൃത്യത 99.4%",
    card_memory: "ABDM മെഡിക്കൽ മെമ്മറി",
    card_memory_status: "സിൻക്രൊണൈസ്ഡ്",
    card_specialty: "സ്മാർട്ട് OPD ക്യൂ പൊരുത്തം",
    card_specialty_val: "കാർഡിയോളജി / ജനറൽ OPD",
    card_voice_extraction: "തത്സമയ ഇൻടേക്ക് സ്ട്രീം",
    card_latency: "1.84s വേഗത",
    demo_voice_btn: "വോയ്സ് ഇൻടേക്ക് പരീക്ഷിക്കുക",
    demo_voice_prompt: "നെഞ്ചിൽ കഠിനമായ വേദനയും ഇടതുകൈയിലേക്ക് വ്യാപിക്കുന്നു...",
    demo_listening: "ശബ്ദം വിശകലനം ചെയ്യുന്നു...",
    demo_extracted: "ക്ലിനിക്കൽ ബ്രീഫ് തയാർ (അടിയന്തിരം)",
  },
  pa: {
    nav_platform: "ਪਲੇਟਫਾਰਮ",
    nav_for_patients: "ਮਰੀਜ਼ਾਂ ਲਈ",
    nav_for_doctors: "ਡਾਕਟਰਾਂ ਲਈ",
    nav_hospitals: "ਹਸਪਤਾਲ ਪ੍ਰਸ਼ਾਸਨ",
    nav_security: "ਸੁਰੱਖਿਆ ਅਤੇ ਨਿੱਜਤਾ",
    nav_comfort_mode: "ਕੰਫਰਟ ਮੋਡ",
    nav_sign_in: "ਸਾਈਨ ਇਨ",
    nav_get_started: "ਸ਼ੁਰੂ ਕਰੋ",
    nav_dashboard: "ਡੈਸ਼ਬੋਰਡ",
    hero_badge: "ਯੂਨੀਫਾਈਡ ਹੈਲਥਕੇਅਰ ਓਪਰੇਟਿੰਗ ਸਿਸਟਮ ਅਤੇ ABDM",
    hero_title_part1: "ਆਧੁਨਿਕ ਸਿਹਤ ਸੰਭਾਲ।",
    hero_title_part2: "ਰੀਅਲ-ਟਾਈਮ ਵਿੱਚ ਜੁੜਿਆ।",
    hero_description:
      "JIVYYA ਐਪ ਤੇ ਮਰੀਜ਼ ਚੈੱਕ-ਇਨ ਤੋਂ ਲੈ ਕੇ ਡਾਕਟਰ ਦੀ ਲਾਈਵ ਕਤਾਰ, ABDM ਰਿਕਾਰਡ ਅਤੇ ਹਸਪਤਾਲ ਪ੍ਰਬੰਧਨ ਤੱਕ—JIVYYA ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਨੂੰ ਇਕੱਠਾ ਕਰਦਾ ਹੈ।",
    hero_cta_primary: "JIVYYA ਸ਼ੁਰੂ ਕਰੋ",
    hero_cta_doctor: "ਡਾਕਟਰਾਂ ਅਤੇ OPD ਲਈ",
    trust_abdm: "DPDP 2023 ਅਤੇ ABDM ਲੈਵਲ-2",
    trust_time_saved: "~6.5 ਮਿੰਟ ਦੀ ਬਚਤ",
    trust_security: "Clerk RBAC ਸੁਰੱਖਿਅਤ",
    trust_cross_platform: "Flutter ਅਤੇ Web ਪਲੇਟਫਾਰਮ",
    card_core_badge: "JIVYYA ਕੋਰ • ਕਲੀਨਿਕਲ ਇੰਟੈਲੀਜੈਂਸ",
    card_physician_brief: "ਕਲੀਨਿਕਲ ਬ੍ਰੀਫ",
    card_brief_summary: "ਰੀਅਲ-ਟਾਈਮ AI ਸਾਰਾਂਸ਼",
    card_symptom_vector: "ਟ੍ਰਾਈਜ਼ ਵੈਕਟਰ",
    card_confidence: "ਸ਼ੁੱਧਤਾ 99.4%",
    card_memory: "ABDM ਮੈਡੀਕਲ ਮੈਮੋਰੀ",
    card_memory_status: "ਸਿੰਕ੍ਰੋਨਾਈਜ਼ਡ",
    card_specialty: "ਸਮਾਰਟ OPD ਕਤਾਰ ਮੈਚਿੰਗ",
    card_specialty_val: "ਕਾਰਡੀਓਲੋਜੀ / ਜਨਰਲ OPD",
    card_voice_extraction: "ਲਾਈਵ ਇਨਟੇਕ ਸਟ੍ਰੀਮ",
    card_latency: "1.84s ਲੈਟੈਂਸੀ",
    demo_voice_btn: "ਵੌਇਸ ਇਨਟੇਕ ਅਜ਼ਮਾਓ",
    demo_voice_prompt: "ਛਾਤੀ ਵਿੱਚ ਤੇਜ਼ ਦਰਦ ਅਤੇ ਖੱਬੀ ਬਾਂਹ ਵਿੱਚ ਖਿਚਾਅ...",
    demo_listening: "ਆਵਾਜ਼ ਦੀ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਹੈ...",
    demo_extracted: "ਕਲੀਨਿਕਲ ਰਿਪੋਰਟ ਤਿਆਰ (ਜ਼ਰੂਰੀ)",
  },
  or: {
    nav_platform: "ପ୍ଲାଟଫର୍ମ",
    nav_for_patients: "ରୋଗୀଙ୍କ ପାଇଁ",
    nav_for_doctors: "ଡାକ୍ତରଙ୍କ ପାଇଁ",
    nav_hospitals: "ଡାକ୍ତରଖାନା ପ୍ରଶାସନ",
    nav_security: "ସୁରକ୍ଷା ଏବଂ ଗୋପନୀୟତା",
    nav_comfort_mode: "କମ୍ଫର୍ଟ ମୋଡ୍",
    nav_sign_in: "ସାଇନ୍ ଇନ୍",
    nav_get_started: "ଆରମ୍ଭ କରନ୍ତୁ",
    nav_dashboard: "ଡ୍ୟାସବୋର୍ଡ",
    hero_badge: "ୟୁନିଫାଏଡ୍ ହେଲଥକେୟାର୍ ଅପରେଟିଂ ସିଷ୍ଟମ୍ ଏବଂ ABDM",
    hero_title_part1: "ଆଧୁନିକ ସ୍ୱାସ୍ଥ୍ୟସେବା।",
    hero_title_part2: "ରିଅଲ୍-ଟାଇମରେ ସଂଯୁକ୍ତ।",
    hero_description:
      "JIVYYA ଆପ୍‌ରେ ରୋଗୀ ଯାଞ୍ଚଠାରୁ ଆରମ୍ଭ କରି ଡାକ୍ତରଙ୍କ ଲାଇଭ୍ ଧାଡ଼ି, ABDM ରେକର୍ଡ ଏବଂ ଡାକ୍ତରଖାନା ପରିଚାଳନା ପର୍ଯ୍ୟନ୍ତ—JIVYYA ସବୁକିଛିକୁ ଏକତ୍ର କରେ।",
    hero_cta_primary: "JIVYYA ଆରମ୍ଭ କରନ୍ତୁ",
    hero_cta_doctor: "ଡାକ୍ତର ଏବଂ OPD ପାଇଁ",
    trust_abdm: "DPDP 2023 ଏବଂ ABDM ସ୍ତର-୨",
    trust_time_saved: "~୬.୫ ମିନିଟ୍ ସମୟ ବଞ୍ଚାଏ",
    trust_security: "Clerk RBAC ସୁରକ୍ଷିତ",
    trust_cross_platform: "Flutter ଏବଂ Web ପ୍ଲାଟଫର୍ମ",
    card_core_badge: "JIVYYA କୋର • କ୍ଲିନିକାଲ୍ ଇଣ୍ଟେଲିଜେନ୍ସ",
    card_physician_brief: "କ୍ଲିନିକାଲ୍ ବ୍ରିଫ୍",
    card_brief_summary: "ରିଅଲ୍-ଟାଇମ୍ AI ସାରାଂଶ",
    card_symptom_vector: "ଟ୍ରାଇଏଜ୍ ଭେକ୍ଟର",
    card_confidence: "ସଠିକତା ୯୯.୪%",
    card_memory: "ABDM ମେଡିକାଲ୍ ମେମୋରୀ",
    card_memory_status: "ସିଙ୍କ୍ରୋନାଇଜ୍ଡ",
    card_specialty: "ସ୍ମାର୍ଟ OPD ଧାଡ଼ି ମେଳକ",
    card_specialty_val: "କାର୍ଡିଓଲୋଜି / ଜେନେରାଲ୍ OPD",
    card_voice_extraction: "ଲାଇଭ୍ ଇନଟେକ୍ ଷ୍ଟ୍ରିମ୍",
    card_latency: "୧.୮୪s ଲେଟେନ୍ସି",
    demo_voice_btn: "ଭଏସ୍ ଇନଟେକ୍ ଚେଷ୍ଟା କରନ୍ତୁ",
    demo_voice_prompt: "ଛାତିରେ ପ୍ରବଳ ଯନ୍ତ୍ରଣା ଏବଂ ବାମ ହାତକୁ ଯାଉଛି...",
    demo_listening: "ଭଏସ୍ ପ୍ରକ୍ରିୟାକରଣ ଚାଲିଛି...",
    demo_extracted: "କ୍ଲିନିକାଲ୍ ବ୍ରିଫ୍ ପ୍ରସ୍ତୁତ (ଜରୁରୀ)",
  },
  as: {
    nav_platform: "প্লেটফৰ্ম",
    nav_for_patients: "ৰোগীসকলৰ বাবে",
    nav_for_doctors: "চিকিৎসকসকলৰ বাবে",
    nav_hospitals: "হাস্পতাল প্ৰশাসন",
    nav_security: "সুৰক্ষা আৰু গোপনীয়তা",
    nav_comfort_mode: "কমফৰ্ট মোড",
    nav_sign_in: "ছাইন ইন",
    nav_get_started: "আৰম্ভ কৰক",
    nav_dashboard: "ডেশ্ববৰ্ড",
    hero_badge: "একত্ৰিত স্বাস্থ্যসেৱা অপাৰেটিং চিষ্টেম আৰু ABDM",
    hero_title_part1: "আধুনিক স্বাস্থ্যসেৱা।",
    hero_title_part2: "ৰিয়েল-টাইমত সংযুক্ত।",
    hero_description:
      "JIVYYA এপত ৰোগী পঞ্জীয়নৰ পৰা চিকিৎসকৰ লাইভ শাৰী, ABDM ৰেকৰ্ড আৰু হাস্পতাল ব্যৱস্থাপনা পর্যন্ত—JIVYYA সকলো সেৱাক একত্ৰিত কৰে।",
    hero_cta_primary: "JIVYYA আৰম্ভ কৰক",
    hero_cta_doctor: "চিকিৎসক আৰু OPD ৰ বাবে",
    trust_abdm: "DPDP ২০২৩ আৰু ABDM স্তৰ-২",
    trust_time_saved: "~৬.৫ মিনিট ৰাহি",
    trust_security: "Clerk RBAC সুৰক্ষিত",
    trust_cross_platform: "Flutter আৰু Web প্লেটফৰ্ম",
    card_core_badge: "JIVYYA কোৰ • ক্লিনিকেল ইন্টেলিজেন্স",
    card_physician_brief: "ক্লিনিকেল ব্ৰিফ",
    card_brief_summary: "ৰিয়েল-টাইম AI সাৰাংশ",
    card_symptom_vector: "ট্ৰায়াজ ভেক্টৰ",
    card_confidence: "নিৰ্ভুলতা ৯৯.৪%",
    card_memory: "ABDM চিকিৎসা স্মৃতি",
    card_memory_status: "সংযোজিত",
    card_specialty: "স্মাৰ্ট OPD শাৰী মিল",
    card_specialty_val: "কাৰ্ডিঅ'লজী / জেনেৰেল OPD",
    card_voice_extraction: "লাইভ ইনটেক প্ৰৱাহ",
    card_latency: "১.৮৪s লেটেন্সি",
    demo_voice_btn: "ভইচ ইনটেক পৰীক্ষা কৰক",
    demo_voice_prompt: "বুকুত তীব্ৰ বিষ আৰু বাওঁহাতে বিয়পিছে...",
    demo_listening: "ভইচ প্ৰচেছিং চলি আছে...",
    demo_extracted: "ক্লিনিকেল ব্ৰিফ প্ৰস্তুত (জৰুৰী)",
  },
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  comfortMode: boolean;
  setComfortMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  t: (key: keyof TranslationDict) => string;
  currentLangOption: LanguageOption;
}

const LanguageContext = React.createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<LanguageCode>("en");
  const [comfortMode, setComfortMode] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedLang = localStorage.getItem("jivyya_lang") as LanguageCode | null;
      if (storedLang && TRANSLATIONS[storedLang]) {
        setLanguageState(storedLang);
      }
      const storedComfort = localStorage.getItem("jivyya_comfort");
      if (storedComfort === "true") {
        setComfortMode(true);
      }
    } catch (e) {}
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("jivyya_lang", lang);
    } catch (e) {}
  };

  const handleSetComfortMode = (val: boolean | ((prev: boolean) => boolean)) => {
    setComfortMode((prev) => {
      const next = typeof val === "function" ? val(prev) : val;
      try {
        localStorage.setItem("jivyya_comfort", String(next));
      } catch (e) {}
      return next;
    });
  };

  const t = (key: keyof TranslationDict): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || "";
  };

  const currentLangOption =
    INDIAN_LANGUAGES.find((l) => l.code === language) || INDIAN_LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        comfortMode,
        setComfortMode: handleSetComfortMode,
        t,
        currentLangOption,
      }}
    >
      <div className={comfortMode ? "comfort-theme transition-colors duration-300" : "transition-colors duration-300"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
