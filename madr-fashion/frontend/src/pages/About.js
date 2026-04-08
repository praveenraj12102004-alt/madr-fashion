import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import './About.css';

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

const STATS = [
  { num: '500+',  label: 'Happy Customers' },
  { num: '6+',   label: 'T-Shirt Styles'  },
  { num: '100%', label: 'Organic Cotton'  },
  { num: '24hr', label: 'WhatsApp Support' },
];

const VALUES = [
  { num:'01', title:'Quality First',    desc:'We source only the finest cotton and use double-stitched hems that hold through hundreds of washes.' },
  { num:'02', title:'Made Local',       desc:'Every single tee is crafted within Tamil Nadu, supporting local artisans and their families.' },
  { num:'03', title:'Honest Pricing',   desc:'We cut out the middlemen and sell directly, so you pay for quality — not margins.' },
  { num:'04', title:'Personal Service', desc:'Orders via WhatsApp mean you get a real human — not a chatbot — every single time.' },
];

export default function About() {
  const [storyRef,  storyInView]  = useInView();
  const [valRef,    valInView]    = useInView();
  const [statsRef,  statsInView]  = useInView();
  const [locRef,    locInView]    = useInView();

  return (
    <div className="about-page">

      {/* ── HERO ── */}
      <div className="about-hero">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
          alt="MADR Fashion Brand — Born in Tamil Nadu"
          className="about-hero-img"
        />
        <div className="about-hero-overlay">
          <p className="section-label" style={{ color: 'var(--accent)' }}>Our Story</p>
          <h1>Born in Tamil Nadu.<br />Built for India.</h1>
          <p>Crafting premium men's tees since day one.</p>
        </div>
      </div>

      {/* ── STORY ── */}
      <section className="about-story" ref={storyRef}>
        <div className={`story-grid ${storyInView ? 'fade-up' : ''}`}>
          <div className="story-img">
            <img src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34?w=700&q=80" alt="Craftsmanship in Tamil Nadu" />
          </div>
          <div className="story-text">
            <p className="section-label">Who We Are</p>
            <h2>Crafted with Purpose</h2>
            <p>
              MADR Fashion Brand was born in the textile heartland of Tamil Nadu — a region
              with centuries of weaving tradition. We set out to create men's T-shirts that
              honour that heritage while meeting the demands of the modern wardrobe.
            </p>
            <p>
              Every tee starts with premium organic cotton, cut and sewn by skilled artisans
              who have dedicated their lives to the craft. We believe clothing should be both
              beautiful and responsible — made to last, not made to be discarded.
            </p>
            <p>
              We sell directly to you via WhatsApp, cutting out every middleman — so you
              get better quality at a fairer price, every time.
            </p>
            <div className="story-actions">
              <Link to="/products" className="about-cta-btn">
                Shop Now <FiArrowRight size={14} />
              </Link>
              <a
                href="https://wa.me/918608154450"
                target="_blank"
                rel="noopener noreferrer"
                className="about-wa-btn"
              >
                <FiMessageCircle size={14} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="about-numbers" ref={statsRef}>
        <div className={`stats-grid ${statsInView ? 'fade-up' : ''}`}>
          {STATS.map((s, i) => (
            <div key={s.label} className="stat-item" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="about-values" ref={valRef}>
        <div className="about-values-inner">
          <p className="section-label" style={{ textAlign:'center' }}>What Drives Us</p>
          <h2 style={{ textAlign:'center' }}>Our Values</h2>
          <div className={`values-row ${valInView ? 'fade-up' : ''}`}>
            {VALUES.map((v, i) => (
              <div key={v.num} className="value-item" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="value-num">{v.num}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCATION ── */}
      <section className="about-location" ref={locRef}>
        <div className={`location-inner ${locInView ? 'fade-up' : ''}`}>
          <div className="location-text">
            <p className="section-label">Where We Are</p>
            <h2>Rooted in Tamil Nadu</h2>
            <p>
              Our atelier is based in Tamil Nadu, India — a state with a proud history of
              textile production. When you buy MADR, you're investing in this community and
              the skilled hands that shape every garment.
            </p>
            <div className="location-contact">
              <p>📍 Tamil Nadu, India</p>
              <a href="https://wa.me/918608154450" target="_blank" rel="noopener noreferrer">
                📱 +91 86081 54450
              </a>
              <a href="mailto:madrfashionbrand@gmail.com">
                📧 madrfashionbrand@gmail.com
              </a>
            </div>
          </div>
          <div className="location-img">
            <img
              src="https://images.unsplash.com/photo-1599030168760-0440a4a55b7e?w=700&q=80"
              alt="Tamil Nadu textile heritage"
            />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta-section">
        <div className="about-cta-inner">
          <p className="section-label" style={{ color:'var(--accent)' }}>Ready?</p>
          <h2>Elevate Your Wardrobe Today</h2>
          <p>Shop our collection or create something entirely your own.</p>
          <div className="about-cta-btns">
            <Link to="/products"  className="btn-primary">Shop T-Shirts <FiArrowRight size={14} /></Link>
            <Link to="/customize" className="btn-ghost-dark">Customize Yours</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
