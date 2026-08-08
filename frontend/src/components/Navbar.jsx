import React, { useState } from 'react';
import { ShoppingBag, User, Search, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar = ({ onOpenAuth, onOpenSearch }) => {
  const { cartCount, setIsCartOpen } = useCart();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (selector) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={styles.navContainer}>
      <div style={styles.navContent}>
        {/* Logo */}
        <div style={styles.logo} onClick={() => handleNavClick('#hero')}>
          Lattea
        </div>

        {/* Desktop Navigation Links */}
        <ul style={styles.navLinks}>
          <li style={styles.navItem} onClick={() => handleNavClick('#hero')}>Home</li>
          <li style={styles.navItem} onClick={() => handleNavClick('#menu')}>Menu</li>
          <li style={styles.navItem} onClick={() => handleNavClick('#about')}>About</li>
          <li style={styles.navItem} onClick={() => handleNavClick('#featured')}>Featured</li>
          <li style={styles.navItem} onClick={() => handleNavClick('#contact')}>Contact</li>
        </ul>

        {/* Action Icons */}
        <div style={styles.actions}>
          <button style={styles.iconBtn} onClick={onOpenSearch} aria-label="Search">
            <Search size={20} color="var(--text-primary)" />
          </button>
          
          <div style={styles.authWrapper}>
            {user ? (
              <div style={styles.userInfo}>
                <span style={styles.username}>Hi, {user.username}</span>
                <button style={styles.iconBtn} onClick={logout} title="Sign Out">
                  <LogOut size={20} color="var(--text-primary)" />
                </button>
              </div>
            ) : (
              <button style={styles.iconBtn} onClick={onOpenAuth} aria-label="Profile">
                <User size={20} color="var(--text-primary)" />
              </button>
            )}
          </div>

          <button 
            style={styles.cartBtn} 
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={20} color="var(--bg-primary)" />
            {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            style={styles.mobileToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X size={24} color="var(--text-primary)" />
            ) : (
              <Menu size={24} color="var(--text-primary)" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Links */}
      {mobileMenuOpen && (
        <div style={styles.mobileMenu}>
          <ul style={styles.mobileLinks}>
            <li style={styles.mobileNavItem} onClick={() => handleNavClick('#hero')}>Home</li>
            <li style={styles.mobileNavItem} onClick={() => handleNavClick('#menu')}>Menu</li>
            <li style={styles.mobileNavItem} onClick={() => handleNavClick('#about')}>About</li>
            <li style={styles.mobileNavItem} onClick={() => handleNavClick('#featured')}>Featured</li>
            <li style={styles.mobileNavItem} onClick={() => handleNavClick('#contact')}>Contact</li>
          </ul>
        </div>
      )}
    </nav>
  );
};

const styles = {
  navContainer: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '80px',
    backgroundColor: 'rgba(250, 247, 242, 0.85)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(74, 53, 37, 0.05)',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    transition: 'var(--transition-smooth)',
  },
  navContent: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontFamily: 'var(--font-serif)',
    fontSize: '28px',
    fontWeight: 'bold',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    letterSpacing: '1px',
  },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    gap: '32px',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  navItem: {
    cursor: 'pointer',
    fontSize: '15px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    transition: 'var(--transition-fast)',
    letterSpacing: '0.02em',
    position: 'relative',
    padding: '4px 0',
    ':hover': {
      color: 'var(--text-primary)',
    }
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  iconBtn: {
    padding: '8px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-fast)',
    ':hover': {
      backgroundColor: 'rgba(74, 53, 37, 0.05)',
    }
  },
  authWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  username: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text-secondary)',
    maxWidth: '100px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  cartBtn: {
    backgroundColor: 'var(--text-primary)',
    padding: '10px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    transition: 'var(--transition-smooth)',
    ':hover': {
      transform: 'scale(1.05)',
    }
  },
  cartBadge: {
    position: 'absolute',
    top: '-4px',
    right: '-4px',
    backgroundColor: 'var(--accent-pink-dark)',
    color: 'var(--text-primary)',
    fontSize: '10px',
    fontWeight: 'bold',
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '2px solid var(--bg-primary)',
  },
  mobileToggle: {
    display: 'none',
    padding: '8px',
  },
  mobileMenu: {
    position: 'absolute',
    top: '80px',
    left: 0,
    width: '100%',
    backgroundColor: 'var(--bg-primary)',
    borderBottom: '1px solid rgba(74, 53, 37, 0.08)',
    padding: '24px 0',
    zIndex: 998,
    boxShadow: 'var(--shadow-md)',
  },
  mobileLinks: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
    listStyle: 'none',
  },
  mobileNavItem: {
    fontSize: '18px',
    fontFamily: 'var(--font-serif)',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    transition: 'var(--transition-fast)',
  },
  /* Media query logic simulated by inline CSS or standard CSS. Let's make sure it handles responsiveness */
};

// Add responsive styles to stylesheet
const responsiveStyles = `
@media (max-width: 768px) {
  ul[style*="navLinks"] {
    display: none !important;
  }
  button[style*="mobileToggle"] {
    display: flex !important;
  }
  span[style*="username"] {
    display: none !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = responsiveStyles;
  document.head.appendChild(styleEl);
}
