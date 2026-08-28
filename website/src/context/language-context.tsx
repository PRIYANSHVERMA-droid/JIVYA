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
  nav_how_it_works: string;
  nav_for_patients: string;
  nav_for_doctors: string;
  nav_clinical_ai: string;
  nav_abdm: string;
  nav_comfort_mode: string;
  nav_sign_in: string;
  nav_dashboard: string;
  hero_badge: string;
  hero_title_part1: string;
  hero_title_part2: string;
  hero_subtitle: string;
  hero_description: string;
  hero_cta_primary: string;
  hero_cta_doctor: string;
  trust_abdm: string;
  trust_time_saved: string;
  trust_verified_ai: string;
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
    nav_how_it_works: "How It Works",
    nav_for_patients: "For Patients",
    nav_for_doctors: "For Doctors",
    nav_clinical_ai: "Clinical Intelligence",
    nav_abdm: "ABDM Standards",
    nav_comfort_mode: "Comfort",
    nav_sign_in: "Sign In",
    nav_dashboard: "Dashboard",
    hero_badge: "AI-Native Healthcare Intake & Clinical Briefing",
    hero_title_part1: "Healthcare should",
    hero_title_part2: "listen first.",
    hero_subtitle: "Intelligent Healthcare, Reimagined.",
    hero_description:
      "Tell your health story naturally. JIVYA transforms your narrative into structured clinical intelligence, digitizes previous reports, and delivers a concise 10-second case brief to the right physician before consultation.",
    hero_cta_primary: "Start Your JIVYA Journey",
    hero_cta_doctor: "I'm a Doctor",
    trust_abdm: "ABDM Level-2 Compliant",
    trust_time_saved: "~6.5 Min Saved Per Consult",
    trust_verified_ai: "Doctor Verified AI",
    card_core_badge: "JIVYA CORE • CLINICAL AI",
    card_physician_brief: "PHYSICIAN BRIEF",
    card_brief_summary: "10-Sec AI Summary",
    card_symptom_vector: "Symptom Vector",
    card_confidence: "Confidence 99.4%",
    card_memory: "Longitudinal Memory",
    card_memory_status: "Synchronized",
    card_specialty: "Specialty Matching",
    card_specialty_val: "Cardiology OPD",
    card_voice_extraction: "Voice-to-Clinical Extraction",
    card_latency: "1.84s Latency",
    demo_voice_btn: "Try 5-Sec Voice Intake",
    demo_voice_prompt: "Sharp retrosternal chest pain with left arm radiation after exertion...",
    demo_listening: "Listening & Transcribing Narrative...",
    demo_extracted: "Clinical Vector Synthesized (ACS Priority: Urgent)",
  },
  hi: {
    nav_how_it_works: "यह कैसे काम करता है",
    nav_for_patients: "मरीजों के लिए",
    nav_for_doctors: "डॉक्टरों के लिए",
    nav_clinical_ai: "क्लिनिकल इंटेलिजेंस",
    nav_abdm: "ABDM मानक",
    nav_comfort_mode: "कम्फर्ट मोड",
    nav_sign_in: "साइन इन",
    nav_dashboard: "डैशबोर्ड",
    hero_badge: "एआई-संचालित स्वास्थ्य इनटेक एवं क्लिनिकल ब्रीफिंग",
    hero_title_part1: "स्वास्थ्य सेवा को",
    hero_title_part2: "पहले सुनना चाहिए।",
    hero_subtitle: "स्मार्ट स्वास्थ्य सेवा, नए रूप में।",
    hero_description:
      "अपनी स्वास्थ्य समस्या को अपनी भाषा में बताएं। JIVYA आपके विवरण को संरचित क्लिनिकल इंटेलिजेंस में बदलकर डॉक्टर को परामर्श से पहले 10-सेकंड का केस ब्रीफ प्रदान करता है।",
    hero_cta_primary: "अपनी JIVYA यात्रा शुरू करें",
    hero_cta_doctor: "मैं एक डॉक्टर हूँ",
    trust_abdm: "ABDM लेवल-2 अनुपालित",
    trust_time_saved: "~6.5 मिनट प्रति परामर्श बचत",
    trust_verified_ai: "डॉक्टर द्वारा सत्यापित AI",
    card_core_badge: "JIVYA कोर • क्लिनिकल AI",
    card_physician_brief: "चिकित्सक सारांश",
    card_brief_summary: "10-सेकंड AI ब्रीफ",
    card_symptom_vector: "लक्षण वेक्टर",
    card_confidence: "सटीकता 99.4%",
    card_memory: "दीर्घकालिक मेडिकल मेमोरी",
    card_memory_status: "सिंक्रनाइज़्ड",
    card_specialty: "विशेषज्ञ मिलान",
    card_specialty_val: "कार्डियोलॉजी ओपीडी",
    card_voice_extraction: "आवाज से क्लिनिकल निष्कर्षण",
    card_latency: "1.84s लेटेंसी",
    demo_voice_btn: "5-सेकंड वॉयस इनटेक आज़माएं",
    demo_voice_prompt: "सीने में तेज दर्द और बाएं हाथ में खिंचाव हो रहा है...",
    demo_listening: "आवाज़ रिकॉर्ड और समझी जा रही है...",
    demo_extracted: "क्लिनिकल वेक्टर तैयार (हृदय रोग प्राथमिकता: अति आवश्यक)",
  },
  bn: {
    nav_how_it_works: "এটি কীভাবে কাজ করে",
    nav_for_patients: "রোগীদের জন্য",
    nav_for_doctors: "ডাক্তারদের জন্য",
    nav_clinical_ai: "ক্লিনিক্যাল ইন্টেলিজেন্স",
    nav_abdm: "ABDM স্ট্যান্ডার্ড",
    nav_comfort_mode: "কমফোর্ট মোড",
    nav_sign_in: "সাইন ইন",
    nav_dashboard: "ড্যাশবোর্ড",
    hero_badge: "এআই-চালিত স্বাস্থ্যসেবা ইনটেক ও ব্রিফিং",
    hero_title_part1: "স্বাস্থ্যসেবার উচিত",
    hero_title_part2: "প্রথমে শোনা।",
    hero_subtitle: "বুদ্ধিমান স্বাস্থ্যসেবা, নতুন আঙ্গিকে।",
    hero_description:
      "আপনার স্বাস্থ্য সমস্যার বিবরণ সহজভাবে বলুন। JIVYA আপনার বিবরণকে সংগঠিত ক্লিনিক্যাল তথ্যে রূপান্তর করে ডাক্তারের কাছে ১০ সেকেন্ডের কেস ব্রিফ পৌঁছে দেয়।",
    hero_cta_primary: "আপনার JIVYA যাত্রা শুরু করুন",
    hero_cta_doctor: "আমি একজন ডাক্তার",
    trust_abdm: "ABDM লেভেল-২ অনুসারী",
    trust_time_saved: "~৬.৫ মিনিট পরামর্শ প্রতি সাশ্রয়",
    trust_verified_ai: "ডাক্তার দ্বারা যাচাইকৃত AI",
    card_core_badge: "JIVYA কোর • ক্লিনিক্যাল AI",
    card_physician_brief: "চিকিৎসক ব্রিফ",
    card_brief_summary: "১০-সেকেন্ড AI সারাংশ",
    card_symptom_vector: "উপসর্গ ভেক্টর",
    card_confidence: "নির্ভুলতা ৯৯.৪%",
    card_memory: "দীর্ঘমেয়াদী মেডিকেল মেমোরি",
    card_memory_status: "সিঙ্ক্রোনাইজড",
    card_specialty: "স্পেশালিস্ট ম্যাচিং",
    card_specialty_val: "কার্ডিওলজি ওপিডি",
    card_voice_extraction: "ভয়েস-টু-ক্লিনিক্যাল এক্সট্র্যাকশন",
    card_latency: "১.৮৪ সেকেন্ড লেটেন্সি",
    demo_voice_btn: "ভয়েস ইনটেক ডেমো দেখুন",
    demo_voice_prompt: "বুকের মাঝে চাপ ও বাঁহাতে ব্যথা অনুভব হচ্ছে...",
    demo_listening: "ভয়েস প্রসেসিং চলছে...",
    demo_extracted: "ক্লিনিক্যাল ব্রিফ তৈরি (কার্ডিয়াক অগ্রাধিকার: জরুরি)",
  },
  te: {
    nav_how_it_works: "ఇది ఎలా పనిచేస్తుంది",
    nav_for_patients: "రోగులకు",
    nav_for_doctors: "వైద్యులకు",
    nav_clinical_ai: "క్లినికల్ ఇంటెలిజెన్స్",
    nav_abdm: "ABDM ప్రమాణాలు",
    nav_comfort_mode: "కంఫర్ట్ మోడ్",
    nav_sign_in: "సైన్ ఇన్",
    nav_dashboard: "డ్యాష్‌బోర్డ్",
    hero_badge: "AI-ఆధారిత హెల్త్‌కేర్ ఇన్‌టేక్ & క్లినికల్ బ్రీఫింగ్",
    hero_title_part1: "వైద్యసేవ మొదట",
    hero_title_part2: "వినాలి.",
    hero_subtitle: "స్మార్ట్ హెల్త్‌కేర్, సరికొత్త రూపంలో.",
    hero_description:
      "మీ ఆరోగ్య సమస్యను సహజంగా చెప్పండి. JIVYA మీ మాటలను క్లినికల్ సమాచారంగా మార్చి డాక్టర్ సంప్రదింపుకు ముందే 10-సెకన్ల కేసు సారాంశాన్ని అందిస్తుంది.",
    hero_cta_primary: "మీ JIVYA ప్రయాణం ప్రారంభించండి",
    hero_cta_doctor: "నేను డాక్టర్",
    trust_abdm: "ABDM లెవల్-2 ప్రమాణీకరణ",
    trust_time_saved: "~6.5 నిమిషాల సమయం ఆదా",
    trust_verified_ai: "వైద్యులు ధృవీకరించిన AI",
    card_core_badge: "JIVYA కోర్ • క్లినికల్ AI",
    card_physician_brief: "వైద్యుల సారాంశం",
    card_brief_summary: "10-సెకన్ల AI సారాంశం",
    card_symptom_vector: "సింప్టమ్ వెక్టర్",
    card_confidence: "ఖచ్చితత్వం 99.4%",
    card_memory: "మెడికల్ మెమరీ",
    card_memory_status: "సింక్రొనైజ్డ్",
    card_specialty: "స్పెషాలిటీ మ్యాచింగ్",
    card_specialty_val: "కార్డియాలజీ OPD",
    card_voice_extraction: "వాయిస్-టు-క్లినికల్ ఎక్స్‌ట్రాక్షన్",
    card_latency: "1.84s వేగం",
    demo_voice_btn: "వాయిస్ ఇన్‌టేక్ ప్రయత్నించండి",
    demo_voice_prompt: "ఛాతీలో తీవ్రమైన నొప్పి మరియు ఎడమ చేతికి వ్యాపిస్తోంది...",
    demo_listening: "వాయిస్ విశ్లేషిస్తోంది...",
    demo_extracted: "క్లినికల్ బ్రీఫ్ సిద్ధం (కార్డియాక్ ప్రాధాన్యత: అత్యవసరం)",
  },
  mr: {
    nav_how_it_works: "हे कसे कार्य करते",
    nav_for_patients: "रुग्णांसाठी",
    nav_for_doctors: "डॉक्टरांसाठी",
    nav_clinical_ai: "क्लिनिकल इंटेलिजन्स",
    nav_abdm: "ABDM मानके",
    nav_comfort_mode: "कम्फर्ट मोड",
    nav_sign_in: "साइन इन",
    nav_dashboard: "डॅशबोर्ड",
    hero_badge: "एआय-सक्षम हेल्थकेअर इनटेक आणि क्लिनिकल ब्रीफिंग",
    hero_title_part1: "आरोग्य सेवेने आधी",
    hero_title_part2: "ऐकले पाहिजे.",
    hero_subtitle: "स्मार्ट आरोग्यसेवा, नव्या रूपात.",
    hero_description:
      "तुमची आरोग्य समस्या आपल्या भाषेत सांगा. JIVYA तुमच्या संभाषणाचे क्लिनिकल माहितीत रूपांतर करून डॉक्टरांना 10-सेकंदांचा केस ब्रीफ प्रदान करते.",
    hero_cta_primary: "तुमचा JIVYA प्रवास सुरू करा",
    hero_cta_doctor: "मी डॉक्टर आहे",
    trust_abdm: "ABDM लेव्हल-2 प्रमाणित",
    trust_time_saved: "~6.5 मिनिटे प्रति सल्ला बचत",
    trust_verified_ai: "डॉक्टरांद्वारे सत्यापित AI",
    card_core_badge: "JIVYA कोअर • क्लिनिकल AI",
    card_physician_brief: "डॉक्टर ब्रीफ",
    card_brief_summary: "10-सेकंद AI सारांश",
    card_symptom_vector: "लक्षण व्हेक्टर",
    card_confidence: "अचूकता 99.4%",
    card_memory: "दीर्घकालीन मेडिकल मेमरी",
    card_memory_status: "सिंक्रोनाइझ्ड",
    card_specialty: "तज्ज्ञ मॅचिंग",
    card_specialty_val: "कार्डिओलॉजी ओपीडी",
    card_voice_extraction: "व्हॉइस-टू-क्लिनिकल निष्कर्षण",
    card_latency: "1.84s लेटन्सी",
    demo_voice_btn: "व्हॉइस इनटेक तपासा",
    demo_voice_prompt: "छातीत तीव्र कळ आणि डाव्या हातात वेदना जाणवत आहे...",
    demo_listening: "व्हॉइस प्रक्रिया सुरू आहे...",
    demo_extracted: "क्लिनिकल अहवाल तयार (कार्डियाक प्राधान्य: तातडीचे)",
  },
  ta: {
    nav_how_it_works: "எவ்வாறு செயல்படுகிறது",
    nav_for_patients: "நோயாளிகளுக்கு",
    nav_for_doctors: "மருத்துவர்களுக்கு",
    nav_clinical_ai: "மருத்துவ நுண்ணறிவு",
    nav_abdm: "ABDM தரநிலைகள்",
    nav_comfort_mode: "கம்ஃபோர்ட் பயன்முறை",
    nav_sign_in: "உள்நுழைக",
    nav_dashboard: "டாஷ்போர்டு",
    hero_badge: "AI-இயங்கும் மருத்துவ உட்கொள்ளல் & சுருக்கம்",
    hero_title_part1: "சுகாதாரம் முதலில்",
    hero_title_part2: "செவிசாய்க்க வேண்டும்.",
    hero_subtitle: "அறிவார்ந்த சுகாதாரம், புதிய வடிவில்.",
    hero_description:
      "உங்கள் உடல்நலப் பிரச்சனையை இயல்பாகக் கூறுங்கள். JIVYA அதை ஒழுங்கமைக்கப்பட்ட மருத்துவ நுண்ணறிவாக மாற்றி மருத்துவருக்கு 10 வினாடி சுருக்கத்தை வழங்குகிறது.",
    hero_cta_primary: "உங்கள் JIVYA பயணத்தைத் தொடங்குங்கள்",
    hero_cta_doctor: "நான் ஒரு மருத்துவர்",
    trust_abdm: "ABDM நிலை-2 இணக்கமானது",
    trust_time_saved: "~6.5 நிமிடம் மிச்சம்",
    trust_verified_ai: "மருத்துவர் சரிபார்த்த AI",
    card_core_badge: "JIVYA கோர் • கிளினிக்கல் AI",
    card_physician_brief: "மருத்துவர் சுருக்கம்",
    card_brief_summary: "10 வினாடி AI சுருக்கம்",
    card_symptom_vector: "அறிகுறி வெக்டார்",
    card_confidence: "துல்லியம் 99.4%",
    card_memory: "மருத்துவ நினைவகம்",
    card_memory_status: "ஒத்திசைக்கப்பட்டது",
    card_specialty: "சிறப்பு பிரிவு பொருத்தம்",
    card_specialty_val: "இதயவியல் OPD",
    card_voice_extraction: "குரல்-வழி மருத்துவ பகுப்பாய்வு",
    card_latency: "1.84s வேகம்",
    demo_voice_btn: "குரல் பரிசோதனை முயற்சிக்கவும்",
    demo_voice_prompt: "நெஞ்சுப் பகுதியில் கடுமையான வலி மற்றும் இடது கையில் பரவுகிறது...",
    demo_listening: "குரல் பகுப்பாய்வு செய்யப்படுகிறது...",
    demo_extracted: "மருத்துவ சுருக்கம் தயார் (இதய முன்னுரிமை: அவசரம்)",
  },
  gu: {
    nav_how_it_works: "કેવી રીતે કામ કરે છે",
    nav_for_patients: "દર્દીઓ માટે",
    nav_for_doctors: "ડોક્ટરો માટે",
    nav_clinical_ai: "ક્લિનિકલ ઇન્ટેલિજન્સ",
    nav_abdm: "ABDM ધોરણો",
    nav_comfort_mode: "કમ્ફર્ટ મોડ",
    nav_sign_in: "સાઇન ઇન",
    nav_dashboard: "ડેશબોર્ડ",
    hero_badge: "AI-સંચાલિત હેલ્થકેર ઇનટેક અને ક્લિનિકલ બ્રીફિંગ",
    hero_title_part1: "હેલ્થકેરે પહેલા",
    hero_title_part2: "સાંભળવું જોઈએ.",
    hero_subtitle: "સ્માર્ટ હેલ્થકેર, નવા અંદાજમાં.",
    hero_description:
      "તમારી તકલીફ પોતાની ભાષામાં જણાવો. JIVYA તમારી વિગતોનું વિશ્લેષણ કરીને ડોક્ટરને કન્સલ્ટેશન પહેલાં 10-સેકન્ડનો કેસ બ્રીફ પહોંચાડે છે.",
    hero_cta_primary: "તમારી JIVYA યાત્રા શરૂ કરો",
    hero_cta_doctor: "હું એક ડોક્ટર છું",
    trust_abdm: "ABDM લેવલ-2 માન્ય",
    trust_time_saved: "~6.5 મિનિટ બચત",
    trust_verified_ai: "ડોક્ટર દ્વારા ચકાસાયેલ AI",
    card_core_badge: "JIVYA કોર • ક્લિનિકલ AI",
    card_physician_brief: "ડોક્ટર સમરી",
    card_brief_summary: "10-સેકન્ડ AI સારાંશ",
    card_symptom_vector: "લક્ષણ વેક્ટર",
    card_confidence: "ચોકસાઈ 99.4%",
    card_memory: "મેડિકલ મેમરી",
    card_memory_status: "સિંક્રનાઇઝ્ડ",
    card_specialty: "સ્પેશિયાલિટી મેચિંગ",
    card_specialty_val: "કાર્ડિયોલોજી OPD",
    card_voice_extraction: "વોઇસ-ટુ-ક્લિનિકલ એક્સટ્રેક્શન",
    card_latency: "1.84s લેટન્સી",
    demo_voice_btn: "વોઇસ ઇનટેક અજમાવો",
    demo_voice_prompt: "છાતીમાં તીવ્ર દુખાવો અને ડાબા હાથમાં ખેંચાણ થાય છે...",
    demo_listening: "વોઇસ પ્રોસેસિંગ ચાલુ છે...",
    demo_extracted: "ક્લિનિકલ વેક્ટર તૈયાર (હૃદય અગ્રતા: તાત્કાલિક)",
  },
  kn: {
    nav_how_it_works: "ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ",
    nav_for_patients: "ರೋಗಿಗಳಿಗೆ",
    nav_for_doctors: "ವೈದ್ಯರಿಗೆ",
    nav_clinical_ai: "ಕ್ಲಿನಿಕಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್",
    nav_abdm: "ABDM ಮಾನದಂಡಗಳು",
    nav_comfort_mode: "ಕಂಫರ್ಟ್ ಮೋಡ್",
    nav_sign_in: "ಸೈನ್ ಇನ್",
    nav_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    hero_badge: "AI-ಚಾಲಿತ ಹೆಲ್ತ್‌ಕೇರ್ ಇನ್‌ಟೇಕ್ & ಕ್ಲಿನಿಕಲ್ ಬ್ರೀಫಿಂಗ್",
    hero_title_part1: "ಆರೋಗ್ಯ ಸೇವೆಯು ಮೊದಲು",
    hero_title_part2: "ಆಲಿಸಬೇಕು.",
    hero_subtitle: "ಬುದ್ಧಿವಂತ ಆರೋಗ್ಯ ಸೇವೆ, ಹೊಸ ರೂಪದಲ್ಲಿ.",
    hero_description:
      "ನಿಮ್ಮ ಆರೋಗ್ಯ ತೊಂದರೆಯನ್ನು ಸರಳವಾಗಿ ತಿಳಿಸಿ. JIVYA ನಿಮ್ಮ ವಿವರಗಳನ್ನು ವೈದ್ಯಕೀಯ ಮಾಹಿತಿಯಾಗಿ ಪರಿವರ್ತಿಸಿ ವೈದ್ಯರಿಗೆ 10-ಸೆಕೆಂಡ್ ಕೇಸ್ ಸಾರಾಂಶವನ್ನು ನೀಡುತ್ತದೆ.",
    hero_cta_primary: "ನಿಮ್ಮ JIVYA ಪ್ರಯಾಣ ಪ್ರಾರಂಭಿಸಿ",
    hero_cta_doctor: "ನಾನು ವೈದ್ಯ",
    trust_abdm: "ABDM ಹಂತ-2 ಅನುಸರಣೆ",
    trust_time_saved: "~6.5 ನಿಮಿಷ ಉಳಿತಾಯ",
    trust_verified_ai: "ವೈದ್ಯರಿಂದ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟ AI",
    card_core_badge: "JIVYA ಕೋರ್ • ಕ್ಲಿನಿಕಲ್ AI",
    card_physician_brief: "ವೈದ್ಯರ ಸಾರಾಂಶ",
    card_brief_summary: "10-ಸೆಕೆಂಡ್ AI ಬ್ರೀಫ್",
    card_symptom_vector: "ರೋಗಲಕ್ಷಣ ವೆಕ್ಟರ್",
    card_confidence: "ನಿಖರತೆ 99.4%",
    card_memory: "ಮೆಡಿಕಲ್ ಮೆಮೊರಿ",
    card_memory_status: "ಸಿಂಕ್ರೊನೈಸ್ ಮಾಡಲಾಗಿದೆ",
    card_specialty: "ವಿಶೇಷಜ್ಞ ಹೊಂದಾಣಿಕೆ",
    card_specialty_val: "ಕಾರ್ಡಿಯಾಲಜಿ OPD",
    card_voice_extraction: "ಧ್ವನಿ-ಇಂದ-ಕ್ಲಿನಿಕಲ್ ವಿಶ್ಲೇಷಣೆ",
    card_latency: "1.84s ಲೇಟೆನ್ಸಿ",
    demo_voice_btn: "ಧ್ವನಿ ಇನ್‌ಟೇಕ್ ಪ್ರಯತ್ನಿಸಿ",
    demo_voice_prompt: "ಎದೆಯಲ್ಲಿ ತೀವ್ರ ನೋವು ಮತ್ತು ಎಡತೋಳಿಗೆ ಹರಡುತ್ತಿದೆ...",
    demo_listening: "ಧ್ವನಿ ವಿಶ್ಲೇಷಣೆ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...",
    demo_extracted: "ಕ್ಲಿನಿಕಲ್ ಬ್ರೀಫ್ ಸಿದ್ಧವಾಗಿದೆ (ಹೃದ್ರೋಗ ಆದ್ಯತೆ: ತುರ್ತು)",
  },
  ml: {
    nav_how_it_works: "എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    nav_for_patients: "രോഗികൾക്കായി",
    nav_for_doctors: "ഡോക്ടർമാർക്കായി",
    nav_clinical_ai: "ക്ലിനിക്കൽ ഇന്റലിജൻസ്",
    nav_abdm: "ABDM മാനദണ്ഡങ്ങൾ",
    nav_comfort_mode: "കംഫർട്ട് മോഡ്",
    nav_sign_in: "സൈൻ ഇൻ",
    nav_dashboard: "ഡാഷ്‌ബോർഡ്",
    hero_badge: "AI-അധിഷ്ഠിത ആരോഗ്യ വിവര ശേഖരണവും ബ്രീഫിംഗും",
    hero_title_part1: "ആരോഗ്യ സംരക്ഷണം ആദ്യം",
    hero_title_part2: "കേൾക്കണം.",
    hero_subtitle: "സ്മാർട്ട് ഹെൽത്ത്കെയർ, പുത്തൻ രൂപത്തിൽ.",
    hero_description:
      "നിങ്ങളുടെ ആരോഗ്യ പ്രശ്നങ്ങൾ വ്യക്തമായി പറയുക. JIVYA നിങ്ങളുടെ വിവരങ്ങൾ വിശകലനം ചെയ്ത് ഡോക്ടർക്ക് 10 സെക്കൻഡിനുള്ളിൽ സംഗ്രഹം നൽകുന്നു.",
    hero_cta_primary: "JIVYA യാത്ര ആരംഭിക്കുക",
    hero_cta_doctor: "ഞാൻ ഒരു ഡോക്ടറാണ്",
    trust_abdm: "ABDM ലെവൽ-2 മാനദണ്ഡങ്ങൾ",
    trust_time_saved: "~6.5 മിനിറ്റ് ലാഭിക്കുന്നു",
    trust_verified_ai: "ഡോക്ടർമാർ സാക്ഷ്യപ്പെടുത്തിയ AI",
    card_core_badge: "JIVYA കോർ • ക്ലിനിക്കൽ AI",
    card_physician_brief: "ഡോക്ടർ സംഗ്രഹം",
    card_brief_summary: "10-സെക്കൻഡ് AI ബ്രീഫ്",
    card_symptom_vector: "ലക്ഷണ വെക്റ്റർ",
    card_confidence: "കൃത്യത 99.4%",
    card_memory: "മെഡിക്കൽ മെമ്മറി",
    card_memory_status: "സിൻക്രൊണൈസ്ഡ്",
    card_specialty: "സ്പെഷ്യാലിറ്റി പൊരുത്തം",
    card_specialty_val: "കാർഡിയോളജി ഒപിഡി",
    card_voice_extraction: "വോയ്‌സ്-ടു-ക്ലിനിക്കൽ എക്‌സ്‌ട്രാക്ഷൻ",
    card_latency: "1.84s വേഗത",
    demo_voice_btn: "വോയ്സ് ഇൻടേക്ക് പരീക്ഷിക്കുക",
    demo_voice_prompt: "നെഞ്ചിൽ കഠിനമായ വേദനയും ഇടതുകൈയിലേക്ക് വ്യാപിക്കുന്നു...",
    demo_listening: "ശബ്ദം വിശകലനം ചെയ്യുന്നു...",
    demo_extracted: "ക്ലിനിക്കൽ ബ്രീഫ് തയാർ (ഹൃദ്രോഗം: അടിയന്തിരം)",
  },
  pa: {
    nav_how_it_works: "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    nav_for_patients: "ਮਰੀਜ਼ਾਂ ਲਈ",
    nav_for_doctors: "ਡਾਕਟਰਾਂ ਲਈ",
    nav_clinical_ai: "ਕਲੀਨਿਕਲ ਇੰਟੈਲੀਜੈਂਸ",
    nav_abdm: "ABDM ਮਾਪਦੰਡ",
    nav_comfort_mode: "ਕੰਫਰਟ ਮੋਡ",
    nav_sign_in: "ਸਾਈਨ ਇਨ",
    nav_dashboard: "ਡੈਸ਼ਬੋਰਡ",
    hero_badge: "AI-ਸੰਚਾਲਿਤ ਹੈਲਥਕੇਅਰ ਇਨਟੇਕ ਅਤੇ ਕਲੀਨਿਕਲ ਬ੍ਰੀਫਿੰਗ",
    hero_title_part1: "ਸਿਹਤ ਸੰਭਾਲ ਨੂੰ ਪਹਿਲਾਂ",
    hero_title_part2: "ਸੁਣਨਾ ਚਾਹੀਦਾ ਹੈ।",
    hero_subtitle: "ਸਮਾਰਟ ਹੈਲਥਕੇਅਰ, ਨਵੇਂ ਰੂਪ ਵਿੱਚ।",
    hero_description:
      "ਆਪਣੀ ਸਿਹਤ ਦੀ ਸਮੱਸਿਆ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਦੱਸੋ। JIVYA ਤੁਹਾਡੇ ਵੇਰਵੇ ਨੂੰ ਕਲੀਨਿਕਲ ਜਾਣਕਾਰੀ ਵਿੱਚ ਬਦਲ ਕੇ ਡਾਕਟਰ ਨੂੰ 10-ਸਕਿੰਟ ਦਾ ਕੇਸ ਬ੍ਰੀਫ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।",
    hero_cta_primary: "ਆਪਣੀ JIVYA ਯਾਤਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    hero_cta_doctor: "ਮੈਂ ਇੱਕ ਡਾਕਟਰ ਹਾਂ",
    trust_abdm: "ABDM ਲੈਵਲ-2 ਪ੍ਰਮਾਣਿਤ",
    trust_time_saved: "~6.5 ਮਿੰਟ ਦੀ ਬਚਤ",
    trust_verified_ai: "ਡਾਕਟਰਾਂ ਦੁਆਰਾ ਪ੍ਰਮਾਣਿਤ AI",
    card_core_badge: "JIVYA ਕੋਰ • ਕਲੀਨਿਕਲ AI",
    card_physician_brief: "ਡਾਕਟਰ ਬ੍ਰੀਫ",
    card_brief_summary: "10-ਸਕਿੰਟ AI ਸਾਰਾਂਸ਼",
    card_symptom_vector: "ਲੱਛਣ ਵੈਕਟਰ",
    card_confidence: "ਸ਼ੁੱਧਤਾ 99.4%",
    card_memory: "ਮੈਡੀਕਲ ਮੈਮੋਰੀ",
    card_memory_status: "ਸਿੰਕ੍ਰੋਨਾਈਜ਼ਡ",
    card_specialty: "ਮਾਹਰ ਮੈਚਿੰਗ",
    card_specialty_val: "ਕਾਰਡੀਓਲੋਜੀ ਓਪੀਡੀ",
    card_voice_extraction: "ਆਵਾਜ਼-ਤੋਂ-ਕਲੀਨਿਕਲ ਐਕਸਟ੍ਰੈਕਸ਼ਨ",
    card_latency: "1.84s ਲੈਟੈਂਸੀ",
    demo_voice_btn: "ਵੌਇਸ ਇਨਟੇਕ ਅਜ਼ਮਾਓ",
    demo_voice_prompt: "ਛਾਤੀ ਵਿੱਚ ਤੇਜ਼ ਦਰਦ ਅਤੇ ਖੱਬੀ ਬਾਂਹ ਵਿੱਚ ਖਿਚਾਅ...",
    demo_listening: "ਆਵਾਜ਼ ਦੀ ਪ੍ਰਕਿਰਿਆ ਜਾਰੀ ਹੈ...",
    demo_extracted: "ਕਲੀਨਿਕਲ ਰਿਪੋਰਟ ਤਿਆਰ (ਕਾਰਡੀਅਕ ਤਰਜੀਹ: ਜ਼ਰੂਰੀ)",
  },
  or: {
    nav_how_it_works: "ଏହା କିପରି କାମ କରେ",
    nav_for_patients: "ରୋଗୀଙ୍କ ପାଇଁ",
    nav_for_doctors: "ଡାକ୍ତରଙ୍କ ପାଇଁ",
    nav_clinical_ai: "କ୍ଲିନିକାଲ୍ ଇଣ୍ଟେଲିଜେନ୍ସ",
    nav_abdm: "ABDM ମାନକ",
    nav_comfort_mode: "କମ୍ଫର୍ଟ ମୋଡ୍",
    nav_sign_in: "ସାଇନ୍ ଇନ୍",
    nav_dashboard: "ଡ୍ୟାସବୋର୍ଡ",
    hero_badge: "AI-ଚାଳିତ ସ୍ୱାସ୍ଥ୍ୟସେବା ଇନଟେକ୍ ଏବଂ ବ୍ରିଫିଂ",
    hero_title_part1: "ସ୍ୱାସ୍ଥ୍ୟସେବା ପ୍ରଥମେ",
    hero_title_part2: "ଶୁଣିବା ଉଚିତ୍।",
    hero_subtitle: "ସ୍ମାର୍ଟ ସ୍ୱାସ୍ଥ୍ୟସେବା, ନୂଆ ରୂପରେ।",
    hero_description:
      "ଆପଣଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ସମସ୍ୟା ସରଳ ଭାବରେ କୁହନ୍ତୁ। JIVYA ଆପଣଙ୍କ ବିବରଣୀକୁ ବିଶ୍ଳେଷଣ କରି ଡାକ୍ତରଙ୍କ ପାଖରେ ୧୦-ସେକେଣ୍ଡର କେସ୍ ବ୍ରିଫ୍ ପହଞ୍ଚାଏ।",
    hero_cta_primary: "ଆପଣଙ୍କ JIVYA ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ",
    hero_cta_doctor: "ମୁଁ ଜଣେ ଡାକ୍ତର",
    trust_abdm: "ABDM ସ୍ତର-୨ ଅନୁପାଳିତ",
    trust_time_saved: "~୬.୫ ମିନିଟ୍ ସମୟ ବଞ୍ଚାଏ",
    trust_verified_ai: "ଡାକ୍ତରଙ୍କ ଦ୍ୱାରା ଯାଞ୍ଚ ହୋଇଥିବା AI",
    card_core_badge: "JIVYA କୋର • କ୍ଲିନିକାଲ୍ AI",
    card_physician_brief: "ଡାକ୍ତର ବ୍ରିଫ୍",
    card_brief_summary: "୧୦-ସେକେଣ୍ଡ AI ସାରାଂଶ",
    card_symptom_vector: "ଲକ୍ଷଣ ଭେକ୍ଟର",
    card_confidence: "ସଠିକତା ୯୯.୪%",
    card_memory: "ମେଡିକାଲ୍ ମେମୋରୀ",
    card_memory_status: "ସିଙ୍କ୍ରୋନାଇଜ୍ଡ",
    card_specialty: "ବିଶେଷଜ୍ଞ ମେଳକ",
    card_specialty_val: "କାର୍ଡିଓଲୋଜି OPD",
    card_voice_extraction: "ଭଏସ୍-ଟୁ-କ୍ଲିନିକାଲ୍ ବିଶ୍ଳେଷଣ",
    card_latency: "୧.୮୪s ଲେଟେନ୍ସି",
    demo_voice_btn: "ଭଏସ୍ ଇନଟେକ୍ ଚେଷ୍ଟା କରନ୍ତୁ",
    demo_voice_prompt: "ଛାତିରେ ପ୍ରବଳ ଯନ୍ତ୍ରଣା ଏବଂ ବାମ ହାତକୁ ଯାଉଛି...",
    demo_listening: "ଭଏସ୍ ପ୍ରକ୍ରିୟାକରଣ ଚାଲିଛି...",
    demo_extracted: "କ୍ଲିନିକାଲ୍ ବ୍ରିଫ୍ ପ୍ରସ୍ତୁତ (କାର୍ଡିଆକ୍ ଅଗ୍ରାଧିକାର: ଜରୁରୀ)",
  },
  as: {
    nav_how_it_works: "ই কেনেকৈ কাম কৰে",
    nav_for_patients: "ৰোগীসকলৰ বাবে",
    nav_for_doctors: "চিকিৎসকসকলৰ বাবে",
    nav_clinical_ai: "ক্লিনিকেল ইন্টেলিজেন্স",
    nav_abdm: "ABDM মানদণ্ড",
    nav_comfort_mode: "কমফৰ্ট মোড",
    nav_sign_in: "ছাইন ইন",
    nav_dashboard: "ডেশ্ববৰ্ড",
    hero_badge: "AI-চালিত স্বাস্থ্যসেৱা ইনটেক আৰু ক্লিনিকেল ব্ৰিফিং",
    hero_title_part1: "স্বাস্থ্যসেৱাই প্ৰথমে",
    hero_title_part2: "শুনিব লাগে।",
    hero_subtitle: "বুদ্ধিমান স্বাস্থ্যসেৱা, নতুন ৰূপত।",
    hero_description:
      "আপোনাৰ স্বাস্থ্য সমস্যাৰ কথা সহজকৈ কওক। JIVYA আপোনাৰ বিৱৰণক বিশ্লেষণ কৰি চিকিৎসকৰ বাবে ১০-ছেকেণ্ডৰ কেছ ব্ৰিফ প্ৰস্তুত কৰে।",
    hero_cta_primary: "আপোনাৰ JIVYA যাত্ৰা আৰম্ভ কৰক",
    hero_cta_doctor: "মই এজন চিকিৎসক",
    trust_abdm: "ABDM স্তৰ-২ প্ৰমাণিত",
    trust_time_saved: "~৬.৫ মিনিট সময় ৰাহি",
    trust_verified_ai: "চিকিৎসক দ্বাৰা পৰীক্ষিত AI",
    card_core_badge: "JIVYA কোৰ • ক্লিনিকেল AI",
    card_physician_brief: "চিকিৎসক ব্ৰিফ",
    card_brief_summary: "১০-ছেকেণ্ড AI সাৰাংশ",
    card_symptom_vector: "উপসৰ্গ ভেক্টৰ",
    card_confidence: "নিৰ্ভুলতা ৯৯.৪%",
    card_memory: "চিকিৎসা স্মৃতি",
    card_memory_status: "সংযোজিত",
    card_specialty: "বিশেষজ্ঞ মিল",
    card_specialty_val: "কাৰ্ডিঅ'লজী অ'পিডি",
    card_voice_extraction: "ভইচ-টু-ক্লিনিকেল এক্সট্ৰেকচন",
    card_latency: "১.৮৪s লেটেন্সি",
    demo_voice_btn: "ভইচ ইনটেক পৰীক্ষা কৰক",
    demo_voice_prompt: "বুকুত তীব্ৰ বিষ আৰু বাওঁহাতে বিয়পিছে...",
    demo_listening: "ভইচ প্ৰচেছিং চলি আছে...",
    demo_extracted: "ক্লিনিকেল ব্ৰিফ প্ৰস্তুত (কাৰ্ডিয়াক অগ্ৰাধিকাৰ: জৰুৰী)",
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

  // Load persisted language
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
