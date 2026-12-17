
import { useEffect, useState } from 'react'
import {
  FileText,
  Download,
  Brain,
  Activity,
  ShieldCheck,
  Image,
  Microscope,
  Printer
} from 'lucide-react'
import { useLanguage } from '../LanguageContext'
import './Reports.css'

const STORAGE_KEY = 'neuroscan-latest-analysis'
const API_BASE = 'http://127.0.0.1:5000'

const translations = {
  en: {
    heading: 'Analysis Report',
    subtitle: 'Professional brain MRI segmentation analysis report.',
    print: 'Print / Save PDF',
    noReport: 'No Analysis Report Available',
    uploadFirst: 'Please upload and analyze an MRI image first. Your latest analysis report will appear here.',
    completed: 'Analysis Completed',
    research: 'MEDICAL IMAGING RESEARCH REPORT',
    summary: 'MRI Analysis Summary',
    summaryDesc: 'AI-assisted brain MRI segmentation and visualization report.',
    scanInfo: 'Scan Information',
    scanDesc: 'Details of the uploaded MRI scan',
    modelName: 'Model Name',
    imageSize: 'Image Size',
    threshold: 'Segmentation Threshold',
    foreground: 'Foreground Area',
    generated: 'Report Generated',
    analysisType: 'Analysis Type',
    brainMRI: 'Brain MRI Segmentation',
    results: 'Segmentation Results',
    resultsDesc: 'Original image and AI-generated visualizations',
    original: 'Original MRI',
    originalDesc: 'Uploaded brain MRI image',
    mask: 'Segmentation Mask',
    maskDesc: 'U-Net predicted segmentation mask',
    overlay: 'Segmentation Overlay',
    overlayDesc: 'Segmentation region overlaid on MRI',
    heatmap: 'Saliency Heatmap',
    heatmapDesc: 'AI visualization of highlighted image regions',
    metrics: 'Model Evaluation Reference',
    metricsDesc: 'Dataset-level test performance of U-Net V3',
    dice: 'Mean Dice Score',
    iou: 'Mean IoU',
    metricNote: 'These metrics represent dataset-level model evaluation on 860 BRISC2025 test images. They are not diagnostic accuracy or per-image confidence scores.',
    overview: 'Analysis Overview',
    overviewDesc: 'Segmentation output summary',
    overviewText1: 'The NeuroScan AI U-Net V3 model processed the uploaded brain MRI image and generated a predicted segmentation mask, overlay visualization, and saliency heatmap.',
    overviewText2: 'The foreground area represents the proportion of pixels classified as foreground by the segmentation model. This output is intended for educational and research review.',
    disclaimerTitle: 'Important Medical Disclaimer',
    disclaimer: 'NeuroScan AI is an educational and research prototype for brain MRI segmentation. This report does not provide a medical diagnosis and must not be used as a substitute for professional medical evaluation. All results require review by a qualified clinician.',
    footer: 'Brain MRI Segmentation Research Workspace',
    footerNote: 'Generated for research purposes',
    unavailable: 'Not available'
  },
  te: {
    heading: 'విశ్లేషణ నివేదిక',
    subtitle: 'మెదడు MRI సెగ్మెంటేషన్ విశ్లేషణ నివేదిక.',
    print: 'ప్రింట్ / PDF సేవ్',
    noReport: 'విశ్లేషణ నివేదిక అందుబాటులో లేదు',
    uploadFirst: 'ముందుగా MRI చిత్రాన్ని అప్‌లోడ్ చేసి విశ్లేషించండి. మీ తాజా నివేదిక ఇక్కడ కనిపిస్తుంది.',
    completed: 'విశ్లేషణ పూర్తయింది',
    research: 'మెడికల్ ఇమేజింగ్ పరిశోధన నివేదిక',
    summary: 'MRI విశ్లేషణ సారాంశం',
    summaryDesc: 'AI ఆధారిత మెదడు MRI సెగ్మెంటేషన్ మరియు చిత్ర నివేదిక.',
    scanInfo: 'స్కాన్ సమాచారం',
    scanDesc: 'అప్‌లోడ్ చేసిన MRI స్కాన్ వివరాలు',
    modelName: 'మోడల్ పేరు',
    imageSize: 'చిత్ర పరిమాణం',
    threshold: 'సెగ్మెంటేషన్ థ్రెషోల్డ్',
    foreground: 'గుర్తించిన ప్రాంతం',
    generated: 'నివేదిక రూపొందించిన తేదీ',
    analysisType: 'విశ్లేషణ రకం',
    brainMRI: 'మెదడు MRI సెగ్మెంటేషన్',
    results: 'సెగ్మెంటేషన్ ఫలితాలు',
    resultsDesc: 'అసలు చిత్రం మరియు AI రూపొందించిన చిత్రాలు',
    original: 'అసలు MRI',
    originalDesc: 'అప్‌లోడ్ చేసిన మెదడు MRI చిత్రం',
    mask: 'సెగ్మెంటేషన్ మాస్క్',
    maskDesc: 'U-Net గుర్తించిన సెగ్మెంటేషన్ ప్రాంతం',
    overlay: 'సెగ్మెంటేషన్ ఓవర్‌లే',
    overlayDesc: 'MRI చిత్రంపై గుర్తించిన ప్రాంతం',
    heatmap: 'సాలియెన్సీ హీట్‌మ్యాప్',
    heatmapDesc: 'AI గుర్తించిన ప్రాంతాల దృశ్య చిత్రం',
    metrics: 'మోడల్ పనితీరు వివరాలు',
    metricsDesc: 'U-Net V3 డేటాసెట్ పరీక్ష పనితీరు',
    dice: 'సగటు Dice స్కోర్',
    iou: 'సగటు IoU',
    metricNote: 'ఈ మెట్రిక్స్ 860 BRISC2025 పరీక్ష చిత్రాలపై మోడల్ పనితీరును సూచిస్తాయి. ఇవి వైద్య నిర్ధారణ ఖచ్చితత్వం లేదా వ్యక్తిగత చిత్ర విశ్వాస స్కోర్లు కావు.',
    overview: 'విశ్లేషణ అవలోకనం',
    overviewDesc: 'సెగ్మెంటేషన్ ఫలితాల సారాంశం',
    overviewText1: 'NeuroScan AI U-Net V3 మోడల్ అప్‌లోడ్ చేసిన మెదడు MRI చిత్రాన్ని విశ్లేషించి సెగ్మెంటేషన్ మాస్క్, ఓవర్‌లే చిత్రం మరియు సాలియెన్సీ హీట్‌మ్యాప్‌ను రూపొందించింది.',
    overviewText2: 'గుర్తించిన ప్రాంతం అనేది సెగ్మెంటేషన్ మోడల్ ఫోర్‌గ్రౌండ్‌గా వర్గీకరించిన పిక్సెల్‌ల శాతాన్ని సూచిస్తుంది. ఈ ఫలితాలు విద్యా మరియు పరిశోధన ప్రయోజనాల కోసం మాత్రమే.',
    disclaimerTitle: 'ముఖ్యమైన వైద్య హెచ్చరిక',
    disclaimer: 'NeuroScan AI అనేది మెదడు MRI సెగ్మెంటేషన్ కోసం రూపొందించిన విద్యా మరియు పరిశోధనా ప్రోటోటైప్ మాత్రమే. ఈ నివేదిక వైద్య నిర్ధారణను అందించదు. నిపుణుల వైద్య పరీక్షకు ఇది ప్రత్యామ్నాయం కాదు. అన్ని ఫలితాలను అర్హత కలిగిన వైద్య నిపుణుడు పరిశీలించాలి.',
    footer: 'మెదడు MRI సెగ్మెంటేషన్ పరిశోధన వర్క్‌స్పేస్',
    footerNote: 'పరిశోధన ప్రయోజనాల కోసం రూపొందించబడింది',
    unavailable: 'అందుబాటులో లేదు'
  },
  kn: {
    heading: 'ವಿಶ್ಲೇಷಣಾ ವರದಿ',
    subtitle: 'ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ವಿಶ್ಲೇಷಣಾ ವರದಿ.',
    print: 'ಪ್ರಿಂಟ್ / PDF ಉಳಿಸಿ',
    noReport: 'ವಿಶ್ಲೇಷಣಾ ವರದಿ ಲಭ್ಯವಿಲ್ಲ',
    uploadFirst: 'ಮೊದಲು MRI ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ವಿಶ್ಲೇಷಿಸಿ. ನಿಮ್ಮ ಇತ್ತೀಚಿನ ವರದಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
    completed: 'ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
    research: 'ವೈದ್ಯಕೀಯ ಚಿತ್ರಣ ಸಂಶೋಧನಾ ವರದಿ',
    summary: 'MRI ವಿಶ್ಲೇಷಣೆಯ ಸಾರಾಂಶ',
    summaryDesc: 'AI ಆಧಾರಿತ ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ಮತ್ತು ಚಿತ್ರ ವರದಿ.',
    scanInfo: 'ಸ್ಕ್ಯಾನ್ ಮಾಹಿತಿ',
    scanDesc: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ MRI ಸ್ಕ್ಯಾನ್ ವಿವರಗಳು',
    modelName: 'ಮಾದರಿಯ ಹೆಸರು',
    imageSize: 'ಚಿತ್ರದ ಗಾತ್ರ',
    threshold: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಥ್ರೆಶೋಲ್ಡ್',
    foreground: 'ಗುರುತಿಸಿದ ಪ್ರದೇಶ',
    generated: 'ವರದಿ ರಚಿಸಿದ ದಿನಾಂಕ',
    analysisType: 'ವಿಶ್ಲೇಷಣೆಯ ಪ್ರಕಾರ',
    brainMRI: 'ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್',
    results: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶಗಳು',
    resultsDesc: 'ಮೂಲ ಚಿತ್ರ ಮತ್ತು AI ರಚಿಸಿದ ದೃಶ್ಯಗಳು',
    original: 'ಮೂಲ MRI',
    originalDesc: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಮೆದುಳಿನ MRI ಚಿತ್ರ',
    mask: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್',
    maskDesc: 'U-Net ಊಹಿಸಿದ ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್',
    overlay: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಓವರ್‌ಲೇ',
    overlayDesc: 'MRI ಚಿತ್ರದ ಮೇಲಿನ ಸೆಗ್ಮೆಂಟೇಶನ್ ಪ್ರದೇಶ',
    heatmap: 'ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್',
    heatmapDesc: 'AI ಗುರುತಿಸಿದ ಪ್ರದೇಶಗಳ ದೃಶ್ಯ ಚಿತ್ರ',
    metrics: 'ಮಾದರಿ ಮೌಲ್ಯಮಾಪನ ವಿವರಗಳು',
    metricsDesc: 'U-Net V3 ಡೇಟಾಸೆಟ್ ಪರೀಕ್ಷಾ ಕಾರ್ಯಕ್ಷಮತೆ',
    dice: 'ಸರಾಸರಿ Dice ಸ್ಕೋರ್',
    iou: 'ಸರಾಸರಿ IoU',
    metricNote: 'ಈ ಮೆಟ್ರಿಕ್‌ಗಳು 860 BRISC2025 ಪರೀಕ್ಷಾ ಚಿತ್ರಗಳ ಮೇಲಿನ ಮಾದರಿಯ ಕಾರ್ಯಕ್ಷಮತೆಯನ್ನು ಸೂಚಿಸುತ್ತವೆ. ಇವು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯದ ನಿಖರತೆ ಅಥವಾ ವೈಯಕ್ತಿಕ ಚಿತ್ರದ ವಿಶ್ವಾಸ ಸ್ಕೋರ್‌ಗಳಲ್ಲ.',
    overview: 'ವಿಶ್ಲೇಷಣೆಯ ಅವಲೋಕನ',
    overviewDesc: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶಗಳ ಸಾರಾಂಶ',
    overviewText1: 'NeuroScan AI U-Net V3 ಮಾದರಿಯು ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಮೆದುಳಿನ MRI ಚಿತ್ರವನ್ನು ಸಂಸ್ಕರಿಸಿ ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್, ಓವರ್‌ಲೇ ಚಿತ್ರ ಮತ್ತು ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್ ರಚಿಸಿದೆ.',
    overviewText2: 'ಗುರುತಿಸಿದ ಪ್ರದೇಶವು ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾದರಿಯಿಂದ ಫೋರ್‌ಗ್ರೌಂಡ್ ಎಂದು ವರ್ಗೀಕರಿಸಲಾದ ಪಿಕ್ಸೆಲ್‌ಗಳ ಪ್ರಮಾಣವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಈ ಫಲಿತಾಂಶವು ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಂಶೋಧನಾ ಉದ್ದೇಶಗಳಿಗೆ ಮಾತ್ರ.',
    disclaimerTitle: 'ಪ್ರಮುಖ ವೈದ್ಯಕೀಯ ಎಚ್ಚರಿಕೆ',
    disclaimer: 'NeuroScan AI ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್‌ಗಾಗಿ ರಚಿಸಲಾದ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ಈ ವರದಿಯು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವನ್ನು ನೀಡುವುದಿಲ್ಲ ಮತ್ತು ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ ಮೌಲ್ಯಮಾಪನಕ್ಕೆ ಪರ್ಯಾಯವಲ್ಲ. ಎಲ್ಲಾ ಫಲಿತಾಂಶಗಳನ್ನು ಅರ್ಹ ವೈದ್ಯರು ಪರಿಶೀಲಿಸಬೇಕು.',
    footer: 'ಮೆದುಳಿನ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ಸಂಶೋಧನಾ ಕಾರ್ಯಕ್ಷೇತ್ರ',
    footerNote: 'ಸಂಶೋಧನಾ ಉದ್ದೇಶಗಳಿಗಾಗಿ ರಚಿಸಲಾಗಿದೆ',
    unavailable: 'ಲಭ್ಯವಿಲ್ಲ'
  },
  hi: {
    heading: 'विश्लेषण रिपोर्ट',
    subtitle: 'मस्तिष्क MRI सेगमेंटेशन विश्लेषण रिपोर्ट।',
    print: 'प्रिंट / PDF सेव करें',
    noReport: 'कोई विश्लेषण रिपोर्ट उपलब्ध नहीं है',
    uploadFirst: 'कृपया पहले MRI अपलोड करके उसका विश्लेषण करें। आपकी नवीनतम रिपोर्ट यहाँ दिखाई देगी।',
    completed: 'विश्लेषण पूरा हुआ',
    research: 'मेडिकल इमेजिंग अनुसंधान रिपोर्ट',
    summary: 'MRI विश्लेषण सारांश',
    summaryDesc: 'AI आधारित मस्तिष्क MRI सेगमेंटेशन और विज़ुअलाइज़ेशन रिपोर्ट।',
    scanInfo: 'स्कैन जानकारी',
    scanDesc: 'अपलोड किए गए MRI स्कैन का विवरण',
    modelName: 'मॉडल का नाम',
    imageSize: 'छवि का आकार',
    threshold: 'सेगमेंटेशन थ्रेशोल्ड',
    foreground: 'पहचाना गया क्षेत्र',
    generated: 'रिपोर्ट तैयार करने की तारीख',
    analysisType: 'विश्लेषण का प्रकार',
    brainMRI: 'मस्तिष्क MRI सेगमेंटेशन',
    results: 'सेगमेंटेशन परिणाम',
    resultsDesc: 'मूल छवि और AI द्वारा बनाए गए दृश्य',
    original: 'मूल MRI',
    originalDesc: 'अपलोड की गई मस्तिष्क MRI छवि',
    mask: 'सेगमेंटेशन मास्क',
    maskDesc: 'U-Net द्वारा अनुमानित सेगमेंटेशन मास्क',
    overlay: 'सेगमेंटेशन ओवरले',
    overlayDesc: 'MRI पर दिखाया गया सेगमेंटेशन क्षेत्र',
    heatmap: 'सैलियेंसी हीटमैप',
    heatmapDesc: 'AI द्वारा हाइलाइट किए गए क्षेत्रों का दृश्य',
    metrics: 'मॉडल मूल्यांकन विवरण',
    metricsDesc: 'U-Net V3 डेटासेट परीक्षण प्रदर्शन',
    dice: 'औसत Dice स्कोर',
    iou: 'औसत IoU',
    metricNote: 'ये मेट्रिक्स 860 BRISC2025 परीक्षण छवियों पर मॉडल के प्रदर्शन को दर्शाते हैं। ये चिकित्सा निदान की सटीकता या व्यक्तिगत छवि के विश्वास स्कोर नहीं हैं।',
    overview: 'विश्लेषण अवलोकन',
    overviewDesc: 'सेगमेंटेशन परिणामों का सारांश',
    overviewText1: 'NeuroScan AI U-Net V3 मॉडल ने अपलोड की गई मस्तिष्क MRI छवि को प्रोसेस करके सेगमेंटेशन मास्क, ओवरले विज़ुअलाइज़ेशन और सैलियेंसी हीटमैप बनाया।',
    overviewText2: 'पहचाना गया क्षेत्र उन पिक्सेल के अनुपात को दर्शाता है जिन्हें सेगमेंटेशन मॉडल ने फोरग्राउंड के रूप में वर्गीकृत किया है। यह परिणाम केवल शैक्षिक और अनुसंधान उद्देश्यों के लिए है।',
    disclaimerTitle: 'महत्वपूर्ण चिकित्सा अस्वीकरण',
    disclaimer: 'NeuroScan AI मस्तिष्क MRI सेगमेंटेशन के लिए एक शैक्षिक और अनुसंधान प्रोटोटाइप है। यह रिपोर्ट चिकित्सा निदान प्रदान नहीं करती और पेशेवर चिकित्सा मूल्यांकन का विकल्प नहीं है। सभी परिणामों की समीक्षा योग्य चिकित्सक द्वारा की जानी चाहिए।',
    footer: 'मस्तिष्क MRI सेगमेंटेशन अनुसंधान कार्यक्षेत्र',
    footerNote: 'अनुसंधान उद्देश्यों के लिए तैयार',
    unavailable: 'उपलब्ध नहीं'
  }
}

function getImageUrl(path) {
  if (!path) return ''
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  return `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`
}

function Reports() {
  const [analysis, setAnalysis] = useState(null)
  const { language } = useLanguage()

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key

  useEffect(() => {
    const loadReport = () => {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY)
        setAnalysis(saved ? JSON.parse(saved) : null)
      } catch (error) {
        console.error('Report loading error:', error)
        setAnalysis(null)
      }
    }

    loadReport()
    window.addEventListener('neuroscan-analysis-updated', loadReport)

    return () => {
      window.removeEventListener('neuroscan-analysis-updated', loadReport)
    }
  }, [])

  const results = analysis?.results

  const handlePrint = () => {
    window.print()
  }

  const imageItems = [
    {
      title: t('original'),
      description: t('originalDesc'),
      src: getImageUrl(results?.original_image)
    },
    {
      title: t('mask'),
      description: t('maskDesc'),
      src: getImageUrl(results?.segmentation_mask)
    },
    {
      title: t('overlay'),
      description: t('overlayDesc'),
      src: getImageUrl(results?.segmentation_overlay)
    },
    {
      title: t('heatmap'),
      description: t('heatmapDesc'),
      src: getImageUrl(results?.saliency_heatmap)
    }
  ]

  const foreground = results?.foreground_pixel_percentage

  const formattedForeground =
    foreground !== undefined && foreground !== null
      ? `${Number(foreground).toFixed(2)}%`
      : t('unavailable')

  const reportDate = analysis?.createdAt
    ? new Date(analysis.createdAt).toLocaleString()
    : new Date().toLocaleString()

  return (
    <div className="reports-page">
      <div className="reports-heading no-print">
        <div>
          <span className="reports-kicker">
            NEUROSCAN AI WORKSPACE
          </span>
          <h1>{t('heading')}</h1>
          <p>{t('subtitle')}</p>
        </div>

        <button
          className="report-print-button"
          onClick={handlePrint}
          disabled={!analysis}
        >
          <Printer size={18} />
          {t('print')}
          <Download size={16} />
        </button>
      </div>

      {!analysis || !results ? (
        <div className="report-empty no-print">
          <div className="report-empty-icon">
            <FileText size={35} />
          </div>
          <h2>{t('noReport')}</h2>
          <p>{t('uploadFirst')}</p>
        </div>
      ) : (
        <div className="report-document">
          <div className="report-document-header">
            <div className="report-brand">
              <div className="report-brand-icon">
                <Brain size={29} />
              </div>
              <div>
                <h2>NeuroScan <span>AI</span></h2>
                <p>BRAIN MRI SEGMENTATION SYSTEM</p>
              </div>
            </div>

            <div className="report-status">
              <span className="report-status-dot" />
              {t('completed')}
            </div>
          </div>

          <div className="report-title-section">
            <span>{t('research')}</span>
            <h1>{t('summary')}</h1>
            <p>{t('summaryDesc')}</p>
          </div>

          <div className="report-section">
            <div className="report-section-heading">
              <div className="report-section-icon">
                <FileText size={19} />
              </div>
              <div>
                <h3>{t('scanInfo')}</h3>
                <p>{t('scanDesc')}</p>
              </div>
            </div>

            <div className="report-info-grid">
              <div className="report-info-card">
                <span>{t('modelName')}</span>
                <strong>{analysis.model || 'NeuroScan AI U-Net V3'}</strong>
              </div>
              <div className="report-info-card">
                <span>{t('imageSize')}</span>
                <strong>{analysis.image_size || '256 × 256'}</strong>
              </div>
              <div className="report-info-card">
                <span>{t('threshold')}</span>
                <strong>{analysis.threshold ?? '0.50'}</strong>
              </div>
              <div className="report-info-card">
                <span>{t('foreground')}</span>
                <strong>{formattedForeground}</strong>
              </div>
              <div className="report-info-card">
                <span>{t('generated')}</span>
                <strong>{reportDate}</strong>
              </div>
              <div className="report-info-card">
                <span>{t('analysisType')}</span>
                <strong>{t('brainMRI')}</strong>
              </div>
            </div>
          </div>

          <div className="report-section">
            <div className="report-section-heading">
              <div className="report-section-icon">
                <Image size={19} />
              </div>
              <div>
                <h3>{t('results')}</h3>
                <p>{t('resultsDesc')}</p>
              </div>
            </div>

            <div className="report-image-grid">
              {imageItems.map((item) => (
                <div className="report-image-card" key={item.title}>
                  <div className="report-image-heading">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>

                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      onError={(event) => {
                        console.error(
                          `Failed to load ${item.title}:`,
                          item.src
                        )
                        event.currentTarget.style.display = 'none'
                        event.currentTarget.parentElement
                          .querySelector('.report-image-missing')
                          ?.classList.add('show')
                      }}
                    />
                  ) : (
                    <div className="report-image-missing show">
                      {t('unavailable')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="report-section">
            <div className="report-section-heading">
              <div className="report-section-icon">
                <Activity size={19} />
              </div>
              <div>
                <h3>{t('metrics')}</h3>
                <p>{t('metricsDesc')}</p>
              </div>
            </div>

            <div className="report-metrics-grid">
              <div className="report-metric-card">
                <span>{t('dice')}</span>
                <strong>79.55%</strong>
                <div className="report-metric-bar">
                  <span style={{ width: '79.55%' }} />
                </div>
              </div>

              <div className="report-metric-card">
                <span>{t('iou')}</span>
                <strong>71.43%</strong>
                <div className="report-metric-bar">
                  <span style={{ width: '71.43%' }} />
                </div>
              </div>
            </div>

            <p className="report-metric-note">
              {t('metricNote')}
            </p>
          </div>

          <div className="report-section">
            <div className="report-section-heading">
              <div className="report-section-icon">
                <Microscope size={19} />
              </div>
              <div>
                <h3>{t('overview')}</h3>
                <p>{t('overviewDesc')}</p>
              </div>
            </div>

            <div className="report-overview">
              <p>{t('overviewText1')}</p>
              <p>{t('overviewText2')}</p>
            </div>
          </div>

          <div className="report-disclaimer">
            <ShieldCheck size={22} />
            <div>
              <strong>{t('disclaimerTitle')}</strong>
              <p>{t('disclaimer')}</p>
            </div>
          </div>

          <div className="report-footer">
            <div>
              <strong>NeuroScan AI</strong>
              <span>{t('footer')}</span>
            </div>
            <span>{t('footerNote')}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reports
