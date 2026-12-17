
import './UploadMRI.css'
import { useRef, useState, useEffect } from 'react'
import { useLanguage } from '../LanguageContext'
import {
  Upload,
  Image as ImageIcon,
  X,
  FileImage,
  ScanLine,
  ShieldCheck,
  AlertCircle,
  LoaderCircle,
  Brain,
  Database,
} from 'lucide-react'

const API_BASE = 'http://127.0.0.1:5000'
const SPRING_API_BASE = 'http://localhost:8080'

const STORAGE_KEY = 'neuroscan-latest-analysis'
const HISTORY_KEY = 'neuroscan-analysis-history'

const translations = {
  en: {
    heading: 'Upload MRI Scan',
    subtitle: 'Upload a brain MRI image for AI-based segmentation.',
    research: 'Research Prototype:',
    researchText: 'NeuroScan AI provides experimental MRI segmentation results. It is not a medical diagnostic system.',
    uploadBrain: 'Upload Your Brain MRI',
    dragDrop: 'Drag and drop your MRI image here, or browse your files.',
    browse: 'Browse MRI Image',
    formats: 'Supported formats: PNG, JPG · Maximum size: 10 MB',
    selected: 'SELECTED IMAGE',
    preview: 'MRI Preview',
    remove: 'Remove',
    ready: 'Ready',
    processing: 'Processing MRI...',
    start: 'Start AI Analysis',
    waiting: 'NeuroScan AI is processing your MRI. Please wait.',
    invalidType: 'Please upload a PNG or JPG MRI image.',
    fileSize: 'File size must be less than 10 MB.',
    selectFirst: 'Please select an MRI image first.',
    analysisFailed: 'MRI analysis failed.',
    connectionError: 'Unable to connect to NeuroScan AI Flask backend.',
    completed: 'AI PROCESSING COMPLETE',
    results: 'Segmentation Results',
    complete: 'Completed',
    dbSuccess: 'Scan details successfully saved in the MySQL database.',
    dbError: 'MRI analysis completed, but database saving failed. Please check whether Spring Boot is running.',
    dbChecking: 'MRI analysis completed. Database save status is being checked.',
    foreground: 'Predicted Foreground Area',
    foregroundText: 'Percentage of pixels marked as foreground by the model.',
    original: 'Original MRI',
    originalDesc: 'Uploaded brain MRI image',
    mask: 'Segmentation Mask',
    maskDesc: 'Predicted segmented region',
    overlay: 'Segmentation Overlay',
    overlayDesc: 'MRI with predicted segmentation overlay',
    heatmap: 'Saliency Heatmap',
    heatmapDesc: 'Model sensitivity visualization',
    disclaimer: 'Research prototype only. This output is not a medical diagnosis.',
    before: 'Before Uploading',
    quality: '01. Image Quality',
    qualityText: 'Use a clear brain MRI image for experimental segmentation.',
    format: '02. File Format',
    formatText: 'Upload a PNG or JPG image smaller than 10 MB.',
    use: '03. Research Use',
    useText: 'AI-generated masks require expert review and are not diagnoses.',
  },

  te: {
    heading: 'MRI స్కాన్ అప్‌లోడ్',
    subtitle: 'AI ఆధారిత సెగ్మెంటేషన్ కోసం మెదడు MRI చిత్రాన్ని అప్‌లోడ్ చేయండి.',
    research: 'పరిశోధనా ప్రోటోటైప్:',
    researchText: 'NeuroScan AI ప్రయోగాత్మక MRI సెగ్మెంటేషన్ ఫలితాలను అందిస్తుంది. ఇది వైద్య నిర్ధారణ వ్యవస్థ కాదు.',
    uploadBrain: 'మీ Brain MRI అప్‌లోడ్ చేయండి',
    dragDrop: 'మీ MRI చిత్రాన్ని ఇక్కడికి లాగి వదలండి లేదా ఫైల్ ఎంచుకోండి.',
    browse: 'MRI చిత్రాన్ని ఎంచుకోండి',
    formats: 'అనుమతించబడిన ఫార్మాట్‌లు: PNG, JPG · గరిష్ఠ పరిమాణం: 10 MB',
    selected: 'ఎంచుకున్న చిత్రం',
    preview: 'MRI ప్రివ్యూ',
    remove: 'తొలగించు',
    ready: 'సిద్ధంగా ఉంది',
    processing: 'MRI ప్రాసెస్ అవుతోంది...',
    start: 'AI విశ్లేషణ ప్రారంభించండి',
    waiting: 'NeuroScan AI మీ MRI చిత్రాన్ని విశ్లేషిస్తోంది. దయచేసి వేచి ఉండండి.',
    invalidType: 'దయచేసి PNG లేదా JPG MRI చిత్రాన్ని అప్‌లోడ్ చేయండి.',
    fileSize: 'ఫైల్ పరిమాణం 10 MB కంటే తక్కువగా ఉండాలి.',
    selectFirst: 'ముందుగా MRI చిత్రాన్ని ఎంచుకోండి.',
    analysisFailed: 'MRI విశ్లేషణ విఫలమైంది.',
    connectionError: 'NeuroScan AI Flask బ్యాకెండ్‌తో కనెక్ట్ కాలేకపోయింది.',
    completed: 'AI ప్రాసెసింగ్ పూర్తయింది',
    results: 'సెగ్మెంటేషన్ ఫలితాలు',
    complete: 'పూర్తయింది',
    dbSuccess: 'స్కాన్ వివరాలు MySQL డేటాబేస్‌లో విజయవంతంగా సేవ్ అయ్యాయి.',
    dbError: 'MRI విశ్లేషణ పూర్తయింది, కానీ డేటాబేస్‌లో సేవ్ కాలేదు. Spring Boot నడుస్తుందో లేదో తనిఖీ చేయండి.',
    dbChecking: 'MRI విశ్లేషణ పూర్తయింది. డేటాబేస్ సేవ్ స్థితిని తనిఖీ చేస్తున్నాం.',
    foreground: 'అంచనా వేసిన Foreground ప్రాంతం',
    foregroundText: 'మోడల్ Foreground‌గా గుర్తించిన పిక్సెల్‌ల శాతం.',
    original: 'అసలు MRI',
    originalDesc: 'అప్‌లోడ్ చేసిన మెదడు MRI చిత్రం',
    mask: 'సెగ్మెంటేషన్ మాస్క్',
    maskDesc: 'మోడల్ అంచనా వేసిన ప్రాంతం',
    overlay: 'సెగ్మెంటేషన్ ఓవర్‌లే',
    overlayDesc: 'సెగ్మెంటేషన్ ఫలితంతో కూడిన MRI చిత్రం',
    heatmap: 'సాలియెన్సీ హీట్‌మ్యాప్',
    heatmapDesc: 'మోడల్ సున్నితత్వాన్ని చూపించే చిత్రం',
    disclaimer: 'ఇది పరిశోధనా ప్రోటోటైప్ మాత్రమే. ఈ ఫలితం వైద్య నిర్ధారణ కాదు.',
    before: 'అప్‌లోడ్ చేయడానికి ముందు',
    quality: '01. చిత్ర నాణ్యత',
    qualityText: 'ప్రయోగాత్మక సెగ్మెంటేషన్ కోసం స్పష్టమైన మెదడు MRI చిత్రాన్ని ఉపయోగించండి.',
    format: '02. ఫైల్ ఫార్మాట్',
    formatText: '10 MB కంటే తక్కువ పరిమాణం గల PNG లేదా JPG చిత్రాన్ని అప్‌లోడ్ చేయండి.',
    use: '03. పరిశోధనా ఉపయోగం',
    useText: 'AI రూపొందించిన మాస్క్‌లను నిపుణులు పరిశీలించాలి. ఇవి వైద్య నిర్ధారణలు కావు.',
  },

  kn: {
    heading: 'MRI ಸ್ಕ್ಯಾನ್ ಅಪ್‌ಲೋಡ್',
    subtitle: 'AI ಆಧಾರಿತ ಸೆಗ್ಮೆಂಟೇಶನ್‌ಗಾಗಿ ಮೆದುಳಿನ MRI ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    research: 'ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್:',
    researchText: 'NeuroScan AI ಪ್ರಾಯೋಗಿಕ MRI ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ವ್ಯವಸ್ಥೆಯಲ್ಲ.',
    uploadBrain: 'ನಿಮ್ಮ Brain MRI ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    dragDrop: 'ನಿಮ್ಮ MRI ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಎಳೆಯಿರಿ ಅಥವಾ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.',
    browse: 'MRI ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ',
    formats: 'ಬೆಂಬಲಿತ ಫಾರ್ಮ್ಯಾಟ್‌ಗಳು: PNG, JPG · ಗರಿಷ್ಠ ಗಾತ್ರ: 10 MB',
    selected: 'ಆಯ್ಕೆ ಮಾಡಿದ ಚಿತ್ರ',
    preview: 'MRI ಪೂರ್ವವೀಕ್ಷಣೆ',
    remove: 'ತೆಗೆದುಹಾಕಿ',
    ready: 'ಸಿದ್ಧವಾಗಿದೆ',
    processing: 'MRI ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ...',
    start: 'AI ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ',
    waiting: 'NeuroScan AI ನಿಮ್ಮ MRI ಚಿತ್ರವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ.',
    invalidType: 'ದಯವಿಟ್ಟು PNG ಅಥವಾ JPG MRI ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    fileSize: 'ಫೈಲ್ ಗಾತ್ರ 10 MB ಗಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.',
    selectFirst: 'ಮೊದಲು MRI ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    analysisFailed: 'MRI ವಿಶ್ಲೇಷಣೆ ವಿಫಲವಾಗಿದೆ.',
    connectionError: 'NeuroScan AI Flask ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    completed: 'AI ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
    results: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಫಲಿತಾಂಶಗಳು',
    complete: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    dbSuccess: 'ಸ್ಕ್ಯಾನ್ ವಿವರಗಳನ್ನು MySQL ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
    dbError: 'MRI ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ, ಆದರೆ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Spring Boot ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
    dbChecking: 'MRI ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಡೇಟಾಬೇಸ್ ಉಳಿಸುವ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
    foreground: 'ಅಂದಾಜು Foreground ಪ್ರದೇಶ',
    foregroundText: 'ಮಾದರಿಯು Foreground ಎಂದು ಗುರುತಿಸಿದ ಪಿಕ್ಸೆಲ್‌ಗಳ ಶೇಕಡಾವಾರು.',
    original: 'ಮೂಲ MRI',
    originalDesc: 'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಮೆದುಳಿನ MRI ಚಿತ್ರ',
    mask: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್',
    maskDesc: 'ಮಾದರಿ ಊಹಿಸಿದ ವಿಭಾಗಿತ ಪ್ರದೇಶ',
    overlay: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಓವರ್‌ಲೇ',
    overlayDesc: 'ಊಹಿಸಿದ ಸೆಗ್ಮೆಂಟೇಶನ್ ಹೊಂದಿರುವ MRI ಚಿತ್ರ',
    heatmap: 'ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್',
    heatmapDesc: 'ಮಾದರಿಯ ಸಂವೇದನಾಶೀಲತೆಯ ಚಿತ್ರಣ',
    disclaimer: 'ಇದು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ಈ ಫಲಿತಾಂಶ ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    before: 'ಅಪ್‌ಲೋಡ್ ಮಾಡುವ ಮೊದಲು',
    quality: '01. ಚಿತ್ರದ ಗುಣಮಟ್ಟ',
    qualityText: 'ಪ್ರಾಯೋಗಿಕ ಸೆಗ್ಮೆಂಟೇಶನ್‌ಗಾಗಿ ಸ್ಪಷ್ಟವಾದ ಮೆದುಳಿನ MRI ಚಿತ್ರವನ್ನು ಬಳಸಿ.',
    format: '02. ಫೈಲ್ ಫಾರ್ಮ್ಯಾಟ್',
    formatText: '10 MB ಗಿಂತ ಕಡಿಮೆ ಗಾತ್ರದ PNG ಅಥವಾ JPG ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    use: '03. ಸಂಶೋಧನಾ ಬಳಕೆ',
    useText: 'AI ರಚಿಸಿದ ಮಾಸ್ಕ್‌ಗಳನ್ನು ತಜ್ಞರು ಪರಿಶೀಲಿಸಬೇಕು. ಇವು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯಗಳಲ್ಲ.',
  },

  hi: {
    heading: 'MRI स्कैन अपलोड करें',
    subtitle: 'AI आधारित सेगमेंटेशन के लिए मस्तिष्क की MRI इमेज अपलोड करें।',
    research: 'रिसर्च प्रोटोटाइप:',
    researchText: 'NeuroScan AI प्रयोगात्मक MRI सेगमेंटेशन परिणाम प्रदान करता है। यह मेडिकल डायग्नोसिस सिस्टम नहीं है।',
    uploadBrain: 'अपनी Brain MRI अपलोड करें',
    dragDrop: 'अपनी MRI इमेज यहाँ खींचकर छोड़ें या फ़ाइल चुनें।',
    browse: 'MRI इमेज चुनें',
    formats: 'समर्थित फ़ॉर्मेट: PNG, JPG · अधिकतम आकार: 10 MB',
    selected: 'चुनी गई इमेज',
    preview: 'MRI प्रीव्यू',
    remove: 'हटाएँ',
    ready: 'तैयार',
    processing: 'MRI प्रोसेस हो रही है...',
    start: 'AI विश्लेषण शुरू करें',
    waiting: 'NeuroScan AI आपकी MRI प्रोसेस कर रहा है। कृपया प्रतीक्षा करें।',
    invalidType: 'कृपया PNG या JPG MRI इमेज अपलोड करें।',
    fileSize: 'फ़ाइल का आकार 10 MB से कम होना चाहिए।',
    selectFirst: 'कृपया पहले MRI इमेज चुनें।',
    analysisFailed: 'MRI विश्लेषण विफल रहा।',
    connectionError: 'NeuroScan AI Flask बैकएंड से कनेक्ट नहीं हो पाया।',
    completed: 'AI प्रोसेसिंग पूरी हुई',
    results: 'सेगमेंटेशन परिणाम',
    complete: 'पूरा हुआ',
    dbSuccess: 'स्कैन की जानकारी MySQL डेटाबेस में सफलतापूर्वक सेव हुई।',
    dbError: 'MRI विश्लेषण पूरा हुआ, लेकिन डेटाबेस में सेव नहीं हुआ। कृपया जाँचें कि Spring Boot चल रहा है या नहीं।',
    dbChecking: 'MRI विश्लेषण पूरा हुआ। डेटाबेस सेव स्थिति जाँची जा रही है।',
    foreground: 'अनुमानित Foreground क्षेत्र',
    foregroundText: 'मॉडल द्वारा Foreground के रूप में पहचाने गए पिक्सेल का प्रतिशत।',
    original: 'मूल MRI',
    originalDesc: 'अपलोड की गई मस्तिष्क MRI इमेज',
    mask: 'सेगमेंटेशन मास्क',
    maskDesc: 'मॉडल द्वारा अनुमानित क्षेत्र',
    overlay: 'सेगमेंटेशन ओवरले',
    overlayDesc: 'अनुमानित सेगमेंटेशन ओवरले वाली MRI इमेज',
    heatmap: 'सैलियेंसी हीटमैप',
    heatmapDesc: 'मॉडल की संवेदनशीलता का दृश्य',
    disclaimer: 'यह केवल एक रिसर्च प्रोटोटाइप है। यह परिणाम मेडिकल डायग्नोसिस नहीं है।',
    before: 'अपलोड करने से पहले',
    quality: '01. इमेज गुणवत्ता',
    qualityText: 'प्रयोगात्मक सेगमेंटेशन के लिए स्पष्ट मस्तिष्क MRI इमेज का उपयोग करें।',
    format: '02. फ़ाइल फ़ॉर्मेट',
    formatText: '10 MB से छोटी PNG या JPG इमेज अपलोड करें।',
    use: '03. रिसर्च उपयोग',
    useText: 'AI द्वारा बनाए गए मास्क की विशेषज्ञ द्वारा समीक्षा आवश्यक है। ये मेडिकल डायग्नोसिस नहीं हैं।',
  },
}

function getSavedAnalysis() {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

function saveAnalysisToHistory(data, fileName) {
  try {
    const existingHistory = JSON.parse(
      sessionStorage.getItem(HISTORY_KEY) || '[]'
    )

    const newRecord = {
      id: Date.now(),
      fileName,
      createdAt: new Date().toISOString(),
      analysis: data,
    }

    existingHistory.unshift(newRecord)

    sessionStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(existingHistory)
    )

    console.log('MRI analysis saved to browser History.')
  } catch (error) {
    console.error('Browser History save error:', error)
  }
}

// Save scan using the currently logged-in user's JWT token.
async function saveScanToDatabase(data, fileName) {
  const token = sessionStorage.getItem('neuroscan-token')

  if (!token) {
    throw new Error('Login token not found. Please login again.')
  }

  const scanRecord = {
    fileName,
    modelName: data.model || 'U-Net V3',
    foregroundPercentage: Number(
      data.results.foreground_pixel_percentage
    ),
    originalImage: data.results.original_image,
    segmentationMask: data.results.segmentation_mask,
    segmentationOverlay: data.results.segmentation_overlay,
    saliencyHeatmap: data.results.saliency_heatmap,
  }

  const response = await fetch(`${SPRING_API_BASE}/api/scans`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(scanRecord),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(
      `Spring Boot save failed: ${response.status} ${errorText}`
    )
  }

  return await response.json()
}

function UploadMRI() {
  const { language } = useLanguage()
  const text = translations[language] || translations.en

  const fileInputRef = useRef(null)

  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState(getSavedAnalysis)
  const [databaseStatus, setDatabaseStatus] = useState('idle')

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleFile = (file) => {
    setError('')
    setDatabaseStatus('idle')

    if (!file) return

    const allowedTypes = ['image/png', 'image/jpeg']

    if (!allowedTypes.includes(file.type)) {
      setError(text.invalidType)
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError(text.fileSize)
      return
    }

    setAnalysis(null)
    sessionStorage.removeItem(STORAGE_KEY)

    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleDrop = (event) => {
    event.preventDefault()
    const file = event.dataTransfer.files?.[0]
    handleFile(file)
  }

  const removeFile = () => {
    setSelectedFile(null)
    setPreview('')
    setAnalysis(null)
    setError('')
    setDatabaseStatus('idle')

    sessionStorage.removeItem(STORAGE_KEY)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const startAnalysis = async () => {
    if (!selectedFile) {
      setError(text.selectFirst)
      return
    }

    setLoading(true)
    setError('')
    setAnalysis(null)
    setDatabaseStatus('idle')

    try {
      const formData = new FormData()
      formData.append('image', selectedFile)

      // Flask AI analysis request. JWT is not needed for this endpoint.
      const response = await fetch(`${API_BASE}/api/analyze`, {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok || data.status !== 'success') {
        throw new Error(data.message || text.analysisFailed)
      }

      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      )

      saveAnalysisToHistory(data, selectedFile.name)
      setAnalysis(data)

      try {
        const savedRecord = await saveScanToDatabase(
          data,
          selectedFile.name
        )

        console.log('Scan saved in MySQL:', savedRecord)
        setDatabaseStatus('success')
      } catch (databaseError) {
        console.error('MySQL save error:', databaseError)
        setDatabaseStatus('error')
      }
    } catch (err) {
      console.error('MRI analysis error:', err)
      setError(err.message || text.connectionError)
    } finally {
      setLoading(false)
    }
  }

  const getImageUrl = (path) => {
    if (!path) return ''

    return path.startsWith('http')
      ? path
      : `${API_BASE}${path.startsWith('/') ? '' : '/'}${path}`
  }

  const resultImages = analysis?.results
    ? [
        {
          title: text.original,
          description: text.originalDesc,
          path: analysis.results.original_image,
        },
        {
          title: text.mask,
          description: text.maskDesc,
          path: analysis.results.segmentation_mask,
        },
        {
          title: text.overlay,
          description: text.overlayDesc,
          path: analysis.results.segmentation_overlay,
        },
        {
          title: text.heatmap,
          description: text.heatmapDesc,
          path: analysis.results.saliency_heatmap,
        },
      ]
    : []

  return (
    <div className="upload-page">

      <div className="upload-heading">
        <div>
          <h1>{text.heading}</h1>
          <p>{text.subtitle}</p>
        </div>

        <div className="upload-heading-icon">
          <ScanLine size={27} />
        </div>
      </div>

      <div className="upload-info-card">
        <ShieldCheck size={23} />
        <p>
          <strong>{text.research}</strong> {text.researchText}
        </p>
      </div>

      <div className="upload-main-card">

        {!selectedFile ? (
          <div
            className="upload-dropzone"
            onDragOver={(event) => event.preventDefault()}
            onDrop={handleDrop}
          >
            <div className="upload-cloud-icon">
              <Upload size={32} />
            </div>

            <h2>{text.uploadBrain}</h2>
            <p>{text.dragDrop}</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg"
              hidden
              onChange={(event) =>
                handleFile(event.target.files?.[0])
              }
            />

            <button
              className="upload-browse-button"
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              <FileImage size={17} />
              {text.browse}
            </button>

            <span className="upload-file-note">
              {text.formats}
            </span>
          </div>
        ) : (
          <div className="upload-preview-area">

            <div className="upload-preview-header">
              <div>
                <span className="upload-section-label">
                  {text.selected}
                </span>
                <h2>{text.preview}</h2>
              </div>

              <button
                className="upload-remove-button"
                type="button"
                onClick={removeFile}
                disabled={loading}
              >
                <X size={15} />
                {text.remove}
              </button>
            </div>

            <div className="upload-image-frame">
              <img
                src={preview}
                alt={text.preview}
              />
            </div>

            <div className="upload-file-details">
              <div className="upload-file-icon">
                <ImageIcon size={21} />
              </div>

              <div className="upload-file-name">
                <strong>{selectedFile.name}</strong>
                <span>
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>

              <span className="upload-ready-label">
                {text.ready}
              </span>
            </div>

            <div className="upload-analysis-action">
              <button
                className="upload-analyze-button"
                type="button"
                onClick={startAnalysis}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle
                      className="upload-spinner"
                      size={19}
                    />
                    {text.processing}
                  </>
                ) : (
                  <>
                    <Brain size={19} />
                    {text.start}
                  </>
                )}
              </button>

              {loading && (
                <p className="upload-loading-text">
                  {text.waiting}
                </p>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="upload-error">
            <AlertCircle size={19} />
            {error}
          </div>
        )}
      </div>

      {analysis && analysis.results && (
        <section className="upload-results">

          <div className="upload-results-heading">
            <div>
              <span className="upload-section-label">
                {text.completed}
              </span>

              <h2>{text.results}</h2>
              <p>{analysis.message}</p>
            </div>

            <span className="upload-success-label">
              <ShieldCheck size={16} />
              {text.complete}
            </span>
          </div>

          <div className="upload-info-card">
            <Database size={21} />
            <p>
              {databaseStatus === 'success'
                ? text.dbSuccess
                : databaseStatus === 'error'
                  ? text.dbError
                  : text.dbChecking}
            </p>
          </div>

          <div className="upload-metric-card">
            <span>{text.foreground}</span>

            <strong>
              {Number(
                analysis.results.foreground_pixel_percentage
              ).toFixed(2)}%
            </strong>

            <p>{text.foregroundText}</p>
          </div>

          <div className="upload-results-grid">
            {resultImages.map((item) => (
              <div
                className="upload-result-card"
                key={item.title}
              >
                <div className="upload-result-image">
                  <img
                    src={getImageUrl(item.path)}
                    alt={item.title}
                  />
                </div>

                <div className="upload-result-caption">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="upload-disclaimer">
            <AlertCircle size={19} />
            <p>{text.disclaimer}</p>
          </div>

        </section>
      )}

      <div className="upload-tips">
        <h3>{text.before}</h3>

        <div className="upload-tip-grid">
          <div>
            <strong>{text.quality}</strong>
            <p>{text.qualityText}</p>
          </div>

          <div>
            <strong>{text.format}</strong>
            <p>{text.formatText}</p>
          </div>

          <div>
            <strong>{text.use}</strong>
            <p>{text.useText}</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default UploadMRI
