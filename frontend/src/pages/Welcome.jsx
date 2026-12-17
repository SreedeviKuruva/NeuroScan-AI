import './Welcome.css'
import {
  Brain,
  ArrowRight,
  ScanLine,
  ShieldCheck,
  Activity,
  Microscope,
  Upload,
  Sparkles,
} from 'lucide-react'

function Welcome({ onGetStarted, onSignIn }) {
  return (
    <main className="welcome-page">

      <header className="welcome-navbar">
        <div className="welcome-brand">
          <div className="welcome-logo">
            <Brain size={27} />
          </div>
          <div>
            <h2>NeuroScan <span>AI</span></h2>
            <p>MEDICAL INTELLIGENCE</p>
          </div>
        </div>

        <button className="welcome-signin" onClick={onSignIn}>
          Sign In
        </button>
      </header>

      <section className="welcome-hero">

        <div className="welcome-content">
          <div className="welcome-badge">
            <Sparkles size={15} />
            AI-POWERED BRAIN MRI RESEARCH
          </div>

          <h1>
            Understand Brain MRI
            <span> Through Intelligent Segmentation.</span>
          </h1>

          <p>
            Explore brain MRI images with AI-assisted segmentation.
            Visualize highlighted regions, understand model outputs,
            and explore research insights in one professional workspace.
          </p>

          <div className="welcome-buttons">
            <button
              className="welcome-primary"
              onClick={onGetStarted}
            >
              Get Started
              <ArrowRight size={18} />
            </button>

            <button
              className="welcome-secondary"
              onClick={onSignIn}
            >
              Sign In
            </button>
          </div>

          <div className="welcome-assurance">
            <ShieldCheck size={17} />
            Academic research prototype · Not a diagnostic service
          </div>
        </div>

        <div className="welcome-art">
          <div className="welcome-art-glow" />

          <div className="welcome-brain">
            <Brain size={190} strokeWidth={1} />
          </div>

          <div className="welcome-floating-card floating-top">
            <Activity size={19} />
            <div>
              <strong>AI Segmentation</strong>
              <span>Image analysis workflow</span>
            </div>
          </div>

          <div className="welcome-floating-card floating-bottom">
            <ScanLine size={19} />
            <div>
              <strong>MRI Visualization</strong>
              <span>Mask and overlay results</span>
            </div>
          </div>
        </div>
      </section>

      <section className="welcome-features">
        <div className="welcome-section-heading">
          <span>EXPLORE NEUROSCAN AI</span>
          <h2>Intelligent tools for MRI research</h2>
          <p>Explore the key capabilities of our research platform.</p>
        </div>

        <div className="welcome-feature-grid">

          <article className="welcome-feature-card">
            <div className="feature-icon feature-purple">
              <Upload size={23} />
            </div>
            <h3>MRI Image Upload</h3>
            <p>
              Upload and preview brain MRI images in a simple workspace.
            </p>
          </article>

          <article className="welcome-feature-card">
            <div className="feature-icon feature-blue">
              <Brain size={23} />
            </div>
            <h3>AI Segmentation</h3>
            <p>
              Explore brain MRI segmentation using our trained U-Net V3 model.
            </p>
          </article>

          <article className="welcome-feature-card">
            <div className="feature-icon feature-green">
              <Microscope size={23} />
            </div>
            <h3>Visual Analysis</h3>
            <p>
              Compare original images, segmentation masks, and overlays.
            </p>
          </article>
        </div>
      </section>

      <section className="welcome-model">
        <div>
          <span className="welcome-model-label">RESEARCH MODEL</span>
          <h2>Powered by U-Net V3</h2>
          <p>
            Evaluated on the BRISC2025 test dataset.
            These are research segmentation metrics, not clinical diagnostic accuracy.
          </p>
        </div>

        <div className="welcome-dice">
          <span>Test Dice Score</span>
          <strong>79.81%</strong>
        </div>
      </section>

      <footer className="welcome-footer">
        <div>
          <strong>NeuroScan AI</strong>
          <span>Brain MRI Segmentation Research Platform</span>
        </div>
        <p>
          <ShieldCheck size={15} />
          Research use only. Not a substitute for professional medical advice.
        </p>
      </footer>

    </main>
  )
}

export default Welcome
