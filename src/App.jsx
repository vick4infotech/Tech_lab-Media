import { useEffect, useMemo, useState } from 'react';
import { company, editorial, portfolio, services, stats, trustSignals } from './data.js';
import { Icon } from './components/Icon.jsx';
import { useOnScreen } from './hooks/useOnScreen.js';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' }
];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('tlm-theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('tlm-theme', theme);
  }, [theme]);

  return [theme, () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))];
}

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const logo = theme === 'dark' ? '/assets/brand/tech-lab-media-logo-light.svg' : '/assets/brand/tech-lab-media-logo-dark.svg';

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  return (
    <header className="site-header" aria-label="Primary navigation">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="Tech Lab Media home">
          <img src={logo} alt="Tech Lab Media" width="190" height="40" />
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main menu">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={22} />
          </button>
          <a className="btn btn-small btn-primary" href={company.whatsapp} target="_blank" rel="noreferrer">Book</a>
          <button className="menu-toggle" type="button" onClick={() => setOpen((state) => !state)} aria-label="Toggle navigation" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [ref, visible] = useOnScreen();
  return (
    <section id="home" className="hero section" ref={ref}>
      <div className="hero-bg" aria-hidden="true" />
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />
      <div className={`hero-content reveal ${visible ? 'is-visible' : ''}`}>
        <p className="eyebrow">{company.name} / Abuja, Nigeria</p>
        <h1>Capturing Stories. Creating Impact.</h1>
        <p className="hero-subtitle">Professional Photography, Videography, Cinematography, Live Streaming, Content Creation and Media Solutions for Brands, Businesses, Churches and Events.</p>
        <div className="hero-actions" aria-label="Hero actions">
          <a href="#portfolio" className="btn btn-primary">View Portfolio</a>
          <a href={company.whatsapp} target="_blank" rel="noreferrer" className="btn btn-secondary">Book A Session</a>
        </div>
        <div className="hero-proof" aria-label="Company highlights">
          <span>Corporate-grade production</span>
          <span>Church and event media</span>
          <span>Content systems</span>
        </div>
      </div>
      <div className="hero-media reveal delay-2">
        <div className="device-card parallax-slow">
          <picture>
            <source srcSet="/assets/editorial/cinematic-studio.webp" type="image/webp" />
            <img src="/assets/editorial/cinematic-studio.jpg" alt="Cinematic studio and event production atmosphere" width="910" height="200" fetchPriority="high" />
          </picture>
        </div>
        <div className="floating-card card-one" aria-hidden="true">4K / Live / Social</div>
        <div className="floating-card card-two" aria-hidden="true">Brand Story Systems</div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text, align = 'center' }) {
  return (
    <div className={`section-heading ${align === 'left' ? 'section-heading-left' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

function About() {
  const [ref, visible] = useOnScreen();
  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container two-column">
        <div className={`portrait-wrap reveal ${visible ? 'is-visible' : ''}`}>
          <picture>
            <source srcSet="/assets/team/olojo-taiwo.webp" type="image/webp" />
            <img src="/assets/team/olojo-taiwo.jpg" alt="Olojo Taiwo, Creative Director at Tech Lab Media" width="800" height="800" loading="lazy" decoding="async" />
          </picture>
          <div className="director-card glass-card">
            <span>Creative Director</span>
            <strong>Olojo Taiwo</strong>
          </div>
        </div>
        <div className={`about-copy reveal delay-1 ${visible ? 'is-visible' : ''}`}>
          <SectionHeading eyebrow="Leadership" title="A visual command center for brands, churches and high-stakes events." align="left" />
          <p>Tech Lab Media is led by Olojo Taiwo, Creative Director, with a production philosophy that combines photography, videography, cinematography, content creation, church media production, live streaming, graphics design, corporate branding and visual storytelling into one disciplined media system.</p>
          <p>The studio exists for organizations that need more than camera coverage. It builds visual credibility, controls narrative, protects moments that cannot be repeated and delivers media assets that can serve marketing, worship, internal communication and public reputation.</p>
          <div className="capability-grid" aria-label="Core capabilities">
            {['Photography', 'Videography', 'Cinematography', 'Live Streaming', 'Church Media', 'Brand Systems'].map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const [ref, visible] = useOnScreen();
  return (
    <section id="services" className="services section" ref={ref}>
      <div className="container">
        <SectionHeading eyebrow="Services" title="Media infrastructure for organizations that want to look world-class." text="Each service is designed as a brand asset, not a one-off deliverable." />
        <div className="service-grid">
          {services.map((service, index) => (
            <article key={service.title} className={`service-card glass-card reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${Math.min(index * 55, 440)}ms` }}>
              <div className="service-icon"><Icon name={service.icon} /></div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const filters = useMemo(() => ['All', ...Array.from(new Set(portfolio.map((item) => item.filter)))], []);
  const [active, setActive] = useState('All');
  const [ref, visible] = useOnScreen();
  const items = active === 'All' ? portfolio : portfolio.filter((item) => item.filter === active);

  return (
    <section id="portfolio" className="portfolio section" ref={ref}>
      <div className="container">
        <SectionHeading eyebrow="Portfolio" title="Project work, re-presented with a premium gallery system." text="Retained client project work is upgraded with filtering, motion and responsive presentation for a stronger corporate showcase." />
        <div className="filter-bar" role="tablist" aria-label="Portfolio filters">
          {filters.map((filter) => (
            <button key={filter} type="button" role="tab" aria-selected={active === filter} className={active === filter ? 'is-active' : ''} onClick={() => setActive(filter)}>
              {filter}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {items.map((item, index) => (
            <article key={item.id} className={`portfolio-card ${item.size} reveal ${visible ? 'is-visible' : ''}`} style={{ transitionDelay: `${index * 80}ms` }}>
              <picture>
                <source srcSet={item.image} type="image/webp" />
                <img src={item.fallback} alt={`${item.title} - ${item.category}`} loading="lazy" decoding="async" />
              </picture>
              <div className="portfolio-overlay">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <span>{item.filter}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const duration = 1300;
    const start = performance.now();
    let frame;
    const tick = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);
  return <span>{count.toLocaleString()}{suffix}</span>;
}

function Stats() {
  const [ref, visible] = useOnScreen({ threshold: 0.35 });
  return (
    <section className="stats-section" ref={ref} aria-label="Company performance statistics">
      <div className="container stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <strong><Counter value={stat.value} suffix={stat.suffix} active={visible} /></strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="trust section">
      <div className="container">
        <SectionHeading eyebrow="Client Experience" title="Built for projects where execution quality matters." text="A refined delivery model for organizations that need reliability, visual polish and brand-level discipline." />
        <div className="trust-grid">
          {trustSignals.map((signal) => (
            <article className="trust-card glass-card" key={signal.title}>
              <h3>{signal.title}</h3>
              <p>{signal.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Editorial() {
  return (
    <section className="editorial section">
      <div className="container editorial-layout">
        <SectionHeading eyebrow="Creative System" title="From strategy to final frame." align="left" />
        <div className="editorial-grid">
          {editorial.map((item) => (
            <article className="editorial-card" key={item.title}>
              <picture>
                <source srcSet={item.image} type="image/webp" />
                <img src={item.fallback} alt={item.title} loading="lazy" decoding="async" />
              </picture>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: 'Photography', message: '' });
  const submit = (event) => {
    event.preventDefault();
    const text = `Hello Tech Lab Media, my name is ${form.name}. I need ${form.service}. Email: ${form.email}. Message: ${form.message}`;
    window.open(`${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="contact section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <SectionHeading eyebrow="Contact" title="Book production support in Abuja or brief the team for your next campaign." align="left" />
          <div className="contact-methods">
            <a href={`tel:${company.phoneInternational}`} className="contact-method glass-card"><Icon name="phone" /> <span><strong>{company.phone}</strong><small>Call the studio</small></span></a>
            <a href="https://www.instagram.com/tech_labmedia" target="_blank" rel="noreferrer" className="contact-method glass-card"><Icon name="mail" /> <span><strong>@tech_labmedia</strong><small>Social inquiry</small></span></a>
            <div className="contact-method glass-card"><Icon name="map" /> <span><strong>{company.address}</strong><small>{company.location}</small></span></div>
          </div>
          <div className="quick-actions">
            <a href={company.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary">WhatsApp CTA</a>
            <a href="https://www.instagram.com/tech_labmedia" target="_blank" rel="noreferrer" className="btn btn-secondary">Instagram {company.handle}</a>
          </div>
        </div>
        <form className="contact-form glass-card" onSubmit={submit} aria-label="Contact form">
          <label>
            Full name
            <input name="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required autoComplete="name" />
          </label>
          <label>
            Email address
            <input name="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required autoComplete="email" />
          </label>
          <label>
            Service interest
            <select name="service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
              {services.map((service) => <option key={service.title}>{service.title}</option>)}
            </select>
          </label>
          <label>
            Project brief
            <textarea name="message" rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </label>
          <button className="btn btn-primary" type="submit">Send via WhatsApp</button>
        </form>
        <div className="map-card glass-card" aria-label="Google map for Tech Lab Media office location">
          <iframe title="Map showing Chikakore, Kubwa, Abuja" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Chikakore%2C%20Kubwa%2C%20Abuja%2C%20Nigeria&output=embed" />
        </div>
      </div>
    </section>
  );
}

function Footer({ theme }) {
  const logo = theme === 'dark' ? '/assets/brand/tech-lab-media-logo-light.svg' : '/assets/brand/tech-lab-media-logo-dark.svg';
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src={logo} alt="Tech Lab Media" className="footer-logo" width="190" height="40" />
          <p>{company.name} is a premium corporate media agency delivering photography, videography, cinematography, live streaming, content creation and media strategy from Abuja, Nigeria.</p>
        </div>
        <div>
          <h2>Quick Links</h2>
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div>
          <h2>Services</h2>
          {services.slice(0, 6).map((service) => <a key={service.title} href="#services">{service.title}</a>)}
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`tel:${company.phoneInternational}`}>{company.phone}</a>
          <span>{company.address}</span>
          <span>{company.location}</span>
          <div className="socials">
            {company.socials.slice(0, 3).map((social) => <a key={social.label} href={social.url} target="_blank" rel="noreferrer" aria-label={`${social.label} ${social.handle}`}>{social.label}</a>)}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Copyright {new Date().getFullYear()} Tech Lab Media. All rights reserved.</span>
        <span>Built for premium corporate storytelling.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Stats />
        <Portfolio />
        <Trust />
        <Editorial />
        <Contact />
      </main>
      <Footer theme={theme} />
    </>
  );
}
