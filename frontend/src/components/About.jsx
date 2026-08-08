import React from 'react';
import { Clock, ShieldCheck } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" style={styles.aboutSection}>
      <div style={styles.container}>
        {/* Short highlights row (matching the small items in the mockup below the wave) */}
        <div style={styles.highlightsRow}>
          <div style={styles.highlightCard}>
            <div style={styles.iconCircle}>
              <Clock size={20} color="var(--text-primary)" />
            </div>
            <div>
              <h3 style={styles.highlightTitle}>Open St.</h3>
              <p style={styles.highlightDesc}>Every day: 8:00 AM - 9:00 PM</p>
            </div>
          </div>

          <div style={styles.highlightCard}>
            <div style={styles.iconCircle}>
              <ShieldCheck size={20} color="var(--text-primary)" />
            </div>
            <div>
              <h3 style={styles.highlightTitle}>Nomurigans</h3>
              <p style={styles.highlightDesc}>100% Certified Organic Ingredients</p>
            </div>
          </div>
        </div>

        {/* Narrative / About Story */}
        <div style={styles.storyGrid}>
          <div style={styles.storyText}>
            <span style={styles.overline}>OUR STORY</span>
            <h2 style={styles.sectionTitle}>Crafting Moments of Pure Bliss</h2>
            <p style={styles.bodyText}>
              At Lattea, we believe a cup of tea or coffee is more than just a drink — it's an experience. 
              Nestled in a cozy corner, we combine premium, organic ceremonial-grade matchas, rich single-origin chocolates, 
              and fresh fruits to create visual and sensory masterpieces.
            </p>
            <p style={styles.bodyText}>
              Our ingredients are ethically sourced, our milks are meticulously frothed, and our pastries are baked 
              fresh daily to bring a touch of elegance and warmth to your everyday routine.
            </p>
          </div>
          <div style={styles.visualColumn}>
            {/* Visual floral/aesthetic frame or quote placeholder */}
            <div style={styles.aestheticFrame}>
              <span style={styles.cursiveQuote}>“Where beauty meets flavor”</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  aboutSection: {
    backgroundColor: 'var(--bg-primary)',
    paddingTop: '60px',
    paddingBottom: '80px',
  },
  container: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  highlightsRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '60px',
    marginBottom: '80px',
    flexWrap: 'wrap',
    borderBottom: '1px solid rgba(74, 53, 37, 0.06)',
    paddingBottom: '40px',
  },
  highlightCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    minWidth: '240px',
  },
  iconCircle: {
    width: '46px',
    height: '46px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightTitle: {
    fontFamily: 'var(--font-serif)',
    fontSize: '18px',
    fontWeight: '600',
    color: 'var(--text-primary)',
    marginBottom: '2px',
  },
  highlightDesc: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  storyGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '60px',
    alignItems: 'center',
  },
  storyText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  overline: {
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.15em',
    color: 'var(--text-secondary)',
  },
  sectionTitle: {
    fontSize: '44px',
    fontFamily: 'var(--font-serif)',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  bodyText: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.75',
    fontWeight: '300',
  },
  visualColumn: {
    display: 'flex',
    justifyContent: 'center',
  },
  aestheticFrame: {
    width: '100%',
    maxWidth: '380px',
    height: '240px',
    borderRadius: '30px',
    background: 'linear-gradient(135deg, var(--accent-pink), var(--accent-lavender))',
    border: '1px solid var(--accent-pink-dark)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-sm)',
    padding: '24px',
    textAlign: 'center',
  },
  cursiveQuote: {
    fontFamily: 'var(--font-serif)',
    fontSize: '28px',
    fontStyle: 'italic',
    color: 'var(--text-primary)',
    opacity: 0.85,
  },
};

// Add responsive rules for About Story Section
const responsiveRules = `
@media (max-width: 768px) {
  #about div[style*="highlightsRow"] {
    gap: 30px !important;
    margin-bottom: 40px !important;
  }
  #about div[style*="storyGrid"] {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
  #about h2[style*="sectionTitle"] {
    font-size: 32px !important;
  }
  #about div[style*="aestheticFrame"] {
    height: 180px !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = responsiveRules;
  document.head.appendChild(styleEl);
}
