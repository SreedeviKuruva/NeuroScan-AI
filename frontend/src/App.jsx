
import { useState } from 'react'

import Welcome from './pages/Welcome'
import Login from './pages/Login'
import LanguageSelection from './pages/LanguageSelection'
import Dashboard from './Dashboard'
import { useLanguage } from './LanguageContext'

function App() {
  const [currentPage, setCurrentPage] = useState('welcome')
  const { changeLanguage } = useLanguage()

  const handleLogin = (userData) => {
    // Clear previous user's temporary AI analysis data
    sessionStorage.removeItem('neuroscan-latest-analysis')
    sessionStorage.removeItem('neuroscan-analysis-history')

    // Save new user's authentication details
    sessionStorage.setItem('neuroscan-token', userData.token)

    sessionStorage.setItem(
      'neuroscan-user',
      JSON.stringify({
        name: userData.name,
        email: userData.email,
      })
    )

    // Go to language selection
    setCurrentPage('language')
  }

  const handleLanguageContinue = (language) => {
    changeLanguage(language)
    setCurrentPage('dashboard')
  }

  return (
    <>
      {currentPage === 'welcome' && (
        <Welcome
          onGetStarted={() => setCurrentPage('login')}
          onSignIn={() => setCurrentPage('login')}
        />
      )}

      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          onBack={() => setCurrentPage('welcome')}
        />
      )}

      {currentPage === 'language' && (
        <LanguageSelection
          onContinue={handleLanguageContinue}
        />
      )}

      {currentPage === 'dashboard' && (
        <Dashboard />
      )}
    </>
  )
}

export default App
