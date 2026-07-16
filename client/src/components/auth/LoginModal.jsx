import { useState, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { GoogleLogin } from '@react-oauth/google';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { useUiStore } from '../../store/uiStore';
import { useAuthStore } from '../../store/authStore';
import toast from 'react-hot-toast';

const LoginModal = () => {
  const { loginModalOpen, closeLoginModal, openRegisterModal } = useUiStore();
  const { login, googleLogin, isLoading } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  useEffect(() => {
    if (loginModalOpen) {
      setForm({ email: '', password: '' });
      setError('');
      setShowPwd(false);
    }
  }, [loginModalOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(form.email, form.password);
    if (result.success) {
      closeLoginModal();
    } else if (result.requiresVerification) {
      // Close login, open register modal which will handle the OTP step
      closeLoginModal();
      openRegisterModal();
      toast('Please verify your email — a new OTP has been sent.', {
        style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' },
        duration: 5000,
      });
    } else {
      setError(result.message);
    }
  };

  return (
    <Modal isOpen={loginModalOpen} onClose={closeLoginModal} title="Welcome Back">
      <p className="font-jost text-stone text-xs mb-5 -mt-2">Sign in to your SIRISKIN account</p>

      {/* Google Sign-In */}
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-white/10" />
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone/50">Continue with</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={(cred) => { googleLogin(cred.credential).then(r => { if (r.success) closeLoginModal(); }); }}
            onError={() => toast.error('Google sign-in failed')}
            theme="filled_black"
            shape="rectangular"
            text="signin_with"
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone mb-1.5 block">Email</label>
          <input
            type="email" required value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            className="input-luxury w-full"
            placeholder="your@email.com"
          />
        </div>
        <div className="relative">
          <label className="font-jost text-[10px] tracking-[0.15em] uppercase text-stone mb-1.5 block">Password</label>
          <input
            type={showPwd ? 'text' : 'password'} required value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            className="input-luxury w-full pr-10"
            placeholder="••••••••"
          />
          <button type="button" onClick={() => setShowPwd(v => !v)}
            className="absolute right-3 top-8 text-stone hover:text-champagne transition-colors">
            {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>
        <Button type="submit" variant="gold" className="w-full" loading={isLoading}>
          SIGN IN
        </Button>
      </form>

      <div className="mt-4 text-center">
        <p className="font-jost text-xs text-stone">
          Don't have an account?{' '}
          <button onClick={openRegisterModal} className="text-champagne hover:underline">Create one</button>
        </p>
      </div>
    </Modal>
  );
};

export default LoginModal;
