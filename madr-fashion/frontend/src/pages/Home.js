import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/api';
import './Home.css';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80';
const BANNER_IMAGE = 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=80';
const IMAGE_FALLBACK = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><rect width="1600" height="900" fill="%23000000"/><text x="50%" y="50%" fill="%23ffffff" font-size="48" text-anchor="middle" dominant-baseline="central">MADR Fashion</text></svg>';

const FALLBACK_PRODUCTS = [
  { id:1, name:'Classic White Essential', price:899, imageUrl:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', color:'White', isNewArrival:true,  isBestSeller:true  },
  { id:2, name:'Midnight Black Tee',      price:999, imageUrl:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600', color:'Black', isNewArrival:true,  isBestSeller:false },
  { id:3, name:'Stone Grey Comfort',      price:849, imageUrl:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', color:'Grey',  isNewArrival:false, isBestSeller:true  },
  { id:4, name:'Navy Blue Polo',          price:1099,imageUrl:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600', color:'Navy',  isNewArrival:true,  isBestSeller:false },
  { id:5, name:'Olive Green Crew',        price:949, imageUrl:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600', color:'Olive', isNewArrival:false, isBestSeller:true  },
  { id:6, name:'Rust Oversized Tee',      price:1149,imageUrl:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', color:'Rust',  isNewArrival:true,  isBestSeller:true  },
];

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.1, ...options }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export default function Home() {
  const [newArrivals,  setNewArrivals]  = useState([]);
  const [bestSellers,  setBestSellers]  = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [email,        setEmail]        = useState('');
  const [subscribed,   setSubscribed]   = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [bannerImgError, setBannerImgError] = useState(false);
  const scrollRef = useRef(null);

  const [heroRef,   heroInView]   = useInView();
  const [newRef,    newInView]    = useInView();
  const [bestRef,   bestInView]   = useInView();
  const [bannerRef, bannerInView] = useInView();
  const [valRef,    valInView]    = useInView();

  useEffect(() => {
    const load = async () => {
      try {
        const [nr, bs] = await Promise.all([
          productService.getNewArrivals(),
          productService.getBestSellers(),
        ]);
        setNewArrivals(nr.data?.length ? nr.data : FALLBACK_PRODUCTS.filter(p => p.isNewArrival));
        setBestSellers(bs.data?.length ? bs.data : FALLBACK_PRODUCTS.filter(p => p.isBestSeller));
      } catch {
        setNewArrivals(FALLBACK_PRODUCTS.filter(p => p.isNewArrival));
        setBestSellers(FALLBACK_PRODUCTS.filter(p => p.isBestSeller));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); }
  };

  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <img
            src={heroImgError ? IMAGE_FALLBACK : HERO_IMAGE}
            alt="MADR Fashion Brand – Premium Men's T-Shirts"
            onError={() => setHeroImgError(true)}
          />
          <div className="hero-overlay" />
        </div>
        <div className={`hero-content ${heroInView ? 'fade-up' : ''}`}>
          <p className="hero-eyebrow">New Season — 2025</p>
          <h1 className="hero-title">
            Wear What<br />You Mean
          </h1>
          <p className="hero-sub">Premium men's T-shirts, crafted in Tamil Nadu</p>
          <div className="hero-actions">
            <Link to="/products" className="btn-primary">
              Shop T-Shirts <FiArrowRight size={16} />
            </Link>
            <Link to="/customize" className="btn-ghost">
              Customize Yours
            </Link>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {['Premium Quality', 'Made in Tamil Nadu', 'WhatsApp Orders', 'Free Customization', "Men's T-Shirts", 'Fast Delivery', 'Organic Cotton', 'Premium Quality', 'Made in Tamil Nadu', 'WhatsApp Orders', 'Free Customization', "Men's T-Shirts", 'Fast Delivery', 'Organic Cotton'].map((t, i) => (
            <span key={i} className="marquee-item">{t} <span className="marquee-dot">◆</span></span>
          ))}
        </div>
      </div>

      {/* ── NEW ARRIVALS — horizontal scroll ── */}
      <section className="section new-arrivals" ref={newRef}>
        <div className={`section-header ${newInView ? 'fade-up' : ''}`}>
          <div>
            <p className="section-label">Just Dropped</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <div className="scroll-controls">
            <button onClick={() => scroll(-1)} className="scroll-btn" aria-label="Scroll left"><FiChevronLeft /></button>
            <button onClick={() => scroll(1)}  className="scroll-btn" aria-label="Scroll right"><FiChevronRight /></button>
            <Link to="/products?filter=new" className="see-all">View All <FiArrowRight size={14} /></Link>
          </div>
        </div>
        <div className={`horizontal-scroll ${newInView ? 'fade-in' : ''}`} ref={scrollRef}>
          {loading
            ? Array(4).fill(0).map((_, i) => (
                <div key={i} className="card-skeleton">
                  <div className="skeleton" style={{ height: '320px' }} />
                  <div className="skeleton" style={{ height: '20px', marginTop: 12, width: '70%' }} />
                  <div className="skeleton" style={{ height: '16px', marginTop: 8, width: '40%' }} />
                </div>
              ))
            : newArrivals.map((p, i) => (
                <div key={p.id} className="scroll-card" style={{ animationDelay: `${i * 0.1}s` }}>
                  <ProductCard product={p} />
                </div>
              ))
          }
        </div>
      </section>

      {/* ── FEATURE BANNER ── */}
      <section className="feature-banner" ref={bannerRef}>
        <div className={`feature-banner-inner ${bannerInView ? 'fade-up' : ''}`}>
          <div className="feature-banner-text">
            <p className="section-label" style={{ color: 'var(--accent)' }}>Design Studio</p>
            <h2 className="banner-title">Make It Yours</h2>
            <p className="banner-desc">
              Upload your artwork, add custom text, pick your colour —<br />
              we'll craft it and deliver it to your door across India.
            </p>
            <div className="banner-steps">
              {['Choose Color', 'Add Design/Text', 'Order via WhatsApp'].map((s, i) => (
                <div key={i} className="banner-step">
                  <span className="step-num">{i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
            <Link to="/customize" className="btn-primary">
              Start Customizing <FiArrowRight size={16} />
            </Link>
          </div>
          <div className="feature-banner-img">
            <img
              src={bannerImgError ? IMAGE_FALLBACK : BANNER_IMAGE}
              alt="Custom T-shirt design"
              onError={() => setBannerImgError(true)}
            />
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="section best-sellers" ref={bestRef}>
        <div className={`section-header ${bestInView ? 'fade-up' : ''}`}>
          <div>
            <p className="section-label">Customer Favourites</p>
            <h2 className="section-title">Best Sellers</h2>
          </div>
          <Link to="/products?filter=best" className="see-all">View All <FiArrowRight size={14} /></Link>
        </div>
        <div className={`products-grid ${bestInView ? 'fade-in' : ''}`}>
          {loading
            ? Array(4).fill(0).map((_, i) => (
                <div key={i} className="card-skeleton">
                  <div className="skeleton" style={{ height: '340px' }} />
                  <div className="skeleton" style={{ height: '20px', marginTop: 12, width: '70%' }} />
                </div>
              ))
            : bestSellers.map((p, i) => (
                <div key={p.id} style={{ animationDelay: `${i * 0.12}s` }}>
                  <ProductCard product={p} />
                </div>
              ))
          }
        </div>
      </section>

      {/* ── BRAND VALUES ── */}
      <section className="values-section" ref={valRef}>
        <div className={`values-grid ${valInView ? 'fade-up' : ''}`}>
          {[
            { icon: '🧵', title: 'Premium Cotton',    desc: '100% organic, breathable fabric sourced from Tamil Nadu mills.' },
            { icon: '✂️', title: 'Crafted with Care', desc: 'Every stitch placed by skilled artisans with decades of experience.' },
            { icon: '📦', title: 'Ship Anywhere',     desc: 'Fast and reliable delivery across all of India.' },
            { icon: '💬', title: 'WhatsApp Orders',   desc: 'Simple, personal ordering — just message us to buy.' },
          ].map((v) => (
            <div key={v.title} className="value-card">
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="newsletter-section">
        <div className="newsletter-inner">
          <p className="section-label">Stay Connected</p>
          <h2>Be The First to Know</h2>
          <p>New drops, exclusive deals, and MADR stories — delivered to your inbox.</p>
          {subscribed ? (
            <div className="newsletter-success">
              <span>✓</span> You're on the list! We'll be in touch soon.
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
}
