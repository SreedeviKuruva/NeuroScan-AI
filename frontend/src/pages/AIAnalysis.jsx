
import { useState, useEffect, useRef } from 'react'
import {
  Brain,
  Image as ImageIcon,
  AlertCircle,
  Activity,
  Volume2,
  Square,
} from 'lucide-react'
import { useLanguage } from '../LanguageContext'
import './AIAnalysis.css'

const STORAGE_KEY = 'neuroscan-latest-analysis'
const API_BASE = 'http://127.0.0.1:5000'

const translations = {
  en: {
    heading: 'AI Analysis',
    subtitle: 'Four visual outputs from your MRI analysis.',
    noAnalysis: 'No analysis available',
    uploadFirst: 'Please upload an MRI and complete AI analysis first.',
    completed: 'Analysis completed',
    original: 'Original MRI',
    originalDesc: 'Original uploaded brain MRI image',
    mask: 'Segmentation Mask',
    maskDesc: 'Predicted segmentation region',
    overlay: 'Segmentation Overlay',
    overlayDesc: 'Predicted region highlighted on MRI',
    heatmap: 'Saliency Heatmap',
    heatmapDesc: 'Model visual explanation map',
    unavailable: 'Image unavailable',
    details: 'Analysis Details',
    model: 'Model',
    inputSize: 'Input Size',
    threshold: 'Threshold',
    foreground: 'Foreground Area',
    notAvailable: 'Not available',
    disclaimer: 'Research prototype only. This segmentation output is not a medical diagnosis.',
    listen: 'Listen',
    stop: 'Stop',
    speaking: 'Speaking...',
    voiceUnavailable: 'Speech is not supported in this browser.',
    voiceTitle: 'AI Analysis Voice Explanation',
    intro: 'Welcome to NeuroScan AI. Your brain MRI analysis has been completed.',
    modelText: 'The artificial intelligence model used is',
    sizeText: 'The input image size is',
    thresholdText: 'The segmentation threshold is',
    foregroundText: 'The highlighted foreground area percentage is',
    foregroundNote: 'This percentage represents the pixels highlighted by the segmentation model. It is not a tumor size, disease severity, or medical diagnosis.',
    originalVoice: 'First, this is the original MRI image uploaded for analysis.',
    maskVoice: 'Second, this is the segmentation mask showing the region identified by the model.',
    overlayVoice: 'Third, this is the segmentation overlay, which displays the highlighted region on the original MRI image.',
    heatmapVoice: 'Fourth, this is the saliency heatmap, a visual explanation map from the model.',
    disclaimerVoice: 'Important medical notice. NeuroScan AI is an experimental research prototype. Its segmentation output is not a medical diagnosis. Please consult a qualified medical professional for clinical interpretation.',
    endVoice: 'Thank you for using NeuroScan AI.',
  },

  te: {
    heading: 'AI విశ్లేషణ',
    subtitle: 'మీ MRI విశ్లేషణకు సంబంధించిన నాలుగు చిత్రాలు.',
    noAnalysis: 'విశ్లేషణ అందుబాటులో లేదు',
    uploadFirst: 'ముందుగా MRI చిత్రాన్ని అప్‌లోడ్ చేసి AI విశ్లేషణ పూర్తి చేయండి.',
    completed: 'విశ్లేషణ పూర్తయింది',
    original: 'అసలు MRI చిత్రం',
    originalDesc: 'మీరు అప్‌లోడ్ చేసిన అసలు మెదడు MRI చిత్రం',
    mask: 'సెగ్మెంటేషన్ మాస్క్',
    maskDesc: 'AI గుర్తించిన ప్రాంతం',
    overlay: 'సెగ్మెంటేషన్ ఓవర్‌లే',
    overlayDesc: 'MRI చిత్రంపై గుర్తించిన ప్రాంతం',
    heatmap: 'సాలియెన్సీ హీట్‌మ్యాప్',
    heatmapDesc: 'AI మోడల్ విశ్లేషణ వివరణ చిత్రం',
    unavailable: 'చిత్రం అందుబాటులో లేదు',
    details: 'విశ్లేషణ వివరాలు',
    model: 'మోడల్',
    inputSize: 'ఇన్‌పుట్ పరిమాణం',
    threshold: 'థ్రెషోల్డ్',
    foreground: 'గుర్తించిన ప్రాంతం',
    notAvailable: 'అందుబాటులో లేదు',
    disclaimer: 'ఇది పరిశోధన ప్రోటోటైప్ మాత్రమే. ఈ సెగ్మెంటేషన్ ఫలితం వైద్య నిర్ధారణ కాదు.',
    listen: 'వినండి',
    stop: 'ఆపండి',
    speaking: 'వాయిస్ వివరణ వినిపిస్తోంది...',
    voiceUnavailable: 'ఈ బ్రౌజర్‌లో వాయిస్ సదుపాయం అందుబాటులో లేదు.',
    voiceTitle: 'AI విశ్లేషణ వాయిస్ వివరణ',
    intro: 'న్యూరోస్కాన్ ఏ ఐ కి స్వాగతం. మీ మెదడు ఎం ఆర్ ఐ విశ్లేషణ పూర్తయింది.',
    modelText: 'ఈ విశ్లేషణకు ఉపయోగించిన ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ మోడల్',
    sizeText: 'ఇన్‌పుట్ చిత్రం పరిమాణం',
    thresholdText: 'సెగ్మెంటేషన్ థ్రెషోల్డ్',
    foregroundText: 'మోడల్ గుర్తించిన ఫోర్‌గ్రౌండ్ ప్రాంతం శాతం',
    foregroundNote: 'ఈ శాతం సెగ్మెంటేషన్ మోడల్ గుర్తించిన చిత్రంలోని పిక్సెల్స్ ప్రాంతాన్ని సూచిస్తుంది. ఇది ట్యూమర్ పరిమాణం కాదు, వ్యాధి తీవ్రత కాదు, వైద్య నిర్ధారణ కూడా కాదు.',
    originalVoice: 'మొదటిది, విశ్లేషణ కోసం మీరు అప్‌లోడ్ చేసిన అసలు ఎం ఆర్ ఐ చిత్రం.',
    maskVoice: 'రెండవది, ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ మోడల్ గుర్తించిన ప్రాంతాన్ని చూపించే సెగ్మెంటేషన్ మాస్క్.',
    overlayVoice: 'మూడవది, అసలు ఎం ఆర్ ఐ చిత్రంపై గుర్తించిన ప్రాంతాన్ని హైలైట్ చేసే సెగ్మెంటేషన్ ఓవర్‌లే.',
    heatmapVoice: 'నాలుగవది, మోడల్ యొక్క దృశ్య వివరణను చూపించే సాలియెన్సీ హీట్‌మ్యాప్.',
    disclaimerVoice: 'ముఖ్యమైన వైద్య సూచన. న్యూరోస్కాన్ ఏ ఐ ఒక పరిశోధన ప్రోటోటైప్ మాత్రమే. దీని సెగ్మెంటేషన్ ఫలితం వైద్య నిర్ధారణ కాదు. వైద్యపరమైన అర్థం తెలుసుకోవడానికి అర్హత కలిగిన వైద్య నిపుణుడిని సంప్రదించండి.',
    endVoice: 'న్యూరోస్కాన్ ఏ ఐ ఉపయోగించినందుకు ధన్యవాదాలు.',
  },

  hi: {
    heading: 'AI विश्लेषण',
    subtitle: 'आपके MRI विश्लेषण के चार दृश्य परिणाम।',
    noAnalysis: 'कोई विश्लेषण उपलब्ध नहीं है',
    uploadFirst: 'कृपया पहले MRI अपलोड करें और AI विश्लेषण पूरा करें।',
    completed: 'विश्लेषण पूरा हुआ',
    original: 'मूल MRI',
    originalDesc: 'अपलोड की गई मूल मस्तिष्क MRI छवि',
    mask: 'सेगमेंटेशन मास्क',
    maskDesc: 'AI द्वारा पहचाना गया क्षेत्र',
    overlay: 'सेगमेंटेशन ओवरले',
    overlayDesc: 'MRI पर हाइलाइट किया गया पहचाना गया क्षेत्र',
    heatmap: 'सैलियेंसी हीटमैप',
    heatmapDesc: 'मॉडल का दृश्य स्पष्टीकरण मानचित्र',
    unavailable: 'छवि उपलब्ध नहीं है',
    details: 'विश्लेषण विवरण',
    model: 'मॉडल',
    inputSize: 'इनपुट आकार',
    threshold: 'थ्रेशोल्ड',
    foreground: 'पहचाना गया क्षेत्र',
    notAvailable: 'उपलब्ध नहीं',
    disclaimer: 'यह केवल एक शोध प्रोटोटाइप है। यह सेगमेंटेशन परिणाम चिकित्सा निदान नहीं है।',
    listen: 'सुनें',
    stop: 'रोकें',
    speaking: 'आवाज़ चल रही है...',
    voiceUnavailable: 'इस ब्राउज़र में वॉइस सुविधा उपलब्ध नहीं है।',
    voiceTitle: 'AI विश्लेषण की आवाज़ में व्याख्या',
    intro: 'न्यूरोस्कैन ए आई में आपका स्वागत है। आपके मस्तिष्क एम आर आई का विश्लेषण पूरा हो गया है।',
    modelText: 'इस विश्लेषण में उपयोग किया गया आर्टिफिशियल इंटेलिजेंस मॉडल',
    sizeText: 'इनपुट छवि का आकार',
    thresholdText: 'सेगमेंटेशन थ्रेशोल्ड',
    foregroundText: 'मॉडल द्वारा पहचाने गए फोरग्राउंड क्षेत्र का प्रतिशत',
    foregroundNote: 'यह प्रतिशत सेगमेंटेशन मॉडल द्वारा हाइलाइट किए गए पिक्सेल क्षेत्र को दर्शाता है। यह ट्यूमर का आकार, बीमारी की गंभीरता या चिकित्सा निदान नहीं है।',
    originalVoice: 'पहली छवि विश्लेषण के लिए अपलोड की गई मूल एम आर आई छवि है।',
    maskVoice: 'दूसरी छवि सेगमेंटेशन मास्क है, जो मॉडल द्वारा पहचाने गए क्षेत्र को दिखाती है।',
    overlayVoice: 'तीसरी छवि सेगमेंटेशन ओवरले है, जो मूल एम आर आई पर पहचाने गए क्षेत्र को हाइलाइट करती है।',
    heatmapVoice: 'चौथी छवि सैलियेंसी हीटमैप है, जो मॉडल की दृश्य व्याख्या दिखाती है।',
    disclaimerVoice: 'महत्वपूर्ण चिकित्सा सूचना। न्यूरोस्कैन ए आई एक प्रयोगात्मक शोध प्रोटोटाइप है। इसका सेगमेंटेशन परिणाम चिकित्सा निदान नहीं है। चिकित्सकीय व्याख्या के लिए योग्य डॉक्टर से परामर्श करें।',
    endVoice: 'न्यूरोस्कैन ए आई का उपयोग करने के लिए धन्यवाद।',
  },

  kn: {
    heading: 'AI ವಿಶ್ಲೇಷಣೆ',
    subtitle: 'ನಿಮ್ಮ MRI ವಿಶ್ಲೇಷಣೆಯ ನಾಲ್ಕು ಚಿತ್ರಗಳು.',
    noAnalysis: 'ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿಲ್ಲ',
    uploadFirst: 'ಮೊದಲು MRI ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ AI ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    completed: 'ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
    original: 'ಮೂಲ MRI ಚಿತ್ರ',
    originalDesc: 'ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಮೂಲ ಮೆದುಳಿನ MRI ಚಿತ್ರ',
    mask: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್',
    maskDesc: 'AI ಗುರುತಿಸಿದ ಪ್ರದೇಶ',
    overlay: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಓವರ್‌ಲೇ',
    overlayDesc: 'MRI ಚಿತ್ರದ ಮೇಲೆ ಗುರುತಿಸಿದ ಪ್ರದೇಶ',
    heatmap: 'ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್',
    heatmapDesc: 'AI ಮಾದರಿಯ ದೃಶ್ಯ ವಿವರಣೆ ಚಿತ್ರ',
    unavailable: 'ಚಿತ್ರ ಲಭ್ಯವಿಲ್ಲ',
    details: 'ವಿಶ್ಲೇಷಣೆ ವಿವರಗಳು',
    model: 'ಮಾದರಿ',
    inputSize: 'ಇನ್‌ಪುಟ್ ಗಾತ್ರ',
    threshold: 'ಥ್ರೆಶೋಲ್ಡ್',
    foreground: 'ಗುರುತಿಸಿದ ಪ್ರದೇಶ',
    notAvailable: 'ಲಭ್ಯವಿಲ್ಲ',
    disclaimer: 'ಇದು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ಈ ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶವು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    listen: 'ಕೇಳಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    speaking: 'ಧ್ವನಿ ವಿವರಣೆ ನಡೆಯುತ್ತಿದೆ...',
    voiceUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ.',
    voiceTitle: 'AI ವಿಶ್ಲೇಷಣೆಯ ಧ್ವನಿ ವಿವರಣೆ',
    intro: 'ನ್ಯೂರೋಸ್ಕ್ಯಾನ್ ಎ ಐ ಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಮೆದುಳಿನ ಎಂ ಆರ್ ಐ ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ.',
    modelText: 'ಈ ವಿಶ್ಲೇಷಣೆಗೆ ಬಳಸಿದ ಆರ್ಟಿಫಿಷಿಯಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಮಾದರಿ',
    sizeText: 'ಇನ್‌ಪುಟ್ ಚಿತ್ರದ ಗಾತ್ರ',
    thresholdText: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಥ್ರೆಶೋಲ್ಡ್',
    foregroundText: 'ಮಾದರಿ ಗುರುತಿಸಿದ ಫೋರ್‌ಗ್ರೌಂಡ್ ಪ್ರದೇಶದ ಶೇಕಡಾವಾರು',
    foregroundNote: 'ಈ ಶೇಕಡಾವಾರು ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾದರಿ ಹೈಲೈಟ್ ಮಾಡಿದ ಪಿಕ್ಸೆಲ್ ಪ್ರದೇಶವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇದು ಟ್ಯೂಮರ್ ಗಾತ್ರ, ರೋಗದ ತೀವ್ರತೆ ಅಥವಾ ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    originalVoice: 'ಮೊದಲನೆಯದು, ವಿಶ್ಲೇಷಣೆಗಾಗಿ ನೀವು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಮೂಲ ಎಂ ಆರ್ ಐ ಚಿತ್ರ.',
    maskVoice: 'ಎರಡನೆಯದು, ಮಾದರಿ ಗುರುತಿಸಿದ ಪ್ರದೇಶವನ್ನು ತೋರಿಸುವ ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್.',
    overlayVoice: 'ಮೂರನೆಯದು, ಮೂಲ ಎಂ ಆರ್ ಐ ಚಿತ್ರದ ಮೇಲೆ ಗುರುತಿಸಿದ ಪ್ರದೇಶವನ್ನು ಹೈಲೈಟ್ ಮಾಡುವ ಸೆಗ್ಮೆಂಟೇಶನ್ ಓವರ್‌ಲೇ.',
    heatmapVoice: 'ನಾಲ್ಕನೆಯದು, ಮಾದರಿಯ ದೃಶ್ಯ ವಿವರಣೆಯನ್ನು ತೋರಿಸುವ ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್.',
    disclaimerVoice: 'ಪ್ರಮುಖ ವೈದ್ಯಕೀಯ ಸೂಚನೆ. ನ್ಯೂರೋಸ್ಕ್ಯಾನ್ ಎ ಐ ಒಂದು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ಇದರ ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶ ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ವೈದ್ಯಕೀಯ ಅರ್ಥೈಸುವಿಕೆಗಾಗಿ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    endVoice: 'ನ್ಯೂರೋಸ್ಕ್ಯಾನ್ ಎ ಐ ಬಳಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.',
  },
}

function loadAnalysis() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    console.error('Analysis loading error:', error)
    return null
  }
}

function getImageUrl(path) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`
}

const speechLanguages = {
  en: 'en-US',
  te: 'te-IN',
  hi: 'hi-IN',
  kn: 'kn-IN',
}

function AIAnalysis() {
  const [analysis] = useState(loadAnalysis)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const { language } = useLanguage()

  const utteranceRef = useRef(null)

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key

  const results = analysis?.results

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const stopVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }

    utteranceRef.current = null
    setIsSpeaking(false)
  }

  const buildVoiceExplanation = () => {
    const model = analysis.model || 'NeuroScan AI U-Net V3'
    const imageSize = analysis.image_size || 256
    const threshold = analysis.threshold ?? 0.5

    const foreground =
      typeof results.foreground_pixel_percentage === 'number'
        ? `${results.foreground_pixel_percentage.toFixed(2)} percent`
        : t('notAvailable')

    return [
      t('intro'),
      `${t('modelText')} ${model}.`,
      `${t('sizeText')} ${imageSize} by ${imageSize}.`,
      `${t('thresholdText')} ${threshold}.`,
      `${t('foregroundText')} ${foreground}.`,
      t('foregroundNote'),
      t('originalVoice'),
      t('maskVoice'),
      t('overlayVoice'),
      t('heatmapVoice'),
      t('disclaimerVoice'),
      t('endVoice'),
    ].join(' ')
  }

  const startVoice = () => {
    if (!('speechSynthesis' in window)) {
      window.alert(t('voiceUnavailable'))
      return
    }

    stopVoice()

    const utterance = new SpeechSynthesisUtterance(
      buildVoiceExplanation()
    )

    const lang = speechLanguages[language] || 'en-US'
    utterance.lang = lang
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1

    const voices = window.speechSynthesis.getVoices()

    const matchingVoice = voices.find(
      (voice) => voice.lang.toLowerCase() === lang.toLowerCase()
    )

    const languageVoice = voices.find(
      (voice) =>
        voice.lang.toLowerCase().startsWith(language.toLowerCase())
    )

    if (matchingVoice || languageVoice) {
      utterance.voice = matchingVoice || languageVoice
    }

    utterance.onstart = () => setIsSpeaking(true)

    utterance.onend = () => {
      setIsSpeaking(false)
      utteranceRef.current = null
    }

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event.error)
      setIsSpeaking(false)
      utteranceRef.current = null
    }

    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }

  const images = [
    {
      title: t('original'),
      description: t('originalDesc'),
      image: results?.original_image,
    },
    {
      title: t('mask'),
      description: t('maskDesc'),
      image: results?.segmentation_mask,
    },
    {
      title: t('overlay'),
      description: t('overlayDesc'),
      image: results?.segmentation_overlay,
    },
    {
      title: t('heatmap'),
      description: t('heatmapDesc'),
      image: results?.saliency_heatmap,
    },
  ]

  return (
    <div className="ai-analysis-page">
      <div className="ai-analysis-heading">
        <div>
          <span className="ai-analysis-kicker">
            NEUROSCAN AI WORKSPACE
          </span>
          <h1>{t('heading')}</h1>
          <p>{t('subtitle')}</p>
        </div>

        <div className="ai-analysis-heading-icon">
          <Brain size={27} />
        </div>
      </div>

      {!results ? (
        <div className="ai-analysis-empty">
          <ImageIcon size={35} />
          <h2>{t('noAnalysis')}</h2>
          <p>{t('uploadFirst')}</p>
        </div>
      ) : (
        <>
          <div className="ai-analysis-status">
            <Activity size={20} />
            <div>
              <strong>{t('completed')}</strong>
              <span>{analysis.model || 'NeuroScan AI U-Net V3'}</span>
            </div>
          </div>

          {/* Voice Explanation Controls */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '14px',
              padding: '20px',
              marginBottom: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '14px',
            }}
          >
            <div>
              <h3
                style={{
                  margin: '0 0 5px',
                  color: '#25243a',
                  fontSize: '17px',
                }}
              >
                <Volume2
                  size={19}
                  style={{
                    display: 'inline',
                    verticalAlign: 'middle',
                    marginRight: '8px',
                    color: '#7357c8',
                  }}
                />
                {t('voiceTitle')}
              </h3>

              <p
                style={{
                  margin: 0,
                  color: '#77758a',
                  fontSize: '13px',
                }}
              >
                {isSpeaking ? t('speaking') : t('subtitle')}
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
              }}
            >
              <button
                type="button"
                onClick={startVoice}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: 'none',
                  borderRadius: '9px',
                  padding: '11px 21px',
                  background: '#7357c8',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                <Volume2 size={18} />
                {t('listen')}
              </button>

              <button
                type="button"
                onClick={stopVoice}
                disabled={!isSpeaking}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: '1px solid #dc6262',
                  borderRadius: '9px',
                  padding: '11px 21px',
                  background: isSpeaking ? '#fff1f1' : '#f5f5f5',
                  color: isSpeaking ? '#c33d3d' : '#999999',
                  fontWeight: 600,
                  cursor: isSpeaking ? 'pointer' : 'not-allowed',
                  fontSize: '14px',
                }}
              >
                <Square size={16} />
                {t('stop')}
              </button>
            </div>
          </div>

          <div className="ai-analysis-grid">
            {images.map((item) => (
              <div className="ai-output-card" key={item.title}>
                <div className="ai-output-image">
                  {item.image ? (
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.title}
                      onError={(e) => {
                        console.error(
                          'Image failed to load:',
                          item.title,
                          e.currentTarget.src
                        )
                      }}
                    />
                  ) : (
                    <div className="ai-output-missing">
                      <AlertCircle size={25} />
                      <span>{t('unavailable')}</span>
                    </div>
                  )}
                </div>

                <div className="ai-output-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-analysis-details">
            <h2>{t('details')}</h2>

            <div className="ai-detail-grid">
              <div>
                <span>{t('model')}</span>
                <strong>{analysis.model || 'U-Net V3'}</strong>
              </div>

              <div>
                <span>{t('inputSize')}</span>
                <strong>
                  {analysis.image_size || 256} × {analysis.image_size || 256}
                </strong>
              </div>

              <div>
                <span>{t('threshold')}</span>
                <strong>{analysis.threshold ?? 0.5}</strong>
              </div>

              <div>
                <span>{t('foreground')}</span>
                <strong>
                  {typeof results.foreground_pixel_percentage === 'number'
                    ? `${results.foreground_pixel_percentage.toFixed(2)}%`
                    : t('notAvailable')}
                </strong>
              </div>
            </div>
          </div>

          <div className="ai-analysis-disclaimer">
            <AlertCircle size={19} />
            <p>
              {analysis.disclaimer || t('disclaimer')}
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default AIAnalysis
