import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/api';
import './Products.css';

const FALLBACK = [
  { id:1, name:'Classic White Essential', price:899,  imageUrl:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', color:'White', isNewArrival:true,  isBestSeller:true  },
  { id:2, name:'Midnight Black Tee',      price:999,  imageUrl:'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600', color:'Black', isNewArrival:true,  isBestSeller:false },
  { id:3, name:'Stone Grey Comfort',      price:849,  imageUrl:'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600', color:'Grey',  isNewArrival:false, isBestSeller:true  },
  { id:4, name:'Navy Blue Polo',          price:1099, imageUrl:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600', color:'Navy',  isNewArrival:true,  isBestSeller:false },
  { id:5, name:'Olive Green Crew',        price:949,  imageUrl:'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600', color:'Olive', isNewArrival:false, isBestSeller:true  },
  { id:6, name:'Rust Oversized Tee',      price:1149, imageUrl:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600', color:'Rust',  isNewArrival:true,  isBestSeller:true  },
];

const COLORS       = ['All','White','Black','Grey','Navy','Olive','Rust'];
const COLOR_HEX    = { White:'#fafafa', Black:'#0a0a0a', Grey:'#9a9490', Navy:'#001f5b', Olive:'#556b2f', Rust:'#8b3a1e' };
const PRICE_RANGES = [
  { label:'All Prices',    min:0,    max:Infinity },
  { label:'Under ₹900',   min:0,    max:900      },
  { label:'₹900 – ₹1000', min:900,  max:1000     },
  { label:'Above ₹1000',  min:1000, max:Infinity },
];
const SORT_OPTIONS = ['Featured','Price: Low to High','Price: High to Low','Newest'];

export default function Products() {
  const [searchParams]              = useSearchParams();
  const [products,  setProducts]   = useState([]);
  const [filtered,  setFiltered]   = useState([]);
  const [loading,   setLoading]    = useState(true);
  const [color,     setColor]      = useState('All');
  const [priceRange,setPriceRange] = useState(0);
  const [sort,      setSort]       = useState('Featured');
  const [sidebarOpen,setSidebarOpen] = useState(false);

  const filterParam = searchParams.get('filter');
  const searchParam = searchParams.get('search');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        let res;
        if      (searchParam)          res = await productService.getAll({ search: searchParam });
        else if (filterParam === 'new') res = await productService.getNewArrivals();
        else if (filterParam === 'best')res = await productService.getBestSellers();
        else                            res = await productService.getAll();
        setProducts(res.data?.length ? res.data : FALLBACK);
      } catch {
        setProducts(FALLBACK);
      } finally { setLoading(false); }
    };
    load();
  }, [filterParam, searchParam]);

  useEffect(() => {
    let result = [...products];
    if (color !== 'All') {
      result = result.filter(p =>
        (p.color || p.colour || '').toLowerCase() === color.toLowerCase()
      );
    }
    const range = PRICE_RANGES[priceRange];
    result = result.filter(p => parseFloat(p.price) >= range.min && parseFloat(p.price) <= range.max);
    if      (sort === 'Price: Low to High')  result.sort((a,b) => a.price - b.price);
    else if (sort === 'Price: High to Low')  result.sort((a,b) => b.price - a.price);
    setFiltered(result);
  }, [products, color, priceRange, sort]);

  const pageTitle = searchParam
    ? `Results for "${searchParam}"`
    : filterParam === 'new'  ? 'New Arrivals'
    : filterParam === 'best' ? 'Best Sellers'
    : 'All T-Shirts';

  const handleClearFilters = () => { setColor('All'); setPriceRange(0); setSort('Featured'); };

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="products-header">
        <p className="section-label">
          {filterParam === 'new' ? 'Just Dropped' : filterParam === 'best' ? 'Customer Favourites' : searchParam ? 'Search Results' : 'Our Collection'}
        </p>
        <h1>{pageTitle}</h1>
        <p>{filtered.length} style{filtered.length !== 1 ? 's' : ''} found</p>
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-inner">
            <div className="sidebar-section">
              <h3>Colour</h3>
              <div className="color-filters">
                {COLORS.map(c => (
                  <button
                    key={c}
                    className={`color-filter-btn ${color === c ? 'active' : ''}`}
                    onClick={() => setColor(c)}
                  >
                    {c !== 'All' && (
                      <span
                        className="color-dot"
                        style={{ background: COLOR_HEX[c] || c.toLowerCase(), border: c === 'White' ? '1px solid #ddd' : 'none' }}
                      />
                    )}
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <h3>Price</h3>
              <div className="price-filters">
                {PRICE_RANGES.map((r, i) => (
                  <button
                    key={i}
                    className={`price-filter-btn ${priceRange === i ? 'active' : ''}`}
                    onClick={() => setPriceRange(i)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {(color !== 'All' || priceRange !== 0) && (
              <button className="clear-filters-btn" onClick={handleClearFilters}>
                ✕ Clear All Filters
              </button>
            )}
          </div>
        </aside>

        {/* Main */}
        <main className="products-main">
          {/* Toolbar */}
          <div className="products-toolbar">
            <button className="filter-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <span>⊞</span> Filters {sidebarOpen ? '↑' : '↓'}
            </button>
            <div className="toolbar-right">
              <span className="result-count">{filtered.length} results</span>
              <div className="sort-wrap">
                <label htmlFor="sort-select">Sort by:</label>
                <select id="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
                  {SORT_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="products-grid-main">
              {Array(6).fill(0).map((_, i) => (
                <div key={i}>
                  <div className="skeleton" style={{ height:'340px' }} />
                  <div className="skeleton" style={{ height:'18px', marginTop:12, width:'65%' }} />
                  <div className="skeleton" style={{ height:'14px', marginTop:8, width:'40%' }} />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No T-shirts found</h3>
              <p>Try adjusting your filters or search terms.</p>
              <button onClick={handleClearFilters}>Clear All Filters</button>
            </div>
          ) : (
            <div className="products-grid-main">
              {filtered.map((p, i) => (
                <div key={p.id} className="grid-item fade-up" style={{ animationDelay:`${i * 0.06}s` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
