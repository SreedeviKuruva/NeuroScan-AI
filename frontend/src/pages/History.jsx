
import { useEffect, useState } from 'react'
import {
  History as HistoryIcon,
  FileImage,
  Calendar,
  Brain,
  Eye,
  Image as ImageIcon,
  AlertCircle,
  Trash2,
  RefreshCw,
  LoaderCircle,
} from 'lucide-react'

import { useLanguage } from '../LanguageContext'
import './History.css'

const FLASK_API_BASE = 'http://127.0.0.1:5000'
const SPRING_API_BASE = 'http://localhost:8080'

const translations = {
  en: {
    heading: 'Scan History',
    subtitle: 'View your previously analyzed MRI scans saved in the database.',
    total: 'Total Saved Scans',
    database: 'Database: MySQL',
    refresh: 'Refresh History',
    loading: 'Loading Scan History...',
    fetching: 'Fetching records from MySQL database.',
    noHistory: 'No Scan History Found',
    noHistoryDesc: 'Your successfully analyzed MRI scans will appear here.',
    completed: 'Completed',
    foreground: 'Foreground Area',
    hide: 'Hide Results',
    view: 'View Results',
    delete: 'Delete',
    selected: 'SELECTED SCAN',
    original: 'Original MRI',
    mask: 'Segmentation Mask',
    overlay: 'Segmentation Overlay',
    heatmap: 'Saliency Heatmap',
    unavailable: 'Image path unavailable',
    disclaimer: 'Research prototype only. These results are not a medical diagnosis.',
    dateUnavailable: 'Date unavailable',
    sessionExpired: 'Session expired. Please sign in again.',
    loadError: 'Unable to load scan history.',
    connectError: 'Unable to connect to the database.',
    deleteError: 'Unable to delete scan.',
    deleteScanError: 'Unable to delete this scan.',
    confirmDelete: 'Are you sure you want to delete',
    fromHistory: 'from Scan History?',
  },
  te: {
    heading: 'స్కాన్ చరిత్ర',
    subtitle: 'డేటాబేస్‌లో సేవ్ చేసిన గత MRI స్కాన్‌లను చూడండి.',
    total: 'మొత్తం సేవ్ చేసిన స్కాన్‌లు',
    database: 'డేటాబేస్: MySQL',
    refresh: 'చరిత్రను రిఫ్రెష్ చేయండి',
    loading: 'స్కాన్ చరిత్ర లోడ్ అవుతోంది...',
    fetching: 'MySQL డేటాబేస్ నుండి వివరాలు పొందుతున్నాము.',
    noHistory: 'స్కాన్ చరిత్ర లేదు',
    noHistoryDesc: 'మీరు విజయవంతంగా విశ్లేషించిన MRI స్కాన్‌లు ఇక్కడ కనిపిస్తాయి.',
    completed: 'పూర్తయింది',
    foreground: 'గుర్తించిన ప్రాంతం',
    hide: 'ఫలితాలను దాచండి',
    view: 'ఫలితాలను చూడండి',
    delete: 'తొలగించండి',
    selected: 'ఎంచుకున్న స్కాన్',
    original: 'అసలు MRI',
    mask: 'సెగ్మెంటేషన్ మాస్క్',
    overlay: 'సెగ్మెంటేషన్ ఓవర్‌లే',
    heatmap: 'సాలియెన్సీ హీట్‌మ్యాప్',
    unavailable: 'చిత్ర మార్గం అందుబాటులో లేదు',
    disclaimer: 'ఇది పరిశోధన ప్రోటోటైప్ మాత్రమే. ఈ ఫలితాలు వైద్య నిర్ధారణ కావు.',
    dateUnavailable: 'తేదీ అందుబాటులో లేదు',
    sessionExpired: 'సెషన్ గడువు ముగిసింది. దయచేసి మళ్లీ సైన్ ఇన్ చేయండి.',
    loadError: 'స్కాన్ చరిత్రను లోడ్ చేయలేకపోయాము.',
    connectError: 'డేటాబేస్‌తో కనెక్ట్ కాలేకపోయాము.',
    deleteError: 'స్కాన్‌ను తొలగించలేకపోయాము.',
    deleteScanError: 'ఈ స్కాన్‌ను తొలగించలేకపోయాము.',
    confirmDelete: 'మీరు ఖచ్చితంగా',
    fromHistory: 'స్కాన్ చరిత్ర నుండి తొలగించాలనుకుంటున్నారా?',
  },
  kn: {
    heading: 'ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ',
    subtitle: 'ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾದ ಹಿಂದಿನ MRI ಸ್ಕ್ಯಾನ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
    total: 'ಒಟ್ಟು ಉಳಿಸಿದ ಸ್ಕ್ಯಾನ್‌ಗಳು',
    database: 'ಡೇಟಾಬೇಸ್: MySQL',
    refresh: 'ಇತಿಹಾಸ ರಿಫ್ರೆಶ್ ಮಾಡಿ',
    loading: 'ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    fetching: 'MySQL ಡೇಟಾಬೇಸ್‌ನಿಂದ ದಾಖಲೆಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ.',
    noHistory: 'ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ ಕಂಡುಬಂದಿಲ್ಲ',
    noHistoryDesc: 'ನೀವು ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಿದ MRI ಸ್ಕ್ಯಾನ್‌ಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
    completed: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    foreground: 'ಗುರುತಿಸಿದ ಪ್ರದೇಶ',
    hide: 'ಫಲಿತಾಂಶಗಳನ್ನು ಮರೆಮಾಡಿ',
    view: 'ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    delete: 'ಅಳಿಸಿ',
    selected: 'ಆಯ್ಕೆ ಮಾಡಿದ ಸ್ಕ್ಯಾನ್',
    original: 'ಮೂಲ MRI',
    mask: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾಸ್ಕ್',
    overlay: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಓವರ್‌ಲೇ',
    heatmap: 'ಸಾಲಿಯನ್ಸಿ ಹೀಟ್‌ಮ್ಯಾಪ್',
    unavailable: 'ಚಿತ್ರದ ಮಾರ್ಗ ಲಭ್ಯವಿಲ್ಲ',
    disclaimer: 'ಇದು ಸಂಶೋಧನಾ ಪ್ರೋಟೋಟೈಪ್ ಮಾತ್ರ. ಈ ಫಲಿತಾಂಶಗಳು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    dateUnavailable: 'ದಿನಾಂಕ ಲಭ್ಯವಿಲ್ಲ',
    sessionExpired: 'ಸೆಷನ್ ಅವಧಿ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    loadError: 'ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    connectError: 'ಡೇಟಾಬೇಸ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    deleteError: 'ಸ್ಕ್ಯಾನ್ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    deleteScanError: 'ಈ ಸ್ಕ್ಯಾನ್ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    confirmDelete: 'ನೀವು ಖಚಿತವಾಗಿ',
    fromHistory: 'ಅನ್ನು ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸದಿಂದ ಅಳಿಸಲು ಬಯಸುವಿರಾ?',
  },
  hi: {
    heading: 'स्कैन इतिहास',
    subtitle: 'डेटाबेस में सहेजे गए अपने पिछले MRI स्कैन देखें।',
    total: 'कुल सहेजे गए स्कैन',
    database: 'डेटाबेस: MySQL',
    refresh: 'इतिहास रीफ़्रेश करें',
    loading: 'स्कैन इतिहास लोड हो रहा है...',
    fetching: 'MySQL डेटाबेस से रिकॉर्ड प्राप्त किए जा रहे हैं।',
    noHistory: 'कोई स्कैन इतिहास नहीं मिला',
    noHistoryDesc: 'आपके सफलतापूर्वक विश्लेषित MRI स्कैन यहाँ दिखाई देंगे।',
    completed: 'पूरा हुआ',
    foreground: 'पहचाना गया क्षेत्र',
    hide: 'परिणाम छिपाएँ',
    view: 'परिणाम देखें',
    delete: 'हटाएँ',
    selected: 'चयनित स्कैन',
    original: 'मूल MRI',
    mask: 'सेगमेंटेशन मास्क',
    overlay: 'सेगमेंटेशन ओवरले',
    heatmap: 'सैलियेंसी हीटमैप',
    unavailable: 'छवि पथ उपलब्ध नहीं है',
    disclaimer: 'यह केवल एक शोध प्रोटोटाइप है। ये परिणाम चिकित्सा निदान नहीं हैं।',
    dateUnavailable: 'तारीख उपलब्ध नहीं है',
    sessionExpired: 'सेशन समाप्त हो गया है। कृपया फिर से साइन इन करें।',
    loadError: 'स्कैन इतिहास लोड नहीं किया जा सका।',
    connectError: 'डेटाबेस से कनेक्ट नहीं किया जा सका।',
    deleteError: 'स्कैन हटाया नहीं जा सका।',
    deleteScanError: 'यह स्कैन हटाया नहीं जा सका।',
    confirmDelete: 'क्या आप निश्चित रूप से',
    fromHistory: 'को स्कैन इतिहास से हटाना चाहते हैं?',
  },
}

function History() {
  const { language } = useLanguage()

  const t = (key) =>
    translations[language]?.[key] || translations.en[key] || key

  const [records, setRecords] = useState([])
  const [selectedRecord, setSelectedRecord] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const getAuthHeaders = () => {
    const token = sessionStorage.getItem('neuroscan-token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const fetchHistory = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${SPRING_API_BASE}/api/scans`, {
        method: 'GET',
        headers: getAuthHeaders(),
      })

      if (response.status === 401) {
        throw new Error(t('sessionExpired'))
      }

      if (!response.ok) {
        throw new Error(t('loadError'))
      }

      const data = await response.json()
      const scanRecords = Array.isArray(data) ? data : []

      setRecords(scanRecords)

      setSelectedRecord((previous) => {
        if (!previous) return null
        return scanRecords.find((record) => record.id === previous.id) || null
      })
    } catch (err) {
      console.error('History loading error:', err)
      setError(err.message || t('connectError'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const getImageUrl = (path) => {
    if (!path) return ''
    return path.startsWith('http')
      ? path
      : `${FLASK_API_BASE}${path.startsWith('/') ? '' : '/'}${path}`
  }

  const formatDate = (date) => {
    if (!date) return t('dateUnavailable')

    const parsedDate = new Date(date)

    return Number.isNaN(parsedDate.getTime())
      ? t('dateUnavailable')
      : parsedDate.toLocaleString(
          language === 'te' ? 'te-IN' :
          language === 'kn' ? 'kn-IN' :
          language === 'hi' ? 'hi-IN' : 'en-IN'
        )
  }

  const handleView = (record) => {
    setSelectedRecord((previous) =>
      previous?.id === record.id ? null : record
    )
  }

  const handleDelete = async (record) => {
    const confirmed = window.confirm(
      `${t('confirmDelete')} ${record.fileName} ${t('fromHistory')}`
    )

    if (!confirmed) return

    setDeletingId(record.id)
    setError('')

    try {
      const response = await fetch(
        `${SPRING_API_BASE}/api/scans/${record.id}`,
        {
          method: 'DELETE',
          headers: getAuthHeaders(),
        }
      )

      if (response.status === 401) {
        throw new Error(t('sessionExpired'))
      }

      if (!response.ok) {
        throw new Error(t('deleteError'))
      }

      setRecords((previous) =>
        previous.filter((item) => item.id !== record.id)
      )

      setSelectedRecord((previous) =>
        previous?.id === record.id ? null : previous
      )
    } catch (err) {
      console.error('Delete scan error:', err)
      setError(err.message || t('deleteScanError'))
    } finally {
      setDeletingId(null)
    }
  }

  const resultImages = selectedRecord
    ? [
        { title: t('original'), path: selectedRecord.originalImage },
        { title: t('mask'), path: selectedRecord.segmentationMask },
        { title: t('overlay'), path: selectedRecord.segmentationOverlay },
        { title: t('heatmap'), path: selectedRecord.saliencyHeatmap },
      ]
    : []

  return (
    <div className="history-page">
      <div className="history-heading">
        <div>
          <h1>{t('heading')}</h1>
          <p>{t('subtitle')}</p>
        </div>
        <div className="history-heading-icon">
          <HistoryIcon size={27} />
        </div>
      </div>

      <div className="history-summary">
        <div className="history-summary-icon">
          <FileImage size={23} />
        </div>
        <div>
          <span>{t('total')}</span>
          <h2>{records.length}</h2>
        </div>
      </div>

      <div className="history-toolbar">
        <span>{t('database')}</span>
        <button
          type="button"
          className="history-view-button"
          onClick={fetchHistory}
          disabled={loading}
        >
          {loading
            ? <LoaderCircle size={17} className="history-spinner" />
            : <RefreshCw size={17} />}
          {t('refresh')}
        </button>
      </div>

      {error && (
        <div className="history-error">
          <AlertCircle size={19} />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="history-empty">
          <LoaderCircle size={35} className="history-spinner" />
          <h2>{t('loading')}</h2>
          <p>{t('fetching')}</p>
        </div>
      ) : records.length === 0 ? (
        <div className="history-empty">
          <div className="history-empty-icon">
            <HistoryIcon size={38} />
          </div>
          <h2>{t('noHistory')}</h2>
          <p>{t('noHistoryDesc')}</p>
        </div>
      ) : (
        <div className="history-record-list">
          {records.map((record) => (
            <div className="history-record-card" key={record.id}>
              <div className="history-record-top">
                <div className="history-file-icon">
                  <FileImage size={23} />
                </div>
                <div className="history-record-info">
                  <h3>{record.fileName}</h3>
                  <span>
                    <Calendar size={14} />
                    {formatDate(record.createdAt)}
                  </span>
                </div>
                <span className="history-status">{t('completed')}</span>
              </div>

              <div className="history-record-details">
                <div>
                  <Brain size={17} />
                  <span>{record.modelName || 'NeuroScan AI'}</span>
                </div>
                <div>
                  <ImageIcon size={17} />
                  <span>
                    {t('foreground')}: {Number(record.foregroundPercentage || 0).toFixed(2)}%
                  </span>
                </div>
              </div>

              <div className="history-actions">
                <button
                  className="history-view-button"
                  type="button"
                  onClick={() => handleView(record)}
                >
                  <Eye size={17} />
                  {selectedRecord?.id === record.id ? t('hide') : t('view')}
                </button>

                <button
                  className="history-delete-button"
                  type="button"
                  onClick={() => handleDelete(record)}
                  disabled={deletingId === record.id}
                >
                  {deletingId === record.id
                    ? <LoaderCircle size={17} className="history-spinner" />
                    : <Trash2 size={17} />}
                  {t('delete')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedRecord && (
        <section className="history-details">
          <div className="history-details-heading">
            <div>
              <span>{t('selected')}</span>
              <h2>{selectedRecord.fileName}</h2>
            </div>
          </div>

          <div className="history-results-grid">
            {resultImages.map((item) => (
              <div className="history-result-card" key={item.title}>
                <div className="history-result-image">
                  {item.path ? (
                    <img
                      src={getImageUrl(item.path)}
                      alt={item.title}
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                    />
                  ) : (
                    <p>{t('unavailable')}</p>
                  )}
                </div>
                <h3>{item.title}</h3>
              </div>
            ))}
          </div>

          <div className="history-disclaimer">
            <AlertCircle size={18} />
            <p>{t('disclaimer')}</p>
          </div>
        </section>
      )}
    </div>
  )
}

export default History
