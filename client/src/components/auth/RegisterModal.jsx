import { useState, useEffect, useRef } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useUiStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import { authService } from '../../services/authService';
import toast from 'react-hot-toast';

const TOAST_STYLE = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const RegisterModal = () => {
  const { registerModalOpen, closeRegisterModal, openLoginModal } = useUiStore();
  const { register, verifyEmail, googleLogin, isLoading } = useAuthStore();

  const [step, setStep] = useState('form'); // 'form' | 'otp'
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [pendingEmail, setPendingEmail] = useState('');
  const [emailSent, setEmailSent] = useState(true);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (registerModalOpen) {
      setStep('form');
      setForm({ name: '', email: '', password: '', phone: '' });
      setOtpDigits(['', '', '', '', '', '']);
      setError('');
      setPendingEmail('');
      setEmailSent(true);
      setCountdown(0);
    }
  }, [registerModalOpen]);

  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    const result = await register(form);
    if (result.success) {
      if (result.requiresVerification) {
        setPendingEmail(result.email || form.email);
        setEmailSent(result.emailSent !== false);
        // Pre-fill OTP boxes if email failed and server returned devOtp
        if (result.devOtp) {
          setOtpDigits(result.devOtp.split(''));
        }
        setStep('otp');
        setCountdown(60);
      } else {
        closeRegisterModal();
      }
    } else {
      setError(result.message);
    }
  };

  const handleOtpChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otpDigits];
    next[idx] = val;
    setOtpDigits(next);
    if (val && idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted.length === 6) {
      setOtpDigits(pasted.split(''));
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    const otp = otpDigits.join('');
    if (otp.length < 6) { setError('Please enter the complete 6-digit OTP'); return; }
    const result = await verifyEmail(pendingEmail, otp);
    if (result.success) {
      closeRegisterModal();
    } else {
      setError(result.message);
      setOtpDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending) return;
    setResending(true);
    setError('');
    try {
      await authService.resendOtp(pendingEmail);
      toast.success('New OTP sent to your email', TOAST_STYLE);
      setCountdown(60);
      setOtpDigits(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } catch {
      toast.error('Failed to resend OTP. Please try again.');
    } finally {
      setResending(false);
    }
  };

  const setField = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <Modal isOpen={registerModalOpen} onClose={closeRegisterModal}
      title={step === 'otp' ? 'Verify Your Email' : 'Create Account'}>

      {step === 'form' && (
        <>
          <p className="font-jost text-stone text-xs mb-5 -mt-2">
            Join the SIRISKIN ritual and earn rewards from day one
          </p>

          {/* Google Sign-In */}
          <div className="mb-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone/50">Continue with</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>
            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={(cred) => { googleLogin(cred.credential).then(r => { if (r.success) closeRegisterModal(); }); }}
                onError={() => toast.error('Google sign-in failed')}
                theme="filled_black"
                shape="rectangular"
                text="signup_with"
                width="320"
              />
            </div>
            <div className="flex items-center gap-3 mt-4">
              <div className="flex-1 h-px bg-white/10" />
              <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone/50">or with email</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>
          </div>

          {error && <p className="font-jost text-red-400 text-xs mb-4 bg-red-400/5 border border-red-400/20 px-3 py-2">{error}</p>}

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {[
              { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
              { key: 'phone', label: 'Phone (optional)', type: 'tel', placeholder: '98765 43210' },
              { key: 'password', label: 'Password', type: 'password', placeholder: '6+ characters' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone mb-1.5 block">{label}</label>
                <input type={type} required={key !== 'phone'} value={form[key]} onChange={setField(key)}
                  className="input-luxury w-full" placeholder={placeholder} />
              </div>
            ))}
            <p className="font-jost text-[10px] text-stone/60 leading-relaxed">
              By creating an account, you agree to our Privacy Policy and Terms of Service.
            </p>
            <Button type="submit" variant="gold" className="w-full" loading={isLoading}>
              CREATE ACCOUNT
            </Button>
          </form>

          <div className="mt-4 text-center">
            <p className="font-jost text-xs text-stone">
              Already have an account?{' '}
              <button onClick={openLoginModal} className="text-champagne hover:underline">Sign in</button>
            </p>
          </div>
        </>
      )}

      {step === 'otp' && (
        <>
          {emailSent ? (
            <>
              <p className="font-jost text-stone text-xs mb-2 -mt-2">We sent a 6-digit code to</p>
              <p className="font-jost text-champagne text-sm mb-6 tracking-wide">{pendingEmail}</p>
            </>
          ) : (
            <div className="mb-5 -mt-1 bg-champagne/5 border border-champagne/20 px-3 py-3">
              <p className="font-jost text-champagne text-xs mb-1">Email delivery unavailable</p>
              <p className="font-jost text-stone text-[11px] leading-relaxed">Your OTP has been pre-filled below. Click Verify Email to continue.</p>
            </div>
          )}

          {error && <p className="font-jost text-red-400 text-xs mb-4 bg-red-400/5 border border-red-400/20 px-3 py-2">{error}</p>}

          <form onSubmit={handleVerify}>
            {/* OTP Boxes */}
            <div className="flex gap-2 justify-center mb-6" onPaste={handleOtpPaste}>
              {otpDigits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={el => inputRefs.current[idx] = el}
                  type="text" inputMode="numeric" maxLength={1}
                  value={digit}
                  onChange={e => handleOtpChange(idx, e.target.value)}
                  onKeyDown={e => handleOtpKeyDown(idx, e)}
                  className="w-11 h-13 text-center text-xl font-bold text-champagne bg-obsidian border border-white/10 focus:border-champagne/50 focus:outline-none transition-colors"
                  style={{ height: '3.25rem' }}
                />
              ))}
            </div>

            <Button type="submit" variant="gold" className="w-full mb-4" loading={isLoading}>
              VERIFY EMAIL
            </Button>
          </form>

          <div className="text-center space-y-2">
            <p className="font-jost text-xs text-stone">
              Didn't receive it?{' '}
              <button
                onClick={handleResend}
                disabled={countdown > 0 || resending}
                className="text-champagne hover:underline disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {countdown > 0 ? `Resend in ${countdown}s` : resending ? 'Sending...' : 'Resend OTP'}
              </button>
            </p>
            <button onClick={() => setStep('form')} className="font-jost text-[11px] text-stone/50 hover:text-stone transition-colors">
              ← Back to registration
            </button>
          </div>
        </>
      )}
    </Modal>
  );
};

export default RegisterModal;
