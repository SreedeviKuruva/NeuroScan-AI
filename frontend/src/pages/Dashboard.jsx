
import { useEffect, useState } from 'react'
import { useLanguage } from './LanguageContext'

import UploadMRI from './pages/UploadMRI'
import AIAnalysis from './pages/AIAnalysis'
import Reports from './pages/Reports'
import HistoryPage from './pages/History'
import SettingsPage from './pages/Settings'
import AIAssistant from './pages/AIAssistant'
import Community from './pages/Community'
import Profile from './pages/Profile'

import {
  LayoutDashboard, Upload, ScanLine, FileText, History,
  Bot, Users, UserRound, Settings, Search, Bell,
  ChevronDown, Brain, Activity, Clock3, FileCheck,
  ArrowUpRight, Plus, Menu, CircleHelp, Sparkles,
  ShieldCheck, Microscope, Scan, ImagePlus, ArrowRight, X
} from 'lucide-react'

import './App.css'

const API_URL = 'http://localhost:8080/api/scans'

const menuItems = [
  { name: 'Dashboard', key: 'dashboard', icon: LayoutDashboard },
  { name: 'Upload MRI', key: 'uploadMRI', icon: Upload },
  { name: 'AI Analysis', key: 'aiAnalysis', icon: ScanLine },
  { name: 'Reports', key: 'reports', icon: FileText },
  { name: 'History', key: 'history', icon: History },
  { name: 'AI Assistant', key: 'aiAssistant', icon: Bot },
  { name: 'Community', key: 'community', icon: Users },
  { name: 'Profile', key: 'profile', icon: UserRound },
  { name: 'Settings', key: 'settings', icon: Settings },
]

function App() {
  const { t, language } = useLanguage()

  const [activeMenu, setActiveMenu] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchText, setSearchText] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)

  const [scans, setScans] = useState([])
  const [scansLoading, setScansLoading] = useState(true)
  const [scansError, setScansError] = useState(false)

  const activePage = menuItems.find(item => item.name === activeMenu)

  const navigate = (page) => {
    setActiveMenu(page)
    setSearchText('')
    setSearchOpen(false)
  }

  // Fetch MySQL scan records with JWT authentication
  useEffect(() => {
    const fetchScans = async () => {
      try {
        setScansLoading(true)

        const token = sessionStorage.getItem('neuroscan-token')

        if (!token) {
          throw new Error('Authentication token not found. Please login again.')
        }

        const response = await fetch(API_URL, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        })

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`)
        }

        const data = await response.json()

        const records = Array.isArray(data)
          ? data
          : Array.isArray(data.content)
            ? data.content
            : Array.isArray(data.value)
              ? data.value
              : Array.isArray(data.data)
                ? data.data
                : []

        setScans(records)
        setScansError(false)

      } catch (error) {
        console.error('Dashboard scan fetch error:', error)
        setScansError(true)
      } finally {
        setScansLoading(false)
      }
    }

    fetchScans()
  }, [activeMenu])

  const filteredPages = menuItems.filter(item => {
    const query = searchText.trim().toLowerCase()

    return (
      item.name.toLowerCase().includes(query) ||
      t(item.key).toLowerCase().includes(query)
    )
  })

  const filteredScans = scans.filter(scan => {
    const query = searchText.trim().toLowerCase()

    if (!query) return false

    return (
      String(scan.filename || scan.fileName || '').toLowerCase().includes(query) ||
      String(scan.modelName || '').toLowerCase().includes(query) ||
      String(scan.id || '').toLowerCase().includes(query)
    )
  }).slice(0, 5)

  const completedScans = scans.filter(scan =>
    Boolean(scan.segmentationMask || scan.segmentationOverlay || scan.modelName)
  ).length

  const pendingScans = scans.length - completedScans

  const recentScans = [...scans]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || a.uploadedAt || a.timestamp || 0).getTime()
      const dateB = new Date(b.createdAt || b.uploadedAt || b.timestamp || 0).getTime()
      return dateB - dateA
    })
    .slice(0, 5)

  const formatDate = (scan) => {
    const dateValue = scan.createdAt || scan.uploadedAt || scan.timestamp

    if (!dateValue) return t('dateUnavailable')

    const date = new Date(dateValue)

    if (Number.isNaN(date.getTime())) return t('dateUnavailable')

    const locale = {
      en: 'en-IN',
      te: 'te-IN',
      kn: 'kn-IN',
      hi: 'hi-IN'
    }[language] || 'en-IN'

    return date.toLocaleString(locale)
  }

  const selectSearchScan = () => navigate('History')

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? '' : 'sidebar-closed'}`}>

        <div className="brand">
          <div className="brand-icon">
            <Brain size={26} />
          </div>

          <div className="brand-text">
            <h2>NeuroScan <span>AI</span></h2>
            <p>{t('medicalIntelligence')}</p>
          </div>
        </div>

        <div className="sidebar-label">{t('workspace')}</div>

        <nav className="sidebar-nav">
          {menuItems.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={`nav-item ${activeMenu === item.name ? 'active' : ''}`}
                onClick={() => navigate(item.name)}
                title={t(item.key)}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{t(item.key)}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={21} />
            </div>

            <h4>{t('needAssistance')}</h4>
            <p>{t('supportDescription')}</p>

            <button onClick={() => navigate('AI Assistant')}>
              {t('getSupport')} <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="sidebar-footer">
            <span className="status-dot" />
            {t('researchWorkspace')}
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <main className="main-area">

        {/* TOPBAR */}
        <header className="topbar">

          <div className="topbar-left">
            <button
              className="icon-button menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={t('toggleSidebar')}
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              {t('workspace')} <span>/</span>
              <strong>{activePage ? t(activePage.key) : activeMenu}</strong>
            </div>
          </div>

          <div className="topbar-right">

            {/* GLOBAL SEARCH */}
            <div className="search-box" style={{ position: 'relative' }}>
              <Search size={17} />

              <input
                type="text"
                placeholder={t('search')}
                value={searchText}
                onFocus={() => setSearchOpen(true)}
                onChange={e => {
                  setSearchText(e.target.value)
                  setSearchOpen(true)
                }}
                onKeyDown={e => {
                  if (e.key === 'Escape') {
                    setSearchOpen(false)
                    setSearchText('')
                  }

                  if (e.key === 'Enter' && filteredPages.length > 0) {
                    navigate(filteredPages[0].name)
                  }
                }}
              />

              {searchText.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('')
                    setSearchOpen(false)
                  }}
                  aria-label="Clear search"
                  style={{
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                >
                  <X size={15} />
                </button>
              )}

              {searchOpen && searchText.trim() && (
                <>
                  <div
                    onClick={() => setSearchOpen(false)}
                    style={{
                      position: 'fixed',
                      inset: 0,
                      zIndex: 999
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 12px)',
                      right: 0,
                      width: '320px',
                      maxWidth: '85vw',
                      maxHeight: '350px',
                      overflowY: 'auto',
                      background: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '12px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                      zIndex: 1000,
                      padding: '12px'
                    }}
                  >
                    <p style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#8b8b98',
                      margin: '4px 8px 8px'
                    }}>
                      {t('workspacePages')}
                    </p>

                    {filteredPages.map(item => {
                      const Icon = item.icon

                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => navigate(item.name)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            width: '100%',
                            padding: '10px',
                            textAlign: 'left',
                            background: '#fff',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            color: '#333'
                          }}
                        >
                          <Icon size={17} />
                          <span>{t(item.key)}</span>
                        </button>
                      )
                    })}

                    <p style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#8b8b98',
                      margin: '14px 8px 8px'
                    }}>
                      {t('uploadMRI')}
                    </p>

                    {filteredScans.map((scan, index) => (
                      <button
                        key={scan.id || scan.filename || index}
                        type="button"
                        onClick={selectSearchScan}
                        style={{
                          display: 'block',
                          width: '100%',
                          padding: '10px',
                          textAlign: 'left',
                          background: '#fff',
                          border: 'none',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          color: '#333'
                        }}
                      >
                        <span>{scan.filename || scan.fileName || `Scan ${scan.id}`}</span>
                        <small style={{ display: 'block', color: '#888', marginTop: '3px' }}>
                          Scan ID: {scan.id}
                        </small>
                      </button>
                    ))}

                    {filteredPages.length === 0 && filteredScans.length === 0 && (
                      <p style={{ padding: '12px 8px', color: '#888', fontSize: '13px' }}>
                        {t('noMatchingResults')}
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            <button
              className="icon-button notification-button"
              aria-label={t('notifications')}
            >
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="profile-menu">
              <div className="avatar">NS</div>

              <div className="profile-info">
                <strong>NeuroScan User</strong>
                <span>{t('researchWorkspace')}</span>
              </div>

              <ChevronDown size={15} />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="page-content">

          {activeMenu === 'Dashboard' ? (

            <div className="home-page">

              {/* WELCOME */}
              <section className="home-welcome">
                <div>
                  <div className="eyebrow">
                    <Sparkles size={14} />
                    {t('intelligentWorkspace')}
                  </div>

                  <h1>{t('welcome')}</h1>

                  <p>{t('welcomeText')}</p>

                  <div className="welcome-actions">
                    <button
                      className="primary-button"
                      onClick={() => navigate('Upload MRI')}
                    >
                      <ImagePlus size={18} />
                      {t('uploadScan')}
                      <ArrowRight size={16} />
                    </button>

                    <button
                      className="secondary-button"
                      onClick={() => navigate('AI Analysis')}
                    >
                      <ScanLine size={17} />
                      {t('exploreAnalysis')}
                    </button>
                  </div>

                  <div className="welcome-trust">
                    <ShieldCheck size={16} />
                    {t('notDiagnostic')}
                  </div>
                </div>

                <div className="hero-visual">
                  <div className="hero-orbit orbit-one" />
                  <div className="hero-orbit orbit-two" />
                  <div className="hero-glow" />

                  <div className="brain-illustration">
                    <Brain size={145} strokeWidth={1.05} />
                  </div>

                  <div className="hero-tag tag-top">
                    <Activity size={15} />
                    <span>{t('aiSegmentation')}</span>
                  </div>

                  <div className="hero-tag tag-bottom">
                    <Scan size={15} />
                    <span>{t('mriAnalysis')}</span>
                  </div>

                  <div className="hero-caption">
                    <span className="caption-dot" />
                    {t('brainImaging')}
                  </div>
                </div>
              </section>

              {/* QUICK ACCESS */}
              <section className="quick-section">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">{t('getStarted')}</span>
                    <h2>{t('quickHeading')}</h2>
                  </div>

                  <span className="section-note">{t('quickAccess')}</span>
                </div>

                <div className="quick-grid">

                  <button className="quick-card" onClick={() => navigate('Upload MRI')}>
                    <div className="quick-icon quick-purple">
                      <Upload size={22} />
                    </div>
                    <div>
                      <h3>{t('uploadMRI')}</h3>
                      <p>{t('quickUploadDescription')}</p>
                    </div>
                    <ArrowUpRight size={18} className="quick-arrow" />
                  </button>

                  <button className="quick-card" onClick={() => navigate('AI Analysis')}>
                    <div className="quick-icon quick-blue">
                      <ScanLine size={22} />
                    </div>
                    <div>
                      <h3>{t('aiAnalysis')}</h3>
                      <p>{t('quickAnalysisDescription')}</p>
                    </div>
                    <ArrowUpRight size={18} className="quick-arrow" />
                  </button>

                  <button className="quick-card" onClick={() => navigate('Reports')}>
                    <div className="quick-icon quick-green">
                      <FileCheck size={22} />
                    </div>
                    <div>
                      <h3>{t('viewReports')}</h3>
                      <p>{t('reportsDescription')}</p>
                    </div>
                    <ArrowUpRight size={18} className="quick-arrow" />
                  </button>

                </div>
              </section>

              {/* STATISTICS */}
              <section className="overview-section">
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">{t('overview')}</span>
                    <h2>{t('activity')}</h2>
                  </div>
                </div>

                <div className="stats-grid">

                  <div className="stat-card">
                    <div className="stat-top">
                      <span>{t('totalScans')}</span>
                      <div className="stat-icon blue"><Brain size={20} /></div>
                    </div>
                    <h2>{scansLoading ? '...' : scansError ? '—' : scans.length}</h2>
                    <p>{t('uploadedRecords')}</p>
                  </div>

                  <div className="stat-card">
                    <div className="stat-top">
                      <span>{t('aiAnalyses')}</span>
                      <div className="stat-icon purple"><Activity size={20} /></div>
                    </div>
                    <h2>{scansLoading ? '...' : scansError ? '—' : completedScans}</h2>
                    <p>{t('completedRecords')}</p>
                  </div>

                  <div className="stat-card">
                    <div className="stat-top">
                      <span>{t('pendingScans')}</span>
                      <div className="stat-icon orange"><Clock3 size={20} /></div>
                    </div>
                    <h2>{scansLoading ? '...' : scansError ? '—' : pendingScans}</h2>
                    <p>{t('awaitingAnalysis')}</p>
                  </div>

                  <div className="stat-card">
                    <div className="stat-top">
                      <span>{t('reports')}</span>
                      <div className="stat-icon green"><FileText size={20} /></div>
                    </div>
                    <h2>{scansLoading ? '...' : scansError ? '—' : completedScans}</h2>
                    <p>{t('completedRecords')}</p>
                  </div>

                </div>
              </section>

              {/* WORKFLOW AND MODEL */}
              <section className="home-lower-grid">

                <div className="panel workflow-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">{t('workflow')}</span>
                      <h3>{t('howItWorks')}</h3>
                      <p>{t('workflowDescription')}</p>
                    </div>
                    <div className="workflow-heading-icon">
                      <Microscope size={20} />
                    </div>
                  </div>

                  <div className="workflow-steps">

                    <div className="workflow-step">
                      <div className="workflow-icon"><Upload size={19} /></div>
                      <div>
                        <strong>{t('stepUpload')}</strong>
                        <span>{t('stepUploadText')}</span>
                      </div>
                    </div>

                    <div className="workflow-connector" />

                    <div className="workflow-step">
                      <div className="workflow-icon"><Brain size={19} /></div>
                      <div>
                        <strong>{t('stepSegmentation')}</strong>
                        <span>{t('stepSegmentationText')}</span>
                      </div>
                    </div>

                    <div className="workflow-connector" />

                    <div className="workflow-step">
                      <div className="workflow-icon"><ScanLine size={19} /></div>
                      <div>
                        <strong>{t('stepReview')}</strong>
                        <span>{t('stepReviewText')}</span>
                      </div>
                    </div>

                    <div className="workflow-connector" />

                    <div className="workflow-step">
                      <div className="workflow-icon"><FileCheck size={19} /></div>
                      <div>
                        <strong>{t('stepReport')}</strong>
                        <span>{t('stepReportText')}</span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="panel model-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="section-kicker">{t('technology')}</span>
                      <h3>{t('modelTitle')}</h3>
                      <p>{t('modelInformation')}</p>
                    </div>
                    <div className="model-heading-icon">
                      <Sparkles size={19} />
                    </div>
                  </div>

                  <div className="model-feature">
                    <div className="model-brain-icon"><Brain size={30} /></div>
                    <div>
                      <h4>U-Net V3</h4>
                      <p>{t('brainSegmentation')}</p>
                    </div>
                  </div>

                  <div className="model-metric">
                    <span>{t('testDice')}</span>
                    <strong>79.55%</strong>
                  </div>

                  <div className="model-progress"><span /></div>

                  <div className="model-extra-metrics">
                    <div>
                      <span>{t('meanIoU')}</span>
                      <strong>71.43%</strong>
                    </div>
                    <div>
                      <span>{t('testImages')}</span>
                      <strong>860</strong>
                    </div>
                    <div>
                      <span>{t('zeroIoU')}</span>
                      <strong>28</strong>
                    </div>
                  </div>

                  <p className="model-description">{t('modelDescription')}</p>

                  <button className="text-button" onClick={() => navigate('AI Analysis')}>
                    {t('exploreModel')}
                    <ArrowUpRight size={16} />
                  </button>
                </div>

              </section>

              {/* RECENT ACTIVITY */}
              <section className="panel recent-panel">
                <div className="panel-heading">
                  <div>
                    <span className="section-kicker">{t('yourWorkspace')}</span>
                    <h3>{t('recentActivity')}</h3>
                    <p>{t('recentScansDescription')}</p>
                  </div>

                  <button className="text-button" onClick={() => navigate('History')}>
                    {t('viewHistory')}
                    <ArrowUpRight size={16} />
                  </button>
                </div>

                {scansLoading ? (
                  <div className="recent-empty">
                    <strong>{t('loading')}</strong>
                  </div>
                ) : scansError ? (
                  <div className="recent-empty">
                    <div className="recent-empty-icon"><FileText size={25} /></div>
                    <strong>{t('comingSoon')}</strong>
                    <p>Please make sure the Spring Boot backend is running.</p>
                  </div>
                ) : recentScans.length === 0 ? (
                  <div className="recent-empty">
                    <div className="recent-empty-icon"><FileText size={25} /></div>
                    <strong>{t('noActivity')}</strong>
                    <p>{t('uploadFirst')}</p>

                    <button className="secondary-button" onClick={() => navigate('Upload MRI')}>
                      <Plus size={16} />
                      {t('uploadScan')}
                    </button>
                  </div>
                ) : (
                  <div className="recent-list">
                    {recentScans.map((scan, index) => (
                      <div
                        className="recent-item"
                        key={scan.id || scan.filename || index}
                      >
                        <div className="recent-empty-icon">
                          <FileText size={22} />
                        </div>

                        <div className="recent-item-info">
                          <strong>
                            {scan.filename || scan.fileName || `MRI Scan ${index + 1}`}
                          </strong>
                          <p>{scan.modelName || t('scanRecord')}</p>
                          <span>{formatDate(scan)}</span>
                        </div>

                        <div className="recent-item-status">
                          <span className="status-dot" />
                          {scan.modelName ? t('analyzed') : t('uploaded')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* MEDICAL NOTICE */}
              <div className="medical-notice">
                <ShieldCheck size={19} />
                <div>
                  <strong>{t('medicalInfo')}</strong>
                  <p>{t('disclaimer')}</p>
                </div>
              </div>

              <footer className="page-footer">
                <span>NeuroScan AI</span>
                <span>{t('footerTitle')}</span>
              </footer>

            </div>

          ) : activeMenu === 'Upload MRI' ? (
            <UploadMRI />
          ) : activeMenu === 'AI Analysis' ? (
            <AIAnalysis />
          ) : activeMenu === 'Reports' ? (
            <Reports />
          ) : activeMenu === 'History' ? (
            <HistoryPage />
          ) : activeMenu === 'Settings' ? (
            <SettingsPage />
          ) : activeMenu === 'AI Assistant' ? (
            <AIAssistant />
          ) : activeMenu === 'Community' ? (
            <Community />
          ) : activeMenu === 'Profile' ? (
            <Profile />
          ) : (
            <section className="coming-page">
              <div className="coming-icon">
                {activePage && (() => {
                  const PageIcon = activePage.icon
                  return <PageIcon size={34} />
                })()}
              </div>

              <span className="eyebrow">NEUROSCAN AI WORKSPACE</span>

              <h1>{activePage ? t(activePage.key) : activeMenu}</h1>

              <p>{t('comingSoon')}</p>

              <button className="primary-button" onClick={() => navigate('Dashboard')}>
                <LayoutDashboard size={18} />
                {t('backDashboard')}
              </button>
            </section>
          )}

        </div>
      </main>
    </div>
  )
}

export default App
