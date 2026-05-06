// ============================================
// SETTINGS PAGE - FIXED
// ============================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Bell,
  Shield,
  Palette,
  Save,
  Moon,
  Sun,
  Lock,
  Camera,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import {
  selectCurrentUser,
  updateCurrentUser,
  setTheme,
} from '../../store/slices/uiSlice';
import useTheme from '../../hooks/useTheme';
import { getInitials } from '../../utils/formatters';
import type { Theme } from '../../types';

// ─── Tab Type ─────────────────────────────────

type SettingsTab = 'profile' | 'appearance' | 'notifications' | 'security';

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'profile', label: 'Profile', icon: <User size={18} /> },
  { id: 'appearance', label: 'Appearance', icon: <Palette size={18} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={18} /> },
  { id: 'security', label: 'Security', icon: <Shield size={18} /> },
];

// ─── Shared Styles ────────────────────────────

const inputStyle: React.CSSProperties = {
  width: '100%',
  height: '42px',
  padding: '0 14px',
  fontSize: '14px',
  color: 'var(--text-primary)',
  background: 'var(--bg-secondary)',
  border: '1.5px solid var(--border-color)',
  borderRadius: 'var(--border-radius-sm)',
  transition: 'var(--transition-fast)',
  outline: 'none',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 600,
  color: 'var(--text-secondary)',
  marginBottom: '6px',
};

// ─── FIXED: Components خارج SettingsPage ─────

const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (val: boolean) => void;
}> = ({ checked, onChange }) => (
  <button
    onClick={() => onChange(!checked)}
    style={{
      width: '44px',
      height: '24px',
      borderRadius: '12px',
      background: checked ? 'var(--primary-500)' : 'var(--bg-tertiary)',
      border: `1px solid ${checked ? 'var(--primary-500)' : 'var(--border-color)'}`,
      position: 'relative',
      cursor: 'pointer',
      transition: 'var(--transition)',
      flexShrink: 0,
    }}
  >
    <motion.div
      animate={{ x: checked ? 20 : 2 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      style={{
        width: '18px',
        height: '18px',
        borderRadius: '50%',
        background: '#ffffff',
        position: 'absolute',
        top: '2px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }}
    />
  </button>
);

const ThemeOption: React.FC<{
  themeValue: Theme;
  label: string;
  icon: React.ReactNode;
  description: string;
  currentTheme: Theme;
  onSelect: (t: Theme) => void;
}> = ({ themeValue, label, icon, description, currentTheme, onSelect }) => {
  const isSelected = currentTheme === themeValue;
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(themeValue)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '16px 20px',
        borderRadius: 'var(--border-radius)',
        border: `2px solid ${isSelected ? 'var(--primary-500)' : 'var(--border-color)'}`,
        background: isSelected ? 'var(--primary-50)' : 'var(--bg-primary)',
        cursor: 'pointer',
        transition: 'var(--transition)',
        width: '100%',
        textAlign: 'left',
      }}
    >
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: 'var(--border-radius-sm)',
          background: isSelected ? 'var(--primary-100)' : 'var(--bg-tertiary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isSelected ? 'var(--primary-600)' : 'var(--text-tertiary)',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <p
          style={{
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            marginBottom: '2px',
          }}
        >
          {label}
        </p>
        <p style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
          {description}
        </p>
      </div>
      {isSelected && (
        <div
          style={{
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: 'var(--primary-500)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M2 6L5 9L10 3"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </motion.button>
  );
};

const NotificationRow: React.FC<{
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}> = ({ label, description, checked, onChange }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 0',
      borderBottom: '1px solid var(--border-light)',
    }}
  >
    <div>
      <p
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '2px',
        }}
      >
        {label}
      </p>
      <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
        {description}
      </p>
    </div>
    <ToggleSwitch checked={checked} onChange={onChange} />
  </div>
);

// ─── Main Component ───────────────────────────

const SettingsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const { theme } = useTheme();

  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    email: currentUser.email,
    role: currentUser.role,
    language: 'en',
  });

  // Notification settings state
  const [notifSettings, setNotifSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    orderUpdates: true,
    newUsers: false,
    marketing: false,
    weeklyReport: true,
  });

  // FIXED: Password state مع validation
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  const [passwordErrors, setPasswordErrors] = useState({
    current: '',
    newPass: '',
    confirm: '',
  });

  // FIXED: Accent color state
  const [accentColor, setAccentColor] = useState('#3b82f6');

  // Handlers
  const handleProfileSave = (): void => {
    if (!profileForm.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!profileForm.email.trim()) {
      toast.error('Email is required');
      return;
    }
    dispatch(
      updateCurrentUser({
        name: profileForm.name,
        email: profileForm.email,
      })
    );
    toast.success('Profile updated successfully!');
  };

  // FIXED: Password validation حقيقية
  const handlePasswordChange = (): void => {
    const errors = { current: '', newPass: '', confirm: '' };
    let valid = true;

    if (!passwords.current) {
      errors.current = 'Current password is required';
      valid = false;
    }
    if (passwords.newPass.length < 8) {
      errors.newPass = 'Password must be at least 8 characters';
      valid = false;
    }
    if (passwords.newPass !== passwords.confirm) {
      errors.confirm = 'Passwords do not match';
      valid = false;
    }

    setPasswordErrors(errors);

    if (valid) {
      toast.success('Password changed successfully!');
      setPasswords({ current: '', newPass: '', confirm: '' });
      setPasswordErrors({ current: '', newPass: '', confirm: '' });
    }
  };

  const handleThemeSelect = (t: Theme): void => {
    dispatch(setTheme(t));
  };

  // FIXED: Accent color بيتطبق فعلاً
  const handleAccentColor = (color: string): void => {
    setAccentColor(color);
    document.documentElement.style.setProperty('--primary-500', color);
    toast.success('Accent color updated!');
  };

  const handleNotifChange = (
    key: keyof typeof notifSettings,
    val: boolean
  ): void => {
    setNotifSettings((prev) => ({ ...prev, [key]: val }));
  };

  // Focus/Blur handlers
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>): void => {
    e.target.style.borderColor = 'var(--primary-400)';
    e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.1)';
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>): void => {
    e.target.style.borderColor = 'var(--border-color)';
    e.target.style.boxShadow = 'none';
  };

  // ─── Tab Content ────────────────────────────

  const renderTabContent = (): React.ReactNode => {
    switch (activeTab) {
      // ── Profile ──
      case 'profile':
        return (
          <div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Profile Information
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '28px',
              }}
            >
              Update your personal information and profile settings.
            </p>

            {/* Avatar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                marginBottom: '32px',
              }}
            >
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '24px',
                    fontWeight: 800,
                    border: '3px solid var(--bg-primary)',
                    boxShadow: 'var(--shadow-md)',
                  }}
                >
                  {getInitials(
                    profileForm.name.split(' ')[0],
                    profileForm.name.split(' ')[1]
                  )}
                </div>
                <button
                  style={{
                    position: 'absolute',
                    bottom: '-2px',
                    right: '-2px',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'var(--primary-500)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    cursor: 'pointer',
                    border: '2px solid var(--bg-primary)',
                  }}
                  onClick={() =>
                    toast('Avatar upload coming soon!', { icon: '📷' })
                  }
                >
                  <Camera size={12} />
                </button>
              </div>
              <div>
                <p
                  style={{
                    fontSize: '16px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                  }}
                >
                  {profileForm.name}
                </p>
                <Badge variant="primary" size="sm">
                  {profileForm.role}
                </Badge>
              </div>
            </div>

            {/* Form */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                marginBottom: '28px',
              }}
            >
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, name: e.target.value }))
                  }
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <div>
                <label style={labelStyle}>Email Address</label>
                <input
                  type="email"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, email: e.target.value }))
                  }
                  style={inputStyle}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>
              <div>
                <label style={labelStyle}>Role</label>
                <input
                  type="text"
                  value={profileForm.role}
                  disabled
                  style={{
                    ...inputStyle,
                    opacity: 0.6,
                    cursor: 'not-allowed',
                  }}
                />
              </div>
              {/* FIXED: Language controlled */}
              <div>
                <label style={labelStyle}>Language</label>
                <select
                  value={profileForm.language}
                  onChange={(e) =>
                    setProfileForm((p) => ({ ...p, language: e.target.value }))
                  }
                  style={{
                    ...inputStyle,
                    cursor: 'pointer',
                    appearance: 'auto',
                  }}
                >
                  <option value="en">English (US)</option>
                  <option value="ar">العربية</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                </select>
              </div>
            </div>

            <Button
              variant="primary"
              icon={<Save size={16} />}
              onClick={handleProfileSave}
            >
              Save Changes
            </Button>
          </div>
        );

      // ── Appearance ──
      case 'appearance':
        return (
          <div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Appearance
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '28px',
              }}
            >
              Customize the look and feel of the dashboard.
            </p>

            <h4
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              Theme
            </h4>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                maxWidth: '500px',
              }}
            >
              <ThemeOption
                themeValue="light"
                label="Light Mode"
                icon={<Sun size={22} />}
                description="Clean and bright interface"
                currentTheme={theme}
                onSelect={handleThemeSelect}
              />
              <ThemeOption
                themeValue="dark"
                label="Dark Mode"
                icon={<Moon size={22} />}
                description="Easy on the eyes, perfect for night"
                currentTheme={theme}
                onSelect={handleThemeSelect}
              />
            </div>

            {/* FIXED: Accent Colors بتتطبق فعلاً */}
            <h4
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '12px',
                marginTop: '32px',
              }}
            >
              Accent Color
            </h4>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {[
                '#3b82f6',
                '#8b5cf6',
                '#ec4899',
                '#22c55e',
                '#f59e0b',
                '#ef4444',
                '#14b8a6',
                '#6366f1',
              ].map((color) => (
                <button
                  key={color}
                  onClick={() => handleAccentColor(color)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: color,
                    border:
                      accentColor === color
                        ? '3px solid var(--text-primary)'
                        : '3px solid transparent',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    transform:
                      accentColor === color ? 'scale(1.15)' : 'scale(1)',
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>
        );

      // ── Notifications ──
      case 'notifications':
        return (
          <div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Notification Preferences
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '28px',
              }}
            >
              Manage how you receive notifications.
            </p>

            <div style={{ maxWidth: '600px' }}>
              <NotificationRow
                label="Email Notifications"
                description="Receive notifications via email"
                checked={notifSettings.emailNotifications}
                onChange={(v) => handleNotifChange('emailNotifications', v)}
              />
              <NotificationRow
                label="Push Notifications"
                description="Receive push notifications on your device"
                checked={notifSettings.pushNotifications}
                onChange={(v) => handleNotifChange('pushNotifications', v)}
              />
              <NotificationRow
                label="Order Updates"
                description="Get notified when order status changes"
                checked={notifSettings.orderUpdates}
                onChange={(v) => handleNotifChange('orderUpdates', v)}
              />
              <NotificationRow
                label="New User Registrations"
                description="Get notified when new users sign up"
                checked={notifSettings.newUsers}
                onChange={(v) => handleNotifChange('newUsers', v)}
              />
              <NotificationRow
                label="Marketing Emails"
                description="Receive promotional content and offers"
                checked={notifSettings.marketing}
                onChange={(v) => handleNotifChange('marketing', v)}
              />
              <NotificationRow
                label="Weekly Report"
                description="Get a weekly summary of your store"
                checked={notifSettings.weeklyReport}
                onChange={(v) => handleNotifChange('weeklyReport', v)}
              />
            </div>

            <div style={{ marginTop: '24px' }}>
              <Button
                variant="primary"
                icon={<Save size={16} />}
                onClick={() => toast.success('Notification settings saved!')}
              >
                Save Preferences
              </Button>
            </div>
          </div>
        );

      // ── Security ──
      case 'security':
        return (
          <div>
            <h3
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: '4px',
              }}
            >
              Security Settings
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--text-tertiary)',
                marginBottom: '28px',
              }}
            >
              Manage your account security and password.
            </p>

            {/* FIXED: Change Password with Validation */}
            <div style={{ maxWidth: '500px', marginBottom: '32px' }}>
              <h4
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <Lock size={16} />
                Change Password
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {/* Current Password */}
                <div>
                  <label style={labelStyle}>Current Password</label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    value={passwords.current}
                    onChange={(e) =>
                      setPasswords((p) => ({ ...p, current: e.target.value }))
                    }
                    style={{
                      ...inputStyle,
                      borderColor: passwordErrors.current
                        ? 'var(--danger-500)'
                        : 'var(--border-color)',
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {passwordErrors.current && (
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--danger-500)',
                        marginTop: '4px',
                      }}
                    >
                      {passwordErrors.current}
                    </p>
                  )}
                </div>

                {/* New Password */}
                <div>
                  <label style={labelStyle}>New Password</label>
                  <input
                    type="password"
                    placeholder="Enter new password (min 8 characters)"
                    value={passwords.newPass}
                    onChange={(e) =>
                      setPasswords((p) => ({ ...p, newPass: e.target.value }))
                    }
                    style={{
                      ...inputStyle,
                      borderColor: passwordErrors.newPass
                        ? 'var(--danger-500)'
                        : 'var(--border-color)',
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {passwordErrors.newPass && (
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--danger-500)',
                        marginTop: '4px',
                      }}
                    >
                      {passwordErrors.newPass}
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label style={labelStyle}>Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    value={passwords.confirm}
                    onChange={(e) =>
                      setPasswords((p) => ({ ...p, confirm: e.target.value }))
                    }
                    style={{
                      ...inputStyle,
                      borderColor: passwordErrors.confirm
                        ? 'var(--danger-500)'
                        : 'var(--border-color)',
                    }}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {passwordErrors.confirm && (
                    <p
                      style={{
                        fontSize: '12px',
                        color: 'var(--danger-500)',
                        marginTop: '4px',
                      }}
                    >
                      {passwordErrors.confirm}
                    </p>
                  )}
                </div>

                <Button
                  variant="primary"
                  icon={<Lock size={16} />}
                  onClick={handlePasswordChange}
                >
                  Update Password
                </Button>
              </div>
            </div>

            {/* Two Factor Auth */}
            <div
              style={{
                padding: '20px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--border-radius)',
                border: '1px solid var(--border-color)',
                maxWidth: '500px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h4
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <Shield size={16} />
                    Two-Factor Authentication
                  </h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>
                    Add an extra layer of security to your account
                  </p>
                </div>
                <Badge variant="warning" size="sm">
                  Disabled
                </Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                style={{ marginTop: '16px' }}
                onClick={() => toast('2FA setup coming soon!', { icon: '🔐' })}
              >
                Enable 2FA
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">
            Manage your account settings and preferences
          </p>
        </div>
      </div>

      {/* Settings Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '220px 1fr',
          gap: '24px',
        }}
        className="settings-grid"
      >
        {/* Sidebar Tabs */}
        <Card padding="8px" animate={false}>
          <nav
            style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}
          >
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: 'var(--border-radius-sm)',
                  fontSize: '14px',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                  color:
                    activeTab === tab.id
                      ? 'var(--primary-600)'
                      : 'var(--text-secondary)',
                  background:
                    activeTab === tab.id
                      ? 'var(--primary-50)'
                      : 'transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  width: '100%',
                  textAlign: 'left',
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.background = 'var(--bg-hover)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {tab.icon}
                {tab.label}
              </motion.button>
            ))}
          </nav>
        </Card>

        {/* Content */}
        <Card padding="32px" animate={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {renderTabContent()}
          </motion.div>
        </Card>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default SettingsPage;