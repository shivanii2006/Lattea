import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

export const Menu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (err) {
        console.warn("Unable to fetch menu items from backend API. Loading local fallback menu items:", err);
        const fallbackProducts = [
          {
            "_id": "mock-matcha",
            "name": "🍵 Matcha",
            "description": "Ceremonial-grade organic Uji matcha whisked with creamy steamed milk and a touch of organic agave.",
            "price": 290.00,
            "image": "/images/matcha_latte.jpg",
            "category": "Drinks",
            "availability": true
          },
          {
            "_id": "mock-chocolate",
            "name": "🍫 Chocolate Latte",
            "description": "Single-origin Belgian dark chocolate melted into steamed whole milk, topped with house whipped cream and chocolate curls.",
            "price": 260.00,
            "image": "/images/chocolate_latte.jpg",
            "category": "Drinks",
            "availability": true
          },
          {
            "_id": "mock-strawberry",
            "name": "🍓 Strawberry Latte",
            "description": "Layered luxury with homemade fresh organic strawberry reduction, chilled whole milk, and cold sweet foam.",
            "price": 280.00,
            "image": "/images/strawberry_latte.jpg",
            "category": "Drinks",
            "availability": true
          },
          {
            "_id": "mock-cheesecake",
            "name": "🍰 Cheesecake",
            "description": "A slice of decadent New York style cheesecake with a buttery graham crust, topped with fresh raspberries.",
            "price": 320.00,
            "image": "/images/cheesecake.jpg",
            "category": "Desserts",
            "availability": true
          }
        ];
        setProducts(fallbackProducts);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  // Map product names or categories to specific card background colors
  const getFlavorCardStyle = (name = "") => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('matcha')) {
      return {
        backgroundColor: 'var(--accent-matcha)',
        hoverBorder: 'var(--accent-matcha-dark)',
      };
    } else if (lowerName.includes('strawberry')) {
      return {
        backgroundColor: 'var(--accent-pink)',
        hoverBorder: 'var(--accent-pink-dark)',
      };
    } else if (lowerName.includes('chocolate')) {
      return {
        backgroundColor: 'var(--accent-choco)',
        hoverBorder: 'var(--accent-choco-dark)',
      };
    } else {
      // Cheesecake or other default
      return {
        backgroundColor: 'var(--accent-lavender)',
        hoverBorder: 'var(--accent-lavender-dark)',
      };
    }
  };

  return (
    <section id="menu" style={styles.menuSection}>
      <div style={styles.container}>
        <div style={styles.header}>
          <span style={styles.overline}>OUR FRESH SELECTION</span>
          <h2 style={styles.title}>Taste Our Masterpieces</h2>
          <p style={styles.desc}>
            A curated list of our signature items, brewed and baked with the highest quality, organic ingredients.
          </p>
        </div>

        {loading ? (
          <div style={styles.center}>
            <div className="spinner"></div>
            <p style={{ marginTop: '16px', color: 'var(--text-secondary)' }}>Loading Lattea menu...</p>
          </div>
        ) : error ? (
          <div style={styles.errorContainer}>
            <p>{error}</p>
            {/* Fallback mock products for visual completion when backend is starting up */}
            <button style={styles.retryBtn} onClick={() => window.location.reload()}>Retry Connection</button>
          </div>
        ) : (
          <div style={styles.productGrid}>
            {products.map((product) => {
              const theme = getFlavorCardStyle(product.name);
              return (
                <div 
                  key={product._id} 
                  style={{ ...styles.card, backgroundColor: theme.backgroundColor }}
                  className="menu-card"
                >
                  <div style={styles.imgWrapper}>
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      style={styles.productImg}
                    />
                  </div>
                  
                  <div style={styles.infoWrapper}>
                    <h3 style={styles.prodName}>{product.name}</h3>
                    <p style={styles.prodDesc}>{product.description}</p>
                    
                    <div style={styles.footerRow}>
                      <span style={styles.price}>₹{product.price.toFixed(2)}</span>
                      <button 
                        style={styles.addBtn}
                        onClick={() => addToCart(product)}
                        title="Add to Cart"
                      >
                        <Plus size={18} color="var(--text-primary)" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

const styles = {
  menuSection: {
    backgroundColor: 'var(--bg-secondary)',
    paddingTop: '80px',
    paddingBottom: '100px',
  },
  container: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  overline: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.15em',
    color: 'var(--text-secondary)',
  },
  title: {
    fontSize: '44px',
    fontFamily: 'var(--font-serif)',
    color: 'var(--text-primary)',
    marginTop: '10px',
    marginBottom: '16px',
  },
  desc: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
    fontWeight: '300',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
  },
  card: {
    borderRadius: '28px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: 'var(--shadow-sm)',
    transition: 'var(--transition-smooth)',
    border: '1px solid transparent',
  },
  imgWrapper: {
    width: '100%',
    height: '200px',
    borderRadius: '20px',
    overflow: 'hidden',
    marginBottom: '20px',
    boxShadow: '0 8px 24px rgba(74, 53, 37, 0.08)',
  },
  productImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  infoWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  prodName: {
    fontFamily: 'var(--font-serif)',
    fontSize: '22px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  prodDesc: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
    fontWeight: '300',
    minHeight: '40px',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '12px',
  },
  price: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  addBtn: {
    backgroundColor: 'var(--white)',
    border: '1px solid rgba(74, 53, 37, 0.1)',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-smooth)',
    cursor: 'pointer',
    ':hover': {
      backgroundColor: 'var(--text-primary)',
      transform: 'rotate(90deg)',
    }
  },
  center: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '300px',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: 'var(--white)',
    borderRadius: '24px',
    border: '1px solid rgba(74,53,37,0.08)',
    maxWidth: '500px',
    margin: '0 auto',
    color: 'var(--text-secondary)',
  },
  retryBtn: {
    marginTop: '20px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    padding: '10px 20px',
    borderRadius: '20px',
    fontSize: '13px',
  }
};

// Add standard interactive styles via raw CSS rules
const globalMenuRules = `
.menu-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-md) !important;
}
.menu-card:hover img {
  transform: scale(1.05);
}
.menu-card button:hover {
  background-color: var(--text-primary) !important;
}
.menu-card button:hover svg {
  stroke: var(--bg-primary) !important;
}
.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(74, 53, 37, 0.1);
  border-top-color: var(--text-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = globalMenuRules;
  document.head.appendChild(styleEl);
}
