'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Bell, Palette, Database, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const { user, refreshUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' });
  const [password, setPassword] = useState({ current: '', new: '', confirm: '' });

  const handleProfileSave = async () => {
    setSaving(true);
    try {
      // In a real app, call API to update profile
      await new Promise(r => setTimeout(r, 1000));
      toast.success('Profile updated successfully');
      refreshUser();
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async () => {
    if (password.new !== password.confirm) {
      toast.error('Passwords do not match');
      return;
    }
    if (password.new.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setSaving(true);
    try {
      // In a real app, call API to change password
      await new Promise(r => setTimeout(r, 1000));
      toast.success('Password changed successfully');
      setPassword({ current: '', new: '', confirm: '' });
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setSaving(false);
    }
  };

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    toast.success(`Switched to ${newTheme} mode`);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Manage your account and preferences.</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <Card padding="lg">
            <div className="flex items-center gap-3 mb-6">
              <User className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Profile</h2>
            </div>

            <div className="space-y-4">
              <Input
                label="Full Name"
                placeholder="John Doe"
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              />
              <Input
                label="Email"
                type="email"
                placeholder="john@example.com"
                value={profile.email}
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              />
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button onClick={handleProfileSave} loading={saving} className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>

          {/* Security Settings */}
          <Card padding="lg">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Security</h2>
            </div>

            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Change your password. Your current password is required for security.
              </p>
              <Input
                label="Current Password"
                type="password"
                placeholder="••••••••"
                value={password.current}
                onChange={(e) => setPassword(prev => ({ ...prev, current: e.target.value }))}
              />
              <Input
                label="New Password"
                type="password"
                placeholder="••••••••"
                value={password.new}
                onChange={(e) => setPassword(prev => ({ ...prev, new: e.target.value }))}
                helperText="Must be at least 8 characters"
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="••••••••"
                value={password.confirm}
                onChange={(e) => setPassword(prev => ({ ...prev, confirm: e.target.value }))}
              />
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button onClick={handlePasswordChange} loading={saving} className="gap-2">
                  <Lock className="h-4 w-4" />
                  Change Password
                </Button>
              </div>
            </div>
          </Card>

          {/* Appearance Settings */}
          <Card padding="lg">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Appearance</h2>
            </div>

            <div className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Choose your preferred color theme. This affects the admin dashboard only.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === 'light'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                      <svg className="h-5 w-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">Light</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">Clean and bright</p>
                </button>
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    theme === 'dark'
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center">
                      <svg className="h-5 w-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                    </div>
                    <span className="font-medium text-slate-900 dark:text-white">Dark</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 text-center">Easy on the eyes</p>
                </button>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Account Info */}
          <Card padding="lg">
            <div className="flex items-center gap-3 mb-6">
              <User className="h-6 w-6 text-primary-600 dark:text-primary-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Account Info</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                <div className="h-12 w-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-700 dark:text-primary-400">
                    {user?.name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">{user?.name || 'Admin User'}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{user?.role}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Role</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {new Date(user?.createdAt || Date.now()).getFullYear()}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Member Since</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card padding="lg" className="border-red-200 dark:border-red-900/30">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Danger Zone</h2>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
              Irreversible actions. Please be careful.
            </p>

            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-2 text-red-600 dark:text-red-400 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20">
                <Database className="h-4 w-4" />
                Export My Data
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 text-red-600 dark:text-red-400 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20">
                <User className="h-4 w-4" />
                Delete Account
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}