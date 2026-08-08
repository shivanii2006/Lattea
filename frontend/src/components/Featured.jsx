import React from 'react';
import { ArrowRight } from 'lucide-react';
import { WavyDivider } from './WavyDivider';

export const Featured = () => {
  const handleScrollToMenu = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="featured" style={styles.featuredSection}>
      <div style={styles.container}>
        {/* Left Side: Product Picture */}
        <div style={styles.imageColumn}>
          <div style={styles.imageFrame} className="animate-float">
            <img 
              src="/images/featured_latte.jpg" 
              alt="Lattea Signature Coffee" 
              style={styles.featuredImg}
            />
          </div>
        </div>

        {/* Right Side: Product Details */}
        <div style={styles.textColumn}>
          <span style={styles.overline}>SIGNATURE SELECTION</span>
          <h2 style={styles.title}>Lattea Creamy Latte</h2>
          
          <div style={styles.descriptionBlock}>
            <p style={styles.bodyText}>
              Indulge in our classic house-favorite. We extract double shots of organic Arabica espresso, 
              slow-roasted to bring out rich caramel and dark chocolate undertones, then combine it with 
              perfectly aerated hot milk for a silky, velvet finish.
            </p>
            <p style={styles.bodyText}>
              Served in our custom ceramic pink cups on a matching saucer, and garnished with fresh hand-picked berries. 
              It’s a gentle, warm hug in a cup.
            </p>
          </div>

          <button style={styles.featuredBtn} onClick={handleScrollToMenu}>
            ORDER NOW <ArrowRight size={16} />
          </button>
        </div>
      </div>
      
      {/* Wave transition back to Cream */}
      <WavyDivider fill="var(--bg-primary)" type="bottom" />
    </section>
  );
};

const styles = {
  featuredSection: {
    backgroundColor: 'var(--bg-primary)',
    paddingTop: '100px',
    paddingBottom: '140px',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1fr 1.2fr',
    alignItems: 'center',
    gap: '60px',
  },
  imageColumn: {
    display: 'flex',
    justifyContent: 'center',
  },
  imageFrame: {
    width: '100%',
    maxWidth: '420px',
    borderRadius: '35px',
    overflow: 'hidden',
    boxShadow: '0 20px 45px rgba(74, 53, 37, 0.12)',
    border: '4px solid var(--white)',
    backgroundColor: 'var(--white)',
  },
  featuredImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '16px',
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
    marginBottom: '8px',
  },
  descriptionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '20px',
  },
  bodyText: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.75',
    fontWeight: '300',
  },
  featuredBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    padding: '12px 28px',
    borderRadius: '30px',
    fontSize: '13px',
    fontWeight: '500',
    letterSpacing: '0.05em',
    transition: 'var(--transition-smooth)',
    cursor: 'pointer',
    border: '1px solid transparent',
  },
};

// Add responsive rules for Featured Section
const responsiveRules = `
@media (max-width: 768px) {
  #featured div[style*="container"] {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
  #featured div[style*="textColumn"] {
    align-items: center !important;
    text-align: center;
  }
  #featured h2[style*="title"] {
    font-size: 32px !important;
  }
  #featured div[style*="imageFrame"] {
    max-width: 320px !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = responsiveRules;
  document.head.appendChild(styleEl);
}
export default Featured;
