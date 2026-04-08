import React, { useState, useRef } from 'react';
import { FiUpload, FiMessageCircle, FiType, FiX } from 'react-icons/fi';
import { customOrderService } from '../services/api';
import './Customize.css';

const TSHIRT_COLORS = [
  { name:'White',    hex:'#fafafa', textColor:'#0a0a0a' },
  { name:'Black',    hex:'#0a0a0a', textColor:'#fafafa' },
  { name:'Grey',     hex:'#9a9490', textColor:'#fafafa' },
  { name:'Navy',     hex:'#001f5b', textColor:'#fafafa' },
  { name:'Olive',    hex:'#556b2f', textColor:'#fafafa' },
  { name:'Rust',     hex:'#8b3a1e', textColor:'#fafafa' },
  { name:'Cream',    hex:'#f5f0eb', textColor:'#0a0a0a' },
  { name:'Burgundy', hex:'#800020', textColor:'#fafafa' },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

export default function Customize() {
  const [selectedColor, setSelectedColor]     = useState(TSHIRT_COLORS[0]);
  const [selectedSize,  setSelectedSize]      = useState('');
  const [customText,    setCustomText]        = useState('');
  const [textPosition,  setTextPosition]      = useState('center');
  const [uploadedImage, setUploadedImage]     = useState(null);
  const [uploadedImageName, setUploadedImageName] = useState('');
  const [customerName,  setCustomerName]      = useState('');
  const [customerPhone, setCustomerPhone]     = useState('');
  const [quantity,      setQuantity]          = useState(1);
  const [submitting,    setSubmitting]        = useState(false);
  const [submitted,     setSubmitted]         = useState(false);
  const [dragOver,      setDragOver]          = useState(false);
  const fileRef = useRef();

  const handleImageUpload = (file) => {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { alert('File too large. Maximum size is 10MB.'); return; }
    setUploadedImageName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setUploadedImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleImageUpload(file);
  };

  const handleOrder = async () => {
    if (!selectedSize) { alert('Please select a size before ordering.'); return; }
    if (!customText && !uploadedImage) { alert('Please add custom text or upload a design image.'); return; }
    setSubmitting(true);
    try {
      await customOrderService.create({
        name: customerName,
        designImage: uploadedImageName,
        customText,
        size: selectedSize,
        color: selectedColor.name,
      });
    } catch { /* backend may be offline — WhatsApp order still works */ }

    const msg = encodeURIComponent(
      `Hello MADR FASHION BRAND! 👋\n\nI want to place a *CUSTOM T-shirt order*:\n\n` +
      `🎨 Color: ${selectedColor.name}\n` +
      `📏 Size: ${selectedSize}\n` +
      `📦 Quantity: ${quantity}\n` +
      `✏️ Custom Text: ${customText || 'None'}\n` +
      `🖼️ Design Image: ${uploadedImageName || 'None'}\n` +
      `📍 Text Position: ${textPosition}\n` +
      `👤 Name: ${customerName || 'Not provided'}\n` +
      `📞 Phone: ${customerPhone || 'Not provided'}\n\n` +
      `Please confirm pricing and availability. Thank you!`
    );
    window.open(`https://wa.me/918608154450?text=${msg}`, '_blank');
    setSubmitted(true);
    setSubmitting(false);
  };

  const handleReset = () => {
    setSelectedColor(TSHIRT_COLORS[0]);
    setSelectedSize('');
    setCustomText('');
    setUploadedImage(null);
    setUploadedImageName('');
    setCustomerName('');
    setCustomerPhone('');
    setQuantity(1);
    setSubmitted(false);
  };

  return (
    <div className="customize-page">
      <div className="customize-header">
        <p className="section-label">Design Studio</p>
        <h1>Customize Your T-Shirt</h1>
        <p>Create something uniquely yours — we'll craft it in Tamil Nadu and ship it to you.</p>
      </div>

      <div className="customize-layout">
        {/* LEFT: Live Preview */}
        <div className="preview-panel">
          <div className="preview-sticky">
            <p className="preview-label">Live Preview</p>
            <div className="tshirt-preview" style={{ background: selectedColor.hex }}>
              <svg className="tshirt-svg" viewBox="0 0 300 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M80 20 L50 80 L10 60 L30 180 L80 180 L80 300 L220 300 L220 180 L270 180 L290 60 L250 80 L220 20 Q170 50 150 50 Q130 50 80 20 Z"
                  fill={selectedColor.hex}
                  stroke={selectedColor.name === 'White' || selectedColor.name === 'Cream' ? '#ddd' : 'rgba(255,255,255,0.15)'}
                  strokeWidth="2"
                />
              </svg>
              <div
                className={`preview-canvas pos-${textPosition}`}
                style={{ color: selectedColor.textColor }}
              >
                {uploadedImage && (
                  <div className="preview-image-wrap">
                    <img src={uploadedImage} alt="Custom design" className="preview-uploaded-img" />
                  </div>
                )}
                {customText && (
                  <p className="preview-custom-text" style={{ color: selectedColor.textColor }}>
                    {customText}
                  </p>
                )}
                {!uploadedImage && !customText && (
                  <div className="preview-placeholder" style={{ color: selectedColor.textColor, opacity: 0.3 }}>
                    <span style={{ fontSize: 32 }}>🎨</span>
                    <p>Your design here</p>
                  </div>
                )}
              </div>
            </div>
            <div className="preview-info">
              <span><strong>{selectedColor.name}</strong></span>
              <span>·</span>
              <span>Size: <strong>{selectedSize || '—'}</strong></span>
              <span>·</span>
              <span>Qty: <strong>{quantity}</strong></span>
            </div>
          </div>
        </div>

        {/* RIGHT: Controls */}
        <div className="controls-panel">
          {submitted ? (
            <div className="success-box">
              <div className="success-icon">✓</div>
              <h3>Order Sent via WhatsApp!</h3>
              <p>Your custom order details have been shared. Our team will get back to you within 24 hours to confirm pricing and delivery.</p>
              <button onClick={handleReset} className="btn-reset">Create Another Design</button>
            </div>
          ) : (
            <>
              {/* Step 1 – Color */}
              <div className="control-section">
                <h3><span className="step-badge">1</span> Choose T-Shirt Color</h3>
                <div className="color-swatches">
                  {TSHIRT_COLORS.map(c => (
                    <button
                      key={c.name}
                      className={`swatch ${selectedColor.name === c.name ? 'active' : ''}`}
                      style={{
                        background: c.hex,
                        border: selectedColor.name === c.name
                          ? '3px solid var(--accent)'
                          : '2px solid rgba(0,0,0,0.12)',
                        boxShadow: selectedColor.name === c.name ? '0 0 0 2px rgba(200,169,110,0.3)' : 'none'
                      }}
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                    />
                  ))}
                </div>
                <p className="control-hint">Selected: <strong>{selectedColor.name}</strong></p>
              </div>

              {/* Step 2 – Size */}
              <div className="control-section">
                <h3><span className="step-badge">2</span> Select Size *</h3>
                <div className="size-row">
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
              </div>

              {/* Step 3 – Quantity */}
              <div className="control-section">
                <h3><span className="step-badge">3</span> Quantity</h3>
                <div className="quantity-row">
                  <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                  <span className="qty-val">{quantity}</span>
                  <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
                  {quantity >= 10 && <span className="bulk-note">💬 Bulk discount available — ask us!</span>}
                </div>
              </div>

              {/* Step 4 – Upload */}
              <div className="control-section">
                <h3><span className="step-badge">4</span> Upload Design <span className="optional-tag">(Optional)</span></h3>
                <div
                  className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                  onClick={() => fileRef.current.click()}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <FiUpload size={24} />
                  <p>{uploadedImageName || 'Click or drag & drop your design'}</p>
                  <span>PNG, JPG, SVG · Max 10MB</span>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={e => handleImageUpload(e.target.files[0])}
                />
                {uploadedImage && (
                  <button className="remove-image" onClick={() => { setUploadedImage(null); setUploadedImageName(''); }}>
                    <FiX size={12} /> Remove image
                  </button>
                )}
              </div>

              {/* Step 5 – Text */}
              <div className="control-section">
                <h3><span className="step-badge">5</span> Add Custom Text <span className="optional-tag">(Optional)</span></h3>
                <div className="text-input-wrap">
                  <FiType size={16} />
                  <input
                    type="text"
                    placeholder="Your name, quote, or slogan..."
                    value={customText}
                    onChange={e => setCustomText(e.target.value)}
                    maxLength={40}
                  />
                </div>
                <p className="control-hint">{customText.length}/40 characters</p>
                {customText && (
                  <div className="text-position-row">
                    <span className="control-hint">Position:</span>
                    {['top','center','bottom'].map(pos => (
                      <button
                        key={pos}
                        className={`pos-btn ${textPosition === pos ? 'active' : ''}`}
                        onClick={() => setTextPosition(pos)}
                      >
                        {pos}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Step 6 – Your Info */}
              <div className="control-section">
                <h3><span className="step-badge">6</span> Your Details <span className="optional-tag">(Optional)</span></h3>
                <div className="text-input-wrap" style={{ marginBottom: 10 }}>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="text-input-wrap">
                  <input
                    type="tel"
                    placeholder="Phone / WhatsApp number"
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* CTA */}
              <button className="btn-order-wa" onClick={handleOrder} disabled={submitting}>
                <FiMessageCircle size={20} />
                {submitting ? 'Opening WhatsApp...' : 'Order via WhatsApp'}
              </button>
              <p className="wa-note-custom">
                This will open WhatsApp with your full customization details pre-filled. Our team will review and confirm within 24 hours.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
