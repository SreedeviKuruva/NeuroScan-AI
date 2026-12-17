

import { useLanguage } from '../LanguageContext'

import {
  Languages,
  Brain,
  Server,
  ShieldCheck,
  Info,
  Cpu,
  Database,
  Code2,
  CheckCircle2,
} from 'lucide-react'

import './Settings.css'

const translations = {
  en: {
    kicker: 'WORKSPACE PREFERENCES',
    title: 'Settings',
    subtitle: 'Manage your NeuroScan AI workspace preferences and information.',
    languageTitle: 'Language Preferences',
    languageDesc: 'Choose your preferred workspace language.',
    languageNote: 'Your language preference is saved in this browser.',
    aiTitle: 'AI Model Information',
    aiDesc: 'Current brain MRI segmentation model.',
    modelName: 'Model Name',
    task: 'Task',
    dice: 'Mean Dice Score',
    iou: 'Mean IoU',
    dataset: 'Evaluation Dataset',
    testImages: 'Test Images',
    systemTitle: 'System Information',
    systemDesc: 'Technology stack used in this project.',
    frontend: 'Frontend',
    backend: 'AI Backend',
    api: 'REST API',
    database: 'Database',
    model: 'AI Model',
    privacyTitle: 'Privacy & Medical Disclaimer',
    privacyDesc: 'Important information about the use of this prototype.',
    disclaimer: 'NeuroScan AI is an educational and research prototype for brain MRI segmentation. It is not a certified medical device and does not provide a medical diagnosis. Segmentation outputs must not be used independently for clinical decisions. Qualified medical professionals should review medical findings.',
    privacyNote: 'Scan images are processed by the configured local application services. Database records store scan metadata and image paths. Review your local storage and database configuration when managing sensitive data.',
    footer: 'Research Workspace · U-Net V3',
  },

  te: {
    kicker: 'వర్క్‌స్పేస్ ప్రాధాన్యతలు',
    title: 'సెట్టింగ్స్',
    subtitle: 'మీ NeuroScan AI వర్క్‌స్పేస్ ప్రాధాన్యతలు మరియు సమాచారాన్ని నిర్వహించండి.',
    languageTitle: 'భాషా ప్రాధాన్యతలు',
    languageDesc: 'మీకు నచ్చిన భాషను ఎంచుకోండి.',
    languageNote: 'మీ భాషా ఎంపిక ఈ బ్రౌజర్‌లో సేవ్ అవుతుంది.',
    aiTitle: 'AI మోడల్ సమాచారం',
    aiDesc: 'ప్రస్తుత బ్రెయిన్ MRI సెగ్మెంటేషన్ మోడల్.',
    modelName: 'మోడల్ పేరు',
    task: 'పని',
    dice: 'సగటు Dice స్కోర్',
    iou: 'సగటు IoU',
    dataset: 'మూల్యాంకన డేటాసెట్',
    testImages: 'టెస్ట్ ఇమేజెస్',
    systemTitle: 'సిస్టమ్ సమాచారం',
    systemDesc: 'ఈ ప్రాజెక్ట్‌లో ఉపయోగించిన టెక్నాలజీలు.',
    frontend: 'ఫ్రంట్‌ఎండ్',
    backend: 'AI బ్యాక్‌ఎండ్',
    api: 'REST API',
    database: 'డేటాబేస్',
    model: 'AI మోడల్',
    privacyTitle: 'గోప్యత మరియు వైద్య నిరాకరణ',
    privacyDesc: 'ఈ ప్రోటోటైప్ వినియోగానికి సంబంధించిన ముఖ్యమైన సమాచారం.',
    disclaimer: 'NeuroScan AI అనేది బ్రెయిన్ MRI సెగ్మెంటేషన్ కోసం రూపొందించిన విద్యా మరియు పరిశోధనా ప్రోటోటైప్. ఇది ధృవీకరించబడిన వైద్య పరికరం కాదు మరియు వైద్య నిర్ధారణను అందించదు. సెగ్మెంటేషన్ ఫలితాలను స్వతంత్రంగా వైద్య నిర్ణయాల కోసం ఉపయోగించకూడదు. అర్హత కలిగిన వైద్య నిపుణులు ఫలితాలను పరిశీలించాలి.',
    privacyNote: 'స్కాన్ ఇమేజెస్ స్థానిక అప్లికేషన్ సేవల ద్వారా ప్రాసెస్ చేయబడతాయి. డేటాబేస్‌లో స్కాన్ వివరాలు మరియు ఇమేజ్ పాత్‌లు సేవ్ అవుతాయి. సున్నితమైన డేటాను నిర్వహించేటప్పుడు మీ లోకల్ స్టోరేజ్ మరియు డేటాబేస్ సెట్టింగ్స్‌ను పరిశీలించండి.',
    footer: 'పరిశోధనా వర్క్‌స్పేస్ · U-Net V3',
  },

  hi: {
    kicker: 'वर्कस्पेस प्राथमिकताएँ',
    title: 'सेटिंग्स',
    subtitle: 'अपने NeuroScan AI वर्कस्पेस की प्राथमिकताओं और जानकारी को प्रबंधित करें।',
    languageTitle: 'भाषा प्राथमिकताएँ',
    languageDesc: 'अपनी पसंदीदा भाषा चुनें।',
    languageNote: 'आपकी भाषा की पसंद इस ब्राउज़र में सेव होती है।',
    aiTitle: 'AI मॉडल की जानकारी',
    aiDesc: 'वर्तमान ब्रेन MRI सेगमेंटेशन मॉडल।',
    modelName: 'मॉडल का नाम',
    task: 'कार्य',
    dice: 'औसत Dice स्कोर',
    iou: 'औसत IoU',
    dataset: 'मूल्यांकन डेटासेट',
    testImages: 'टेस्ट इमेज',
    systemTitle: 'सिस्टम जानकारी',
    systemDesc: 'इस प्रोजेक्ट में उपयोग की गई तकनीकें।',
    frontend: 'फ्रंटएंड',
    backend: 'AI बैकएंड',
    api: 'REST API',
    database: 'डेटाबेस',
    model: 'AI मॉडल',
    privacyTitle: 'गोपनीयता और चिकित्सा अस्वीकरण',
    privacyDesc: 'इस प्रोटोटाइप के उपयोग से जुड़ी महत्वपूर्ण जानकारी।',
    disclaimer: 'NeuroScan AI ब्रेन MRI सेगमेंटेशन के लिए एक शैक्षिक और अनुसंधान प्रोटोटाइप है। यह प्रमाणित चिकित्सा उपकरण नहीं है और चिकित्सा निदान प्रदान नहीं करता है। सेगमेंटेशन परिणामों का स्वतंत्र रूप से चिकित्सा निर्णयों के लिए उपयोग नहीं किया जाना चाहिए। योग्य चिकित्सा विशेषज्ञों को परिणामों की समीक्षा करनी चाहिए।',
    privacyNote: 'स्कैन इमेज स्थानीय एप्लिकेशन सेवाओं द्वारा प्रोसेस की जाती हैं। डेटाबेस में स्कैन का विवरण और इमेज पाथ सेव होते हैं। संवेदनशील डेटा प्रबंधित करते समय अपनी स्थानीय स्टोरेज और डेटाबेस सेटिंग्स की समीक्षा करें।',
    footer: 'अनुसंधान वर्कस्पेस · U-Net V3',
  },

  kn: {
    kicker: 'ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆದ್ಯತೆಗಳು',
    title: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    subtitle: 'ನಿಮ್ಮ NeuroScan AI ವರ್ಕ್‌ಸ್ಪೇಸ್ ಆದ್ಯತೆಗಳು ಮತ್ತು ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ.',
    languageTitle: 'ಭಾಷೆಯ ಆದ್ಯತೆಗಳು',
    languageDesc: 'ನಿಮ್ಮ ಇಷ್ಟದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    languageNote: 'ನಿಮ್ಮ ಭಾಷೆಯ ಆಯ್ಕೆಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
    aiTitle: 'AI ಮಾದರಿ ಮಾಹಿತಿ',
    aiDesc: 'ಪ್ರಸ್ತುತ ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾದರಿ.',
    modelName: 'ಮಾದರಿಯ ಹೆಸರು',
    task: 'ಕಾರ್ಯ',
    dice: 'ಸರಾಸರಿ Dice ಸ್ಕೋರ್',
    iou: 'ಸರಾಸರಿ IoU',
    dataset: 'ಮೌಲ್ಯಮಾಪನ ಡೇಟಾಸೆಟ್',
    testImages: 'ಪರೀಕ್ಷಾ ಚಿತ್ರಗಳು',
    systemTitle: 'ಸಿಸ್ಟಮ್ ಮಾಹಿತಿ',
    systemDesc: 'ಈ ಯೋಜನೆಯಲ್ಲಿ ಬಳಸಲಾದ ತಂತ್ರಜ್ಞಾನಗಳು.',
    frontend: 'ಫ್ರಂಟ್‌ಎಂಡ್',
    backend: 'AI ಬ್ಯಾಕ್‌ಎಂಡ್',
    api: 'REST API',
    database: 'ಡೇಟಾಬೇಸ್',
    model: 'AI ಮಾದರಿ',
    privacyTitle: 'ಗೌಪ್ಯತೆ ಮತ್ತು ವೈದ್ಯಕೀಯ ಸೂಚನೆ',
    privacyDesc: 'ಈ ಪ್ರೋಟೋಟೈಪ್ ಬಳಕೆಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಮುಖ ಮಾಹಿತಿ.',
    disclaimer: 'NeuroScan AI ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್‌ಗಾಗಿ ರೂಪಿಸಲಾದ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಆಗಿದೆ. ಇದು ಪ್ರಮಾಣೀಕೃತ ವೈದ್ಯಕೀಯ ಸಾಧನವಲ್ಲ ಮತ್ತು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವನ್ನು ನೀಡುವುದಿಲ್ಲ. ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳಿಗೆ ಬಳಸಬಾರದು. ಅರ್ಹ ವೈದ್ಯಕೀಯ ವೃತ್ತಿಪರರು ಫಲಿತಾಂಶಗಳನ್ನು ಪರಿಶೀಲಿಸಬೇಕು.',
    privacyNote: 'ಸ್ಕ್ಯಾನ್ ಚಿತ್ರಗಳನ್ನು ಸ್ಥಳೀಯ ಅಪ್ಲಿಕೇಶನ್ ಸೇವೆಗಳ ಮೂಲಕ ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತದೆ. ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ವಿವರಗಳು ಮತ್ತು ಚಿತ್ರಗಳ ಪಥಗಳನ್ನು ಉಳಿಸಲಾಗುತ್ತದೆ. ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸುವಾಗ ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸಂಗ್ರಹಣೆ ಮತ್ತು ಡೇಟಾಬೇಸ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    footer: 'ಸಂಶೋಧನಾ ವರ್ಕ್‌ಸ್ಪೇಸ್ · U-Net V3',
  },
}

function SettingsPage() {
  const { language, changeLanguage } = useLanguage()

  const t = translations[language] || translations.en

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'te', label: 'తెలుగు' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'kn', label: 'ಕನ್ನಡ' },
  ]

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <span className="settings-kicker">{t.kicker}</span>
        <h1>{t.title}</h1>
        <p>{t.subtitle}</p>
      </div>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-icon">
            <Languages size={22} />
          </div>
          <div>
            <h2>{t.languageTitle}</h2>
            <p>{t.languageDesc}</p>
          </div>
        </div>

        <div className="language-options">
          {languages.map((item) => (
            <button
              key={item.code}
              className={`language-option ${language === item.code ? 'selected' : ''}`}
              onClick={() => changeLanguage(item.code)}
            >
              <span>{item.label}</span>
              {language === item.code && <CheckCircle2 size={19} />}
            </button>
          ))}
        </div>

        <p className="settings-note">{t.languageNote}</p>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-icon"><Brain size={22} /></div>
          <div>
            <h2>{t.aiTitle}</h2>
            <p>{t.aiDesc}</p>
          </div>
        </div>

        <div className="settings-info-grid">
          <div className="settings-info-item"><span>{t.modelName}</span><strong>NeuroScan AI U-Net V3</strong></div>
          <div className="settings-info-item"><span>{t.task}</span><strong>Brain MRI Segmentation</strong></div>
          <div className="settings-info-item"><span>{t.dice}</span><strong>79.55%</strong></div>
          <div className="settings-info-item"><span>{t.iou}</span><strong>71.43%</strong></div>
          <div className="settings-info-item"><span>{t.dataset}</span><strong>BRISC2025</strong></div>
          <div className="settings-info-item"><span>{t.testImages}</span><strong>860</strong></div>
        </div>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-icon"><Server size={22} /></div>
          <div>
            <h2>{t.systemTitle}</h2>
            <p>{t.systemDesc}</p>
          </div>
        </div>

        <div className="system-list">
          <div><Code2 size={18} /><span>{t.frontend}</span><strong>React + Vite</strong></div>
          <div><Cpu size={18} /><span>{t.backend}</span><strong>Python + Flask + PyTorch</strong></div>
          <div><Server size={18} /><span>{t.api}</span><strong>Java + Spring Boot</strong></div>
          <div><Database size={18} /><span>{t.database}</span><strong>MySQL 8.0</strong></div>
          <div><Brain size={18} /><span>{t.model}</span><strong>U-Net V3</strong></div>
        </div>
      </section>

      <section className="settings-card">
        <div className="settings-card-heading">
          <div className="settings-icon"><ShieldCheck size={22} /></div>
          <div>
            <h2>{t.privacyTitle}</h2>
            <p>{t.privacyDesc}</p>
          </div>
        </div>

        <div className="settings-disclaimer">
          <Info size={20} />
          <p>{t.disclaimer}</p>
        </div>

        <p className="settings-note">{t.privacyNote}</p>
      </section>

      <div className="settings-footer">
        <span>NeuroScan AI</span>
        <span>{t.footer}</span>
      </div>
    </div>
  )
}

export default SettingsPage
