import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthModal = ({ isOpen, onClose }) => {
  const { login, register } = useAuth();
  
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password);
      }
      onClose();
      // Reset form
      setFormData({ username: '', email: '', password: '' });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div style={styles.overlay} onClick={handleOverlayClick}>
      <div style={styles.modal} className="animate-fade-in">
        
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>
            {mode === 'login' ? 'Welcome Back' : 'Join Lattea'}
          </h2>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {error && <div style={styles.errorAlert}>{error}</div>}

          {mode === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>Username</label>
              <div style={styles.inputContainer}>
                <User size={16} style={styles.inputIcon} />
                <input 
                  type="text" 
                  placeholder="Your username" 
                  required
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  style={styles.input}
                />
              </div>
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputContainer}>
              <Mail size={16} style={styles.inputIcon} />
              <input 
                type="email" 
                placeholder="yourname@email.com" 
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputContainer}>
              <Lock size={16} style={styles.inputIcon} />
              <input 
                type={showPassword ? 'text' : 'password'} 
                placeholder="••••••••" 
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                style={styles.input}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeBtn}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Processing...' : mode === 'login' ? 'SIGN IN' : 'SIGN UP'}
          </button>
        </form>

        {/* Footer Toggle */}
        <div style={styles.footer}>
          {mode === 'login' ? (
            <p style={styles.toggleText}>
              Don't have an account?{' '}
              <button style={styles.toggleBtn} onClick={() => { setMode('register'); setError(null); }}>
                Sign Up
              </button>
            </p>
          ) : (
            <p style={styles.toggleText}>
              Already have an account?{' '}
              <button style={styles.toggleBtn} onClick={() => { setMode('login'); setError(null); }}>
                Sign In
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(74, 53, 37, 0.4)',
    backdropFilter: 'blur(4px)',
    zIndex: 1001,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  modal: {
    backgroundColor: 'var(--bg-primary)',
    width: '100%',
    maxWidth: '400px',
    borderRadius: '28px',
    boxShadow: 'var(--shadow-lg)',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    border: '1px solid rgba(74, 53, 37, 0.05)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: '24px',
    color: 'var(--text-primary)',
    fontWeight: '600',
  },
  closeBtn: {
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
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  errorAlert: {
    backgroundColor: '#FDF2F2',
    border: '1px solid #FBD5D5',
    color: '#9B1C1C',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '13px',
    fontWeight: '500',
    textAlign: 'center',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '12px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.02em',
  },
  inputContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '16px',
    color: 'var(--text-secondary)',
    pointerEvents: 'none',
  },
  input: {
    paddingLeft: '44px',
    paddingRight: '44px',
    height: '46px',
  },
  eyeBtn: {
    position: 'absolute',
    right: '16px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtn: {
    backgroundColor: 'var(--text-primary)',
    color: 'var(--bg-primary)',
    height: '46px',
    borderRadius: '23px',
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.05em',
    marginTop: '8px',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  footer: {
    marginTop: '24px',
    textAlign: 'center',
  },
  toggleText: {
    fontSize: '13px',
    color: 'var(--text-secondary)',
  },
  toggleBtn: {
    color: 'var(--text-primary)',
    fontWeight: '600',
    cursor: 'pointer',
    borderBottom: '1px solid var(--text-primary)',
    borderRadius: 0,
    padding: 0,
  }
};
export default AuthModal;
