
import { useState } from 'react'
import {
  Brain,
  Check,
  Globe2,
  ArrowRight,
} from 'lucide-react'

import { useLanguage } from '../LanguageContext'
import './LanguageSelection.css'

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
]

function LanguageSelection({ onContinue }) {
  const { language, t } = useLanguage()

  const [selectedLanguage, setSelectedLanguage] = useState(language)

  const handleContinue = () => {
    onContinue(selectedLanguage)
  }

  return (
    <main className="language-page">

      <section className="language-card">

        <div className="language-brand">
          <div className="language-logo">
            <Brain size={28} />
          </div>

          <span>
            NeuroScan <strong>AI</strong>
          </span>
        </div>

        <div className="language-icon">
          <Globe2 size={30} />
        </div>

        <span className="language-eyebrow">
          {t('personalize')}
        </span>

        <h1>{t('languageTitle')}</h1>

        <p className="language-description">
          {t('chooseLanguageText')}
        </p>

        <div className="language-options">

          {languages.map((item) => (
            <button
              key={item.code}
              type="button"
              className={`language-option ${
                selectedLanguage === item.code ? 'selected' : ''
              }`}
              onClick={() => setSelectedLanguage(item.code)}
              aria-pressed={selectedLanguage === item.code}
            >

              <span className="language-native">
                {item.native}
              </span>

              <span className="language-name">
                {item.name}
              </span>

              <span className="language-check">
                {selectedLanguage === item.code && (
                  <Check size={17} />
                )}
              </span>

            </button>
          ))}

        </div>

        <button
          className="language-continue"
          type="button"
          onClick={handleContinue}
        >
          {t('continue')}
          <ArrowRight size={18} />
        </button>

        <p className="language-footer">
          {t('languageFooter')}
        </p>

      </section>

    </main>
  )
}

export default LanguageSelection
