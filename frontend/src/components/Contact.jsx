import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate contact form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" style={styles.contactSection}>
      <div style={styles.container}>
        <div style={styles.contentGrid}>
          {/* Left: Contact Info & Form */}
          <div style={styles.formColumn}>
            <span style={styles.overline}>GET IN TOUCH</span>
            <h2 style={styles.title}>We'd Love to Hear From You</h2>
            <p style={styles.desc}>
              Have questions, feedback, or just want to say hi? Drop us a message below and we’ll get back to you soon.
            </p>

            {submitted ? (
              <div style={styles.successMessage}>
                <p>Thank you! Your message has been sent successfully. ✨</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.inputGroup}>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <input 
                    type="email" 
                    placeholder="Your Email Address" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div style={styles.inputGroup}>
                  <textarea 
                    placeholder="Write your message here..." 
                    rows="4" 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>
                <button type="submit" style={styles.sendBtn}>
                  SEND MESSAGE <Send size={14} />
                </button>
              </form>
            )}
          </div>

          {/* Right: Location & Details */}
          <div style={styles.infoColumn}>
            <div style={styles.infoBlock}>
              <h3 style={styles.infoSub}>Our Location</h3>
              <div style={styles.infoRow}>
                <MapPin size={18} color="var(--text-primary)" style={{ flexShrink: 0 }} />
                <span>123 Matcha Boulevard, Vesu, Surat, Gujarat 395007</span>
              </div>
            </div>

            <div style={styles.infoBlock}>
              <h3 style={styles.infoSub}>Contact Directly</h3>
              <div style={styles.infoRow}>
                <Phone size={18} color="var(--text-primary)" />
                <span>(555) 123-4567</span>
              </div>
              <div style={styles.infoRow}>
                <Mail size={18} color="var(--text-primary)" />
                <span>hello@latteacafe.com</span>
              </div>
            </div>

            {/* Aesthetic Map Placeholder */}
            <div style={styles.mapPlaceholder}>
              <div style={styles.mapPinPulse}>
                <MapPin size={24} color="#E8C5C8" />
              </div>
              <span style={styles.mapText}>Map Location Pin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  contactSection: {
    backgroundColor: 'var(--bg-secondary)',
    paddingTop: '80px',
    paddingBottom: '80px',
  },
  container: {
    width: '90%',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 1fr',
    gap: '60px',
    alignItems: 'start',
  },
  formColumn: {
    display: 'flex',
    flexDirection: 'column',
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
  desc: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
    fontWeight: '300',
    marginBottom: '16px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    width: '100%',
  },
  sendBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    padding: '12px 28px',
    borderRadius: '30px',
    fontSize: '13px',
    fontWeight: '500',
    alignSelf: 'flex-start',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  successMessage: {
    backgroundColor: 'var(--accent-pink)',
    border: '1px solid var(--accent-pink-dark)',
    padding: '20px',
    borderRadius: '16px',
    textAlign: 'center',
    color: 'var(--text-primary)',
    fontSize: '14px',
    fontWeight: '500',
  },
  infoColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
    backgroundColor: 'var(--white)',
    padding: '40px',
    borderRadius: '28px',
    boxShadow: 'var(--shadow-sm)',
  },
  infoBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  infoSub: {
    fontFamily: 'var(--font-serif)',
    fontSize: '20px',
    color: 'var(--text-primary)',
    fontWeight: '600',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    color: 'var(--text-secondary)',
  },
  mapPlaceholder: {
    height: '180px',
    borderRadius: '20px',
    backgroundColor: '#F3EFE9',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px dashed rgba(74, 53, 37, 0.15)',
    gap: '12px',
    position: 'relative',
    overflow: 'hidden',
  },
  mapPinPulse: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: 'rgba(232, 197, 200, 0.2)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'pulse 2s infinite',
  },
  mapText: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
  },
};

// Add CSS keyframe for pulsing pin animation
const responsiveRules = `
@keyframes pulse {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(232, 197, 200, 0.4); }
  70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(232, 197, 200, 0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(232, 197, 200, 0); }
}
@media (max-width: 768px) {
  #contact div[style*="contentGrid"] {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
  #contact h2[style*="title"] {
    font-size: 32px !important;
  }
  #contact div[style*="infoColumn"] {
    padding: 24px !important;
  }
}
`;
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = responsiveRules;
  document.head.appendChild(styleEl);
}
