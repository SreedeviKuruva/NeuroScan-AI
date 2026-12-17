
import { useEffect, useState } from 'react'
import {
  UserRound, Mail, Phone, MapPin, GraduationCap,
  BriefcaseBusiness, Pencil, Save, X, ShieldCheck,
  CalendarDays, Brain, Activity, LoaderCircle,
} from 'lucide-react'

import { useLanguage } from '../LanguageContext'
import './Profile.css'

const API_URL = 'http://localhost:8080/api/profile'

const defaultProfile = {
  name: '',
  email: '',
  phone: '',
  location: '',
  education: 'B.Tech Computer Science',
  role: 'Research Workspace User',
  bio: 'Interested in AI, medical imaging and brain MRI segmentation.',
}

const translations = {
  en: {
    account: 'ACCOUNT',
    title: 'My Profile',
    subtitle: 'Manage your personal information and workspace details.',
    edit: 'Edit Profile',
    cancel: 'Cancel',
    save: 'Save Changes',
    saving: 'Saving...',
    loading: 'Loading Profile...',
    personal: 'Personal Information',
    personalSub: 'Your basic account details',
    fullName: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    location: 'Location',
    education: 'Education',
    professional: 'Professional Details',
    professionalSub: 'Your education and workspace role',
    role: 'Workspace Role',
    bio: 'About Me',
    namePlaceholder: 'Enter your name',
    phonePlaceholder: 'Enter your phone number',
    locationPlaceholder: 'Enter your location',
    educationPlaceholder: 'Enter education',
    rolePlaceholder: 'Enter your role',
    bioPlaceholder: 'Write something about yourself',
    workspace: 'NeuroScan AI Workspace',
    workspaceSub: 'Your research workspace overview',
    projectFocus: 'Project focus',
    model: 'Segmentation model',
    type: 'Workspace type',
    brainMRI: 'Brain MRI',
    research: 'Research',
    saved: 'Profile details saved successfully!',
    loadError: 'Unable to load profile.',
    saveError: 'Unable to save profile.',
    reloadError: 'Unable to reload profile.',
    expired: 'Session expired. Please sign in again.',
    serverNote: 'Your profile is saved in the NeuroScan server database and is associated with your signed-in account.',
    yourName: 'Your Name',
    memberRole: 'Research Workspace User',
  },
  te: {
    account: 'ఖాతా',
    title: 'నా ప్రొఫైల్',
    subtitle: 'మీ వ్యక్తిగత సమాచారం మరియు పని ప్రదేశ వివరాలను నిర్వహించండి.',
    edit: 'ప్రొఫైల్ మార్చండి',
    cancel: 'రద్దు చేయండి',
    save: 'మార్పులను సేవ్ చేయండి',
    saving: 'సేవ్ అవుతోంది...',
    loading: 'ప్రొఫైల్ లోడ్ అవుతోంది...',
    personal: 'వ్యక్తిగత సమాచారం',
    personalSub: 'మీ ప్రాథమిక ఖాతా వివరాలు',
    fullName: 'పూర్తి పేరు',
    email: 'ఈమెయిల్ చిరునామా',
    phone: 'ఫోన్ నంబర్',
    location: 'ప్రాంతం',
    education: 'విద్యార్హత',
    professional: 'వృత్తిపరమైన వివరాలు',
    professionalSub: 'మీ విద్య మరియు పని ప్రదేశ బాధ్యత',
    role: 'పని ప్రదేశ బాధ్యత',
    bio: 'నా గురించి',
    namePlaceholder: 'మీ పేరు నమోదు చేయండి',
    phonePlaceholder: 'ఫోన్ నంబర్ నమోదు చేయండి',
    locationPlaceholder: 'మీ ప్రాంతాన్ని నమోదు చేయండి',
    educationPlaceholder: 'విద్యార్హత నమోదు చేయండి',
    rolePlaceholder: 'మీ బాధ్యత నమోదు చేయండి',
    bioPlaceholder: 'మీ గురించి రాయండి',
    workspace: 'NeuroScan AI పని ప్రదేశం',
    workspaceSub: 'మీ పరిశోధనా పని ప్రదేశ వివరాలు',
    projectFocus: 'ప్రాజెక్ట్ అంశం',
    model: 'సెగ్మెంటేషన్ మోడల్',
    type: 'పని ప్రదేశ రకం',
    brainMRI: 'మెదడు MRI',
    research: 'పరిశోధన',
    saved: 'ప్రొఫైల్ వివరాలు విజయవంతంగా సేవ్ అయ్యాయి!',
    loadError: 'ప్రొఫైల్ వివరాలను లోడ్ చేయలేకపోయాము.',
    saveError: 'ప్రొఫైల్ వివరాలను సేవ్ చేయలేకపోయాము.',
    reloadError: 'ప్రొఫైల్ వివరాలను మళ్లీ లోడ్ చేయలేకపోయాము.',
    expired: 'సెషన్ ముగిసింది. దయచేసి మళ్లీ లాగిన్ అవ్వండి.',
    serverNote: 'మీ ప్రొఫైల్ NeuroScan సర్వర్ డేటాబేస్‌లో మీ ఖాతాకు అనుసంధానించబడి సేవ్ అవుతుంది.',
    yourName: 'మీ పేరు',
    memberRole: 'పరిశోధనా పని ప్రదేశ వినియోగదారు',
  },
  hi: {
    account: 'खाता',
    title: 'मेरी प्रोफ़ाइल',
    subtitle: 'अपनी व्यक्तिगत जानकारी और कार्यस्थल विवरण प्रबंधित करें।',
    edit: 'प्रोफ़ाइल संपादित करें',
    cancel: 'रद्द करें',
    save: 'परिवर्तन सहेजें',
    saving: 'सहेजा जा रहा है...',
    loading: 'प्रोफ़ाइल लोड हो रही है...',
    personal: 'व्यक्तिगत जानकारी',
    personalSub: 'आपके खाते का मूल विवरण',
    fullName: 'पूरा नाम',
    email: 'ईमेल पता',
    phone: 'फ़ोन नंबर',
    location: 'स्थान',
    education: 'शिक्षा',
    professional: 'व्यावसायिक विवरण',
    professionalSub: 'आपकी शिक्षा और कार्यस्थल की भूमिका',
    role: 'कार्यस्थल की भूमिका',
    bio: 'मेरे बारे में',
    namePlaceholder: 'अपना नाम दर्ज करें',
    phonePlaceholder: 'अपना फ़ोन नंबर दर्ज करें',
    locationPlaceholder: 'अपना स्थान दर्ज करें',
    educationPlaceholder: 'अपनी शिक्षा दर्ज करें',
    rolePlaceholder: 'अपनी भूमिका दर्ज करें',
    bioPlaceholder: 'अपने बारे में लिखें',
    workspace: 'NeuroScan AI कार्यस्थल',
    workspaceSub: 'आपके अनुसंधान कार्यस्थल का विवरण',
    projectFocus: 'परियोजना का विषय',
    model: 'सेगमेंटेशन मॉडल',
    type: 'कार्यस्थल का प्रकार',
    brainMRI: 'मस्तिष्क MRI',
    research: 'अनुसंधान',
    saved: 'प्रोफ़ाइल विवरण सफलतापूर्वक सहेजे गए!',
    loadError: 'प्रोफ़ाइल लोड नहीं हो सकी।',
    saveError: 'प्रोफ़ाइल सहेजी नहीं जा सकी।',
    reloadError: 'प्रोफ़ाइल दोबारा लोड नहीं हो सकी।',
    expired: 'सत्र समाप्त हो गया है। कृपया फिर से साइन इन करें।',
    serverNote: 'आपकी प्रोफ़ाइल NeuroScan सर्वर डेटाबेस में आपके साइन-इन खाते से जुड़ी हुई है।',
    yourName: 'आपका नाम',
    memberRole: 'अनुसंधान कार्यस्थल उपयोगकर्ता',
  },
  kn: {
    account: 'ಖಾತೆ',
    title: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    subtitle: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಮತ್ತು ಕಾರ್ಯಸ್ಥಳದ ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    edit: 'ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    save: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
    saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
    loading: 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    personal: 'ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ',
    personalSub: 'ನಿಮ್ಮ ಖಾತೆಯ ಮೂಲ ವಿವರಗಳು',
    fullName: 'ಪೂರ್ಣ ಹೆಸರು',
    email: 'ಇಮೇಲ್ ವಿಳಾಸ',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    location: 'ಸ್ಥಳ',
    education: 'ಶಿಕ್ಷಣ',
    professional: 'ವೃತ್ತಿಪರ ವಿವರಗಳು',
    professionalSub: 'ನಿಮ್ಮ ಶಿಕ್ಷಣ ಮತ್ತು ಕಾರ್ಯಸ್ಥಳದ ಪಾತ್ರ',
    role: 'ಕಾರ್ಯಸ್ಥಳದ ಪಾತ್ರ',
    bio: 'ನನ್ನ ಬಗ್ಗೆ',
    namePlaceholder: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    phonePlaceholder: 'ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ',
    locationPlaceholder: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ',
    educationPlaceholder: 'ನಿಮ್ಮ ಶಿಕ್ಷಣವನ್ನು ನಮೂದಿಸಿ',
    rolePlaceholder: 'ನಿಮ್ಮ ಪಾತ್ರವನ್ನು ನಮೂದಿಸಿ',
    bioPlaceholder: 'ನಿಮ್ಮ ಬಗ್ಗೆ ಬರೆಯಿರಿ',
    workspace: 'NeuroScan AI ಕಾರ್ಯಸ್ಥಳ',
    workspaceSub: 'ನಿಮ್ಮ ಸಂಶೋಧನಾ ಕಾರ್ಯಸ್ಥಳದ ವಿವರ',
    projectFocus: 'ಯೋಜನೆಯ ವಿಷಯ',
    model: 'ಸೆಗ್ಮೆಂಟೇಶನ್ ಮಾದರಿ',
    type: 'ಕಾರ್ಯಸ್ಥಳದ ಪ್ರಕಾರ',
    brainMRI: 'ಮೆದುಳಿನ MRI',
    research: 'ಸಂಶೋಧನೆ',
    saved: 'ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!',
    loadError: 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    saveError: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    reloadError: 'ಪ್ರೊಫೈಲ್ ಮರುಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    expired: 'ಸೆಷನ್ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.',
    serverNote: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ NeuroScan ಸರ್ವರ್ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆಗೆ ಜೋಡಿಸಲಾಗಿದೆ.',
    yourName: 'ನಿಮ್ಮ ಹೆಸರು',
    memberRole: 'ಸಂಶೋಧನಾ ಕಾರ್ಯಸ್ಥಳ ಬಳಕೆದಾರ',
  },
}

function Profile() {
  const { language } = useLanguage()
  const t = translations[language] || translations.en

  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState(defaultProfile)
  const [originalProfile, setOriginalProfile] = useState(defaultProfile)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${sessionStorage.getItem('neuroscan-token') || ''}`,
  })

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(API_URL, {
          method: 'GET',
          headers: getHeaders(),
        })

        if (response.status === 401) {
          throw new Error(t.expired)
        }

        if (!response.ok) {
          throw new Error(t.loadError)
        }

        const data = await response.json()
        const loaded = { ...defaultProfile, ...data }

        setProfile(loaded)
        setOriginalProfile(loaded)
      } catch (err) {
        console.error('Profile loading error:', err)
        setError(err.message || t.loadError)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(API_URL, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(profile),
      })

      if (response.status === 401) {
        throw new Error(t.expired)
      }

      if (!response.ok) {
        throw new Error(t.saveError)
      }

      const savedProfile = await response.json()
      const updated = { ...defaultProfile, ...savedProfile }

      setProfile(updated)
      setOriginalProfile(updated)
      setIsEditing(false)
      setSuccess(t.saved)
    } catch (err) {
      console.error('Profile save error:', err)
      setError(err.message || t.saveError)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setProfile(originalProfile)
    setIsEditing(false)
    setError('')
    setSuccess('')
  }

  if (loading) {
    return (
      <div className="profile-page profile-empty">
        <LoaderCircle size={30} className="history-spinner" />
        <h2>{t.loading}</h2>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div>
          <span className="profile-kicker">{t.account}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {!isEditing ? (
          <button
            className="profile-edit-btn"
            onClick={() => {
              setIsEditing(true)
              setError('')
              setSuccess('')
            }}
          >
            <Pencil size={17} /> {t.edit}
          </button>
        ) : (
          <div className="profile-actions">
            <button className="profile-cancel-btn" onClick={handleCancel}>
              <X size={17} /> {t.cancel}
            </button>

            <button
              className="profile-save-btn"
              onClick={handleSave}
              disabled={saving}
            >
              {saving
                ? <LoaderCircle size={17} className="history-spinner" />
                : <Save size={17} />}
              {saving ? t.saving : t.save}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="profile-note">
          <ShieldCheck size={19} />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="profile-note">
          <ShieldCheck size={19} />
          <p>{success}</p>
        </div>
      )}

      <section className="profile-hero-card">
        <div className="profile-avatar-large">
          <UserRound size={42} />
        </div>

        <div className="profile-hero-info">
          <h2>{profile.name || t.yourName}</h2>
          <p>{profile.role || t.memberRole}</p>
          <span>
            <ShieldCheck size={15} /> {t.workspace}
          </span>
        </div>
      </section>

      <div className="profile-content-grid">
        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-card-icon">
              <UserRound size={20} />
            </div>
            <div>
              <h3>{t.personal}</h3>
              <p>{t.personalSub}</p>
            </div>
          </div>

          <div className="profile-fields">
            <div className="profile-field">
              <label>{t.fullName}</label>
              <div className="profile-input-wrap">
                <UserRound size={17} />
                <input
                  name="name"
                  value={profile.name || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t.namePlaceholder}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>{t.email}</label>
              <div className="profile-input-wrap">
                <Mail size={17} />
                <input
                  name="email"
                  type="email"
                  value={profile.email || ''}
                  disabled
                  placeholder={t.email}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>{t.phone}</label>
              <div className="profile-input-wrap">
                <Phone size={17} />
                <input
                  name="phone"
                  value={profile.phone || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t.phonePlaceholder}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>{t.location}</label>
              <div className="profile-input-wrap">
                <MapPin size={17} />
                <input
                  name="location"
                  value={profile.location || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t.locationPlaceholder}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="profile-card">
          <div className="profile-card-heading">
            <div className="profile-card-icon purple">
              <GraduationCap size={20} />
            </div>
            <div>
              <h3>{t.professional}</h3>
              <p>{t.professionalSub}</p>
            </div>
          </div>

          <div className="profile-fields">
            <div className="profile-field">
              <label>{t.education}</label>
              <div className="profile-input-wrap">
                <GraduationCap size={17} />
                <input
                  name="education"
                  value={profile.education || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t.educationPlaceholder}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>{t.role}</label>
              <div className="profile-input-wrap">
                <BriefcaseBusiness size={17} />
                <input
                  name="role"
                  value={profile.role || ''}
                  onChange={handleChange}
                  disabled={!isEditing}
                  placeholder={t.rolePlaceholder}
                />
              </div>
            </div>

            <div className="profile-field">
              <label>{t.bio}</label>
              <textarea
                name="bio"
                value={profile.bio || ''}
                onChange={handleChange}
                disabled={!isEditing}
                rows={4}
                placeholder={t.bioPlaceholder}
              />
            </div>
          </div>
        </section>
      </div>

      <section className="profile-card profile-workspace-card">
        <div className="profile-card-heading">
          <div className="profile-card-icon purple">
            <Brain size={20} />
          </div>
          <div>
            <h3>{t.workspace}</h3>
            <p>{t.workspaceSub}</p>
          </div>
        </div>

        <div className="profile-workspace-grid">
          <div className="profile-workspace-item">
            <Brain size={21} />
            <div>
              <strong>{t.brainMRI}</strong>
              <span>{t.projectFocus}</span>
            </div>
          </div>

          <div className="profile-workspace-item">
            <Activity size={21} />
            <div>
              <strong>U-Net V3</strong>
              <span>{t.model}</span>
            </div>
          </div>

          <div className="profile-workspace-item">
            <CalendarDays size={21} />
            <div>
              <strong>{t.research}</strong>
              <span>{t.type}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="profile-note">
        <ShieldCheck size={19} />
        <p>{t.serverNote}</p>
      </div>
    </div>
  )
}

export default Profile
