import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import {
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  Building2,
  Phone,
  Mail,
  Lock,
  User
} from 'lucide-react';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

interface AuthViewProps {
  initialMode?: 'login' | 'register';
  onBackToLanding?: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  initialMode = 'login',
  onBackToLanding,
}) => {
  const { login } = usePartner();

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  // Form State - Blank defaults for fresh registration/login
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Visibility toggles for password fields
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Message notifications
  const [forgotPasswordMsg, setForgotPasswordMsg] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (mode === 'register') {
        if (password !== confirmPassword) {
          alert('Passwords do not match! Please check and try again.');
          return;
        }

        if (!mobileNumber.trim()) {
          alert('Mobile number is required.');
          return;
        }

        const credential = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );

        const partnerId =
          'LH' + Math.random().toString(36).substring(2, 8).toUpperCase();

        const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

        await setDoc(doc(db, 'users', credential.user.uid), {
          role: 'partner',
          status: 'active',
          partnerId,
          email: email.trim(),
          name: fullName,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          companyName: companyWebsite.trim(),
          companyWebsite: companyWebsite.trim(),
          website: companyWebsite.trim(),
          mobileNumber: mobileNumber.trim(),
          phone: mobileNumber.trim(),
          bio: '',
          professionalCategory: '',
          skills: [],
          socialLinks: { linkedin: '', youtube: '', instagram: '' },
          payoutDetails: {
            method: 'Bank Transfer',
            upiId: '',
            bankName: '',
            accountNumber: '',
            accountNumberMasked: '',
            ifscCode: '',
            accountHolderName: fullName,
            panNumber: '',
            panAttachmentName: '',
            bankProofAttachmentName: ''
          },
          createdAt: serverTimestamp(),
        }, { merge: true });

        alert('Account created successfully. Welcome to the Lifehut Partner Program!');
        return;
      }

      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      console.error('Authentication error:', error);

      const messages: Record<string, string> = {
        'auth/email-already-in-use': 'An account already exists with this email.',
        'auth/invalid-email': 'Please enter a valid email address.',
        'auth/weak-password': 'Password must be at least 6 characters.',
        'auth/invalid-credential': 'Invalid email or password.',
        'auth/user-not-found': 'No account found with this email.',
        'auth/wrong-password': 'Incorrect password.',
      };

      alert(messages[error.code] || 'Authentication failed. Please try again.');
    }
  };

  const handleReset = () => {
    setFirstName('');
    setLastName('');
    setCompanyWebsite('');
    setMobileNumber('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleDemoLogin = () => {
    login('rahul.kumar@example.com');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/60 to-indigo-50/50 flex flex-col justify-between p-4 sm:p-6 font-sans text-slate-800 relative selection:bg-purple-600 selection:text-white">
      {/* Background Subtle Gradient Blobs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-purple-200/40 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-indigo-200/40 blur-[120px]" />
      </div>

      {/* Top Header Bar */}
      <div className="relative z-10 max-w-xl mx-auto w-full flex items-center justify-between pb-2">
        {onBackToLanding && (
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-900 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-purple-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Landing Page</span>
          </button>
        )}

        <div className="flex items-center gap-1.5 ml-auto">
          <div className="h-7 w-7 rounded-lg bg-purple-700 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
            LH
          </div>
          <span className="font-extrabold text-sm text-slate-900 tracking-tight">
            Lifehut Solutions™
          </span>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto my-auto py-4">
        {/* Auth Card */}
        <div className="rounded-2xl border border-slate-200/90 bg-white/90 backdrop-blur-md p-6 sm:p-8 shadow-xl shadow-purple-900/5 space-y-5">
          {/* Header Segmented Tabs */}
          <div className="space-y-1 text-center">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {mode === 'login' ? 'Partner Portal Sign In' : 'Apply as Lifehut Partner'}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              {mode === 'login'
                ? 'Access your commission earnings, link generator & analytics dashboard.'
                : 'Join our high-paying partner ecosystem. Zero fee • Weekly payouts • Instant access.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 text-xs font-bold border border-slate-200/80">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setForgotPasswordMsg(false);
              }}
              className={`rounded-lg py-2 transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Partner Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setForgotPasswordMsg(false);
              }}
              className={`rounded-lg py-2 transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Apply as Partner
            </button>
          </div>

          {/* Forgot Password Alert Callout */}
          {forgotPasswordMsg && (
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                Password Reset Instructions
              </div>
              <p className="text-[11px] text-amber-800">
                A password reset link has been sent to <span className="font-bold">{email || 'your email'}</span>. Please check your inbox or click Demo Login below.
              </p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {/* SIGNUP FORM FIELDS */}
            {mode === 'register' && (
              <>
                {/* 1. First name & Last name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">First Name</label>
                    <div className="relative">
                      <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="Rahul"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Last Name</label>
                    <div className="relative">
                      <User className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                      <input
                        type="text"
                        required
                        placeholder="Kumar"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Company / website */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Company / Website</label>
                  <div className="relative">
                    <Building2 className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Tech / apextech.in"
                      value={companyWebsite}
                      onChange={(e) => setCompanyWebsite(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>

                {/* 3. Mobile number */}
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                    />
                  </div>
                </div>
              </>
            )}

            {/* 4. Partner Email (Shared for both login & signup) */}
            <div>
              <label className="block text-slate-700 font-bold mb-1">Partner Email</label>
              <div className="relative">
                <Mail className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="partner@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
              </div>
            </div>

            {/* 5. Password + Eye Symbol toggle */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-slate-700 font-bold">Password</label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={async () => {
  if (!email.trim()) {
    alert('Please enter your email address first.');
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email.trim());
    setForgotPasswordMsg(true);
  } catch (error: any) {
    console.error(error);
    alert('Unable to send password reset email. Please check the email address.');
  }
}}
                    className="text-[11px] font-bold text-purple-700 hover:text-purple-900 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-10 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                  title={showPassword ? 'Hide password' : 'View password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-purple-700" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* 6. Confirm Password + Eye Symbol toggle (Only for signup) */}
            {mode === 'register' && (
              <div>
                <label className="block text-slate-700 font-bold mb-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white pl-8 pr-10 py-2 text-xs text-slate-900 focus:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded transition-colors cursor-pointer"
                    title={showConfirmPassword ? 'Hide password' : 'View password'}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4 text-purple-700" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons: Submit & Reset */}
            <div className="pt-2 space-y-2">
              {mode === 'register' ? (
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="submit"
                    className="col-span-2 rounded-xl bg-purple-700 py-2.5 text-xs font-bold text-white hover:bg-purple-800 shadow-md shadow-purple-900/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Submit Application</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-slate-300 bg-slate-100 hover:bg-slate-200 py-2.5 text-xs font-bold text-slate-700 transition-colors cursor-pointer flex items-center justify-center gap-1"
                    title="Clear form fields"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full rounded-xl bg-purple-700 py-2.5 text-xs font-bold text-white hover:bg-purple-800 shadow-md shadow-purple-900/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Sign In</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </form>

          {/* Switch Informative Messages */}
          <div className="pt-2 text-center text-xs font-medium border-t border-slate-100">
            {mode === 'register' ? (
              <p className="text-slate-600">
                If already have account,{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setForgotPasswordMsg(false);
                  }}
                  className="font-extrabold text-purple-700 hover:text-purple-900 underline cursor-pointer"
                >
                  Login
                </button>
              </p>
            ) : (
              <p className="text-slate-600">
                If already haven't account,{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setForgotPasswordMsg(false);
                  }}
                  className="font-extrabold text-purple-700 hover:text-purple-900 underline cursor-pointer"
                >
                  Apply as partner
                </button>
              </p>
            )}
          </div>

          {/* Quick Demo Switcher */}
        
        </div>

        <div className="mt-4 text-center text-[11px] text-slate-500 font-medium">
          Powered by Lifehut Solutions™ Partner Ecosystem Engine
        </div>
      </div>

      <div />
    </div>
  );
};
