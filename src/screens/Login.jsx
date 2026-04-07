import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithPopup, signInWithPhoneNumber, signInWithEmailAndPassword } from 'firebase/auth';
import { auth, googleProvider, setupRecaptcha } from '../firebase';

export default function Login() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [error, setError] = useState(null);

  // Check if identifier is phone number (rough regex)
  const isPhone = (val) => /^\+?[0-9\s-]+$/.test(val);

  useEffect(() => {
    // We setup Recaptcha on component mount
    setupRecaptcha('recaptcha-container');
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/success');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError(null);
    if (!identifier) {
      setError("Please enter mobile number.");
      return;
    }
    
    // Check if phone or email
    if (isPhone(identifier)) {
      try {
        const appVerifier = window.recaptchaVerifier;
        const confResult = await signInWithPhoneNumber(auth, identifier, appVerifier);
        setConfirmationResult(confResult);
        setCodeSent(true);
      } catch (err) {
        setError("Error sending SMS: " + err.message);
        // Reset verifier if there's an error so user can try again
        if (window.recaptchaVerifier) {
          window.recaptchaVerifier.render().then((widgetId) => {
            grecaptcha.reset(widgetId);
          });
        }
      }
    } else {
      setError("SMS verification is only for Mobile. Use email/password to login below.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    
    try {
      if (codeSent && confirmationResult) {
        // Verify OTP code
        await confirmationResult.confirm(verificationCode);
        navigate('/success');
      } else {
        // Standard Email & Password Login
        if (isPhone(identifier)) {
           setError("Please verify phone with the code.");
           return;
        }
        await signInWithEmailAndPassword(auth, identifier, password);
        navigate('/success');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page-container fade-in">
      <div style={{ textAlign: 'center', marginTop: '40px', marginBottom: '30px' }}>
        <h1 className="brand-title">Quicki<span className="brand-title-e-cut">e</span></h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '10px' }}>Anti-Gravity Propulsion Interface</p>
      </div>

      <div className="glass-panel" style={{ padding: '30px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '1.5rem', fontWeight: '600' }}>Login</h2>
        
        {error && <div style={{ color: '#f44336', marginBottom: '20px', fontSize: '0.85rem' }}>{error}</div>}

        <button 
          onClick={handleGoogleSignIn}
          className="secondary-button" 
          style={{ width: '100%', marginBottom: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', height: '1px' }} />
          <span style={{ padding: '0 10px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>OR</span>
          <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', height: '1px' }} />
        </div>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label className="input-label">Mobile Number or Email</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="+1 234 567 8900 or email" 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required 
            />
          </div>

          {!codeSent && isPhone(identifier) && (
            <button 
              type="button" 
              id="send-code-btn"
              onClick={handleSendCode} 
              className="secondary-button" 
              style={{ width: '100%', marginBottom: '20px' }}>
              Send Mobile Verification Code
            </button>
          )}

          {codeSent && isPhone(identifier) && (
            <div className="input-group fade-in">
              <label className="input-label glow-text-cyan" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Verification Code</span>
                <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>Sent securely</span>
              </label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="6-digit code" 
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required 
              />
            </div>
          )}

          {(!isPhone(identifier) || !identifier) && (
            <div className="input-group">
              <label className="input-label">Password (For Email login)</label>
              <input 
                type="password" 
                className="input-field" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={!isPhone(identifier) && identifier.length > 0} 
              />
            </div>
          )}

          <button type="submit" className="cta-button" style={{ marginTop: '20px' }}>
            Login
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            New pilot? <Link to="/register" style={{ color: 'var(--accent-orange)', textDecoration: 'none', fontWeight: '600' }}>Register Here</Link>
          </p>
        </div>
      </div>
      
      {/* Invisible Recaptcha container target */}
      <div id="recaptcha-container"></div>
    </div>
  );
}
