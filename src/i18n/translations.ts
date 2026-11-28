import type { DemoScenario, SupportedLanguage } from '../types.ts';

export interface LanguageMeta {
  code: SupportedLanguage;
  nativeLabel: string;
  englishLabel: string;
  speechLang: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageMeta[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', speechLang: 'en-IN', dir: 'ltr' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', speechLang: 'hi-IN', dir: 'ltr' },
  { code: 'mr', nativeLabel: 'मराठी', englishLabel: 'Marathi', speechLang: 'mr-IN', dir: 'ltr' },
  { code: 'ur', nativeLabel: 'اردو', englishLabel: 'Urdu', speechLang: 'ur-IN', dir: 'rtl' },
];

export interface LocalizedContent {
  safetyBanner: string;
  navCheck: string;
  navDemos: string;
  navFamily: string;
  navSafety: string;
  brandTitle: string;
  tagline: string;
  inputHeading: string;
  liveCallNote: string;
  micIdle: string;
  micListening: string;
  micReadyNote: string;
  micUnsupported: string;
  micPermissionDenied: string;
  micLangUnsupported: string;
  micGenericError: string;
  textareaLabel: string;
  clearBtn: string;
  placeholder: string;
  sensitiveWarning: string;
  analyzeBtn: string;
  analyzingBtn: string;
  loadingText: string;
  emptyInputError: string;
  tryRuleDemoBtn: string;
  resultHeading: string;
  demoBanner: string;
  modeAiLabel: string;
  modeRuleLabel: string;
  listenBtn: string;
  stopListenBtn: string;
  ttsUnsupported: string;
  ttsNoVoice: string;
  riskLevelPrefix: string;
  warningsHeading: string;
  noWarningsText: string;
  reasonsHeading: string;
  stepsHeading: string;
  helplineTitle: string;
  helplineBodyPrefix: string;
  helplineBodyMiddle: string;
  disclaimer: string;
  familyHeading: string;
  familyIntro: string;
  trustedNameLabel: string;
  trustedNamePlaceholder: string;
  trustedPhoneLabel: string;
  trustedPhonePlaceholder: string;
  familyMessageLabel: string;
  whatsappBtn: string;
  nativeShareBtn: string;
  copyBtn: string;
  copiedStatus: string;
  whatsappOpenedStatus: string;
  nativeShareUnsupported: string;
  demoHeading: string;
  demoIntro: string;
  demoItemTag: string;
  privacyHeading: string;
  privacyPoints: { title: string; body: string }[];
  footerNote: string;
  classificationLabels: {
    'LIKELY SCAM': string;
    'SUSPICIOUS – VERIFY FIRST': string;
    'NO CLEAR WARNING SIGNS': string;
  };
  demos: DemoScenario[];
}

export const TRANSLATIONS: Record<SupportedLanguage, LocalizedContent> = {
  en: {
    safetyBanner: 'Never share your OTP or UPI PIN with anyone.',
    navCheck: 'Check Now',
    navDemos: 'Demo Examples',
    navFamily: 'Family Help',
    navSafety: 'Privacy & Safety',
    brandTitle: 'Awaaz Kavach',
    tagline: "Speak it. We'll help you check if it's a scam.",
    inputHeading: 'Check a Call, Message, or Payment Request',
    liveCallNote:
      'Awaaz Kavach cannot listen to live phone calls automatically. Tap the microphone to describe what happened in your own words, or type/paste the message below.',
    micIdle: 'Tell us what happened',
    micListening: 'Listening... Tap to stop',
    micReadyNote: 'Microphone is on. Speak clearly, then review your text below.',
    micUnsupported:
      'Voice input is not supported in this browser. Please type what happened below (voice works best in Google Chrome or Microsoft Edge).',
    micPermissionDenied:
      'Microphone access was blocked. Please allow microphone permission in your browser or type your situation below.',
    micLangUnsupported:
      'Voice recognition for this language is not available on this device. Please type your message below.',
    micGenericError: 'Could not hear clearly. Please try again or type your message below.',
    textareaLabel: 'Review or edit what happened before checking:',
    clearBtn: 'Clear',
    placeholder:
      'Example: Someone called claiming to be a bank officer and asked for my OTP to prevent my account from being blocked...',
    sensitiveWarning:
      'Please do not enter your real OTP, UPI PIN, password, or full card number. Describe what they asked for in simple words instead.',
    analyzeBtn: "Check If It's a Scam",
    analyzingBtn: 'Checking...',
    loadingText: 'Checking for scam warning signs...',
    emptyInputError: 'Please speak or type what happened before checking.',
    tryRuleDemoBtn: 'Run Rule-Based Demo Check Instead',
    resultHeading: 'Safety Assessment',
    demoBanner: 'Demo Example — For learning only (not a real report)',
    modeAiLabel: 'AI-Powered Risk Assessment',
    modeRuleLabel: 'Rule-Based Demonstration Mode (No AI Key)',
    listenBtn: 'Listen to Result',
    stopListenBtn: 'Stop Voice',
    ttsUnsupported: 'Voice playback is not supported in this browser.',
    ttsNoVoice:
      'No dedicated voice for this language was found on your device; playback uses your default system voice.',
    riskLevelPrefix: 'Risk Level:',
    warningsHeading: 'Warning Signs Detected',
    noWarningsText: 'No common scam warning signs detected in this description.',
    reasonsHeading: 'Why We Gave This Result',
    stepsHeading: 'Recommended Next Steps',
    helplineTitle: 'Need Urgent Fraud Help in India?',
    helplineBodyPrefix: 'Call the Indian Cybercrime Helpline at',
    helplineBodyMiddle: 'promptly, or file a report online at',
    disclaimer:
      'Important: This is an automated risk assessment, not a guarantee. Awaaz Kavach cannot verify a caller’s real identity. Always confirm through official bank or government channels.',
    familyHeading: 'Get Help From Someone You Trust',
    familyIntro:
      'If someone is rushing or scaring you, check with a family member or trusted friend first. Nothing is sent automatically unless you press a share button.',
    trustedNameLabel: "Trusted Person's Name",
    trustedNamePlaceholder: 'e.g., Rahul (Son)',
    trustedPhoneLabel: 'Phone / WhatsApp Number (optional)',
    trustedPhonePlaceholder: 'e.g., 9876543210',
    familyMessageLabel: 'Alert message to share (editable — never include OTPs or PINs):',
    whatsappBtn: 'Share via WhatsApp',
    nativeShareBtn: 'Share via Phone Menu',
    copyBtn: 'Copy Message',
    copiedStatus: 'Message copied. You can paste it into WhatsApp or SMS.',
    whatsappOpenedStatus: 'WhatsApp opened so you can review and send your message.',
    nativeShareUnsupported:
      'Phone share menu is unavailable in this browser. Please use Share via WhatsApp or Copy Message.',
    demoHeading: 'Try a Demo',
    demoIntro:
      'Tap any realistic example below to see how Awaaz Kavach checks common situations. These are sample examples, not real reports.',
    demoItemTag: 'Demo Example',
    privacyHeading: 'Your Privacy & Safety',
    privacyPoints: [
      {
        title: 'No recordings stored',
        body: 'Awaaz Kavach does not record, save, or keep history of your voice or typed descriptions.',
      },
      {
        title: 'No sensitive details needed',
        body: 'Never enter your OTP, UPI PIN, ATM PIN, banking password, or full card number.',
      },
      {
        title: 'What is processed',
        body: 'Only the text in the box is checked for scam patterns. When AI analysis is configured on the server, that text is analyzed via Gemini; otherwise, rule-based checks run without an API key.',
      },
      {
        title: 'No caller identity lookup',
        body: 'Awaaz Kavach cannot trace phone numbers or verify who actually sent a message.',
      },
    ],
    footerNote: 'Awaaz Kavach · Voice-First Digital Safety · Indian Cybercrime Helpline: 1930',
    classificationLabels: {
      'LIKELY SCAM': 'LIKELY SCAM',
      'SUSPICIOUS – VERIFY FIRST': 'SUSPICIOUS – VERIFY FIRST',
      'NO CLEAR WARNING SIGNS': 'NO CLEAR WARNING SIGNS',
    },
    demos: [
      {
        id: 'demo-bank-otp',
        title: '1. Fake bank officer asking for OTP',
        preview: 'Caller says your KYC expired and asks for a 6-digit OTP to keep your account open.',
        text: 'Someone called claiming to be an SBI bank officer. He said my KYC expired and my bank account will be blocked today unless I read out the 6-digit OTP that just arrived on my phone.',
      },
      {
        id: 'demo-digital-arrest',
        title: '2. Fake police threatening arrest over video call',
        preview: 'Video call claims an illegal parcel is in your name and demands money.',
        text: 'A man in police uniform called me on WhatsApp video call saying he is from Cyber Crime Police. He claimed an illegal courier parcel was found in my name and I am under digital arrest. He told me not to cut the call, not to tell my family, and to transfer money immediately.',
      },
      {
        id: 'demo-courier-link',
        title: '3. Courier scam asking for small payment via link',
        preview: 'SMS claims a parcel is stuck and asks you to click a link and pay Rs. 20.',
        text: 'I got an SMS saying my India Post courier parcel cannot be delivered because of an incomplete address. It asks me to click http://bit.ly/parcel-address-kyc and pay Rs. 20 with my debit card details to reschedule delivery.',
      },
      {
        id: 'demo-screen-share',
        title: '4. Unknown caller asking to install screen-sharing app',
        preview: 'Asks you to install AnyDesk / QuickSupport to receive a refund.',
        text: 'A caller claiming to be from electricity customer care said I will get a bill refund if I install the AnyDesk QuickSupport app from Play Store and tell him the 9-digit code shown on my screen.',
      },
      {
        id: 'demo-normal-bank',
        title: '5. Normal bank notification (no credential or payment request)',
        preview: 'Standard debit SMS reminding you never to share OTP or PIN.',
        text: 'Dear Customer, Rs. 450.00 has been debited from your A/c XX4321 via UPI on 28-Nov-26. Available balance is Rs. 12,500. If not done by you, contact official helpline on the back of your card. Bank never asks for OTP or PIN.',
      },
    ],
  },

  hi: {
    safetyBanner: 'अपना OTP या UPI PIN कभी भी किसी के साथ साझा न करें।',
    navCheck: 'जांच करें',
    navDemos: 'डेमो उदाहरण',
    navFamily: 'परिवार से मदद',
    navSafety: 'सुरक्षा और गोपनीयता',
    brandTitle: 'Awaaz Kavach',
    tagline: 'बोलकर बताएं। हम जांचने में मदद करेंगे कि यह धोखाधड़ी (स्कैम) है या नहीं।',
    inputHeading: 'कॉल, संदेश या पेमेंट रिक्वेस्ट की जांच करें',
    liveCallNote:
      'Awaaz Kavach लाइव फोन कॉल अपने आप नहीं सुन सकता। कृपया माइक दबाकर अपनी भाषा में बताएं कि क्या हुआ, या नीचे लिखें।',
    micIdle: 'बताएं क्या हुआ',
    micListening: 'सुन रहे हैं... रोकने के लिए दबाएं',
    micReadyNote: 'माइक चालू है। साफ बोलें, फिर नीचे लिखे संदेश को जांचें।',
    micUnsupported:
      'इस ब्राउज़र में आवाज से लिखने की सुविधा उपलब्ध नहीं है। कृपया नीचे लिखकर बताएं (Google Chrome या Microsoft Edge में आवाज सुविधा चलती है)।',
    micPermissionDenied:
      'माइक की अनुमति नहीं मिली है। कृपया ब्राउज़र में माइक की अनुमति दें या नीचे लिखें।',
    micLangUnsupported:
      'इस भाषा के लिए आवाज पहचान सुविधा इस डिवाइस पर उपलब्ध नहीं है। कृपया नीचे लिखें।',
    micGenericError: 'आवाज साफ सुनाई नहीं दी। कृपया दोबारा कोशिश करें या नीचे लिखें।',
    textareaLabel: 'जांचने से पहले अपना संदेश पढ़ें या सुधारें:',
    clearBtn: 'साफ करें',
    placeholder:
      'उदाहरण: किसी ने बैंक अधिकारी बनकर फोन किया और खाता बंद होने से बचाने के लिए OTP मांगा...',
    sensitiveWarning:
      'कृपया अपना असली OTP, UPI PIN, पासवर्ड या पूरा कार्ड नंबर न लिखें। केवल सरल शब्दों में बताएं कि उन्होंने क्या मांगा।',
    analyzeBtn: 'जांचें कि यह स्कैम है या नहीं',
    analyzingBtn: 'जांच हो रही है...',
    loadingText: 'खतरे के संकेतों की जांच हो रही है...',
    emptyInputError: 'जांच करने से पहले कृपया बोलकर या लिखकर बताएं कि क्या हुआ।',
    tryRuleDemoBtn: 'नियम-आधारित डेमो जांच चलाएं',
    resultHeading: 'सुरक्षा जांच परिणाम',
    demoBanner: 'डेमो उदाहरण — केवल सीखने के लिए (असली रिपोर्ट नहीं)',
    modeAiLabel: 'AI-आधारित जोखिम जांच',
    modeRuleLabel: 'नियम-आधारित डेमो मोड (बिना AI कुंजी)',
    listenBtn: 'परिणाम सुनें',
    stopListenBtn: 'आवाज रोकें',
    ttsUnsupported: 'इस ब्राउज़र में आवाज सुनने की सुविधा उपलब्ध नहीं है।',
    ttsNoVoice:
      'आपके डिवाइस में इस भाषा की अलग आवाज उपलब्ध नहीं है; डिफ़ॉल्ट सिस्टम आवाज का उपयोग हो रहा है।',
    riskLevelPrefix: 'खतरे का स्तर:',
    warningsHeading: 'पाए गए खतरे के संकेत',
    noWarningsText: 'इस विवरण में ठगी के सामान्य संकेत नहीं मिले।',
    reasonsHeading: 'यह परिणाम क्यों दिया गया',
    stepsHeading: 'अब आपको क्या करना चाहिए',
    helplineTitle: 'भारत में साइबर धोखाधड़ी की तुरंत मदद चाहिए?',
    helplineBodyPrefix: 'तुरंत भारतीय साइबर क्राइम हेल्पलाइन',
    helplineBodyMiddle: 'पर कॉल करें, या ऑनलाइन शिकायत दर्ज करें:',
    disclaimer:
      'महत्वपूर्ण: यह एक स्वचालित जोखिम आकलन है, कोई गारंटी नहीं। Awaaz Kavach कॉल करने वाले की असली पहचान की पुष्टि नहीं कर सकता। हमेशा बैंक या सरकारी विभाग के आधिकारिक नंबर से जांच करें।',
    familyHeading: 'किसी भरोसेमंद व्यक्ति से मदद लें',
    familyIntro:
      'अगर कोई आप पर दबाव डाल रहा है या डरा रहा है, तो पहले परिवार के किसी सदस्य या भरोसेमंद दोस्त से पूछें। आपके क्लिक किए बिना कोई संदेश अपने आप नहीं भेजा जाता।',
    trustedNameLabel: 'भरोसेमंद व्यक्ति का नाम',
    trustedNamePlaceholder: 'जैसे: राहुल (बेटा)',
    trustedPhoneLabel: 'फोन / WhatsApp नंबर (वैकल्पिक)',
    trustedPhonePlaceholder: 'जैसे: 9876543210',
    familyMessageLabel: 'साझा करने के लिए संदेश (आप बदल सकते हैं — OTP या PIN न लिखें):',
    whatsappBtn: 'WhatsApp पर भेजें',
    nativeShareBtn: 'फोन के शेयर मेन्यू से भेजें',
    copyBtn: 'संदेश कॉपी करें',
    copiedStatus: 'संदेश कॉपी हो गया। अब आप इसे WhatsApp या SMS में पेस्ट कर सकते हैं।',
    whatsappOpenedStatus: 'WhatsApp खुल गया है ताकि आप संदेश पढ़कर भेज सकें।',
    nativeShareUnsupported:
      'इस ब्राउज़र में फोन शेयर मेन्यू उपलब्ध नहीं है। कृपया WhatsApp या कॉपी बटन का उपयोग करें।',
    demoHeading: 'डेमो उदाहरण आज़माएं',
    demoIntro:
      'नीचे दिए गए किसी भी उदाहरण पर टैप करके देखें कि Awaaz Kavach कैसे जांच करता है। ये केवल नमूना उदाहरण हैं।',
    demoItemTag: 'डेमो उदाहरण',
    privacyHeading: 'आपकी गोपनीयता और सुरक्षा',
    privacyPoints: [
      {
        title: 'कोई रिकॉर्डिंग सेव नहीं होती',
        body: 'Awaaz Kavach आपकी आवाज या लिखे हुए संदेश का इतिहास सेव या स्टोर नहीं करता।',
      },
      {
        title: 'गोपनीय जानकारी की जरूरत नहीं',
        body: 'कभी भी अपना OTP, UPI PIN, ATM PIN, पासवर्ड या पूरा बैंक कार्ड नंबर न डालें।',
      },
      {
        title: 'क्या जांचा जाता है',
        body: 'केवल बॉक्स में लिखा संदेश ठगी के संकेतों के लिए जांचा जाता है। सर्वर पर AI उपलब्ध होने पर AI से, वरना बिना API कुंजी के नियम-आधारित जांच होती है।',
      },
      {
        title: 'कॉलर की पहचान संभव नहीं',
        body: 'Awaaz Kavach यह नहीं बता सकता कि फोन नंबर वास्तव में किसका है।',
      },
    ],
    footerNote: 'Awaaz Kavach · आवाज से डिजिटल सुरक्षा · भारतीय साइबर क्राइम हेल्पलाइन: 1930',
    classificationLabels: {
      'LIKELY SCAM': 'संभावित ठगी (LIKELY SCAM)',
      'SUSPICIOUS – VERIFY FIRST': 'संदिग्ध – पहले जांचें (SUSPICIOUS)',
      'NO CLEAR WARNING SIGNS': 'कोई स्पष्ट खतरा नहीं (NO CLEAR WARNING SIGNS)',
    },
    demos: [
      {
        id: 'demo-bank-otp',
        title: '1. नकली बैंक अधिकारी द्वारा OTP मांगना',
        preview: 'कॉलर कहता है KYC खत्म हो गई है और खाता बचाने के लिए 6 अंकों का OTP मांगता है।',
        text: 'किसी ने SBI बैंक अधिकारी बनकर फोन किया। उसने कहा कि मेरी KYC खत्म हो गई है और आज बैंक खाता बंद हो जाएगा। खाता बचाने के लिए उसने मेरे फोन पर आया 6 अंकों का OTP बताने को कहा।',
      },
      {
        id: 'demo-digital-arrest',
        title: '2. वीडियो कॉल पर नकली पुलिस की गिरफ्तारी की धमकी',
        preview: 'वीडियो कॉल पर अवैध पार्सल का डर दिखाकर तुरंत पैसे भेजने को कहना।',
        text: 'पुलिस की वर्दी में एक आदमी ने WhatsApp वीडियो कॉल करके कहा कि वह मुंबई साइबर पुलिस से है। उसने कहा कि मेरे नाम से एक अवैध कूरियर पार्सल पकड़ा गया है और मैं डिजिटल अरेस्ट में हूं। उसने फोन न काटने, परिवार को न बताने और तुरंत पैसे ट्रांसफर करने को कहा।',
      },
      {
        id: 'demo-courier-link',
        title: '3. कूरियर के नाम पर लिंक और छोटे भुगतान की ठगी',
        preview: 'SMS में पार्सल अटका होने की बात कहकर लिंक पर 20 रुपये देने को कहना।',
        text: 'मुझे एक SMS मिला कि पता अधूरा होने से मेरा कूरियर पार्सल अटका है। इसमें http://bit.ly/parcel-update लिंक पर क्लिक करके डिलीवरी के लिए 20 रुपये कार्ड से भरने को कहा गया है।',
      },
      {
        id: 'demo-screen-share',
        title: '4. स्क्रीन-शेयरिंग ऐप इंस्टॉल करने को कहना',
        preview: 'रिफंड देने के बहाने AnyDesk / QuickSupport ऐप डाउनलोड करवाना।',
        text: 'बिजली बिल रिफंड के नाम पर एक अनजान व्यक्ति ने फोन किया और कहा कि Play Store से AnyDesk QuickSupport ऐप इंस्टॉल करूं और स्क्रीन पर दिखने वाला 9 अंकों का कोड बताऊं।',
      },
      {
        id: 'demo-normal-bank',
        title: '5. सामान्य बैंक संदेश (बिना पासवर्ड या भुगतान की मांग)',
        preview: 'साधारण लेन-देन अलर्ट जिसमें साफ लिखा है कि बैंक OTP नहीं मांगता।',
        text: 'प्रिय ग्राहक, आपके खाते XX4321 से UPI द्वारा 450 रुपये खर्च हुए हैं। शेष राशि 12,500 रुपये है। यदि आपने यह नहीं किया है, तो कार्ड के पीछे दिए आधिकारिक नंबर पर संपर्क करें। बैंक कभी OTP या PIN नहीं मांगता।',
      },
    ],
  },

  mr: {
    safetyBanner: 'तुमचा OTP किंवा UPI PIN कधीही कोणाशीही शेअर करू नका.',
    navCheck: 'तपासा',
    navDemos: 'डेमो उदाहरणे',
    navFamily: 'कुटुंबाची मदत',
    navSafety: 'सुरक्षा आणि गोपनीयता',
    brandTitle: 'Awaaz Kavach',
    tagline: 'बोलून सांगा. हा फसवणुकीचा प्रकार आहे का ते तपासण्यास आम्ही मदत करू.',
    inputHeading: 'कॉल, मेसेज किंवा पेमेंट रिक्वेस्ट तपासा',
    liveCallNote:
      'Awaaz Kavach थेट फोन कॉल आपोआप ऐकू शकत नाही. कृपया माइक दाबून काय घडले ते तुमच्या शब्दांत सांगा किंवा खाली टाइप करा.',
    micIdle: 'काय घडले ते सांगा',
    micListening: 'ऐकत आहोत... थांबवण्यासाठी दाबा',
    micReadyNote: 'माइक सुरू आहे. स्पष्ट बोला आणि नंतर खालील मजकूर तपासा.',
    micUnsupported:
      'या ब्राउझरमध्ये आवाज इनपुट उपलब्ध नाही. कृपया खाली टाइप करा (Google Chrome किंवा Microsoft Edge मध्ये व्हॉइस सुविधा उत्तम चालते).',
    micPermissionDenied:
      'माइकची परवानगी नाकारली गेली आहे. कृपया ब्राउझरमध्ये परवानगी द्या किंवा खाली टाइप करा.',
    micLangUnsupported:
      'या डिव्हाइसवर या भाषेसाठी व्हॉइस ओळख उपलब्ध नाही. कृपया खाली टाइप करा.',
    micGenericError: 'आवाज स्पष्ट ऐकू आला नाही. कृपया पुन्हा प्रयत्न करा किंवा खाली टाइप करा.',
    textareaLabel: 'तपासण्यापूर्वी तुमचा संदेश वाचा किंवा बदला:',
    clearBtn: 'साफ करा',
    placeholder:
      'उदाहरण: कोणीतरी बँक अधिकारी असल्याचे सांगून खाते बंद होऊ नये म्हणून OTP मागितला...',
    sensitiveWarning:
      'कृपया तुमचा खरा OTP, UPI PIN, पासवर्ड किंवा कार्डचा पूर्ण नंबर टाकू नका. समोरच्याने काय मागितले ते साध्या शब्दांत लिहा.',
    analyzeBtn: 'फसवणूक आहे का ते तपासा',
    analyzingBtn: 'तपासत आहोत...',
    loadingText: 'धोक्याची चिन्हे तपासत आहोत...',
    emptyInputError: 'तपासण्यापूर्वी कृपया काय घडले ते बोला किंवा टाइप करा.',
    tryRuleDemoBtn: 'नियम-आधारित डेमो तपासणी चालवा',
    resultHeading: 'सुरक्षा तपासणी निकाल',
    demoBanner: 'डेमो उदाहरण — फक्त शिकण्यासाठी (खरी तक्रार नाही)',
    modeAiLabel: 'AI-आधारित धोका तपासणी',
    modeRuleLabel: 'नियम-आधारित डेमो मोड (AI की शिवाय)',
    listenBtn: 'निकाल ऐका',
    stopListenBtn: 'आवाज थांबवा',
    ttsUnsupported: 'या ब्राउझरमध्ये आवाज ऐकण्याची सुविधा उपलब्ध नाही.',
    ttsNoVoice:
      'तुमच्या डिव्हाइसवर या भाषेचा आवाज उपलब्ध नाही; सिस्टमचा डिफॉल्ट आवाज वापरला जात आहे.',
    riskLevelPrefix: 'धोक्याची पातळी:',
    warningsHeading: 'आढळलेली धोक्याची चिन्हे',
    noWarningsText: 'या वर्णनात फसवणुकीची सामान्य लक्षणे आढळली नाहीत.',
    reasonsHeading: 'हा निकाल का दिला',
    stepsHeading: 'पुढे तुम्ही काय करावे',
    helplineTitle: 'भारतात सायबर फसवणुकीसाठी तातडीची मदत हवी आहे का?',
    helplineBodyPrefix: 'तात्काळ भारतीय सायबर क्राइम हेल्पलाईन',
    helplineBodyMiddle: 'वर कॉल करा किंवा ऑनलाइन तक्रार नोंदवा:',
    disclaimer:
      'महत्त्वाचे: ही स्वयंचलित धोका तपासणी आहे, कोणतीही हमी नाही. Awaaz Kavach कॉल करणाऱ्याची खरी ओळख तपासू शकत नाही. नेहमी बँक किंवा सरकारी अधिकृत चॅनेलवरून खात्री करा.',
    familyHeading: 'विश्वासू व्यक्तीची मदत घ्या',
    familyIntro:
      'कोणी घाई करत असेल किंवा घाबरवत असेल, तर आधी कुटुंबातील सदस्याशी किंवा मित्राशी बोला. तुम्ही क्लिक केल्याशिवाय कोणताही मेसेज आपोआप पाठवला जात नाही.',
    trustedNameLabel: 'विश्वासू व्यक्तीचे नाव',
    trustedNamePlaceholder: 'उदा. राहुल (मुलगा)',
    trustedPhoneLabel: 'फोन / WhatsApp नंबर (ऐच्छिक)',
    trustedPhonePlaceholder: 'उदा. 9876543210',
    familyMessageLabel: 'शेअर करण्यासाठी मेसेज (तुम्ही बदलू शकता — OTP किंवा PIN लिहू नका):',
    whatsappBtn: 'WhatsApp वर पाठवा',
    nativeShareBtn: 'फोन मेन्यूद्वारे शेअर करा',
    copyBtn: 'मेसेज कॉपी करा',
    copiedStatus: 'मेसेज कॉपी झाला आहे. आता तुम्ही WhatsApp किंवा SMS मध्ये पेस्ट करू शकता.',
    whatsappOpenedStatus: 'WhatsApp उघडले आहे जेणेकरून तुम्ही मेसेज तपासून पाठवू शकाल.',
    nativeShareUnsupported:
      'या ब्राउझरमध्ये शेअर मेन्यू उपलब्ध नाही. कृपया WhatsApp किंवा कॉपी बटण वापरा.',
    demoHeading: 'डेमो उदाहरणे वापरून पहा',
    demoIntro:
      'खालील कोणत्याही उदाहरणावर टॅप करून Awaaz Kavach कसे तपासते ते पहा. ही केवळ नमुना उदाहरणे आहेत.',
    demoItemTag: 'डेमो उदाहरण',
    privacyHeading: 'तुमची गोपनीयता आणि सुरक्षा',
    privacyPoints: [
      {
        title: 'कोणतीही रेकॉर्डिंग साठवली जात नाही',
        body: 'Awaaz Kavach तुमचा आवाज किंवा टाइप केलेला मजकूर सेव्ह करत नाही.',
      },
      {
        title: 'गोपनीय माहितीची गरज नाही',
        body: 'कधीही तुमचा OTP, UPI PIN, ATM PIN, पासवर्ड किंवा कार्ड नंबर टाकू नका.',
      },
      {
        title: 'काय तपासले जाते',
        body: 'फक्त बॉक्समधील मजकूर फसवणुकीच्या लक्षणांसाठी तपासला जातो. सर्व्हरवर AI की असल्यास AI द्वारे, अन्यथा नियम-आधारित तपासणी होते.',
      },
      {
        title: 'कॉलरची ओळख तपासता येत नाही',
        body: 'Awaaz Kavach फोन नंबर कोणाचा आहे हे तपासू शकत नाही.',
      },
    ],
    footerNote: 'Awaaz Kavach · आवाज-आधारित डिजिटल सुरक्षा · सायबर क्राइम हेल्पलाईन: 1930',
    classificationLabels: {
      'LIKELY SCAM': 'संभाव्य फसवणूक (LIKELY SCAM)',
      'SUSPICIOUS – VERIFY FIRST': 'संशयास्पद – आधी खात्री करा',
      'NO CLEAR WARNING SIGNS': 'धोक्याची स्पष्ट चिन्हे नाहीत',
    },
    demos: [
      {
        id: 'demo-bank-otp',
        title: '1. बनावट बँक अधिकाऱ्याकडून OTP ची मागणी',
        preview: 'खाते बंद होईल असे सांगून 6 अंकी OTP मागणारा कॉल.',
        text: 'कोणीतरी SBI बँक अधिकारी असल्याचे सांगून फोन केला. त्याने सांगितले की माझी KYC संपली आहे आणि आज बँक खाते बंद होईल. खाते वाचवण्यासाठी फोनवर आलेला 6 अंकी OTP सांगण्यास सांगितले.',
      },
      {
        id: 'demo-digital-arrest',
        title: '2. व्हिडिओ कॉलवर पोलिसांची अटकेची धमकी',
        preview: 'बेकायदेशीर पार्सलचे नाव सांगून डिजिटल अरेस्ट आणि पैशांची मागणी.',
        text: 'पोलीस गणवेशातील एका व्यक्तीने WhatsApp व्हिडिओ कॉल करून सांगितले की तो सायबर पोलीस आहे. माझ्या नावावर बेकायदेशीर कुरिअर पार्सल सापडले असून मला डिजिटल अरेस्ट केले आहे. कॉल कट करू नका, कोणालाही सांगू नका आणि तातडीने पैसे पाठवा असे सांगितले.',
      },
      {
        id: 'demo-courier-link',
        title: '3. कुरिअर लिंकद्वारे लहान रकमेची फसवणूक',
        preview: 'पार्सल अडकल्याचे सांगून लिंकवर क्लिक करून 20 रुपये भरायला सांगणे.',
        text: 'मला SMS आला की पत्ता अपूर्ण असल्यामुळे माझे कुरिअर पार्सल अडकले आहे. डिलिव्हरीसाठी http://bit.ly/parcel-update लिंकवर क्लिक करून कार्डने 20 रुपये भरण्यास सांगितले आहे.',
      },
      {
        id: 'demo-screen-share',
        title: '4. स्क्रीन-शेअरिंग अॅप इन्स्टॉल करण्यास सांगणे',
        preview: 'रिफंड मिळवण्यासाठी AnyDesk / QuickSupport अॅप डाउनलोड करण्याचा सल्ला.',
        text: 'वीज बिल रिफंड देण्यासाठी एका अनोळखी व्यक्तीने फोन केला आणि Play Store वरून AnyDesk QuickSupport अॅप इन्स्टॉल करून स्क्रीनवरील 9 अंकी कोड सांगण्यास सांगितले.',
      },
      {
        id: 'demo-normal-bank',
        title: '5. नेहमीचा बँक मेसेज (पासवर्ड किंवा पैशांची मागणी नाही)',
        preview: 'सामान्य व्यवहार संदेश ज्यामध्ये बँक कधीही OTP मागत नाही असे लिहिले आहे.',
        text: 'प्रिय ग्राहक, तुमच्या खात्यातून XX4321 मधून UPI द्वारे 450 रुपये खर्च झाले आहेत. शिल्लक 12,500 रुपये आहे. हा व्यवहार तुम्ही केला नसेल तर कार्डच्या मागील अधिकृत नंबरवर संपर्क साधा. बँक कधीही OTP किंवा PIN विचारत नाही.',
      },
    ],
  },

  ur: {
    safetyBanner: 'اپنا OTP یا UPI PIN کبھی کسی کے ساتھ شیئر نہ کریں۔',
    navCheck: 'چیک کریں',
    navDemos: 'ڈیمو مثالیں',
    navFamily: 'اہلِ خانہ سے مدد',
    navSafety: 'حفاظت اور رازداری',
    brandTitle: 'Awaaz Kavach',
    tagline: 'بول کر بتائیں۔ ہم جانچنے میں مدد کریں گے کہ یہ دھوکہ (اسکیم) ہے یا نہیں۔',
    inputHeading: 'کال، پیغام یا ادائیگی کی درخواست چیک کریں',
    liveCallNote:
      'Awaaz Kavach لائیو فون کالز خودکار طریقے سے نہیں سن سکتا۔ براہ کرم مائیک دبا کر بتائیں کہ کیا ہوا، یا نیچے ٹائپ کریں۔',
    micIdle: 'بتائیں کیا ہوا',
    micListening: 'سن رہے ہیں... روکنے کے لیے دبائیں',
    micReadyNote: 'مائیک آن ہے۔ واضح بولیں اور پھر نیچے لکھا ہوا پیغام چیک کریں۔',
    micUnsupported:
      'اس براؤزر میں آواز کی سہولت دستیاب نہیں ہے۔ براہ کرم نیچے ٹائپ کریں (Google Chrome یا Edge میں آواز کی سہولت بہتر کام کرتی ہے)۔',
    micPermissionDenied:
      'مائیک کی اجازت نہیں ملی۔ براہ کرم براؤزر میں مائیک کی اجازت دیں یا نیچے ٹائپ کریں۔',
    micLangUnsupported:
      'اس زبان کے لیے آواز کی شناخت اس ڈیوائس پر دستیاب نہیں ہے۔ براہ کرم نیچے ٹائپ کریں۔',
    micGenericError: 'آواز واضح سنائی نہیں دی۔ براہ کرم دوبارہ کوشش کریں یا نیچے ٹائپ کریں۔',
    textareaLabel: 'چیک کرنے سے پہلے اپنا پیغام پڑھیں یا درست کریں:',
    clearBtn: 'صاف کریں',
    placeholder:
      'مثال: کسی نے بینک افسر بن کر کال کی اور اکاؤنٹ بند ہونے سے بچانے کے لیے OTP مانگا...',
    sensitiveWarning:
      'براہ کرم اپنا اصلی OTP، UPI PIN، پاس ورڈ یا کارڈ کا مکمل نمبر نہ لکھیں۔ صرف آسان الفاظ میں بتائیں کہ انہوں نے کیا مانگا۔',
    analyzeBtn: 'چیک کریں کہ یہ اسکیم ہے یا نہیں',
    analyzingBtn: 'جانچ ہو رہی ہے...',
    loadingText: 'خطرے کی علامات چیک کی جا رہی ہیں...',
    emptyInputError: 'جانچ کرنے سے پہلے براہ کرم بول کر یا لکھ کر بتائیں کہ کیا ہوا۔',
    tryRuleDemoBtn: 'اصولوں پر مبنی ڈیمو چیک چلائیں',
    resultHeading: 'حفاظتی جائزہ',
    demoBanner: 'ڈیمو مثال — صرف سیکھنے کے لیے (اصل رپورٹ نہیں)',
    modeAiLabel: 'AI پر مبنی خطرے کا جائزہ',
    modeRuleLabel: 'اصولوں پر مبنی ڈیمو موڈ (بغیر AI کلید)',
    listenBtn: 'نتیجہ سنیں',
    stopListenBtn: 'آواز روکیں',
    ttsUnsupported: 'اس براؤزر میں آواز سننے کی سہولت دستیاب نہیں ہے۔',
    ttsNoVoice:
      'اس ڈیوائس پر اس زبان کی مخصوص آواز دستیاب نہیں ہے؛ سسٹم کی عام آواز استعمال ہو رہی ہے۔',
    riskLevelPrefix: 'خطرے کی سطح:',
    warningsHeading: 'پائی گئی خطرے کی علامات',
    noWarningsText: 'اس تفصیل میں دھوکہ دہی کی عام علامات نہیں ملیں۔',
    reasonsHeading: 'یہ نتیجہ کیوں دیا گیا',
    stepsHeading: 'اب آپ کو کیا کرنا چاہیے',
    helplineTitle: 'بھارت میں سائبر فراڈ پر فوری مدد چاہیے؟',
    helplineBodyPrefix: 'فوراً بھارتی سائبر کرائم ہیلپ لائن',
    helplineBodyMiddle: 'پر کال کریں، یا آن لائن شکایت درج کریں:',
    disclaimer:
      'اہم: یہ ایک خودکار خطرے کا اندازہ ہے، کوئی ضمانت نہیں۔ Awaaz Kavach کال کرنے والے کی اصل شناخت کی تصدیق نہیں کر سکتا۔ ہمیشہ سرکاری بینک یا متعلقہ محکمے سے خود تصدیق کریں۔',
    familyHeading: 'کسی قابلِ اعتماد فرد سے مدد لیں',
    familyIntro:
      'اگر کوئی آپ پر دباؤ ڈال رہا ہے یا ڈرا رہا ہے تو پہلے گھر کے کسی فرد یا قابلِ اعتماد دوست سے مشورہ کریں۔ آپ کے کلک کے بغیر کوئی پیغام خودکار طریقے سے نہیں بھیجا جاتا۔',
    trustedNameLabel: 'قابلِ اعتماد فرد کا نام',
    trustedNamePlaceholder: 'مثلاً: راہول (بیٹا)',
    trustedPhoneLabel: 'فون / WhatsApp نمبر (اختیاری)',
    trustedPhonePlaceholder: 'مثلاً: 9876543210',
    familyMessageLabel: 'شیئر کرنے کے لیے پیغام (ترمیم ممکن ہے — OTP یا PIN نہ لکھیں):',
    whatsappBtn: 'WhatsApp پر بھیجیں',
    nativeShareBtn: 'فون کے شیئر مینو سے بھیجیں',
    copyBtn: 'پیغام کاپی کریں',
    copiedStatus: 'پیغام کاپی ہو گیا۔ اب آپ اسے WhatsApp یا SMS میں پیسٹ کر سکتے ہیں۔',
    whatsappOpenedStatus: 'WhatsApp کھل گیا ہے تاکہ آپ پیغام پڑھ کر بھیج سکیں۔',
    nativeShareUnsupported:
      'اس براؤزر میں شیئر مینو دستیاب نہیں ہے۔ براہ کرم WhatsApp یا کاپی بٹن استعمال کریں۔',
    demoHeading: 'ڈیمو مثالیں آزمائیں',
    demoIntro:
      'نیچے دی گئی کسی بھی مثال پر ٹیپ کر کے دیکھیں کہ Awaaz Kavach کیسے چیک کرتا ہے۔ یہ صرف نمونے کی مثالیں ہیں۔',
    demoItemTag: 'ڈیمو مثال',
    privacyHeading: 'آپ کی رازداری اور حفاظت',
    privacyPoints: [
      {
        title: 'کوئی ریکارڈنگ محفوظ نہیں ہوتی',
        body: 'Awaaz Kavach آپ کی آواز یا ٹائپ کردہ پیغامات محفوظ نہیں رکھتا۔',
      },
      {
        title: 'خفیہ تفصیلات کی ضرورت نہیں',
        body: 'کبھی بھی اپنا OTP، UPI PIN، ATM PIN، پاس ورڈ یا مکمل کارڈ نمبر نہ لکھیں۔',
      },
      {
        title: 'کیا چیک کیا جاتا ہے',
        body: 'صرف باکس میں لکھا متن خطرے کی علامات کے لیے چیک کیا جاتا ہے۔ سرور پر AI دستیاب ہونے پر AI سے، ورنہ اصولوں پر مبنی ڈیمو چیک چلتا ہے۔',
      },
      {
        title: 'کال کرنے والے کی شناخت ممکن نہیں',
        body: 'Awaaz Kavach یہ معلوم نہیں کر سکتا کہ فون نمبر کس کا ہے۔',
      },
    ],
    footerNote: 'Awaaz Kavach · آواز سے ڈیجیٹل حفاظت · بھارتی سائبر کرائم ہیلپ لائن: 1930',
    classificationLabels: {
      'LIKELY SCAM': 'ممکنہ دھوکہ دہی (LIKELY SCAM)',
      'SUSPICIOUS – VERIFY FIRST': 'مشکوک – پہلے تصدیق کریں',
      'NO CLEAR WARNING SIGNS': 'خطرے کی واضح علامت نہیں',
    },
    demos: [
      {
        id: 'demo-bank-otp',
        title: '1. جعلی بینک افسر کا OTP مانگنا',
        preview: 'کالر کہتا ہے KYC ختم ہو گئی ہے اور اکاؤنٹ بچانے کے لیے 6 ہندسوں کا OTP مانگتا ہے۔',
        text: 'کسی نے SBI بینک افسر بن کر کال کی۔ اس نے کہا میری KYC ختم ہو گئی ہے اور آج بینک اکاؤنٹ بند ہو جائے گا۔ اکاؤنٹ بچانے کے لیے اس نے میرے فون پر آیا 6 ہندسوں کا OTP بتانے کو کہا۔',
      },
      {
        id: 'demo-digital-arrest',
        title: '2. ویڈیو کال پر جعلی پولیس کی گرفتاری کی دھمکی',
        preview: 'ویڈیو کال پر غیر قانونی پارسل کا خوف دلا کر فوری پیسے مانگنا۔',
        text: 'پولیس کی وردی میں ایک شخص نے WhatsApp ویڈیو کال کر کے کہا کہ وہ سائبر کرائم پولیس سے ہے۔ اس نے دعویٰ کیا کہ میرے نام پر غیر قانونی کوریئر پارسل ملا ہے اور میں ڈیجیٹل اریسٹ میں ہوں۔ اس نے کال نہ کاٹنے، گھر والوں کو نہ بتانے اور فوری پیسے بھیجنے کو کہا۔',
      },
      {
        id: 'demo-courier-link',
        title: '3. کوریئر کے نام پر لنک اور معمولی ادائیگی کا دھوکہ',
        preview: 'SMS میں پارسل رکا ہونے کا بہانہ اور لنک پر 20 روپے ادا کرنے کو کہنا۔',
        text: 'مجھے ایک SMS ملا کہ پتہ نامکمل ہونے کی وجہ سے میرا کوریئر پارسل رکا ہوا ہے۔ اس میں http://bit.ly/parcel-update لنک پر کلک کر کے کارڈ سے 20 روپے ادا کرنے کو کہا گیا ہے۔',
      },
      {
        id: 'demo-screen-share',
        title: '4. اسکرین شیئرنگ ایپ انسٹال کرنے کو کہنا',
        preview: 'رقم واپسی کے بہانے AnyDesk / QuickSupport ایپ ڈاؤن لوڈ کروانا۔',
        text: 'بجلی بل کی رقم واپسی کے نام پر ایک انجان شخص نے کال کی اور کہا کہ Play Store سے AnyDesk QuickSupport ایپ انسٹال کروں اور اسکرین پر نظر آنے والا 9 ہندسوں کا کوڈ بتاؤں۔',
      },
      {
        id: 'demo-normal-bank',
        title: '5. عام بینک اطلاع (پاس ورڈ یا ادائیگی کا کوئی مطالبہ نہیں)',
        preview: 'معمول کا بینک میسج جس میں واضح لکھا ہے کہ بینک کبھی OTP نہیں مانگتا۔',
        text: 'معزز صارف، آپ کے اکاؤنٹ XX4321 سے UPI کے ذریعے 450 روپے ادا ہوئے ہیں۔ بقیہ رقم 12,500 روپے ہے۔ اگر یہ آپ نے نہیں کیا تو کارڈ کے پیچھے موجود سرکاری نمبر پر رابطہ کریں۔ بینک کبھی OTP یا PIN نہیں مانگتا۔',
      },
    ],
  },
};
