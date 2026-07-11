import { useEffect, useState } from 'react';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSeNkgbrkXroNoYAjyVz2NU6adb_9oo_aCB08BExXTPdFNZ1RA/viewform?usp=header';

const PORTFOLIO_1_URL = 'https://1vuct1wsz9vg.space.minimax.io/';
const PORTFOLIO_2_URL = 'https://ytw80gbty5nm.space.minimax.io/';

const SERVICES = [
  {
    icon: '🎨',
    title: 'Custom Design',
    description:
      'Unique, eye-catching designs tailored to your personal brand and industry. No templates, just custom-crafted perfection.',
  },
  {
    icon: '📱',
    title: 'Fully Responsive',
    description:
      'Your portfolio looks stunning on every device — desktop, tablet, and mobile. Impress clients everywhere they view your work.',
  },
  {
    icon: '⚡',
    title: 'Fast & Professional',
    description:
      'Quick turnaround without compromising quality. Get your professional portfolio ready to impress in no time.',
  },
  {
    icon: '🔧',
    title: 'Easy to Update',
    description:
      'Manage your portfolio with ease. Add new projects, update content, and keep your work fresh without any coding.',
  },
  {
    icon: '🎯',
    title: 'SEO Optimized',
    description:
      'Get found by potential clients with search engine optimization built right into your portfolio.',
  },
  {
    icon: '💎',
    title: 'Premium Quality',
    description:
      'High-end design and development that reflects your professional value and attracts premium clients.',
  },
];

const PORTFOLIO_ITEMS = [
  {
    icon: '✨',
    title: 'Freelancer Portfolio #1',
    description: 'A stunning portfolio built for a creative professional',
    url: PORTFOLIO_1_URL,
  },
  {
    icon: '🚀',
    title: 'Freelancer Portfolio #2',
    description: 'Modern, sleek design for a tech freelancer',
    url: PORTFOLIO_2_URL,
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Smooth-scroll for in-page anchor links, then close the mobile menu.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash) return;
      const el = document.querySelector(hash);
      if (!el) return;
      event.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      {/* Navigation */}
      <nav>
        <div className="logo">
          <span>Portfolio Builder</span>
        </div>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`nav-links${menuOpen ? ' active' : ''}`}>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#portfolio">Portfolio</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a
              href={GOOGLE_FORM_URL}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Create Now
            </a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="floating-shapes" aria-hidden="true">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
        <div className="hero-content">
          <h1>
            Your Professional <span>Portfolio</span> Awaits
          </h1>
          <p>
            Stand out from the crowd with a stunning portfolio that showcases your work, tells
            your story, and wins clients. We build portfolios that convert.
          </p>
          <div className="hero-buttons">
            <a
              href={GOOGLE_FORM_URL}
              className="btn btn-create"
              target="_blank"
              rel="noopener noreferrer"
            >
              🚀 Create Now
            </a>
            <a href="#portfolio" className="btn btn-secondary">
              View Our Work
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="section-header">
          <span className="section-tag">What We Offer</span>
          <h2>Everything You Need to Shine</h2>
        </div>
        <div className="services-grid">
          {SERVICES.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-icon" aria-hidden="true">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio" id="portfolio">
        <div className="section-header">
          <span className="section-tag">Our Work</span>
          <h2>Portfolios We've Built</h2>
        </div>
        <div className="portfolio-grid">
          {PORTFOLIO_ITEMS.map((item) => (
            <div className="portfolio-item" key={item.title}>
              <div className="portfolio-image" aria-hidden="true">
                {item.icon}
              </div>
              <div className="portfolio-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-link"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>
            Ready to Get Your <span>Professional Portfolio?</span>
          </h2>
          <p>
            Join hundreds of freelancers who've elevated their personal brand with our stunning
            portfolios. Your success story starts here.
          </p>
          <a
            href={GOOGLE_FORM_URL}
            className="btn btn-primary btn-large"
            target="_blank"
            rel="noopener noreferrer"
          >
            🚀 Create Your Portfolio Now
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Let's Build Something Amazing</h2>
            <p>
              Have questions or ready to get started? Reach out and let's discuss how we can help
              you stand out with a professional portfolio.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  ✉️
                </div>
                <div>
                  <h4>Email Us</h4>
                  <p>portfoliobuilderbusiness@gmail.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon" aria-hidden="true">
                  🌐
                </div>
                <div>
                  <h4>View Our Work</h4>
                  <p>See our latest portfolios</p>
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form">
            <h3>Start Your Journey</h3>
            <a
              href={GOOGLE_FORM_URL}
              className="btn btn-primary"
              style={{ width: '100%', textAlign: 'center', fontSize: '1.1rem' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              🚀 Create Now — Get Your Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-logo">Portfolio Builder</div>
          <p>Building professional portfolios for freelancers worldwide</p>
          <p style={{ marginTop: '1rem' }}>© 2024 Portfolio Builder. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating CTA Badge */}
      <a
        href={GOOGLE_FORM_URL}
        className="badge"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Create your portfolio now"
      >
        🚀 Create Now
      </a>
    </>
  );
}

export default App;
