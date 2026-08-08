import React from 'react';
import { Heart } from 'lucide-react';

const InstagramIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

export const Footer = () => {
  const handleNavClick = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.topRow}>
          {/* Logo */}
          <div style={styles.logo} onClick={() => handleNavClick('#hero')}>
            Lattea
          </div>

          {/* Links */}
          <ul style={styles.links}>
            <li style={styles.linkItem} onClick={() => handleNavClick('#hero')}>Home</li>
            <li style={styles.linkItem} onClick={() => handleNavClick('#menu')}>Menu</li>
            <li style={styles.linkItem} onClick={() => handleNavClick('#about')}>About</li>
            <li style={styles.linkItem} onClick={() => handleNavClick('#featured')}>Featured</li>
            <li style={styles.linkItem} onClick={() => handleNavClick('#contact')}>Contact</li>
          </ul>

          {/* Socials */}
          <div style={styles.socials}>
            <a href="#" aria-label="Instagram" style={styles.socialLink}>
              <InstagramIcon size={18} />
            </a>
            <a href="#" aria-label="Facebook" style={styles.socialLink}>
              <FacebookIcon size={18} />
            </a>
            <a href="#" aria-label="Twitter" style={styles.socialLink}>
              <TwitterIcon size={18} />
            </a>
          </div>
        </div>

        <div style={styles.bottomRow}>
          <span style={styles.copyText}>
            © {new Date().getFullYear()} Lattea Cafe. All rights reserved.
          </span>
          <span style={styles.creditText}>
            Made with <Heart size={10} style={{ fill: '#E8C5C8', stroke: '#E8C5C8' }} /> for beautiful days.
          </span>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#4A3525', // Deep warm chocolate brown
    color: '#FAF7F2',
    paddingTop: '60px',
    paddingBottom: '40px',
    borderTop: '1px solid rgba(250, 247, 242, 0.05)',
  },
  container: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '24px',
    borderBottom: '1px solid rgba(250, 247, 242, 0.1)',
    paddingBottom: '30px',
  },
  logo: {
    fontFamily: 'var(--font-serif)',
    fontSize: '26px',
    fontWeight: 'bold',
    letterSpacing: '1px',
    cursor: 'pointer',
  },
  links: {
    display: 'flex',
    listStyle: 'none',
    gap: '24px',
    flexWrap: 'wrap',
  },
  linkItem: {
    cursor: 'pointer',
    fontSize: '14px',
    color: 'rgba(250, 247, 242, 0.7)',
    transition: 'var(--transition-fast)',
    ':hover': {
      color: '#FAF7F2',
    }
  },
  socials: {
    display: 'flex',
    gap: '12px',
  },
  socialLink: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(250, 247, 242, 0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-fast)',
    color: '#FAF7F2',
    ':hover': {
      backgroundColor: 'rgba(250, 247, 242, 0.15)',
      transform: 'translateY(-2px)',
    }
  },
  bottomRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  copyText: {
    fontSize: '13px',
    color: 'rgba(250, 247, 242, 0.5)',
  },
  creditText: {
    fontSize: '12px',
    color: 'rgba(250, 247, 242, 0.5)',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
};

// Add responsive rules for Footer
const responsiveRules = `
@media (max-width: 768px) {
  footer div[style*="topRow"] {
    flex-direction: column !important;
    align-items: center !important;
    text-align: center;
  }
  footer ul[style*="links"] {
    justify-content: center !important;
    gap: 16px !important;
  }
  footer div[style*="bottomRow"] {
    flex-direction: column !important;
    align-items: center !important;
    gap: 12px !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = responsiveRules;
  document.head.appendChild(styleEl);
}
