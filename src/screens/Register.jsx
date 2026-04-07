import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Camera, Image as ImageIcon, ShieldCheck, UserCircle2 } from 'lucide-react';
import { 
  signInWithPopup, 
  signInWithPhoneNumber, 
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { auth, googleProvider, setupRecaptcha } from '../firebase';

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });

  const [codeSent, setCodeSent] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Setup recaptcha for the get-code button
    setupRecaptcha('recaptcha-container');
  }, [step]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const getStrength = (pw) => {
    if (pw.length === 0) return 0;
    if (pw.length < 5) return 33;
    if (pw.length < 8) return 66;
    return 100;
  };

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/success');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSendMobileCode = async () => {
    setError(null);
    if (!formData.mobile) {
      setError("Please enter a mobile number first (e.g. +1... )");
      return;
    }
    try {
      const appVerifier = window.recaptchaVerifier;
      const confResult = await signInWithPhoneNumber(auth, formData.mobile, appVerifier);
      setConfirmationResult(confResult);
      setCodeSent(true);
    } catch (err) {
      setError("Error: " + err.message);
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.render().then((widgetId) => {
          grecaptcha.reset(widgetId);
        });
      }
    }
  };

  const verifyMobileCode = async () => {
    setError(null);
    try {
      if (confirmationResult && verificationCode) {
        await confirmationResult.confirm(verificationCode);
        setIsPhoneVerified(true);
        setCodeSent(false);
        setError(null);
      }
    } catch (err) {
      setError("Invalid OTP code.");
    }
  };

  const nextStep = (e) => {
    e.preventDefault();
    setError(null);

    // If on Step 1, ensure they either have a verified phone OR an email provided to create an account
    if (step === 1) {
      if (!formData.email && !isPhoneVerified) {
        setError("Please provide an email or verify your mobile number.");
        return;
      }
    }

    // Step 2 validations
    if (step === 2) {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match!");
        return;
      }
    }

    setStep(step + 1);
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // If user hasn't successfully signed in via Phone, create Email/Password account
      let currentUser = auth.currentUser;
      
      if (!currentUser && formData.email) {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        currentUser = userCredential.user;
      }

      // Update their profile name if a user exists
      if (currentUser) {
        await updateProfile(currentUser, { displayName: formData.fullName });
      }

      navigate('/success');
    } catch (err) {
      setError("Failed to create account: " + err.message);
    }
  };

  return (
    <div className="page-container fade-in">
      <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '20px' }}>
        <h1 className="brand-title" style={{ fontSize: '2rem' }}>Quicki<span className="brand-title-e-cut">e</span></h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ width: '40px', height: '4px', borderRadius: '2px', backgroundColor: i <= step ? 'var(--accent-orange)' : 'var(--glass-bg-hover)', transition: 'all 0.3s ease' }} />
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '30px' }}>
        
        {/* Error Display */}
        {error && <div style={{ color: '#f44336', marginBottom: '15px', fontSize: '0.85rem', textAlign: 'center' }}>{error}</div>}

        {step === 1 && (
          <form className="fade-in" onSubmit={nextStep}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <UserCircle2 size={24} color="var(--accent-cyan)" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Identity</h2>
            </div>

            <button type="button" onClick={handleGoogleSignIn} className="secondary-button" style={{ width: '100%', marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24">
                 <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                 <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                 <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                 <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>

            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="input-field" placeholder="John Doe" required />
            </div>

            <div className="input-group">
              <label className="input-label">Email Address (Optional if using Mobile)</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="pilot@quickie.app" />
            </div>

            <div className="input-group">
              <label className="input-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                Mobile Number
                {!isPhoneVerified && !codeSent && (
                  <button type="button" id="get-code-btn" onClick={handleSendMobileCode} style={{ background: 'transparent', border: 'none', color: 'var(--accent-cyan)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    Get Code
                  </button>
                )}
                {isPhoneVerified && <span style={{ color: '#4CAF50', fontSize: '0.8rem' }}>Verified ✓</span>}
              </label>
              <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} disabled={isPhoneVerified} className="input-field" placeholder="+1 234 567 8900" />
            </div>

            {codeSent && !isPhoneVerified && (
               <div className="input-group fade-in" style={{ display: 'flex', gap: '10px' }}>
                 <input type="text" className="input-field" placeholder="6-digit code" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} />
                 <button type="button" onClick={verifyMobileCode} className="cta-button" style={{ padding: '0 20px', width: 'auto' }}>Verify</button>
               </div>
            )}

            <button type="submit" className="cta-button" style={{ marginTop: '20px' }}>
              Continue
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="fade-in" onSubmit={nextStep}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <ShieldCheck size={24} color="var(--accent-cyan)" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Security</h2>
            </div>
            
            {isPhoneVerified && !formData.email && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.9rem' }}>
                You authenticated securely via Phone Number. Password setup is optional but recommended.
              </p>
            )}

            <div className="input-group">
              <label className="input-label">Set Password</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" placeholder="••••••••" required={!!formData.email} />
              
              <div style={{ height: '4px', background: 'var(--glass-bg-hover)', marginTop: '8px', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${getStrength(formData.password)}%`, background: getStrength(formData.password) === 100 ? '#00f2ff' : getStrength(formData.password) > 33 ? '#ffeb3b' : '#ff5722', transition: 'all 0.3s' }} />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Confirm Password</label>
              <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="input-field" placeholder="••••••••" required={!!formData.email} />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
              <button type="button" onClick={() => setStep(1)} className="secondary-button" style={{ flex: 1 }}>Back</button>
              <button type="submit" className="cta-button" style={{ flex: 2, padding: '12px' }}>
                Continue
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form className="fade-in" onSubmit={handleFinalSubmit}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <Camera size={24} color="var(--accent-cyan)" />
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Profile</h2>
            </div>
            
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '60px', background: 'rgba(255, 255, 255, 0.05)', border: '2px dashed var(--accent-cyan)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UserCircle2 size={48} color="var(--text-secondary)" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button type="button" className="secondary-button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <Camera size={18} /> Capture from Camera
                </button>
                <button type="button" className="secondary-button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <ImageIcon size={18} /> Browse Gallery
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '30px' }}>
              <button type="button" onClick={() => setStep(2)} className="secondary-button" style={{ flex: 1 }}>Back</button>
              <button type="submit" className="cta-button" style={{ flex: 2, padding: '12px' }}>
                Final Submit
              </button>
            </div>
          </form>
        )}

        {step === 1 && (
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Already a pilot? <Link to="/login" style={{ color: 'var(--accent-orange)', textDecoration: 'none', fontWeight: '600' }}>Login Here</Link>
            </p>
          </div>
        )}
      </div>

      <div id="recaptcha-container"></div>
    </div>
  );
}
