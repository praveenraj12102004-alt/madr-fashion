import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiMessageCircle, FiArrowLeft, FiShare2, FiCheck } from 'react-icons/fi';
import { productService } from '../services/api';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const FALLBACK = [
  { id:1, name:'Classic White Essential', price:899,  imageUrl:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', color:'White', description:'Premium 100% cotton essential tee. Crafted for the modern man who values simplicity and comfort. Pre-shrunk, machine washable.', isNewArrival:true,  isBestSeller:true  },
  { id:2, name:'Midnight Black Tee',      price:999,  imageUrl:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600', color:'Black', description:'Bold, minimal black tee made from premium organic cotton. A wardrobe staple that pairs with everything.',                  isNewArrival:true,  isBestSeller:false },
  { id:3, name:'Stone Grey Comfort',      price:849,  imageUrl:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', color:'Grey',  description:'Soft-washed grey tee with a relaxed fit. Perfect for everyday wear, weekend outings, and casual Fridays.',             isNewArrival:false, isBestSeller:true  },
  { id:4, name:'Navy Blue Polo',          price:1099, imageUrl:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600', color:'Navy',  description:'Refined navy polo with premium stitching. Smart casual perfection.',                                                     isNewArrival:true,  isBestSeller:false },
  { id:5, name:'Olive Green Crew',        price:949,  imageUrl:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600', color:'Olive', description:'Earth-toned crew neck tee with a lived-in feel. Sustainable and stylish.',                                              isNewArrival:false, isBestSeller:true  },
  { id:6, name:'Rust Oversized Tee',      price:1149, imageUrl:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', color:'Rust',  description:'Relaxed oversized fit in a warm rust hue. The statement piece your wardrobe needs.',                                 isNewArrival:true,  isBestSeller:true  },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

const SIZE_GUIDE = [
  { size:'S',   chest:'34-36"', length:'27"', shoulder:'17"' },
  { size:'M',   chest:'38-40"', length:'28"', shoulder:'18"' },
  { size:'L',   chest:'42-44"', length:'29"', shoulder:'19"' },
  { size:'XL',  chest:'46-48"', length:'30"', shoulder:'20"' },
  { size:'XXL', chest:'50-52"', length:'31"', shoulder:'21"' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const [product,      setProduct]      = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImg,    setActiveImg]    = useState(0);
  const [showGuide,    setShowGuide]    = useState(false);
  const [copied,       setCopied]       = useState(false);
  const [related,      setRelated]      = useState([]);

  const thumbnails = product ? [
    product.imageUrl || product.image_url || '',
    'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=500&q=60',
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=60',
  ] : [];

  useEffect(() => {
    const load = async () => {
      try {
        const res = await productService.getById(id);
        setProduct(res.data);
      } catch {
        setProduct(FALLBACK.find(p => p.id === parseInt(id)) || FALLBACK[0]);
      } finally { setLoading(false); }
    };
    load();
    setActiveImg(0);
    setSelectedSize('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  // Load related products
  useEffect(() => {
    const loadRelated = async () => {
      try {
        const res = await productService.getAll();
        const all = res.data?.length ? res.data : FALLBACK;
        setRelated(all.filter(p => String(p.id) !== String(id)).slice(0, 4));
      } catch {
        setRelated(FALLBACK.filter(p => String(p.id) !== String(id)).slice(0, 4));
      }
    };
    if (id) loadRelated();
  }, [id]);

  const handleBuy = () => {
    if (!selectedSize) { alert('Please select a size to continue.'); return; }
    const msg = encodeURIComponent(
      `Hello MADR FASHION BRAND! 👋\n\nI want to buy:\n📌 ${product.name}\n💰 Price: ₹${parseFloat(product.price).toLocaleString('en-IN')}\n📏 Size: ${selectedSize}\n🎨 Colour: ${product.color || product.colour || ''}\n\nPlease confirm my order. Thank you!`
    );
    window.open(`https://wa.me/918608154450?text=${msg}`, '_blank');
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: product?.name, url }); } catch {}
    } else {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) return (
    <div className="detail-page" style={{ paddingTop: 120 }}>
      <div className="spinner" />
    </div>
  );

  if (!product) return (
    <div style={{ padding: '120px 48px', textAlign:'center' }}>
      <h2>Product not found</h2>
      <Link to="/products" style={{ color:'var(--accent)', marginTop:16, display:'inline-block' }}>← Back to all products</Link>
    </div>
  );

  return (
    <div className="detail-page">
      <div className="detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/products"><FiArrowLeft size={14} /> All T-Shirts</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="detail-layout">
          {/* Left: Images */}
          <div className="detail-images">
            <div className="thumbnails">
              {thumbnails.map((t, i) => (
                <button key={i} className={`thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                  <img src={t} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <div className="main-image">
              <img src={thumbnails[activeImg]} alt={product.name} />
              {(product.isNewArrival || product.is_new_arrival) && (
                <span className="detail-badge">New Arrival</span>
              )}
            </div>
          </div>

          {/* Right: Info */}
          <div className="detail-info">
            {(product.isBestSeller || product.is_best_seller) && (
              <p className="detail-eyebrow">⭐ Best Seller</p>
            )}
            <h1 className="detail-name">{product.name}</h1>
            <p className="detail-price">₹{parseFloat(product.price).toLocaleString('en-IN')}</p>
            {(product.color || product.colour) && (
              <p className="detail-color">
                Colour: <strong>{product.color || product.colour}</strong>
              </p>
            )}

            {/* Size selector */}
            <div className="size-section">
              <div className="size-label-row">
                <p className="size-label">Select Size</p>
                <button className="size-guide-btn" onClick={() => setShowGuide(!showGuide)}>
                  Size Guide {showGuide ? '▲' : '▼'}
                </button>
              </div>
              <div className="size-grid">
                {SIZES.map(s => (
                  <button
                    key={s}
                    className={`size-btn ${selectedSize === s ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {showGuide && (
                <div className="size-guide-table">
                  <table>
                    <thead>
                      <tr><th>Size</th><th>Chest</th><th>Length</th><th>Shoulder</th></tr>
                    </thead>
                    <tbody>
                      {SIZE_GUIDE.map(g => (
                        <tr key={g.size} className={selectedSize === g.size ? 'highlighted' : ''}>
                          <td><strong>{g.size}</strong></td>
                          <td>{g.chest}</td>
                          <td>{g.length}</td>
                          <td>{g.shoulder}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="detail-desc">
              <p>{product.description || "Premium quality men's T-shirt crafted with care in Tamil Nadu."}</p>
            </div>

            {/* Actions */}
            <div className="detail-actions">
              <button className="btn-whatsapp" onClick={handleBuy}>
                <FiMessageCircle size={18} />
                Order via WhatsApp
              </button>
              <button className="btn-share" onClick={handleShare} title={copied ? 'Copied!' : 'Share product'}>
                {copied ? <FiCheck size={18} /> : <FiShare2 size={18} />}
              </button>
            </div>
            {!selectedSize && (
              <p className="size-hint">👆 Please select a size before ordering</p>
            )}
            <p className="wa-note">
              📱 Opens WhatsApp — our team confirms your order within 24 hours.
            </p>

            {/* Features */}
            <div className="detail-features">
              {['100% Premium Cotton','Made in Tamil Nadu','Machine Washable','Pre-shrunk Fabric','Free Pan-India Delivery'].map(f => (
                <div key={f} className="feature-tag">
                  <FiCheck size={12} /> {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="related-section">
            <p className="section-label">You May Also Like</p>
            <h2 className="section-title">Related Products</h2>
            <div className="related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
