
import { Suspense, useEffect, useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Center, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

import {
  Brain,
  RotateCcw,
  Activity,
  Volume2,
  Square,
  Info
} from 'lucide-react'

import './BrainAnatomy.css'
import { useLanguage } from '../LanguageContext'

const MODEL_PATH = '/models/brain-segmented.glb'

const PARTS = [
  {
    key: 'frontal',
    name: 'Frontal Lobe',
    te: 'ఫ్రంటల్ లోబ్',
    hi: 'फ्रंटल लोब',
    kn: 'ಫ್ರಂಟಲ್ ಲೋಬ್',
    description: 'Located at the front of the brain. It helps with planning, decision-making, problem-solving, personality, and voluntary movement.'
  },
  {
    key: 'parietal',
    name: 'Parietal Lobe',
    te: 'పారియటల్ లోబ్',
    hi: 'पैराइटल लोब',
    kn: 'ಪ್ಯಾರಿಯಟಲ್ ಲೋಬ್',
    description: 'Processes sensory information such as touch, temperature, pressure, and spatial awareness.'
  },
  {
    key: 'temporal',
    name: 'Temporal Lobe',
    te: 'టెంపోరల్ లోబ్',
    hi: 'टेम्पोरल लोब',
    kn: 'ಟೆಂಪೋರಲ್ ಲೋಬ್',
    description: 'Important for hearing, language understanding, memory, and emotion.'
  },
  {
    key: 'occipital',
    name: 'Occipital Lobe',
    te: 'ఆక్సిపిటల్ లోబ్',
    hi: 'ऑक्सिपिटल लोब',
    kn: 'ಆಕ್ಸಿಪಿಟಲ್ ಲೋಬ್',
    description: 'Located at the back of the brain. It is mainly responsible for processing visual information.'
  },
  {
    key: 'cerebellum',
    name: 'Cerebellum',
    te: 'సెరిబెల్లమ్',
    hi: 'सेरिबेलम',
    kn: 'ಸೆರೆಬೆಲ್ಲಮ್',
    description: 'Helps coordinate balance, posture, and smooth body movements.'
  },
  {
    key: 'brainstem',
    name: 'Brainstem',
    te: 'బ్రెయిన్‌స్టెమ్',
    hi: 'ब्रेनस्टेम',
    kn: 'ಬ್ರೈನ್‌ಸ್ಟೆಮ್',
    description: 'Connects the brain to the spinal cord and helps regulate essential functions such as breathing and heart rate.'
  }
]

const TEXT = {
  en: {
    title: 'Brain Anatomy Explorer',
    subtitle: 'Explore the human brain in interactive 3D',
    anatomy: 'Brain Anatomy',
    reset: 'Reset View',
    loading: 'Loading 3D Brain Model...',
    rotate: 'Drag to rotate • Scroll or touchpad to zoom',
    select: 'Select a brain region',
    details: 'Brain Region Details',
    selected: 'Selected Region',
    listen: 'Listen',
    stop: 'Stop',
    analysis: 'Latest MRI Analysis',
    original: 'Original MRI',
    mask: 'Segmentation Mask',
    overlay: 'Segmentation Overlay',
    heatmap: 'Saliency Heatmap',
    percentage: 'Foreground Pixel Percentage',
    noAnalysis: 'No MRI analysis available yet. Upload an MRI to view results here.',
    disclaimer: 'Educational anatomy visualization only. This is not a medical diagnostic tool.',
    note: 'Hover over a brain part to see its name. Click a part to highlight it and view its details.'
  },

  te: {
    title: 'బ్రెయిన్ అనాటమీ ఎక్స్‌ప్లోరర్',
    subtitle: 'మానవ మెదడును Interactive 3Dలో అన్వేషించండి',
    anatomy: 'మెదడు నిర్మాణం',
    reset: 'Reset View',
    loading: '3D Brain Model Loading...',
    rotate: 'Drag చేసి తిప్పండి • Scroll లేదా Touchpadతో Zoom చేయండి',
    select: 'మెదడులోని భాగాన్ని ఎంచుకోండి',
    details: 'మెదడు భాగం వివరాలు',
    selected: 'ఎంచుకున్న భాగం',
    listen: 'వినండి',
    stop: 'ఆపండి',
    analysis: 'తాజా MRI Analysis',
    original: 'Original MRI',
    mask: 'Segmentation Mask',
    overlay: 'Segmentation Overlay',
    heatmap: 'Saliency Heatmap',
    percentage: 'Foreground Pixel Percentage',
    noAnalysis: 'ఇంకా MRI Analysis అందుబాటులో లేదు. MRI Upload చేయండి.',
    disclaimer: 'ఇది విద్యాపరమైన Anatomy Visualization మాత్రమే. Medical Diagnosis సాధనం కాదు.',
    note: 'ఒక Brain Part మీద pointer ఉంచితే దాని పేరు కనిపిస్తుంది. Click చేస్తే Highlight అవుతుంది.'
  },

  hi: {
    title: 'ब्रेन एनाटॉमी एक्सप्लोरर',
    subtitle: 'मानव मस्तिष्क को Interactive 3D में देखें',
    anatomy: 'ब्रेन एनाटॉमी',
    reset: 'Reset View',
    loading: '3D Brain Model Loading...',
    rotate: 'Drag करके घुमाएँ • Scroll से Zoom करें',
    select: 'मस्तिष्क का भाग चुनें',
    details: 'मस्तिष्क के भाग का विवरण',
    selected: 'चुना गया भाग',
    listen: 'सुनें',
    stop: 'रोकें',
    analysis: 'Latest MRI Analysis',
    original: 'Original MRI',
    mask: 'Segmentation Mask',
    overlay: 'Segmentation Overlay',
    heatmap: 'Saliency Heatmap',
    percentage: 'Foreground Pixel Percentage',
    noAnalysis: 'अभी कोई MRI Analysis उपलब्ध नहीं है।',
    disclaimer: 'यह केवल शैक्षिक Anatomy Visualization है, Medical Diagnosis उपकरण नहीं।',
    note: 'किसी Brain Part पर pointer रखें और नाम देखें। Click करने पर वह Highlight होगा।'
  },

  kn: {
    title: 'ಬ್ರೈನ್ ಅನಾಟಮಿ ಎಕ್ಸ್‌ಪ್ಲೋರರ್',
    subtitle: 'ಮಾನವ ಮೆದುಳನ್ನು Interactive 3Dನಲ್ಲಿ ಅನ್ವೇಷಿಸಿ',
    anatomy: 'ಮೆದುಳಿನ ರಚನೆ',
    reset: 'Reset View',
    loading: '3D Brain Model Loading...',
    rotate: 'Drag ಮಾಡಿ ತಿರುಗಿಸಿ • Scroll ಮೂಲಕ Zoom ಮಾಡಿ',
    select: 'ಮೆದುಳಿನ ಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    details: 'ಮೆದುಳಿನ ಭಾಗದ ವಿವರ',
    selected: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಗ',
    listen: 'ಕೇಳಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    analysis: 'Latest MRI Analysis',
    original: 'Original MRI',
    mask: 'Segmentation Mask',
    overlay: 'Segmentation Overlay',
    heatmap: 'Saliency Heatmap',
    percentage: 'Foreground Pixel Percentage',
    noAnalysis: 'ಇನ್ನೂ MRI Analysis ಲಭ್ಯವಿಲ್ಲ.',
    disclaimer: 'ಇದು ಶೈಕ್ಷಣಿಕ Anatomy Visualization ಮಾತ್ರ. Medical Diagnosis ಸಾಧನವಲ್ಲ.',
    note: 'Brain Part ಮೇಲೆ pointer ಇಟ್ಟರೆ ಹೆಸರು ಕಾಣುತ್ತದೆ. Click ಮಾಡಿದರೆ Highlight ಆಗುತ್ತದೆ.'
  }
}

function getPartIndex(meshName = '') {
  const name = meshName.toLowerCase()

  if (name.includes('frontal')) return 0
  if (name.includes('parietal')) return 1
  if (name.includes('temporal')) return 2
  if (name.includes('occipital')) return 3
  if (name.includes('cerebellum')) return 4
  if (name.includes('brainstem')) return 5

  return -1
}

// 3D Brain Model
function BrainModel({
  selectedIndex,
  hoveredPart,
  setSelectedIndex,
  setHoveredPart,
  setModelLoaded
}) {
  const { scene } = useGLTF(MODEL_PATH)

  const model = useMemo(() => {
    const clonedScene = scene.clone(true)

    clonedScene.traverse((child) => {
      if (!child.isMesh) return

      child.material = Array.isArray(child.material)
        ? child.material.map((material) => material.clone())
        : child.material.clone()

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material]

      materials.forEach((material) => {
        if (material.emissive) {
          material.userData.originalEmissive =
            material.emissive.clone()

          material.userData.originalEmissiveIntensity =
            material.emissiveIntensity
        }

        if (material.color) {
          material.userData.originalColor =
            material.color.clone()
        }
      })
    })

    return clonedScene
  }, [scene])

  // Model loaded successfully
  useEffect(() => {
    setModelLoaded(true)
  }, [setModelLoaded])

  // Highlight selected and hovered brain regions
  useEffect(() => {
    model.traverse((child) => {
      if (!child.isMesh) return

      const index = getPartIndex(child.name)

      const isSelected = index === selectedIndex

      const isHovered =
        index === getPartIndex(hoveredPart || '')

      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material]

      materials.forEach((material) => {
        if (material.emissive) {
          const original = material.userData.originalEmissive

          if (original) {
            material.emissive.copy(original)
          }

          material.emissiveIntensity =
            material.userData.originalEmissiveIntensity ?? 0

          if (isSelected) {
            material.emissive.set('#22c55e')
            material.emissiveIntensity = 0.65
          } else if (isHovered) {
            material.emissive.set('#f59e0b')
            material.emissiveIntensity = 0.45
          }
        } else if (material.color) {
          const original = material.userData.originalColor

          if (original) {
            material.color.copy(original)
          }

          if (isSelected) {
            material.color.lerp(
              new THREE.Color('#22c55e'),
              0.35
            )
          } else if (isHovered) {
            material.color.lerp(
              new THREE.Color('#f59e0b'),
              0.35
            )
          }
        }

        material.needsUpdate = true
      })
    })
  }, [model, selectedIndex, hoveredPart])

  return (
    <Center>
      <primitive
        object={model}
        scale={1.8}

        onPointerOver={(event) => {
          event.stopPropagation()

          const index = getPartIndex(event.object.name)

          if (index !== -1) {
            setHoveredPart(event.object.name)
            document.body.style.cursor = 'pointer'
          }
        }}

        onPointerOut={(event) => {
          event.stopPropagation()

          setHoveredPart('')
          document.body.style.cursor = 'default'
        }}

        onClick={(event) => {
          event.stopPropagation()

          const index = getPartIndex(event.object.name)

          if (index !== -1) {
            setSelectedIndex(index)
          }
        }}
      />
    </Center>
  )
}

// MRI Image Component
function MRIImage({ title, url }) {
  const [failed, setFailed] = useState(false)

  const imageUrl = url
    ? url.startsWith('http')
      ? url
      : `http://127.0.0.1:5000${url.startsWith('/') ? '' : '/'}${url}`
    : ''

  return (
    <div className="brain-mri-image-card">
      <h3>{title}</h3>

      {imageUrl && !failed ? (
        <img
          src={imageUrl}
          alt={title}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="brain-image-error visible">
          Image not available
        </div>
      )}
    </div>
  )
}

// Main Brain Anatomy Page
export default function BrainAnatomy() {
  const { language } = useLanguage()

  const lang = TEXT[language] ? language : 'en'
  const t = TEXT[lang]

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hoveredPart, setHoveredPart] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [modelLoaded, setModelLoaded] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [speaking, setSpeaking] = useState(false)

  const selectedPart = PARTS[selectedIndex]

  const hoveredIndex = getPartIndex(hoveredPart)

  const visiblePart =
    hoveredIndex !== -1 ? PARTS[hoveredIndex] : null

  // Load latest MRI analysis
  useEffect(() => {
    const loadAnalysis = () => {
      try {
        const saved = sessionStorage.getItem(
          'neuroscan-latest-analysis'
        )

        setAnalysis(saved ? JSON.parse(saved) : null)
      } catch {
        setAnalysis(null)
      }
    }

    loadAnalysis()

    window.addEventListener(
      'neuroscan-analysis-updated',
      loadAnalysis
    )

    return () => {
      window.removeEventListener(
        'neuroscan-analysis-updated',
        loadAnalysis
      )

      window.speechSynthesis?.cancel()
      document.body.style.cursor = 'default'
    }
  }, [])

  // Stop voice when selected region or language changes
  useEffect(() => {
    window.speechSynthesis?.cancel()
    setSpeaking(false)
  }, [selectedIndex, lang])

  const stopVoice = () => {
    window.speechSynthesis?.cancel()
    setSpeaking(false)
  }

  // Voice explanation
  const listenToDescription = () => {
    if (!window.speechSynthesis || !selectedPart) return

    stopVoice()

    const utterance = new SpeechSynthesisUtterance(
      `${selectedPart.name}. ${selectedPart.description}`
    )

    utterance.lang = {
      en: 'en-US',
      te: 'te-IN',
      hi: 'hi-IN',
      kn: 'kn-IN'
    }[lang] || 'en-US'

    utterance.rate = 0.9

    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)

    window.speechSynthesis.speak(utterance)
  }

  const results = analysis?.results || {}

  // Reset 3D view
  const resetView = () => {
    setHoveredPart('')
    setSelectedIndex(0)
    setModelLoaded(false)
    setResetKey((value) => value + 1)
  }

  return (
    <div className="brain-anatomy-page">

      {/* Page Heading */}
      <div className="brain-page-heading">
        <div className="brain-heading-icon">
          <Brain size={29} />
        </div>

        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </div>

      {/* 3D Brain Explorer */}
      <div className="brain-explorer-grid">

        <section className="brain-viewer-card">

          <div className="brain-card-heading">
            <h2>
              <Brain size={20} />
              {t.anatomy}
            </h2>

            <button
              type="button"
              className="brain-reset-button"
              onClick={resetView}
            >
              <RotateCcw size={15} />
              {t.reset}
            </button>
          </div>

          <div className="brain-canvas">

            {!modelLoaded && (
              <div className="brain-canvas-loading">
                {t.loading}
              </div>
            )}

            {visiblePart && (
              <div
                style={{
                  position: 'absolute',
                  zIndex: 5,
                  top: 12,
                  left: 12,
                  padding: '9px 14px',
                  borderRadius: 9,
                  background: '#263247',
                  color: '#ffffff',
                  fontSize: 13,
                  fontWeight: 600,
                  pointerEvents: 'none'
                }}
              >
                {visiblePart[lang] || visiblePart.name}
              </div>
            )}

            <Canvas
              key={resetKey}
              camera={{
                position: [0, 0, 5],
                fov: 45
              }}
              gl={{
                antialias: true,
                alpha: true
              }}
              style={{
                width: '100%',
                height: '100%',
                touchAction: 'none'
              }}
            >

              <ambientLight intensity={1.4} />

              <directionalLight
                position={[5, 5, 5]}
                intensity={2}
              />

              <directionalLight
                position={[-5, 2, -5]}
                intensity={1.2}
              />

              <hemisphereLight
                intensity={0.8}
                groundColor="#d9d9e8"
              />

              <Suspense fallback={null}>
                <BrainModel
                  selectedIndex={selectedIndex}
                  hoveredPart={hoveredPart}
                  setSelectedIndex={setSelectedIndex}
                  setHoveredPart={setHoveredPart}
                  setModelLoaded={setModelLoaded}
                />
              </Suspense>

              <OrbitControls
                makeDefault
                enableRotate
                enableZoom
                enablePan={false}
                enableDamping
                dampingFactor={0.08}
                rotateSpeed={1.2}
                zoomSpeed={1}
                minDistance={2}
                maxDistance={10}
                minPolarAngle={0}
                maxPolarAngle={Math.PI}
                target={[0, 0, 0]}
              />

            </Canvas>
          </div>

          <p className="brain-rotate-hint">
            {t.rotate}
          </p>

        </section>

        {/* Brain Region Details */}
        <section className="brain-details-card">

          <h2>
            <Activity size={19} />
            {t.select}
          </h2>

          <div className="brain-parts-list">
            {PARTS.map((part, index) => (
              <button
                key={part.key}
                type="button"
                className={`brain-part-button ${
                  selectedIndex === index ? 'active' : ''
                }`}
                onClick={() => setSelectedIndex(index)}
              >
                <span>
                  {part[lang] || part.name}
                </span>
              </button>
            ))}
          </div>

          <div className="brain-part-description">

            <span className="brain-detail-label">
              {t.selected}
            </span>

            <h3>
              {selectedPart[lang] || selectedPart.name}
            </h3>

            <p>
              {selectedPart.description}
            </p>

            <div className="brain-voice-actions">

              <button
                type="button"
                className="brain-listen-button"
                onClick={listenToDescription}
                disabled={speaking}
              >
                <Volume2 size={16} />
                {t.listen}
              </button>

              <button
                type="button"
                className="brain-stop-button"
                onClick={stopVoice}
              >
                <Square size={14} />
                {t.stop}
              </button>

            </div>
          </div>

        </section>
      </div>

      {/* Latest MRI Analysis */}
      <section className="brain-mri-section">

        <div className="brain-mri-heading">
          <div>
            <h2>
              <Activity size={20} />
              {t.analysis}
            </h2>
          </div>
        </div>

        {analysis?.status === 'success' ? (
          <>
            <div className="brain-mri-image-grid">

              <MRIImage
                title={t.original}
                url={results.original_image}
              />

              <MRIImage
                title={t.mask}
                url={results.segmentation_mask}
              />

              <MRIImage
                title={t.overlay}
                url={results.segmentation_overlay}
              />

              <MRIImage
                title={t.heatmap}
                url={results.saliency_heatmap}
              />

            </div>

            {results.foreground_pixel_percentage !== undefined && (
              <div className="brain-foreground-card">
                <Activity size={24} />

                <div>
                  <span>{t.percentage}</span>

                  <strong>
                    {Number(
                      results.foreground_pixel_percentage
                    ).toFixed(2)}%
                  </strong>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="brain-no-analysis">
            <Brain size={30} />
            <h3>{t.analysis}</h3>
            <p>{t.noAnalysis}</p>
          </div>
        )}

      </section>

      {/* Educational Disclaimer */}
      <div className="brain-educational-note">
        <Info size={19} />
        <p>
          {t.disclaimer} {t.note}
        </p>
      </div>

    </div>
  )
}

useGLTF.preload(MODEL_PATH)
