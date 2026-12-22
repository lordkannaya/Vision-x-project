import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Menu,
  MessageSquare,
  ScanSearch,
  ShieldCheck,
  Layers,
  Video,
  X,
  Zap,
} from "lucide-react";
import "./Landing.css";

const features = [
  {
    icon: ScanSearch,
    title: "Image intelligence",
    description: "Find the details that matter with clear, AI-powered image insights.",
    to: "/image-analyzer",
    label: "01",
  },
  {
    icon: Video,
    title: "Video insights",
    description: "Turn complex footage into useful, easy-to-understand information.",
    to: "/video-analyzer",
    label: "02",
  },
  {
    icon: MessageSquare,
    title: "AI conversations",
    description: "Explore ideas, ask questions, and make progress with your AI assistant.",
    to: "/ai-chat",
    label: "03",
  },
  {
    icon: BarChart3,
    title: "Clear analytics",
    description: "See your activity and understand your work from one simple dashboard.",
    to: "/analytics",
    label: "04",
  },
];

function Landing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="landing-page" id="top">
      <header className="landing-header">
        <nav className="landing-nav" aria-label="Main navigation">
          <Link className="landing-brand" to="/" aria-label="VisionX home">
            <span className="landing-brand-icon" aria-hidden="true">V</span>
            <span>vision<span className="landing-brand-accent">x</span></span>
          </Link>

          <div
            className={`landing-nav-links${mobileMenuOpen ? " is-open" : ""}`}
            id="landing-nav-links"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Platform</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
          </div>

          <div className="landing-nav-actions">
            <button
              className="landing-menu-toggle"
              type="button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="landing-nav-links"
              onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <Link className="landing-nav-cta" to="/login">
              Get started <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <div className="landing-eyebrow">
              <span className="landing-eyebrow-dot" />
              A clearer way to work with AI
            </div>
            <h1>
              Make your next
              <br />
              big idea <span className="landing-gradient-text">happen.</span>
            </h1>
            <p className="landing-hero-description">
              One thoughtful workspace for image and video analysis, AI
              conversations, and insights that move your work forward.
            </p>

            <div className="landing-hero-actions">
              <Link className="landing-button landing-button-primary" to="/dashboard">
                Explore VisionX <ArrowRight size={17} />
              </Link>
              <a className="landing-button landing-button-secondary" href="#features">
                Discover the platform
              </a>
            </div>

            <div className="landing-trust-row">
              <span><ShieldCheck size={16} /> Built for focused work</span>
              <span><Zap size={16} /> Your tools, in one place</span>
            </div>
          </div>

          <div className="landing-visual" aria-label="VisionX image analysis preview">
            <div className="landing-preview-card">
              <div className="landing-preview-top">
                <div>
                  <span className="landing-preview-kicker">VISIONX STUDIO</span>
                  <h2>Image analysis</h2>
                </div>
                <span className="landing-preview-status"><span /> Ready</span>
              </div>

              <div className="landing-scan-preview">
                <div className="landing-scan-grid" />
                <div className="landing-scan-subject">
                  <ScanSearch size={43} strokeWidth={1.4} />
                </div>
                <span className="landing-scan-tag">Object detected <Check size={12} /></span>
                <span className="landing-scan-corner landing-scan-corner-tl" />
                <span className="landing-scan-corner landing-scan-corner-tr" />
                <span className="landing-scan-corner landing-scan-corner-bl" />
                <span className="landing-scan-corner landing-scan-corner-br" />
              </div>

              <div className="landing-preview-result">
                <div className="landing-result-icon"><Check size={16} /></div>
                <div className="landing-result-copy">
                  <strong>Analysis complete</strong>
                  <span>Insights, made easy to understand.</span>
                </div>
                <ArrowUpRight className="landing-result-arrow" size={17} />
              </div>
            </div>
          </div>
        </section>

        <section className="landing-features" id="features">
          <div className="landing-section-heading">
            <div>
              <span className="landing-section-label">THE VISIONX PLATFORM</span>
              <h2>Everything clicks into place.</h2>
            </div>
            <p>Powerful tools, thoughtfully brought together to make your workflow feel effortless.</p>
          </div>

          <div className="landing-feature-grid">
            {features.map(({ icon: Icon, title, description, to, label }) => (
              <Link className="landing-feature-card" key={title} to={to}>
                <div className="landing-feature-card-top">
                  <span className="landing-feature-icon"><Icon size={20} /></span>
                  <span className="landing-feature-number">{label}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="landing-feature-link">Explore tool <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="landing-about" id="about">
          <div className="landing-about-mark"><Layers size={19} /></div>
          <div>
            <span className="landing-section-label">THOUGHTFULLY CONNECTED</span>
            <h2>Less switching. More creating.</h2>
            <p>
              VisionX brings your AI tools into one calm, capable workspace—so
              you can spend less time managing tools and more time making
              something meaningful.
            </p>
          </div>
          <Link className="landing-about-link" to="/dashboard">
            Step inside <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <Link className="landing-brand landing-footer-brand" to="/">
          <span className="landing-brand-icon" aria-hidden="true">V</span>
          <span>vision<span className="landing-brand-accent">x</span></span>
        </Link>
        <span>© 2026 VisionX. Make room for what’s next.</span>
        <a href="#top" onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}>
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}

export default Landing;
