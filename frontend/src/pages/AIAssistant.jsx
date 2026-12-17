
import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  Send,
  Trash2,
  User,
  Sparkles,
  Brain,
  Activity,
  BarChart3,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react'
import { useLanguage } from '../LanguageContext'
import './AIAssistant.css'

const translations = {
  en: {
    title: 'AI Assistant',
    subtitle: 'Ask questions about NeuroScan AI',
    clear: 'Clear chat',
    assistant: 'NeuroScan Assistant',
    research: 'Research information assistant',
    you: 'You',
    suggestions: 'Suggested questions',
    placeholder: 'Ask anything about NeuroScan AI...',
    inputLabel: 'Type your question',
    send: 'Send message',
    hint: 'Press Enter to send your question',
    disclaimerTitle: 'Important:',
    disclaimer: 'This assistant provides predefined research information only. NeuroScan AI is an experimental segmentation prototype, not a medical diagnostic tool.',
    welcome: 'Hello! I am your NeuroScan AI Assistant. Ask me anything about MRI segmentation, our AI model, evaluation metrics, or how to use this application.',
    clearWelcome: 'Hello! I am your NeuroScan AI Assistant. How can I help you today?',
    suggestionItems: [
      ['MRI Segmentation', 'What is MRI segmentation?'],
      ['U-Net V3 Model', 'Explain our U-Net V3 model.'],
      ['Dice Score', 'What is Dice Score and Mean IoU?'],
      ['AI Safety', 'Can NeuroScan AI diagnose brain tumors?'],
    ],
    segmentation: `MRI segmentation is the process of identifying and separating specific regions in an MRI image.

In NeuroScan AI, our U-Net V3 model predicts a segmentation mask that highlights the region it has learned to identify.

The application displays:
• Original MRI image
• Segmentation mask
• Segmentation overlay
• Saliency heatmap

Important: This is an experimental research prototype, not a medical diagnostic system.`,
    model: `U-Net is a deep learning architecture commonly used for image segmentation.

Our NeuroScan AI project uses a U-Net V3 model trained with the BRISC2025 dataset.

The model learns image patterns and predicts a segmentation mask for an input MRI image.

Our current model evaluation reference:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

These are dataset-level evaluation results, not a guarantee of accuracy for an individual MRI scan.`,
    metrics: `Dice Score and Intersection over Union (IoU) are metrics used to evaluate segmentation quality.

1. Dice Score measures the overlap between the predicted mask and the ground-truth mask.
2. IoU measures the intersection divided by the union of the two masks.

Our current BRISC2025 test evaluation:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

Higher values generally indicate better overlap. These metrics do not represent disease-detection accuracy.`,
    dataset: `BRISC2025 is the dataset used in our NeuroScan AI project.

Our project dataset setup includes:
• 3,933 training image-mask pairs
• 860 test image-mask pairs
• Images resized to 256 × 256 for model input

The dataset provides images and corresponding masks for segmentation model training and evaluation.`,
    heatmap: `A saliency heatmap is a visual representation that highlights image areas associated with the model's output.

In NeuroScan AI, the heatmap is provided as an experimental visualization to help users inspect image regions.

It should not be interpreted as proof that a region contains a tumor or any disease.`,
    safety: `No. NeuroScan AI is an experimental MRI segmentation research prototype.

It does not provide a medical diagnosis, confirm a tumor, detect cancer reliably, or replace a radiologist.

Please consult a qualified medical professional for interpretation of MRI scans and medical decisions.`,
    usage: `To use NeuroScan AI:

1. Open Upload MRI.
2. Select a supported MRI image (PNG or JPG).
3. Click Start Analysis.
4. Review the four visual outputs.
5. Open History to view saved scans.
6. Open Reports to view and save the report as PDF.

The results are experimental and must not be used as a medical diagnosis.`,
    hello: `Hello! Welcome to NeuroScan AI Assistant.

You can ask me about MRI segmentation, our U-Net V3 model, Dice Score, Mean IoU, BRISC2025 dataset, or how to use the application.`,
    fallback: `Thanks for your question!

I can currently answer predefined questions about:
• MRI segmentation
• U-Net V3 model
• Dice Score and Mean IoU
• BRISC2025 dataset
• Saliency heatmap
• How to use NeuroScan AI
• Research limitations and safety

This assistant currently uses predefined responses. It is not connected to a live AI service yet.`,
  },

  te: {
    title: 'AI సహాయకుడు',
    subtitle: 'NeuroScan AI గురించి ప్రశ్నలు అడగండి',
    clear: 'చాట్ తొలగించు',
    assistant: 'NeuroScan సహాయకుడు',
    research: 'పరిశోధన సమాచార సహాయకుడు',
    you: 'మీరు',
    suggestions: 'సూచించిన ప్రశ్నలు',
    placeholder: 'NeuroScan AI గురించి ఏదైనా అడగండి...',
    inputLabel: 'మీ ప్రశ్న టైప్ చేయండి',
    send: 'సందేశం పంపండి',
    hint: 'ప్రశ్న పంపడానికి Enter నొక్కండి',
    disclaimerTitle: 'ముఖ్యమైన గమనిక:',
    disclaimer: 'ఈ సహాయకుడు ముందుగా రూపొందించిన పరిశోధన సమాచారాన్ని మాత్రమే అందిస్తుంది. NeuroScan AI ఒక ప్రయోగాత్మక segmentation prototype మాత్రమే. ఇది వైద్య నిర్ధారణ సాధనం కాదు.',
    welcome: 'నమస్కారం! నేను మీ NeuroScan AI సహాయకుడిని. MRI Segmentation, AI Model, Evaluation Metrics లేదా ఈ అప్లికేషన్‌ను ఎలా ఉపయోగించాలో నన్ను అడగవచ్చు.',
    clearWelcome: 'నమస్కారం! నేను మీ NeuroScan AI సహాయకుడిని. మీకు ఎలా సహాయం చేయగలను?',
    suggestionItems: [
      ['MRI Segmentation', 'MRI Segmentation అంటే ఏమిటి?'],
      ['U-Net V3 Model', 'మన U-Net V3 Model గురించి వివరించండి.'],
      ['Dice Score', 'Dice Score మరియు Mean IoU అంటే ఏమిటి?'],
      ['AI భద్రత', 'NeuroScan AI బ్రెయిన్ ట్యూమర్‌ను నిర్ధారించగలదా?'],
    ],
    segmentation: `MRI Segmentation అనేది MRI చిత్రంలో నిర్దిష్ట ప్రాంతాలను గుర్తించి వేరు చేసే ప్రక్రియ.

NeuroScan AIలో మన U-Net V3 మోడల్ ఒక Segmentation Mask‌ను రూపొందిస్తుంది. ఇది మోడల్ గుర్తించిన ప్రాంతాన్ని హైలైట్ చేస్తుంది.

మన అప్లికేషన్‌లో కనిపించే ఫలితాలు:
• అసలు MRI చిత్రం
• Segmentation Mask
• Segmentation Overlay
• Saliency Heatmap

ముఖ్య గమనిక: ఇది ప్రయోగాత్మక పరిశోధన ప్రాజెక్ట్ మాత్రమే. వైద్య నిర్ధారణ వ్యవస్థ కాదు.`,
    model: `U-Net అనేది Image Segmentation కోసం విస్తృతంగా ఉపయోగించే Deep Learning Architecture.

మన NeuroScan AI ప్రాజెక్ట్‌లో BRISC2025 Dataset‌తో శిక్షణ పొందిన U-Net V3 మోడల్ ఉపయోగించబడుతోంది.

ఈ మోడల్ MRI చిత్రంలోని నమూనాలను నేర్చుకుని Segmentation Mask‌ను రూపొందిస్తుంది.

ప్రస్తుత మోడల్ మూల్యాంకన ఫలితాలు:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

ఇవి Dataset స్థాయి మూల్యాంకన ఫలితాలు మాత్రమే. ప్రతి MRI స్కాన్‌కు ఇదే ఖచ్చితత్వం ఉంటుందని హామీ కాదు.`,
    metrics: `Segmentation నాణ్యతను అంచనా వేయడానికి Dice Score మరియు Intersection over Union (IoU) ఉపయోగిస్తారు.

1. Dice Score అనేది మోడల్ అంచనా వేసిన Mask మరియు అసలు Mask మధ్య ఉన్న పోలికను కొలుస్తుంది.
2. IoU అనేది రెండు Mask‌ల Intersection ను Union తో భాగించిన విలువ.

మన BRISC2025 Test ఫలితాలు:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

ఈ విలువలు ఎక్కువగా ఉంటే సాధారణంగా Mask పోలిక మెరుగ్గా ఉందని అర్థం. ఇవి వ్యాధి నిర్ధారణ ఖచ్చితత్వాన్ని సూచించవు.`,
    dataset: `BRISC2025 అనేది మన NeuroScan AI ప్రాజెక్ట్‌లో ఉపయోగిస్తున్న Dataset.

మన Dataset వివరాలు:
• 3,933 Training Image-Mask జంటలు
• 860 Test Image-Mask జంటలు
• Model Input కోసం చిత్రాలను 256 × 256 పరిమాణానికి మార్చాం.

ఈ Dataset Model Training మరియు Evaluation కోసం MRI చిత్రాలు, వాటికి సంబంధించిన Masks‌ను అందిస్తుంది.`,
    heatmap: `Saliency Heatmap అనేది మోడల్ ఫలితంతో సంబంధం ఉన్న చిత్రం ప్రాంతాలను హైలైట్ చేసే విజువలైజేషన్.

NeuroScan AIలో ఇది చిత్రంలోని ప్రాంతాలను పరిశీలించడానికి ఉపయోగపడే ప్రయోగాత్మక విజువలైజేషన్ మాత్రమే.

ఒక ప్రాంతంలో ట్యూమర్ లేదా వ్యాధి ఉందని ఇది నిరూపించదు.`,
    safety: `లేదు. NeuroScan AI ఒక ప్రయోగాత్మక MRI Segmentation పరిశోధన ప్రాజెక్ట్ మాత్రమే.

ఇది వైద్య నిర్ధారణ చేయదు, ట్యూమర్‌ను నిర్ధారించదు, క్యాన్సర్‌ను విశ్వసనీయంగా గుర్తించదు మరియు రేడియాలజిస్ట్‌కు ప్రత్యామ్నాయం కాదు.

MRI ఫలితాలు మరియు వైద్య నిర్ణయాల కోసం అర్హత కలిగిన వైద్య నిపుణుడిని సంప్రదించండి.`,
    usage: `NeuroScan AI ఉపయోగించే విధానం:

1. Upload MRI పేజీని తెరవండి.
2. PNG లేదా JPG MRI చిత్రాన్ని ఎంచుకోండి.
3. Start Analysis పై క్లిక్ చేయండి.
4. వచ్చిన నాలుగు విజువల్ ఫలితాలను పరిశీలించండి.
5. సేవ్ చేసిన స్కాన్‌ల కోసం History తెరవండి.
6. Report చూడటానికి మరియు PDFగా సేవ్ చేయడానికి Reports తెరవండి.

ఈ ఫలితాలు ప్రయోగాత్మకమైనవి. వైద్య నిర్ధారణ కోసం ఉపయోగించకూడదు.`,
    hello: `నమస్కారం! NeuroScan AI సహాయకుడికి స్వాగతం.

MRI Segmentation, U-Net V3 Model, Dice Score, Mean IoU, BRISC2025 Dataset లేదా అప్లికేషన్ వినియోగం గురించి అడగండి.`,
    fallback: `మీ ప్రశ్నకు ధన్యవాదాలు!

ప్రస్తుతం నేను ఈ అంశాలపై ముందుగా రూపొందించిన సమాధానాలు ఇవ్వగలను:
• MRI Segmentation
• U-Net V3 Model
• Dice Score మరియు Mean IoU
• BRISC2025 Dataset
• Saliency Heatmap
• NeuroScan AI వినియోగ విధానం
• పరిశోధన పరిమితులు మరియు భద్రత

ఈ సహాయకుడు ప్రస్తుతం ముందుగా రూపొందించిన సమాధానాలను ఉపయోగిస్తోంది. Live AI Service‌తో ఇంకా కనెక్ట్ చేయలేదు.`,
  },

  hi: {
    title: 'AI सहायक',
    subtitle: 'NeuroScan AI के बारे में प्रश्न पूछें',
    clear: 'चैट साफ़ करें',
    assistant: 'NeuroScan सहायक',
    research: 'अनुसंधान जानकारी सहायक',
    you: 'आप',
    suggestions: 'सुझाए गए प्रश्न',
    placeholder: 'NeuroScan AI के बारे में कुछ भी पूछें...',
    inputLabel: 'अपना प्रश्न लिखें',
    send: 'संदेश भेजें',
    hint: 'प्रश्न भेजने के लिए Enter दबाएँ',
    disclaimerTitle: 'महत्वपूर्ण:',
    disclaimer: 'यह सहायक केवल पहले से तैयार अनुसंधान जानकारी प्रदान करता है। NeuroScan AI एक प्रयोगात्मक Segmentation Prototype है, चिकित्सा निदान उपकरण नहीं।',
    welcome: 'नमस्ते! मैं आपका NeuroScan AI सहायक हूँ। MRI Segmentation, AI Model, Evaluation Metrics या इस एप्लिकेशन का उपयोग करने के बारे में पूछें।',
    clearWelcome: 'नमस्ते! मैं आपका NeuroScan AI सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?',
    suggestionItems: [
      ['MRI Segmentation', 'MRI Segmentation क्या है?'],
      ['U-Net V3 Model', 'हमारे U-Net V3 Model को समझाएँ।'],
      ['Dice Score', 'Dice Score और Mean IoU क्या हैं?'],
      ['AI सुरक्षा', 'क्या NeuroScan AI ब्रेन ट्यूमर का निदान कर सकता है?'],
    ],
    segmentation: `MRI Segmentation MRI छवि में विशेष क्षेत्रों की पहचान करके उन्हें अलग करने की प्रक्रिया है।

NeuroScan AI में हमारा U-Net V3 Model एक Segmentation Mask तैयार करता है, जो पहचाने गए क्षेत्र को हाइलाइट करता है।

एप्लिकेशन में ये परिणाम दिखाई देते हैं:
• मूल MRI छवि
• Segmentation Mask
• Segmentation Overlay
• Saliency Heatmap

महत्वपूर्ण: यह एक प्रयोगात्मक अनुसंधान प्रोटोटाइप है, चिकित्सा निदान प्रणाली नहीं।`,
    model: `U-Net एक Deep Learning Architecture है जिसका उपयोग Image Segmentation में किया जाता है।

हमारा NeuroScan AI प्रोजेक्ट BRISC2025 Dataset से प्रशिक्षित U-Net V3 Model का उपयोग करता है।

यह Model MRI छवि के पैटर्न सीखकर Segmentation Mask तैयार करता है।

वर्तमान Model Evaluation:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

ये Dataset स्तर के मूल्यांकन परिणाम हैं। ये किसी व्यक्तिगत MRI Scan की सटीकता की गारंटी नहीं देते।`,
    metrics: `Segmentation की गुणवत्ता मापने के लिए Dice Score और Intersection over Union (IoU) का उपयोग किया जाता है।

1. Dice Score अनुमानित Mask और वास्तविक Mask के बीच समानता मापता है।
2. IoU दोनों Masks के Intersection को Union से विभाजित करके मापता है।

हमारे BRISC2025 Test परिणाम:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

अधिक मान सामान्यतः बेहतर समानता दर्शाते हैं। ये बीमारी का निदान करने की सटीकता नहीं हैं।`,
    dataset: `BRISC2025 हमारे NeuroScan AI प्रोजेक्ट में उपयोग किया जाने वाला Dataset है।

हमारे Dataset में:
• 3,933 Training Image-Mask जोड़े
• 860 Test Image-Mask जोड़े
• Model Input के लिए छवियों का आकार 256 × 256 किया गया है।

यह Dataset Model Training और Evaluation के लिए MRI छवियाँ और उनके Masks प्रदान करता है।`,
    heatmap: `Saliency Heatmap एक दृश्य प्रस्तुति है जो Model Output से संबंधित छवि क्षेत्रों को हाइलाइट करती है।

NeuroScan AI में यह छवि के क्षेत्रों को देखने के लिए एक प्रयोगात्मक Visualization है।

इसे इस बात का प्रमाण नहीं माना जाना चाहिए कि किसी क्षेत्र में ट्यूमर या बीमारी है।`,
    safety: `नहीं। NeuroScan AI एक प्रयोगात्मक MRI Segmentation अनुसंधान प्रोटोटाइप है।

यह चिकित्सा निदान नहीं करता, ट्यूमर की पुष्टि नहीं करता, कैंसर का विश्वसनीय पता नहीं लगाता और Radiologist का विकल्प नहीं है।

MRI की व्याख्या और चिकित्सा निर्णयों के लिए योग्य चिकित्सा विशेषज्ञ से सलाह लें।`,
    usage: `NeuroScan AI का उपयोग कैसे करें:

1. Upload MRI खोलें।
2. PNG या JPG MRI छवि चुनें।
3. Start Analysis पर क्लिक करें।
4. चारों Visual Outputs देखें।
5. सेव किए गए Scan देखने के लिए History खोलें।
6. Report देखने और PDF में सेव करने के लिए Reports खोलें।

ये परिणाम प्रयोगात्मक हैं और चिकित्सा निदान के लिए उपयोग नहीं किए जाने चाहिए।`,
    hello: `नमस्ते! NeuroScan AI सहायक में आपका स्वागत है।

आप MRI Segmentation, U-Net V3 Model, Dice Score, Mean IoU, BRISC2025 Dataset या एप्लिकेशन के उपयोग के बारे में पूछ सकते हैं।`,
    fallback: `आपके प्रश्न के लिए धन्यवाद!

मैं अभी इन विषयों पर पहले से तैयार उत्तर दे सकता हूँ:
• MRI Segmentation
• U-Net V3 Model
• Dice Score और Mean IoU
• BRISC2025 Dataset
• Saliency Heatmap
• NeuroScan AI का उपयोग
• अनुसंधान सीमाएँ और सुरक्षा

यह सहायक अभी पहले से तैयार उत्तरों का उपयोग करता है। यह Live AI Service से कनेक्ट नहीं है।`,
  },

  kn: {
    title: 'AI ಸಹಾಯಕ',
    subtitle: 'NeuroScan AI ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ',
    clear: 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ',
    assistant: 'NeuroScan ಸಹಾಯಕ',
    research: 'ಸಂಶೋಧನಾ ಮಾಹಿತಿ ಸಹಾಯಕ',
    you: 'ನೀವು',
    suggestions: 'ಸೂಚಿಸಲಾದ ಪ್ರಶ್ನೆಗಳು',
    placeholder: 'NeuroScan AI ಬಗ್ಗೆ ಏನಾದರೂ ಕೇಳಿ...',
    inputLabel: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ',
    send: 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
    hint: 'ಪ್ರಶ್ನೆ ಕಳುಹಿಸಲು Enter ಒತ್ತಿರಿ',
    disclaimerTitle: 'ಮುಖ್ಯ ಸೂಚನೆ:',
    disclaimer: 'ಈ ಸಹಾಯಕವು ಪೂರ್ವನಿರ್ಧರಿತ ಸಂಶೋಧನಾ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ಒದಗಿಸುತ್ತದೆ. NeuroScan AI ಒಂದು ಪ್ರಾಯೋಗಿಕ Segmentation Prototype ಆಗಿದೆ. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಸಾಧನವಲ್ಲ.',
    welcome: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ NeuroScan AI ಸಹಾಯಕ. MRI Segmentation, AI Model, Evaluation Metrics ಅಥವಾ ಈ ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುವ ಬಗ್ಗೆ ಕೇಳಬಹುದು.',
    clearWelcome: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ NeuroScan AI ಸಹಾಯಕ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
    suggestionItems: [
      ['MRI Segmentation', 'MRI Segmentation ಎಂದರೇನು?'],
      ['U-Net V3 Model', 'ನಮ್ಮ U-Net V3 Model ಅನ್ನು ವಿವರಿಸಿ.'],
      ['Dice Score', 'Dice Score ಮತ್ತು Mean IoU ಎಂದರೇನು?'],
      ['AI ಸುರಕ್ಷತೆ', 'NeuroScan AI ಮೆದುಳಿನ ಟ್ಯೂಮರ್ ಪತ್ತೆಹಚ್ಚಬಹುದೇ?'],
    ],
    segmentation: `MRI Segmentation ಎಂದರೆ MRI ಚಿತ್ರದಲ್ಲಿನ ನಿರ್ದಿಷ್ಟ ಪ್ರದೇಶಗಳನ್ನು ಗುರುತಿಸಿ ಪ್ರತ್ಯೇಕಿಸುವ ಪ್ರಕ್ರಿಯೆ.

NeuroScan AI ನಲ್ಲಿ ನಮ್ಮ U-Net V3 Model ಒಂದು Segmentation Mask ಅನ್ನು ರಚಿಸುತ್ತದೆ. ಇದು ಮಾದರಿಯು ಗುರುತಿಸಿದ ಪ್ರದೇಶವನ್ನು ಹೈಲೈಟ್ ಮಾಡುತ್ತದೆ.

ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಕಾಣಿಸುವ ಫಲಿತಾಂಶಗಳು:
• ಮೂಲ MRI ಚಿತ್ರ
• Segmentation Mask
• Segmentation Overlay
• Saliency Heatmap

ಮುಖ್ಯ ಸೂಚನೆ: ಇದು ಪ್ರಾಯೋಗಿಕ ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ವ್ಯವಸ್ಥೆಯಲ್ಲ.`,
    model: `U-Net ಎನ್ನುವುದು Image Segmentation ಗಾಗಿ ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸುವ Deep Learning Architecture ಆಗಿದೆ.

ನಮ್ಮ NeuroScan AI ಪ್ರಾಜೆಕ್ಟ್ BRISC2025 Dataset ಬಳಸಿ ತರಬೇತಿ ಪಡೆದ U-Net V3 Model ಅನ್ನು ಬಳಸುತ್ತದೆ.

ಈ Model ಚಿತ್ರಗಳಲ್ಲಿನ ಮಾದರಿಗಳನ್ನು ಕಲಿತು Segmentation Mask ಅನ್ನು ರಚಿಸುತ್ತದೆ.

ಪ್ರಸ್ತುತ Model Evaluation:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

ಇವು Dataset ಮಟ್ಟದ ಮೌಲ್ಯಮಾಪನ ಫಲಿತಾಂಶಗಳು ಮಾತ್ರ. ಪ್ರತಿಯೊಂದು MRI Scan ಗೂ ಇದೇ ನಿಖರತೆ ಇರುತ್ತದೆ ಎಂಬ ಖಾತರಿ ಇಲ್ಲ.`,
    metrics: `Segmentation ಗುಣಮಟ್ಟವನ್ನು ಅಳೆಯಲು Dice Score ಮತ್ತು Intersection over Union (IoU) ಬಳಸಲಾಗುತ್ತದೆ.

1. Dice Score ಊಹಿಸಿದ Mask ಮತ್ತು ನಿಜವಾದ Mask ನಡುವಿನ ಸಾಮ್ಯತೆಯನ್ನು ಅಳೆಯುತ್ತದೆ.
2. IoU ಎರಡು Masks ಗಳ Intersection ಅನ್ನು Union ನಿಂದ ಭಾಗಿಸಿ ಅಳೆಯುತ್ತದೆ.

ನಮ್ಮ BRISC2025 Test ಫಲಿತಾಂಶಗಳು:
• Mean Dice Score: 79.55%
• Mean IoU: 71.43%

ಹೆಚ್ಚಿನ ಮೌಲ್ಯಗಳು ಸಾಮಾನ್ಯವಾಗಿ ಉತ್ತಮ ಹೊಂದಾಣಿಕೆಯನ್ನು ಸೂಚಿಸುತ್ತವೆ. ಇವು ರೋಗ ಪತ್ತೆಹಚ್ಚುವಿಕೆಯ ನಿಖರತೆಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.`,
    dataset: `BRISC2025 ನಮ್ಮ NeuroScan AI ಪ್ರಾಜೆಕ್ಟ್‌ನಲ್ಲಿ ಬಳಸುವ Dataset ಆಗಿದೆ.

ನಮ್ಮ Dataset ವಿವರಗಳು:
• 3,933 Training Image-Mask ಜೋಡಿಗಳು
• 860 Test Image-Mask ಜೋಡಿಗಳು
• Model Input ಗಾಗಿ ಚಿತ್ರಗಳನ್ನು 256 × 256 ಗಾತ್ರಕ್ಕೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.

ಈ Dataset Model Training ಮತ್ತು Evaluation ಗಾಗಿ MRI ಚಿತ್ರಗಳು ಹಾಗೂ ಅವುಗಳ Masks ಅನ್ನು ಒದಗಿಸುತ್ತದೆ.`,
    heatmap: `Saliency Heatmap ಎನ್ನುವುದು Model Output ಗೆ ಸಂಬಂಧಿಸಿದ ಚಿತ್ರ ಪ್ರದೇಶಗಳನ್ನು ಹೈಲೈಟ್ ಮಾಡುವ ದೃಶ್ಯ ರೂಪವಾಗಿದೆ.

NeuroScan AI ನಲ್ಲಿ ಚಿತ್ರ ಪ್ರದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಇದನ್ನು ಪ್ರಾಯೋಗಿಕ Visualization ಆಗಿ ನೀಡಲಾಗಿದೆ.

ಒಂದು ಪ್ರದೇಶದಲ್ಲಿ Tumor ಅಥವಾ ಯಾವುದೇ ರೋಗವಿದೆ ಎಂಬುದಕ್ಕೆ ಇದನ್ನು ಪುರಾವೆಯಾಗಿ ಪರಿಗಣಿಸಬಾರದು.`,
    safety: `ಇಲ್ಲ. NeuroScan AI ಒಂದು ಪ್ರಾಯೋಗಿಕ MRI Segmentation ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಆಗಿದೆ.

ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ನೀಡುವುದಿಲ್ಲ, Tumor ಅನ್ನು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ, ಕ್ಯಾನ್ಸರ್ ಅನ್ನು ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಪತ್ತೆಹಚ್ಚುವುದಿಲ್ಲ ಮತ್ತು Radiologist ಗೆ ಪರ್ಯಾಯವಲ್ಲ.

MRI ಚಿತ್ರಗಳ ವಿವರಣೆ ಮತ್ತು ವೈದ್ಯಕೀಯ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ಅರ್ಹ ವೈದ್ಯಕೀಯ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.`,
    usage: `NeuroScan AI ಬಳಸುವ ವಿಧಾನ:

1. Upload MRI ತೆರೆಯಿರಿ.
2. PNG ಅಥವಾ JPG MRI ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.
3. Start Analysis ಕ್ಲಿಕ್ ಮಾಡಿ.
4. ನಾಲ್ಕು Visual Outputs ಪರಿಶೀಲಿಸಿ.
5. ಉಳಿಸಿದ Scan ಗಳನ್ನು ನೋಡಲು History ತೆರೆಯಿರಿ.
6. Report ನೋಡಲು ಮತ್ತು PDF ಆಗಿ ಉಳಿಸಲು Reports ತೆರೆಯಿರಿ.

ಈ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಯೋಗಿಕವಾಗಿವೆ. ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯಕ್ಕಾಗಿ ಬಳಸಬಾರದು.`,
    hello: `ನಮಸ್ಕಾರ! NeuroScan AI ಸಹಾಯಕಕ್ಕೆ ಸ್ವಾಗತ.

MRI Segmentation, U-Net V3 Model, Dice Score, Mean IoU, BRISC2025 Dataset ಅಥವಾ ಅಪ್ಲಿಕೇಶನ್ ಬಳಕೆಯ ಬಗ್ಗೆ ಕೇಳಬಹುದು.`,
    fallback: `ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಧನ್ಯವಾದಗಳು!

ಪ್ರಸ್ತುತ ನಾನು ಈ ವಿಷಯಗಳ ಬಗ್ಗೆ ಪೂರ್ವನಿರ್ಧರಿತ ಉತ್ತರಗಳನ್ನು ನೀಡಬಹುದು:
• MRI Segmentation
• U-Net V3 Model
• Dice Score ಮತ್ತು Mean IoU
• BRISC2025 Dataset
• Saliency Heatmap
• NeuroScan AI ಬಳಕೆ
• ಸಂಶೋಧನಾ ಮಿತಿಗಳು ಮತ್ತು ಸುರಕ್ಷತೆ

ಈ ಸಹಾಯಕವು ಪ್ರಸ್ತುತ ಪೂರ್ವನಿರ್ಧರಿತ ಉತ್ತರಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಇದು Live AI Service ಗೆ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.`,
  },
}

const topicKeywords = {
  segmentation: ['segmentation', 'segment', 'mask', 'ಸೆಗ್ಮೆಂಟೇಶನ್', 'सेगमेंटेशन'],
  model: ['u-net', 'unet', 'model', 'మోడల్', 'मॉडल', 'ಮಾಡೆಲ್'],
  metrics: ['dice', 'iou', 'score', 'మెట్రిక్', 'स्कोर', 'ಸ್ಕೋರ್'],
  dataset: ['brisc', 'dataset', 'డేటాసెట్', 'डेटासेट', 'ಡೇಟಾಸೆಟ್'],
  heatmap: ['heatmap', 'saliency', 'హీట్‌మ్యాప్', 'हीटमैप', 'ಹೀಟ್‌ಮ್ಯಾಪ್'],
  safety: ['diagnos', 'tumor', 'cancer', 'disease', 'ట్యూమర్', 'వ్యాధి', 'निदान', 'ट्यूमर', 'ರೋಗನಿರ್ಣಯ', 'ಟ್ಯೂಮರ್'],
  usage: ['how to', 'upload', 'start', 'use', 'ఎలా', 'అప్‌లోడ్', 'कैसे', 'अपलोड', 'ಬಳಸುವುದು', 'ಅಪ್‌ಲೋಡ್'],
  hello: ['hello', 'hi', 'hey', 'నమస్కారం', 'హాయ్', 'नमस्ते', 'ಹಲೋ', 'ನಮಸ್ಕಾರ'],
}

function getAnswer(question, language) {
  const q = question.toLowerCase()
  const t = translations[language] || translations.en

  for (const topic of ['safety', 'heatmap', 'metrics', 'dataset', 'model', 'segmentation', 'usage', 'hello']) {
    if (topicKeywords[topic].some((word) => q.includes(word))) {
      return t[topic]
    }
  }

  return t.fallback
}

function AIAssistant() {
  const { language } = useLanguage()
  const t = translations[language] || translations.en

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        text: t.welcome,
      },
    ])
  }, [language])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const sendMessage = (text = input) => {
    const question = text.trim()
    if (!question || isTyping) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      text: question,
    }

    setMessages((previous) => [...previous, userMessage])
    setInput('')
    setIsTyping(true)

    timeoutRef.current = window.setTimeout(() => {
      const answer = getAnswer(question, language)

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: 'assistant',
          text: answer,
        },
      ])

      setIsTyping(false)
      inputRef.current?.focus()
    }, 500)
  }

  const clearChat = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
    }

    setMessages([
      {
        id: Date.now(),
        role: 'assistant',
        text: t.clearWelcome,
      },
    ])

    setInput('')
    setIsTyping(false)
    inputRef.current?.focus()
  }

  const showSuggestions = messages.length === 1

  return (
    <div className="ai-assistant-page">
      <div className="ai-assistant-header">
        <div className="ai-header-left">
          <div className="ai-header-icon">
            <Bot size={25} />
          </div>

          <div>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
        </div>

        <button className="ai-clear-button" onClick={clearChat}>
          <Trash2 size={16} />
          <span>{t.clear}</span>
        </button>
      </div>

      <div className="ai-chat-container">
        <div className="ai-chat-topline">
          <div className="ai-chat-status">
            <span className="ai-status-dot"></span>
            {t.assistant}
          </div>
          <span className="ai-local-label">{t.research}</span>
        </div>

        <div className="ai-chat-messages">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`ai-message-row ${
                message.role === 'user' ? 'user-message-row' : ''
              }`}
            >
              <div
                className={`ai-message-avatar ${
                  message.role === 'user' ? 'user-avatar' : 'bot-avatar'
                }`}
              >
                {message.role === 'user' ? (
                  <User size={18} />
                ) : (
                  <Bot size={19} />
                )}
              </div>

              <div className="ai-message-content">
                <div className="ai-message-name">
                  {message.role === 'user' ? t.you : t.assistant}
                </div>

                <div className="ai-message-bubble">
                  {message.text.split('\n').map((line, index) => (
                    <p key={index}>{line || '\u00A0'}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="ai-message-row">
              <div className="ai-message-avatar bot-avatar">
                <Bot size={19} />
              </div>

              <div className="ai-message-content">
                <div className="ai-message-name">{t.assistant}</div>
                <div className="ai-typing-bubble">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {showSuggestions && (
          <div className="ai-suggestions">
            <div className="ai-suggestions-heading">
              <Sparkles size={17} />
              <span>{t.suggestions}</span>
            </div>

            <div className="ai-suggestion-grid">
              {t.suggestionItems.map((item, index) => {
                const icons = [Brain, Activity, BarChart3, ShieldCheck]
                const Icon = icons[index]

                return (
                  <button
                    key={item[0]}
                    className="ai-suggestion-card"
                    onClick={() => sendMessage(item[1])}
                  >
                    <span className="ai-suggestion-icon">
                      <Icon size={19} />
                    </span>

                    <span className="ai-suggestion-text">
                      <strong>{item[0]}</strong>
                      <small>{item[1]}</small>
                    </span>

                    <span className="ai-suggestion-arrow">›</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="ai-input-area">
          <form
            className="ai-input-box"
            onSubmit={(event) => {
              event.preventDefault()
              sendMessage()
            }}
          >
            <MessageCircle size={19} className="ai-input-icon" />

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t.placeholder}
              aria-label={t.inputLabel}
              disabled={isTyping}
            />

            <button
              type="submit"
              className="ai-send-button"
              disabled={!input.trim() || isTyping}
              aria-label={t.send}
            >
              <Send size={18} />
            </button>
          </form>

          <p className="ai-input-hint">{t.hint}</p>
        </div>
      </div>

      <div className="ai-disclaimer">
        <ShieldCheck size={17} />
        <p>
          <strong>{t.disclaimerTitle}</strong> {t.disclaimer}
        </p>
      </div>
    </div>
  )
}

export default AIAssistant
