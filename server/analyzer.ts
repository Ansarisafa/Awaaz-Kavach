import { GoogleGenAI, Type } from '@google/genai';
import type {
  AnalysisResult,
  RiskCode,
  ScamClassification,
  SupportedLanguage,
} from '../src/types.ts';

const VALID_CLASSIFICATIONS: ScamClassification[] = [
  'LIKELY SCAM',
  'SUSPICIOUS – VERIFY FIRST',
  'NO CLEAR WARNING SIGNS',
];

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = ['en', 'hi', 'mr', 'ur'];

const GEMINI_MODEL = 'gemini-4-hydrogen';

interface LocalizedAnalysisStrings {
  riskLevels: Record<RiskCode, string>;
  indicatorNames: Record<string, string>;
  reasons: Record<string, string>;
  stepsHigh: string[];
  stepsMedium: string[];
  stepsLow: string[];
}

const LOCALIZED_STRINGS: Record<SupportedLanguage, LocalizedAnalysisStrings> = {
  en: {
    riskLevels: {
      HIGH: 'High Risk',
      MEDIUM: 'Medium Risk',
      LOW: 'Low Risk',
    },
    indicatorNames: {
      otp_pin: 'Request for OTP, UPI PIN, or Card PIN',
      credentials: 'Request for Passwords or Banking Details',
      urgent_money: 'Urgent Pressure to Send or Pay Money',
      upi_collect: 'Suspicious UPI Collect / Payment Approval Request',
      arrest_threat: 'Threats of Arrest, Police Action, or Account Blocking',
      impersonation: 'Claiming to Be Bank, Police, Courier, or Govt Official',
      screen_share: 'Request to Install Screen-Sharing or Unknown App',
      suspicious_link: 'Suspicious Link (e.g., KYC Update or Payment Link)',
      qr_scam: 'Asking You to Scan a QR Code to Receive Money',
      secrecy_pressure: 'Pressure to Keep Secret or Stay on Call',
    },
    reasons: {
      otp_pin:
        'Real banks, police, and government officers never ask for your OTP, UPI PIN, or ATM PIN.',
      credentials:
        'No genuine service asks you to share netbanking passwords or full debit/credit card details.',
      urgent_money:
        'Scammers create fake urgency or panic so you pay before checking with family.',
      upi_collect:
        'Approving a UPI collect request or entering your UPI PIN sends money out of your account, never into it.',
      arrest_threat:
        'Indian police, CBI, or courts do not conduct "digital arrests" or demand money over phone or video calls.',
      impersonation:
        'Fraudsters often pretend to be bank staff, courier agents, electricity officers, or police to gain trust.',
      screen_share:
        'Screen-sharing apps (such as AnyDesk or TeamViewer) or unknown APK files allow strangers to see your phone and steal money.',
      suspicious_link:
        'Unknown links for KYC updates, parcels, or refunds often lead to fake pages that steal banking details.',
      qr_scam:
        'You never need to scan a QR code or enter your UPI PIN to receive money.',
      secrecy_pressure:
        'Asking you to stay on a call or hide the conversation from family is a classic scammer tactic.',
      no_warnings:
        'We did not spot common scam warning signs such as OTP requests, threats, suspicious links, or remote-access apps. Still, always verify independently if something feels unusual.',
    },
    stepsHigh: [
      'Stop talking immediately and disconnect the call or close the chat.',
      'Never share your OTP, UPI PIN, ATM PIN, or banking passwords with anyone.',
      'Do not click any link, scan any QR code, or install any app requested by the caller.',
      'If you already installed a screen-sharing app, turn off mobile data/Wi-Fi and uninstall it right away.',
      'Verify independently using the official customer care number printed on the back of your bank card or official website.',
      'If money has been lost or banking details were shared, call the Indian cybercrime helpline at 1930 promptly and report at https://www.cybercrime.gov.in/.',
    ],
    stepsMedium: [
      'Pause before acting. Do not reply, click links, or send money right away.',
      'Never share your OTP, UPI PIN, or password—even if the person knows your name or address.',
      'Verify directly through your bank, courier, or service provider using their official app or website.',
      'Speak with a trusted family member or friend before taking any action.',
    ],
    stepsLow: [
      'No obvious scam signs were found in this description, and genuine bank alerts never ask for OTPs, PINs, or immediate transfers.',
      'Do not click unverified links—check your official bank or service app directly.',
      'If anything still feels suspicious, call 1930 or report concerns at https://www.cybercrime.gov.in/.',
    ],
  },

  hi: {
    riskLevels: {
      HIGH: 'अधिक खतरा (High Risk)',
      MEDIUM: 'संदिग्ध (Medium Risk)',
      LOW: 'कम खतरा (Low Risk)',
    },
    indicatorNames: {
      otp_pin: 'OTP, UPI PIN या कार्ड PIN की मांग',
      credentials: 'पासवर्ड या बैंकिंग जानकारी की मांग',
      urgent_money: 'तुरंत पैसे भेजने या भुगतान का दबाव',
      upi_collect: 'संदिग्ध UPI पेमेंट या रिक्वेस्ट स्वीकार करने का दबाव',
      arrest_threat: 'गिरफ्तारी, पुलिस कार्रवाई या खाता बंद करने की धमकी',
      impersonation: 'बैंक, पुलिस, कूरियर या सरकारी अधिकारी होने का दावा',
      screen_share: 'स्क्रीन-शेयरिंग या अनजान ऐप इंस्टॉल करने को कहना',
      suspicious_link: 'संदिग्ध लिंक (जैसे KYC अपडेट या पार्सल लिंक)',
      qr_scam: 'पैसे पाने के लिए QR कोड स्कैन करने को कहना',
      secrecy_pressure: 'बात छुपाने या कॉल पर बने रहने का दबाव',
    },
    reasons: {
      otp_pin: 'असली बैंक, पुलिस या सरकारी अधिकारी कभी भी आपका OTP, UPI PIN या ATM PIN नहीं पूछते।',
      credentials: 'कोई भी सही संस्था आपसे नेटबैंकिंग पासवर्ड या कार्ड की पूरी जानकारी नहीं मांगती।',
      urgent_money: 'ठग जानबूझकर घबराहट पैदा करते हैं ताकि आप बिना सोचे-समझे पैसे भेज दें।',
      upi_collect: 'UPI रिक्वेस्ट स्वीकार करने या PIN डालने से पैसे आपके खाते से कटते हैं, आते नहीं हैं।',
      arrest_threat: 'भारतीय पुलिस, CBI या कोर्ट कभी भी फोन या वीडियो कॉल पर "डिजिटल अरेस्ट" या पैसों की मांग नहीं करते।',
      impersonation: 'धोखेबाज अक्सर बैंक कर्मचारी, कूरियर एजेंट, बिजली विभाग या पुलिस बनकर भरोसा जीतते हैं।',
      screen_share: 'AnyDesk/TeamViewer जैसे स्क्रीन-शेयरिंग ऐप या APK फाइल से ठग आपका फोन देख सकते हैं और पैसे निकाल सकते हैं।',
      suspicious_link: 'KYC अपडेट या पार्सल के अनजान लिंक अक्सर नकली वेबसाइट पर ले जाते हैं।',
      qr_scam: 'पैसे लेने के लिए कभी भी QR कोड स्कैन करने या PIN डालने की जरूरत नहीं होती।',
      secrecy_pressure: 'परिवार को न बताने या कॉल न काटने का दबाव डालना ठगी की बड़ी पहचान है।',
      no_warnings: 'आपके विवरण में OTP मांगने, धमकी, संदिग्ध लिंक या रिमोट ऐप जैसे सामान्य खतरे नहीं मिले। फिर भी हमेशा सतर्क रहें।',
    },
    stepsHigh: [
      'तुरंत बात करना बंद करें और फोन काट दें या चैट बंद कर दें।',
      'अपना OTP, UPI PIN, ATM PIN या पासवर्ड किसी के साथ साझा न करें।',
      'किसी भी लिंक पर क्लिक न करें, QR कोड स्कैन न करें और कोई अनजान ऐप डाउनलोड न करें।',
      'यदि आपने स्क्रीन-शेयरिंग ऐप इंस्टॉल कर लिया है, तो तुरंत इंटरनेट बंद करें और ऐप को हटा दें।',
      'सही जानकारी के लिए अपने बैंक कार्ड के पीछे दिए नंबर या आधिकारिक वेबसाइट से खुद जांच करें।',
      'यदि पैसे कट गए हैं या जानकारी दे दी है, तो तुरंत साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें और https://www.cybercrime.gov.in/ पर शिकायत दर्ज करें।',
    ],
    stepsMedium: [
      'रुकें और जल्दबाजी न करें। तुरंत जवाब न दें, न लिंक दबाएं और न पैसे भेजें।',
      'भले ही सामने वाले को आपका नाम या पता मालूम हो, कभी OTP या UPI PIN न बताएं।',
      'आधिकारिक ऐप या वेबसाइट पर जाकर खुद जांच करें।',
      'कोई भी कदम उठाने से पहले अपने परिवार के किसी भरोसेमंद व्यक्ति से सलाह लें।',
    ],
    stepsLow: [
      'इस विवरण में ठगी के स्पष्ट संकेत नहीं दिखे, लेकिन याद रखें कि असली संदेश कभी OTP, PIN या तुरंत पैसे नहीं मांगते।',
      'फिर भी संदिग्ध लिंक पर क्लिक करने के बजाय आधिकारिक बैंक ऐप से जानकारी जांचें।',
      'यदि कुछ भी अजीब लगे, तो 1930 पर कॉल करें या https://www.cybercrime.gov.in/ पर रिपोर्ट करें।',
    ],
  },

  mr: {
    riskLevels: {
      HIGH: 'जास्त धोका (High Risk)',
      MEDIUM: 'संशयास्पद (Medium Risk)',
      LOW: 'कमी धोका (Low Risk)',
    },
    indicatorNames: {
      otp_pin: 'OTP, UPI PIN किंवा कार्ड PIN ची मागणी',
      credentials: 'पासवर्ड किंवा बँक माहितीची मागणी',
      urgent_money: 'तातडीने पैसे पाठवण्याचा दबाव',
      upi_collect: 'संशयास्पद UPI पेमेंट रिक्वेस्ट स्वीकारण्यास सांगणे',
      arrest_threat: 'अटकेची, पोलिसांची किंवा खाते बंद करण्याची धमकी',
      impersonation: 'बँक, पोलीस, कुरिअर किंवा सरकारी अधिकारी असल्याचा दावा',
      screen_share: 'स्क्रीन-शेअरिंग किंवा अनोळखी अॅप इन्स्टॉल करण्यास सांगणे',
      suspicious_link: 'संशयास्पद लिंक (उदा. KYC अपडेट किंवा पार्सल लिंक)',
      qr_scam: 'पैसे मिळवण्यासाठी QR कोड स्कॅन करण्यास सांगणे',
      secrecy_pressure: 'कोणालाही न सांगण्याचा किंवा कॉलवर राहण्याचा दबाव',
    },
    reasons: {
      otp_pin: 'खरी बँक, पोलीस किंवा सरकारी अधिकारी कधीही तुमचा OTP, UPI PIN किंवा ATM PIN विचारत नाहीत.',
      credentials: 'कोणतीही अधिकृत संस्था नेटबँकिंग पासवर्ड किंवा कार्डचे तपशील विचारत नाही.',
      urgent_money: 'फसवणूक करणारे लोक घाई आणि भीती निर्माण करतात जेणेकरून तुम्ही विचार न करता पैसे पाठवाल.',
      upi_collect: 'UPI रिक्वेस्ट स्वीकारून PIN टाकल्यास पैसे तुमच्या खात्यातून जातात, खात्यात येत नाहीत.',
      arrest_threat: 'भारतीय पोलीस, CBI किंवा न्यायालय कधीही व्हिडिओ कॉलवर "डिजिटल अरेस्ट" करत नाहीत किंवा पैशांची मागणी करत नाहीत.',
      impersonation: 'फसवणूक करणारे विश्वास जिंकण्यासाठी बँक अधिकारी, कुरिअर किंवा पोलीस असल्याचे भासवतात.',
      screen_share: 'AnyDesk/TeamViewer सारखे स्क्रीन-शेअरिंग अॅप्स किंवा APK फाईलमुळे समोरचा व्यक्ती तुमचा फोन पाहू शकतो.',
      suspicious_link: 'KYC अपडेट किंवा पार्सलच्या अनोळखी लिंक बनावट वेबसाइटवर घेऊन जातात.',
      qr_scam: 'पैसे मिळवण्यासाठी कधीही QR कोड स्कॅन करण्याची किंवा PIN टाकण्याची गरज नसते.',
      secrecy_pressure: 'कुटुंबाला न सांगण्याचा किंवा कॉल न कापण्याचा दबाव ही फसवणुकीची स्पष्ट खूण आहे.',
      no_warnings: 'तुमच्या वर्णनात OTP मागणी, धमकी, संशयास्पद लिंक किंवा रिमोट अॅप अशी सामान्य धोकादायक चिन्हे आढळली नाहीत. तरीही नेहमी सावध राहा.',
    },
    stepsHigh: [
      'त्वरित बोलणे थांबवा आणि कॉल किंवा चॅट बंद करा.',
      'तुमचा OTP, UPI PIN, ATM PIN किंवा पासवर्ड कोणाशीही शेअर करू नका.',
      'कोणत्याही लिंकवर क्लिक करू नका, QR कोड स्कॅन करू नका किंवा अनोळखी अॅप डाउनलोड करू नका.',
      'जर तुम्ही स्क्रीन-शेअरिंग अॅप इन्स्टॉल केले असेल, तर लगेच इंटरनेट बंद करा आणि ते अॅप अनइन्स्टॉल करा.',
      'तुमच्या बँक कार्डच्या मागील अधिकृत क्रमांकावर किंवा अधिकृत वेबसाइटवरून खात्री करा.',
      'पैसे गमावले असल्यास तात्काळ 1930 या सायबर क्राइम हेल्पलाईनवर कॉल करा आणि https://www.cybercrime.gov.in/ वर तक्रार नोंदवा.',
    ],
    stepsMedium: [
      'थांबा आणि घाई करू नका. लगेच उत्तर देऊ नका किंवा पैसे पाठवू नका.',
      'समोरच्या व्यक्तीला तुमचे नाव किंवा पत्ता माहित असला तरीही कधीही OTP किंवा PIN देऊ नका.',
      'संबंधित बँक किंवा कंपनीच्या अधिकृत अॅपवरून माहिती तपासा.',
      'पुढील कोणतीही कृती करण्यापूर्वी कुटुंबातील विश्वासू व्यक्तीशी बोला.',
    ],
    stepsLow: [
      'या वर्णनात फसवणुकीची स्पष्ट लक्षणे आढळली नाहीत, परंतु खरे संदेश कधीही OTP, PIN किंवा तातडीने पैसे मागत नाहीत.',
      'तरीही अनोळखी लिंकवर क्लिक करण्याऐवजी अधिकृत अॅपवरून खात्री करा.',
      'काहीही संशयास्पद वाटल्यास 1930 वर संपर्क साधा किंवा https://www.cybercrime.gov.in/ वर तक्रार करा.',
    ],
  },

  ur: {
    riskLevels: {
      HIGH: 'زیادہ خطرہ (High Risk)',
      MEDIUM: 'مشکوک (Medium Risk)',
      LOW: 'کم خطرہ (Low Risk)',
    },
    indicatorNames: {
      otp_pin: 'OTP، UPI PIN یا کارڈ PIN کا مطالبہ',
      credentials: 'پاس ورڈ یا بینک تفصیلات کا مطالبہ',
      urgent_money: 'فوری پیسے بھیجنے یا ادائیگی کا دباؤ',
      upi_collect: 'مشکوک UPI ادائیگی کی درخواست منظور کرنے کو کہنا',
      arrest_threat: 'گرفتاری، پولیس کارروائی یا اکاؤنٹ بند کرنے کی دھمکی',
      impersonation: 'بینک، پولیس، کوریئر یا سرکاری افسر ہونے کا دعویٰ',
      screen_share: 'اسکرین شیئرنگ یا انجان ایپ انسٹال کرنے کو کہنا',
      suspicious_link: 'مشکوک لنک (جیسے KYC اپ ڈیٹ یا پارسل لنک)',
      qr_scam: 'پیسے وصول کرنے کے لیے QR کوڈ اسکین کرنے کو کہنا',
      secrecy_pressure: 'کسی کو نہ بتانے یا کال پر رہنے کا دباؤ',
    },
    reasons: {
      otp_pin: 'اصلی بینک، پولیس یا سرکاری افسر کبھی بھی آپ کا OTP، UPI PIN یا ATM PIN نہیں مانگتے۔',
      credentials: 'کوئی بھی مستند ادارہ آپ سے نیٹ بینکنگ پاس ورڈ یا کارڈ کی مکمل تفصیلات نہیں پوچھتا۔',
      urgent_money: 'دھوکہ باز گھبراہٹ اور جلد بازی پیدا کرتے ہیں تاکہ آپ سوچے سمجھے بغیر پیسے بھیج دیں۔',
      upi_collect: 'UPI درخواست منظور کرنے یا PIN ڈالنے سے پیسے آپ کے اکاؤنٹ سے کٹتے ہیں، آتے نہیں ہیں۔',
      arrest_threat: 'بھارتی پولیس، CBI یا عدالتیں کبھی فون یا ویڈیو کال پر "ڈیجیٹل اریسٹ" یا پیسوں کا مطالبہ نہیں کرتیں۔',
      impersonation: 'جعلساز بھروسہ جیتنے کے لیے خود کو بینک افسر، کوریئر یا پولیس ظاہر کرتے ہیں۔',
      screen_share: 'AnyDesk/TeamViewer جیسی اسکرین شیئرنگ ایپس یا APK فائل کے ذریعے اجنبی آپ کا فون دیکھ سکتے ہیں۔',
      suspicious_link: 'KYC اپ ڈیٹ یا پارسل کے انجان لنکس اکثر جعلی ویب سائٹ پر لے جاتے ہیں۔',
      qr_scam: 'پیسے وصول کرنے کے لیے کبھی QR کوڈ اسکین کرنے یا PIN ڈالنے کی ضرورت نہیں ہوتی۔',
      secrecy_pressure: 'گھر والوں سے چھپانے یا کال نہ کاٹنے کا دباؤ دھوکہ دہی کی بڑی نشانی ہے۔',
      no_warnings: 'آپ کی تفصیل میں OTP مانگنے، دھمکی، مشکوک لنک یا ریموٹ ایپ جیسی عام علامات نہیں ملیں۔ پھر بھی ہمیشہ محتاط رہیں۔',
    },
    stepsHigh: [
      'فوراً بات بند کریں اور کال کاٹ دیں یا چیٹ بند کر دیں۔',
      'اپنا OTP، UPI PIN، ATM PIN یا پاس ورڈ کسی کو ہرگز نہ بتائیں۔',
      'کسی لنک پر کلک نہ کریں، QR کوڈ اسکین نہ کریں اور کوئی انجان ایپ ڈاؤن لوڈ نہ کریں۔',
      'اگر آپ نے اسکرین شیئرنگ ایپ انسٹال کر لی ہے تو فوراً انٹرنیٹ بند کر کے اسے ہٹا دیں۔',
      'اپنے بینک کارڈ کے پیچھے لکھے سرکاری نمبر یا آفیشل ویب سائٹ سے خود تصدیق کریں۔',
      'اگر پیسے کٹ گئے ہیں یا معلومات شیئر ہو گئی ہیں تو فوراً سائبر کرائم ہیلپ لائن 1930 پر کال کریں اور https://www.cybercrime.gov.in/ پر رپورٹ کریں۔',
    ],
    stepsMedium: [
      'رکیں اور جلد بازی نہ کریں۔ فوراً جواب نہ دیں، لنک نہ کھولیں اور پیسے نہ بھیجیں۔',
      'چاہے سامنے والے کو آپ کا نام یا پتہ معلوم ہو، کبھی OTP یا PIN نہ بتائیں۔',
      'بینک یا متعلقہ ادارے کی آفیشل ایپ یا ویب سائٹ سے خود تصدیق کریں۔',
      'کوئی بھی قدم اٹھانے سے پہلے گھر کے کسی قابلِ اعتماد فرد سے مشورہ کریں۔',
    ],
    stepsLow: [
      'اس تفصیل میں دھوکہ دہی کی واضح علامات نہیں ملیں، لیکن یاد رکھیں کہ اصل پیغامات میں کبھی OTP، PIN یا فوری پیسے نہیں مانگے جاتے۔',
      'پھر بھی مشکوک لنکس کھولنے کے بجائے آفیشل بینک ایپ میں چیک کریں۔',
      'اگر کچھ بھی مشکوک لگے تو 1930 پر کال کریں یا https://www.cybercrime.gov.in/ پر اطلاع دیں۔',
    ],
  },
};

const DEFENSIVE_OTP_PHRASES = [
  /never\s+ask(s)?\s+(for\s+)?(your\s+)?(otp|pin|cvv|password)/i,
  /do\s+not\s+share\s+(your\s+)?(otp|pin|cvv|password)/i,
  /don'?t\s+share\s+(your\s+)?(otp|pin|cvv|password)/i,
  /never\s+share\s+(your\s+)?(otp|pin|cvv|password)/i,
  /does\s+not\s+request\s+(credentials|otp|pin|payment)/i,
  /if\s+not\s+done\s+by\s+you/i,
  /बैंक\s*(कभी|कधीही)\s*(भी\s*)?(otp|ओटीपी|pin|पिन)\s*(नहीं|नाही)/i,
  /ओटीपी\s*(या\s*पिन\s*)?(कभी\s*नहीं|मत|ना|कधीही\s*विचारत\s*नाही)/i,
  /بینک\s*کبھی\s*(بھی\s*)?(otp|pin)/i,
];

function stripDefensiveClauses(text: string): string {
  let cleaned = text;
  for (const pattern of DEFENSIVE_OTP_PHRASES) {
    cleaned = cleaned.replace(pattern, ' ');
  }
  return cleaned;
}

export function isGeminiConfigured(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim() || '';
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

export function analyzeWithRules(
  inputText: string,
  language: SupportedLanguage = 'en',
  isDemo = false
): AnalysisResult {
  const lang: SupportedLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : 'en';
  const strings = LOCALIZED_STRINGS[lang];
  const raw = inputText.trim();
  const scrubbedForOtp = stripDefensiveClauses(raw);

  const detectors: { id: string; weight: number; test: (t: string) => boolean }[] = [
    {
      id: 'otp_pin',
      weight: 4,
      test: (t) =>
        /(otp|upi\s*pin|atm\s*pin|mpin|cvv|pin\s*(number|code|batao|bhejo|maang|share|enter|de)|ओटीपी|यूपीआई\s*पिन|एटीएम\s*पिन|पिन\s*(बता|भेज|मांग|डाल|सांगा)|او\s*ٹی\s*پی|یو\s*پی\s*آئی\s*پن)/i.test(
          scrubbedForOtp
        ) &&
        !DEFENSIVE_OTP_PHRASES.some(
          (p) =>
            p.test(t) &&
            !/(asking|asked|wants|maanga|maang|batao|vicharla|مانگ|मागितला)/i.test(scrubbedForOtp)
        ),
    },
    {
      id: 'credentials',
      weight: 4,
      test: () =>
        /(password|passcode|net\s*banking|login\s*id|user\s*id|card\s*(number|details)|debit\s*card|credit\s*card|expiry\s*date|पासवर्ड|नेटबैंकिंग|कार्ड\s*(नंबर|से|ने)|پاس\s*ورڈ|کارڈ)/i.test(
          scrubbedForOtp
        ),
    },
    {
      id: 'screen_share',
      weight: 4,
      test: (t) =>
        /(anydesk|any\s*desk|teamviewer|team\s*viewer|quicksupport|quick\s*support|rustdesk|screen\s*shar|remote\s*(access|control|app)|\.apk|install\s*(this\s*|an\s*|the\s*)?app|download\s*(this\s*|an\s*|the\s*)?app|स्क्रीन\s*शेयर|ऐप\s*(इंस्टॉल|डाउनलोड)|अॅप\s*(इन्स्टॉल|डाउनलोड)|اسکرین\s*شیئر|ایپ\s*(انسٹال|ڈاؤن\s*لوڈ))/i.test(
          t
        ),
    },
    {
      id: 'qr_scam',
      weight: 4,
      test: (t) =>
        /(scan\s*(the\s*|this\s*|a\s*)?qr|qr\s*code.*(receive|get|accept|money|paise|payment)|क्यूआर\s*कोड|qr\s*कोड|کیو\s*آر\s*کوڈ)/i.test(
          t
        ),
    },
    {
      id: 'arrest_threat',
      weight: 4,
      test: (t) =>
        /(digital\s*arrest|arrest\s*(you|warrant)?|video\s*call.*(police|cbi|officer|court|arrest)|(police|cbi|ed|ncb|customs|cyber\s*(crime|cell|police)|judge|court).*(case|drugs|parcel|illegal|money\s*laundering|warrant|arrest|jail)|account\s*(will\s*be\s*|is\s*)?(blocked|frozen|suspended|closed)|sim\s*(will\s*be\s*)?blocked|गिरफ्तार|अरेस्ट|डिजिटल\s*अरेस्ट|वारंट|पुलिस|सीबीआई|अटक|खाते\s*बंद|खाता\s*बंद|گرفتار|ڈیجیٹل\s*اریسٹ|وارنٹ|پولیس|اکاؤنٹ\s*بند)/i.test(
          t
        ),
    },
    {
      id: 'upi_collect',
      weight: 3,
      test: (t) =>
        /(collect\s*request|accept\s*(the\s*)?(payment|request)|approve\s*(the\s*)?(payment|request|upi)|pay\s*to\s*receive|यूपीआई\s*रिक्वेस्ट|पेमेंट\s*रिक्वेस्ट|یو\s*پی\s*آئی\s*ریکویسٹ)/i.test(
          t
        ),
    },
    {
      id: 'impersonation',
      weight: 2,
      test: (t) =>
        /(bank\s*(officer|manager|staff|employee|executive)|rbi|kyc\s*(officer|manager|department)|courier\s*(company|guy|boy|agent|service|parcel)?|fedex|dhl|india\s*post|trai|electricity\s*(board|department|office|customer\s*care)|income\s*tax|customs\s*officer|police\s*officer|बैंक\s*(अधिकारी|मैनेजर|कर्मचारी)|पुलिस\s*अधिकारी|कूरियर|बिजली|बँक\s*अधिकारी|पोलीस|بینک\s*افسر|پولیس|کوریئر)/i.test(
          t
        ),
    },
    {
      id: 'suspicious_link',
      weight: 2,
      test: (t) =>
        /(https?:\/\/\S+|bit\.ly|tinyurl|kyc\s*(update|link|expire|verify)|click\s*(on\s*)?(this|the)?\s*link|open\s*(this|the)?\s*link|update\s*kyc|redeliver(y)?\s*link|लिंक\s*(पर\s*)?क्लिक|केवाईसी\s*लिंक|लिंकवर\s*क्लिक|لنک\s*پر\s*کلک)/i.test(
          t
        ),
    },
    {
      id: 'urgent_money',
      weight: 2,
      test: (t) =>
        /(urgent(ly)?|immediately|within\s*\d+\s*(min|hour)|right\s*now|send\s*money|transfer\s*(money|rs|₹|\d+)|pay\s*(rs|₹|\d+|fine|fee|charge|customs|delivery|small\s*amount)|तुरंत\s*पैसे|अभी\s*पैसे|फौरन|पैसे\s*(भेज|ट्रांसफर)|तातडीने\s*पैसे|پیسے\s*بھیج|فوری\s*(ادائیگی|پیسے))/i.test(
          t
        ),
    },
    {
      id: 'secrecy_pressure',
      weight: 3,
      test: (t) =>
        /(don'?t\s*tell\s*anyone|do\s*not\s*tell|not\s*to\s*tell|keep\s*(it\s*)?secret|stay\s*on\s*(the\s*)?(video\s*)?call|do\s*not\s*disconnect|don'?t\s*cut\s*the\s*call|not\s*to\s*cut\s*the\s*call|किसी\s*को\s*(मत|न)\s*बताना|फोन\s*(मत|न)\s*काटना|कोणालाही\s*सांगू\s*नका|کال\s*कट\s*करू\s*नका|کسی\s*کو\s*نہ\s*بتان|کال\s*نہ\s*کاٹن)/i.test(
          t
        ),
    },
  ];

  const matchedIds: string[] = [];
  let totalScore = 0;

  for (const detector of detectors) {
    if (detector.test(raw)) {
      matchedIds.push(detector.id);
      totalScore += detector.weight;
    }
  }

  let classification: ScamClassification = 'NO CLEAR WARNING SIGNS';
  let riskLevel = strings.riskLevels.LOW;
  let riskCode: RiskCode = 'LOW';
  let recommendedNextSteps = strings.stepsLow;

  const hasCriticalSingleSignal =
    matchedIds.includes('otp_pin') ||
    matchedIds.includes('credentials') ||
    matchedIds.includes('screen_share') ||
    matchedIds.includes('qr_scam') ||
    matchedIds.includes('arrest_threat');

  if (totalScore >= 4 || hasCriticalSingleSignal) {
    classification = 'LIKELY SCAM';
    riskLevel = strings.riskLevels.HIGH;
    riskCode = 'HIGH';
    recommendedNextSteps = strings.stepsHigh;
  } else if (totalScore >= 2 || matchedIds.length >= 1) {
    classification = 'SUSPICIOUS – VERIFY FIRST';
    riskLevel = strings.riskLevels.MEDIUM;
    riskCode = 'MEDIUM';
    recommendedNextSteps = strings.stepsMedium;
  }

  const warningSignsDetected = matchedIds.map((id) => strings.indicatorNames[id]);
  const reasons =
    matchedIds.length > 0
      ? matchedIds.map((id) => strings.reasons[id])
      : [strings.reasons.no_warnings];

  return {
    classification,
    riskLevel,
    riskCode,
    warningSignsDetected,
    reasons,
    recommendedNextSteps,
    analysisMode: 'demo-rule-based',
    providerUsed: 'Rule-Based Demo Engine',
    language: lang,
    isDemo,
  };
}

function getLanguageInstruction(language: SupportedLanguage): string {
  switch (language) {
    case 'hi':
      return 'Hindi (simple, everyday Hindi in Devanagari script)';
    case 'mr':
      return 'Marathi (simple, everyday Marathi in Devanagari script)';
    case 'ur':
      return 'Urdu (simple, everyday Urdu in Urdu script)';
    default:
      return 'English (simple, clear, Indian context)';
  }
}

export async function analyzeSituation(
  text: string,
  language: SupportedLanguage = 'en',
  isDemo = false,
  forceDemoMode = false
): Promise<AnalysisResult> {
  const lang: SupportedLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : 'en';

  if (forceDemoMode || !isGeminiConfigured()) {
    return analyzeWithRules(text, lang, isDemo);
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const targetLanguage = getLanguageInstruction(lang);

  const systemInstruction = `You are "Awaaz Kavach", a calm, supportive Indian cybersecurity assistant helping elderly people, first-time smartphone users, and small shopkeepers identify suspicious calls, WhatsApp messages, SMS alerts, and payment requests.

Analyze the user's description for warning signs including:
- OTP, UPI PIN, ATM PIN, or banking credential/password requests
- Urgent money transfers or UPI collect requests
- Threats of arrest ("digital arrest"), police/CBI/customs, or account/SIM blocking
- Fake bank, police, courier, electricity board, or government impersonation
- Screen-sharing or remote-access app installation (AnyDesk, TeamViewer, QuickSupport, APK files)
- Suspicious KYC, parcel, or payment links
- Requests to scan a QR code to receive money
- Pressure to keep the conversation secret or stay on the call

Strict Rules:
1. Never guarantee that a situation is genuine or fraudulent, and never claim you can identify or verify a caller's real identity.
2. Distinguish between a scammer requesting OTP/PIN/money vs a normal bank transaction alert saying "Bank never asks for OTP/PIN" (defensive warnings alone are NO CLEAR WARNING SIGNS).
3. Keep "classification" strictly to one of: "LIKELY SCAM", "SUSPICIOUS – VERIFY FIRST", or "NO CLEAR WARNING SIGNS", and "riskCode" to "HIGH", "MEDIUM", or "LOW".
4. Write "riskLevel", "warningSignsDetected", "reasons", and "recommendedNextSteps" in ${targetLanguage}.
5. Use simple, non-technical, calming language. For HIGH or MEDIUM risk, include practical advice such as never sharing OTP/UPI PIN, not installing unknown apps, verifying on official bank numbers/websites, calling Indian cybercrime helpline 1930, and reporting at https://www.cybercrime.gov.in/.`;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: `Analyze this situation described by a user:\n\n"""\n${text}\n"""`,
    config: {
      systemInstruction,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          classification: {
            type: Type.STRING,
            description:
              'Must be exactly one of: LIKELY SCAM, SUSPICIOUS – VERIFY FIRST, NO CLEAR WARNING SIGNS',
          },
          riskCode: {
            type: Type.STRING,
            description: 'Must be exactly one of: HIGH, MEDIUM, LOW',
          },
          riskLevel: {
            type: Type.STRING,
            description: 'Short localized risk level label (e.g. High Risk)',
          },
          warningSignsDetected: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'List of localized scam warning signs detected, empty array if none',
          },
          reasons: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '1 to 4 short, clear, non-technical localized reasons for this classification',
          },
          recommendedNextSteps: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '3 to 6 clear actionable localized next steps',
          },
        },
        required: [
          'classification',
          'riskCode',
          'riskLevel',
          'warningSignsDetected',
          'reasons',
          'recommendedNextSteps',
        ],
      },
    },
  });

  const rawJson = (response.text ?? '').trim();
  if (!rawJson) {
    throw new Error('Empty response from Gemini API.');
  }

  const parsed = JSON.parse(rawJson) as Partial<AnalysisResult>;

  const classification: ScamClassification = VALID_CLASSIFICATIONS.includes(
    parsed.classification as ScamClassification
  )
    ? (parsed.classification as ScamClassification)
    : 'SUSPICIOUS – VERIFY FIRST';

  const riskCode: RiskCode =
    parsed.riskCode === 'HIGH' || parsed.riskCode === 'MEDIUM' || parsed.riskCode === 'LOW'
      ? parsed.riskCode
      : classification === 'LIKELY SCAM'
        ? 'HIGH'
        : classification === 'SUSPICIOUS – VERIFY FIRST'
          ? 'MEDIUM'
          : 'LOW';

  const cleanArray = (arr: unknown): string[] =>
    Array.isArray(arr) ? arr.map((v) => String(v).trim()).filter(Boolean).slice(0, 8) : [];

  const reasons = cleanArray(parsed.reasons);
  const recommendedNextSteps = cleanArray(parsed.recommendedNextSteps);

  return {
    classification,
    riskCode,
    riskLevel: String(parsed.riskLevel || LOCALIZED_STRINGS[lang].riskLevels[riskCode]).trim(),
    warningSignsDetected: cleanArray(parsed.warningSignsDetected),
    reasons: reasons.length > 0 ? reasons : [LOCALIZED_STRINGS[lang].reasons.no_warnings],
    recommendedNextSteps:
      recommendedNextSteps.length > 0
        ? recommendedNextSteps
        : LOCALIZED_STRINGS[lang].stepsMedium,
    analysisMode: 'ai',
    providerUsed: `Gemini (${GEMINI_MODEL})`,
    language: lang,
    isDemo,
  };
}
