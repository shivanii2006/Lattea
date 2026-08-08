import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Featured } from './components/Featured';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { Search, X } from 'lucide-react';
import './App.css';

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Smooth scroll to the menu section when searching
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Briefly flash matching items by focusing query
    setIsSearchOpen(false);
  };

  return (
    <>
      <Navbar 
        onOpenAuth={() => setIsAuthOpen(true)} 
        onOpenSearch={() => setIsSearchOpen(true)} 
      />
      
      <Hero />
      <About />
      <Menu />
      <Featured />
      <Contact />
      <Footer />

      {/* Cart Side-Drawer */}
      <CartDrawer />

      {/* Authentication Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />

      {/* Aesthetic Search Overlay Modal */}
      {isSearchOpen && (
        <div style={styles.searchOverlay} onClick={() => setIsSearchOpen(false)}>
          <div style={styles.searchContainer} onClick={(e) => e.stopPropagation()} className="animate-fade-in">
            <button style={styles.closeBtn} onClick={() => setIsSearchOpen(false)} aria-label="Close search">
              <X size={20} />
            </button>
            <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
              <h3 style={styles.searchTitle}>What are you craving today?</h3>
              <div style={styles.inputWrapper}>
                <input 
                  type="text" 
                  placeholder="Search Matcha, Cheesecake, Strawberry..." 
                  autoFocus 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={styles.searchInput}
                />
                <button type="submit" style={styles.searchSubmit}>
                  <Search size={18} />
                </button>
              </div>
              <span style={styles.searchHelp}>Press Enter to search the menu</span>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  searchOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(74, 53, 37, 0.4)',
    backdropFilter: 'blur(4px)',
    zIndex: 1002,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  searchContainer: {
    backgroundColor: 'var(--bg-primary)',
    width: '100%',
    maxWidth: '500px',
    borderRadius: '28px',
    boxShadow: 'var(--shadow-lg)',
    padding: '40px 32px',
    position: 'relative',
    border: '1px solid rgba(74, 53, 37, 0.05)',
  },
  closeBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    padding: '6px',
    borderRadius: '50%',
    cursor: 'pointer',
    color: 'var(--text-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-fast)',
    ':hover': {
      backgroundColor: 'rgba(74, 53, 37, 0.05)',
      color: 'var(--text-primary)',
    }
  },
  searchForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    textAlign: 'center',
  },
  searchTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '22px',
    color: 'var(--text-primary)',
    fontWeight: '600',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchInput: {
    paddingRight: '50px',
    height: '50px',
    borderRadius: '25px',
    fontSize: '15px',
  },
  searchSubmit: {
    position: 'absolute',
    right: '6px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  searchHelp: {
    fontSize: '11px',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  }
};

export default App;
