import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMessageCircle, FiEye, FiHeart } from 'react-icons/fi';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const [hovered,  setHovered]  = useState(false);
  const [imgError, setImgError] = useState(false);
  const [liked,    setLiked]    = useState(false);

  const imageUrl = product.imageUrl || product.image_url || product.imageurl || '';

  const waMessage = encodeURIComponent(
    `Hello MADR FASHION BRAND! 👋\n\nI want to buy this T-shirt:\n📌 Product: ${product.name}\n💰 Price: ₹${parseFloat(product.price).toLocaleString('en-IN')}\n🎨 Colour: ${product.color || product.colour || ''}\n📏 Size: (please specify)\n\nPlease confirm availability. Thank you!`
  );

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div
      className={`product-card ${hovered ? 'hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="card-image-wrap">
        <Link to={`/products/${product.id}`}>
          <img
            src={imgError || !imageUrl
              ? 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80'
              : imageUrl}
            alt={product.name}
            className="card-img"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="card-badges">
          {(product.isNewArrival || product.is_new_arrival) && (
            <span className="badge badge-new">New</span>
          )}
          {(product.isBestSeller || product.is_best_seller) && (
            <span className="badge badge-best">Best Seller</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          className={`card-wishlist ${liked ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label="Add to wishlist"
          title={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <FiHeart size={14} />
        </button>

        {/* Hover overlay */}
        <div className="card-overlay">
          <Link to={`/products/${product.id}`} className="overlay-btn view-btn">
            <FiEye size={14} /> Quick View
          </Link>
          <a
            href={`https://wa.me/918608154450?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="overlay-btn wa-btn"
          >
            <FiMessageCircle size={14} /> Buy Now
          </a>
        </div>
      </div>

      <div className="card-info">
        <Link to={`/products/${product.id}`}>
          <h3 className="card-name">{product.name}</h3>
        </Link>
        {(product.color || product.colour) && (
          <p className="card-color">{product.color || product.colour}</p>
        )}
        <p className="card-price">₹{parseFloat(product.price).toLocaleString('en-IN')}</p>
      </div>
    </div>
  );
}
