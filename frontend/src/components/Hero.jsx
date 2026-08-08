import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { WavyDivider } from './WavyDivider';

export const Hero = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Cap the progress value to prevent infinite calculations
      const progress = Math.min(scrollY / 1000, 1.5);
      setScrollProgress(progress);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    handleResize(); // Initial call
    
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Calculate scroll transformations for the cup
  const getLatteStyle = () => {
    const rotation = scrollProgress * 180; // 0 to 180 degrees
    const scale = 1 - (scrollProgress * 0.18); // slight scaling down
    
    // Desktop orbital translation path (curving left and down)
    // Mobile is a simplified vertical/scale orbit to stay in viewport
    let translateX = 0;
    let translateY = scrollProgress * 250; // moves downwards
    
    if (!isMobile) {
      // Create a nice curve: goes left and slightly orbits back
      translateX = -scrollProgress * 280; 
      translateY = scrollProgress * 380;
    } else {
      translateX = -scrollProgress * 40; 
      translateY = scrollProgress * 150;
    }

    return {
      transform: `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotation}deg) scale(${scale})`,
      transition: 'transform 0.1s cubic-bezier(0.1, 0.8, 0.3, 1)',
      willChange: 'transform',
      filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.15))',
    };
  };

  const handleExploreClick = () => {
    const menuSection = document.querySelector('#menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="hero" style={styles.heroSection}>
      <div style={styles.heroContainer}>
        {/* Left: Headline & CTA */}
        <div style={styles.textContainer} className="animate-fade-in">
          <h1 style={styles.title}>
            Sweet Moments<br />Start Here.
          </h1>
          <p style={styles.subtitle}>
            The exquisite aroma of freshly roasted beans and delicate, authentic matchas. 
            Find your cozy escape and treat yourself to our handcrafted treats.
          </p>
          <button style={styles.ctaBtn} onClick={handleExploreClick}>
            EXPLORE MORE <ChevronRight size={16} />
          </button>
        </div>

        {/* Right: Floating / Rotating Latte */}
        <div style={styles.imageContainer}>
          <div style={getLatteStyle()} style={{...styles.latteWrapper, ...getLatteStyle()}}>
            <img 
              src="/images/hero_latte.jpg" 
              alt="Artisanal Latte Cup" 
              style={styles.latteImage}
            />
          </div>
        </div>
      </div>

      {/* Decorative Wavy Border transitioning from Cocoa Brown back to Cream */}
      <WavyDivider fill="var(--bg-primary)" type="bottom" />
    </header>
  );
};

const styles = {
  heroSection: {
    backgroundColor: '#7C6554', // Beautiful warm brown/mauve base
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    paddingTop: '80px',
    paddingBottom: '80px',
    position: 'relative',
    color: '#FAF7F2',
    overflow: 'hidden',
  },
  heroContainer: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    alignItems: 'center',
    gap: '40px',
    zIndex: 2,
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    maxWidth: '550px',
  },
  title: {
    fontSize: '64px',
    fontWeight: '300',
    lineHeight: '1.15',
    color: '#FAF7F2',
    marginBottom: '24px',
    fontFamily: 'var(--font-serif)',
  },
  subtitle: {
    fontSize: '16px',
    color: 'rgba(250, 247, 242, 0.8)',
    lineHeight: '1.65',
    marginBottom: '36px',
    fontWeight: '300',
    letterSpacing: '0.01em',
  },
  ctaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'transparent',
    color: '#FAF7F2',
    padding: '12px 28px',
    borderRadius: '30px',
    border: '1px solid rgba(250, 247, 242, 0.4)',
    fontSize: '13px',
    fontWeight: '500',
    letterSpacing: '0.1em',
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    ':hover': {
      backgroundColor: '#FAF7F2',
      color: '#4A3525',
      borderColor: '#FAF7F2',
      transform: 'translateY(-2px)',
    }
  },
  imageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    height: '450px',
    width: '100%',
  },
  latteWrapper: {
    width: '380px',
    height: '380px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  latteImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
};

// Add raw CSS for hover and media queries
const styleRules = `
#hero h1 {
  animation: fadeIn 1s ease-out;
}
#hero button:hover {
  background-color: #FAF7F2 !important;
  color: #4A3525 !important;
  border-color: #FAF7F2 !important;
}
@media (max-width: 992px) {
  #hero div[style*="heroContainer"] {
    grid-template-columns: 1fr !important;
    text-align: center;
    padding-top: 40px;
  }
  #hero div[style*="textContainer"] {
    align-items: center;
    max-width: 100% !important;
    margin: 0 auto;
  }
  #hero h1 {
    font-size: 48px !important;
  }
  #hero div[style*="imageContainer"] {
    height: 300px !important;
    margin-top: 20px;
  }
  #hero div[style*="latteWrapper"] {
    width: 250px !important;
    height: 250px !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = styleRules;
  document.head.appendChild(styleEl);
}
