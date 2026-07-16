import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { authService } from '../../services/authService';
import toast from 'react-hot-toast';

const TOAST = { style: { background: '#12101A', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)' } };

const SKIN_TYPES = [
  { label: 'Combination', value: 'combination' },
  { label: 'Oily', value: 'oily' },
  { label: 'Dry', value: 'dry' },
  { label: 'Normal', value: 'normal' },
  { label: 'Sensitive', value: 'sensitive' },
];
const CONCERNS = [
  { label: 'Brightening', value: 'brightening' },
  { label: 'Anti-Aging', value: 'anti-aging' },
  { label: 'Acne', value: 'acne' },
  { label: 'Pores', value: 'pores' },
  { label: 'Hydration', value: 'hydration' },
];

const Chip = ({ label, selected, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`font-jost text-[10px] border px-3 py-1.5 transition-all ${
      selected
        ? 'border-champagne bg-champagne/10 text-champagne'
        : 'border-champagne/20 text-stone hover:border-champagne/60 hover:text-ivory'
    }`}
    style={{ borderRadius: '9999px' }}
  >
    {selected ? '✦ ' : ''}{label}
  </button>
);

const FieldError = ({ msg }) => msg ? <p className="font-jost text-[10px] text-red-400 mt-1">{msg}</p> : null;

const ProfilePage = () => {
  const { user, updateUser } = useAuthStore();
  const [savingInfo, setSavingInfo] = useState(false);
  const [savingSkin, setSavingSkin] = useState(false);
  const [savingPass, setSavingPass] = useState(false);
  const [skinType, setSkinType] = useState(user?.skinType || '');
  const [concerns, setConcerns] = useState(user?.skinConcerns || []);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { name: user?.name || '', phone: user?.phone || '' },
  });
  const {
    register: registerPass,
    handleSubmit: handleSubmitPass,
    watch: watchPass,
    reset: resetPass,
    formState: { errors: passErrors },
  } = useForm();

  // ── Personal info ─────────────────────────────────────────────
  const onSaveInfo = async (data) => {
    setSavingInfo(true);
    try {
      const res = await authService.updateProfile({ name: data.name, phone: data.phone });
      updateUser(res.data.data);
      toast.success('Profile updated ✦', TOAST);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingInfo(false);
    }
  };

  // ── Skin profile ──────────────────────────────────────────────
  const toggleConcern = (value) =>
    setConcerns(c => c.includes(value) ? c.filter(x => x !== value) : [...c, value]);

  const onSaveSkin = async () => {
    setSavingSkin(true);
    try {
      const res = await authService.updateProfile({ skinType, skinConcerns: concerns });
      updateUser(res.data.data);
      toast.success('Skin profile saved ✦', TOAST);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save skin profile');
    } finally {
      setSavingSkin(false);
    }
  };

  // ── Password ──────────────────────────────────────────────────
  const onChangePassword = async (data) => {
    setSavingPass(true);
    try {
      await authService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      resetPass();
      toast.success('Password updated — you stay signed in on all devices ✦', TOAST);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      {/* Personal Information */}
      <div className="bg-midnight border border-champagne/10 p-6 mb-6">
        <p className="font-cormorant text-ivory text-xl mb-5">Personal Information</p>
        <form onSubmit={handleSubmit(onSaveInfo)} className="space-y-4 max-w-md">
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone block mb-1.5">Full Name</label>
            <input
              {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name is too short' } })}
              className="input-luxury w-full text-sm"
            />
            <FieldError msg={errors.name?.message} />
          </div>
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone block mb-1.5">Email</label>
            <input
              value={user?.email || ''}
              readOnly
              className="input-luxury w-full text-sm bg-white/5 cursor-not-allowed opacity-70"
              title="Email is your sign-in ID and cannot be changed"
            />
            <p className="font-jost text-[9px] text-stone/50 mt-1">Email is your sign-in ID and cannot be changed.</p>
          </div>
          <div>
            <label className="font-jost text-[9px] tracking-[0.15em] uppercase text-stone block mb-1.5">Phone</label>
            <input
              {...register('phone', {
                pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' },
              })}
              className="input-luxury w-full text-sm"
              placeholder="98765 43210"
              maxLength={10}
              type="tel"
            />
            <FieldError msg={errors.phone?.message} />
          </div>
          <button type="submit" disabled={savingInfo} className="btn-luxury btn-luxury-gold text-[10px] disabled:opacity-60">
            {savingInfo ? 'SAVING...' : 'SAVE CHANGES'}
          </button>
        </form>
      </div>

      {/* Skin Profile */}
      <div className="bg-midnight border border-champagne/10 p-6 mb-6">
        <p className="font-cormorant text-ivory text-xl mb-4">Skin Profile</p>
        <p className="font-jost text-stone text-xs mb-4">
          Help us recommend the right products for you.
          {user?.skinType && <span className="text-champagne"> Current: {user.skinType}</span>}
        </p>
        <div className="mb-4">
          <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne mb-2">Skin Type</p>
          <div className="flex flex-wrap gap-2">
            {SKIN_TYPES.map(t => (
              <Chip key={t.value} label={t.label} selected={skinType === t.value} onClick={() => setSkinType(t.value)} />
            ))}
          </div>
        </div>
        <div className="mb-5">
          <p className="font-jost text-[9px] tracking-[0.15em] uppercase text-champagne mb-2">Skin Concerns</p>
          <div className="flex flex-wrap gap-2">
            {CONCERNS.map(c => (
              <Chip key={c.value} label={c.label} selected={concerns.includes(c.value)} onClick={() => toggleConcern(c.value)} />
            ))}
          </div>
        </div>
        <button onClick={onSaveSkin} disabled={savingSkin} className="btn-luxury btn-luxury-gold text-[10px] disabled:opacity-60">
          {savingSkin ? 'SAVING...' : 'SAVE SKIN PROFILE'}
        </button>
      </div>

      {/* Change Password */}
      <div className="bg-midnight border border-champagne/10 p-6">
        <p className="font-cormorant text-ivory text-xl mb-2">Change Password</p>
        <p className="font-jost text-stone/60 text-[10px] mb-4">
          Every change is recorded to your account's security log. You stay signed in on all your devices.
        </p>
        <form onSubmit={handleSubmitPass(onChangePassword)} className="space-y-3 max-w-md">
          <div>
            <input
              {...registerPass('currentPassword', { required: 'Current password is required' })}
              className="input-luxury w-full text-sm" type="password" placeholder="Current password"
            />
            <FieldError msg={passErrors.currentPassword?.message} />
          </div>
          <div>
            <input
              {...registerPass('newPassword', {
                required: 'New password is required',
                minLength: { value: 8, message: 'Must be at least 8 characters' },
              })}
              className="input-luxury w-full text-sm" type="password" placeholder="New password (min 8 characters)"
            />
            <FieldError msg={passErrors.newPassword?.message} />
          </div>
          <div>
            <input
              {...registerPass('confirmPassword', {
                required: 'Please confirm your new password',
                validate: v => v === watchPass('newPassword') || 'Passwords do not match',
              })}
              className="input-luxury w-full text-sm" type="password" placeholder="Confirm new password"
            />
            <FieldError msg={passErrors.confirmPassword?.message} />
          </div>
          <button type="submit" disabled={savingPass} className="btn-luxury btn-luxury-outline text-[10px] disabled:opacity-60">
            {savingPass ? 'UPDATING...' : 'UPDATE PASSWORD'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
