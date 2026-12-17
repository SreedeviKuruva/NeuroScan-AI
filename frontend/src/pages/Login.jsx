
import { useState } from 'react'
import {
  Brain, Mail, LockKeyhole, Eye, EyeOff,
  ArrowRight, UserRound, ShieldCheck,
  KeyRound, ArrowLeft, CheckCircle
} from 'lucide-react'
import './Login.css'

const API_URL = 'http://localhost:8080/api/auth'

function Login({ onLogin, onBack }) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (isSignUp && !name.trim()) {
      setError('Please enter your full name.')
      return
    }

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    if (isSignUp && password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const endpoint = isSignUp ? '/register' : '/login'

      const body = isSignUp
        ? { name: name.trim(), email: email.trim(), password }
        : { email: email.trim(), password }

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || data.detail || data.error || 'Authentication failed.')
      }

      if (!data.token) {
        throw new Error('Authentication token was not received.')
      }

      onLogin(data)
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the server. Please make sure Spring Boot is running.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSendOtp = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!email.trim()) {
      setError('Please enter your registered email address.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send OTP.')
      }

      setOtpSent(true)
      setSuccess(data.message || 'If the account exists, an OTP will be sent.')
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the server.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP.')
      return
    }

    if (newPassword.length < 8) {
      setError('New password must contain at least 8 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          otp,
          newPassword,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to reset password.')
      }

      setSuccess('Password reset successfully. Please sign in with your new password.')
      setForgotMode(false)
      setOtpSent(false)
      setIsSignUp(false)
      setPassword('')
      setOtp('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(
        err.message === 'Failed to fetch'
          ? 'Cannot connect to the server.'
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  const openForgotPassword = () => {
    setForgotMode(true)
    setOtpSent(false)
    setError('')
    setSuccess('')
    setOtp('')
    setNewPassword('')
    setConfirmPassword('')
  }

  const backToLogin = () => {
    setForgotMode(false)
    setOtpSent(false)
    setError('')
    setSuccess('')
    setOtp('')
    setNewPassword('')
    setConfirmPassword('')
  }

  return (
    <main className="login-page">
      <div className="login-left">
        <button className="login-brand" onClick={onBack}>
          <div className="login-brand-icon">
            <Brain size={27} />
          </div>
          <span>NeuroScan <strong>AI</strong></span>
        </button>

        <div className="login-message">
          <span className="login-kicker">BRAIN MRI RESEARCH PLATFORM</span>
          <h1>See beyond the image. Explore with intelligence.</h1>
          <p>
            A dedicated workspace for brain MRI visualization,
            AI-assisted segmentation, and research exploration.
          </p>

          <div className="login-benefits">
            <div><ShieldCheck size={19} /><span>Research-focused workspace</span></div>
            <div><Brain size={19} /><span>U-Net V3 segmentation model</span></div>
            <div><LockKeyhole size={19} /><span>Personalized user experience</span></div>
          </div>
        </div>

        <p className="login-left-footer">
          NeuroScan AI · Academic research prototype
        </p>
      </div>

      <div className="login-right">
        <button className="login-back" onClick={onBack}>
          ← Back to Welcome
        </button>

        <section className="login-form-card">
          <div className="login-mobile-logo">
            <Brain size={25} />
          </div>

          <span className="login-kicker">
            {forgotMode
              ? 'ACCOUNT RECOVERY'
              : isSignUp
                ? 'CREATE YOUR ACCOUNT'
                : 'WELCOME BACK'}
          </span>

          <h2>
            {forgotMode
              ? otpSent ? 'Reset your password' : 'Forgot password?'
              : isSignUp
                ? 'Create an account'
                : 'Sign in to NeuroScan AI'}
          </h2>

          <p className="login-subtitle">
            {forgotMode
              ? otpSent
                ? 'Enter the OTP sent to your email and choose a new password.'
                : 'Enter your registered email address to receive a password reset OTP.'
              : isSignUp
                ? 'Create your account to access your research workspace.'
                : 'Enter your details to continue to your workspace.'}
          </p>

          {forgotMode ? (
            <>
              {!otpSent ? (
                <form onSubmit={handleSendOtp}>
                  <label className="login-field">
                    <span>Email address</span>
                    <div className="login-input-wrap">
                      <Mail size={18} />
                      <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                      />
                    </div>
                  </label>

                  {error && <p className="login-error" role="alert">{error}</p>}
                  {success && <p className="login-success" role="status">{success}</p>}

                  <button type="submit" className="login-submit" disabled={loading}>
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                    {!loading && <ArrowRight size={18} />}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPassword}>
                  <label className="login-field">
                    <span>6-digit OTP</span>
                    <div className="login-input-wrap">
                      <KeyRound size={18} />
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                  </label>

                  <label className="login-field">
                    <span>New password</span>
                    <div className="login-input-wrap">
                      <LockKeyhole size={18} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="At least 8 characters"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </label>

                  <label className="login-field">
                    <span>Confirm new password</span>
                    <div className="login-input-wrap">
                      <LockKeyhole size={18} />
                      <input
                        type="password"
                        placeholder="Re-enter new password"
                        value={confirmPassword}
                        onChange={(event) => setConfirmPassword(event.target.value)}
                        required
                      />
                    </div>
                  </label>

                  {error && <p className="login-error" role="alert">{error}</p>}
                  {success && <p className="login-success" role="status">{success}</p>}

                  <button type="submit" className="login-submit" disabled={loading}>
                    {loading ? 'Resetting...' : 'Reset Password'}
                    {!loading && <CheckCircle size={18} />}
                  </button>

                  <button
                    type="button"
                    className="login-forgot-link"
                    onClick={() => {
                      setOtpSent(false)
                      setOtp('')
                      setError('')
                      setSuccess('')
                    }}
                  >
                    Resend OTP
                  </button>
                </form>
              )}

              <div className="login-switch">
                <button type="button" onClick={backToLogin}>
                  <ArrowLeft size={15} /> Back to Sign In
                </button>
              </div>
            </>
          ) : (
            <>
              <form onSubmit={handleSubmit}>
                {isSignUp && (
                  <label className="login-field">
                    <span>Full name</span>
                    <div className="login-input-wrap">
                      <UserRound size={18} />
                      <input
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        required
                      />
                    </div>
                  </label>
                )}

                <label className="login-field">
                  <span>Email address</span>
                  <div className="login-input-wrap">
                    <Mail size={18} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                </label>

                <label className="login-field">
                  <span>Password</span>
                  <div className="login-input-wrap">
                    <LockKeyhole size={18} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      autoComplete={isSignUp ? 'new-password' : 'current-password'}
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </label>

                {!isSignUp && (
                  <div className="login-forgot-row">
                    <button
                      type="button"
                      className="login-forgot-link"
                      onClick={openForgotPassword}
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {error && <p className="login-error" role="alert">{error}</p>}
                {success && <p className="login-success" role="status">{success}</p>}

                <button type="submit" className="login-submit" disabled={loading}>
                  {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
                  {!loading && <ArrowRight size={18} />}
                </button>
              </form>

              <div className="login-switch">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setIsSignUp(!isSignUp)
                    setError('')
                    setSuccess('')
                    setPassword('')
                  }}
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </div>
            </>
          )}

          <div className="login-security">
            <ShieldCheck size={16} />
            <span>Passwords are securely processed by the backend.</span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Login
