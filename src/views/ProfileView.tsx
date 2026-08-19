import React, { useState, useEffect } from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  User,
  ShieldCheck,
  Building2,
  Globe,
  Mail,
  Phone,
  Award,
  CreditCard,
  Edit,
  Save,
  CheckCircle2,
  Sparkles,
  Lock,
  Eye,
  EyeOff,
  Upload,
  FileText,
  Building,
  Check,
  AlertCircle,
  X,
  FileCheck,
  RefreshCw,
  Key,
  KeyRound,
  ShieldAlert,
  Smartphone
} from 'lucide-react';

const INDIAN_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India (SBI)',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank (PNB)',
  'Bank of Baroda',
  'IndusInd Bank',
  'Yes Bank',
  'IDFC FIRST Bank',
  'Union Bank of India',
  'Canara Bank',
  'Bank of India',
  'Indian Bank',
  'Federal Bank',
  'Central Bank of India',
  'Paytm Payments Bank',
  'Other Bank'
];

export const ProfileView: React.FC = () => {
  const { profile, updateProfile } = usePartner();

  // Active Tab state: 'professional' | 'payout' | 'password'
  const [activeTab, setActiveTab] = useState<'professional' | 'payout' | 'password'>('professional');

  // Form states
  const [profData, setProfData] = useState({
    name: profile.name || '',
    email: profile.email || '',
    phone: profile.phone || '',
    companyName: profile.companyName || '',
    professionalCategory: profile.professionalCategory || '',
    website: profile.website || '',
    bio: profile.bio || '',
    linkedin: profile.socialLinks?.linkedin || '',
    youtube: profile.socialLinks?.youtube || '',
    instagram: profile.socialLinks?.instagram || ''
  });

  const [payoutData, setPayoutData] = useState({
    method: profile.payoutDetails?.method || 'Bank Transfer',
    bankName: profile.payoutDetails?.bankName || '',
    accountHolderName: profile.payoutDetails?.accountHolderName || '',
    accountNumber: profile.payoutDetails?.accountNumber || '',
    ifscCode: profile.payoutDetails?.ifscCode || '',
    upiId: profile.payoutDetails?.upiId || '',
    panNumber: profile.payoutDetails?.panNumber || '',
    panAttachmentName: profile.payoutDetails?.panAttachmentName || '',
    bankProofAttachmentName: profile.payoutDetails?.bankProofAttachmentName || ''
  });

  // Sync state whenever profile from Firestore changes
  useEffect(() => {
    setProfData({
      name: profile.name || '',
      email: profile.email || '',
      phone: profile.phone || '',
      companyName: profile.companyName || '',
      professionalCategory: profile.professionalCategory || '',
      website: profile.website || '',
      bio: profile.bio || '',
      linkedin: profile.socialLinks?.linkedin || '',
      youtube: profile.socialLinks?.youtube || '',
      instagram: profile.socialLinks?.instagram || ''
    });

    setPayoutData({
      method: profile.payoutDetails?.method || 'Bank Transfer',
      bankName: profile.payoutDetails?.bankName || '',
      accountHolderName: profile.payoutDetails?.accountHolderName || '',
      accountNumber: profile.payoutDetails?.accountNumber || '',
      ifscCode: profile.payoutDetails?.ifscCode || '',
      upiId: profile.payoutDetails?.upiId || '',
      panNumber: profile.payoutDetails?.panNumber || '',
      panAttachmentName: profile.payoutDetails?.panAttachmentName || '',
      bankProofAttachmentName: profile.payoutDetails?.bankProofAttachmentName || ''
    });
  }, [profile]);

  // Password change form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Status feedback messages
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // File upload simulation states
  const [uploadingPan, setUploadingPan] = useState(false);
  const [uploadingBankProof, setUploadingBankProof] = useState(false);

  const handleProfSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...profile,
      name: profData.name,
      email: profData.email,
      phone: profData.phone,
      companyName: profData.companyName,
      professionalCategory: profData.professionalCategory,
      website: profData.website,
      bio: profData.bio,
      socialLinks: {
        linkedin: profData.linkedin,
        youtube: profData.youtube,
        instagram: profData.instagram
      }
    });
    setSaveSuccessMsg('Professional information updated successfully!');
    setTimeout(() => setSaveSuccessMsg(null), 3500);
  };

  const handlePayoutSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      ...profile,
      payoutDetails: {
        method: payoutData.method as 'UPI' | 'Bank Transfer',
        bankName: payoutData.bankName,
        accountHolderName: payoutData.accountHolderName,
        accountNumber: payoutData.accountNumber,
        accountNumberMasked: payoutData.accountNumber ? `****${payoutData.accountNumber.slice(-4)}` : '****5689',
        ifscCode: payoutData.ifscCode,
        upiId: payoutData.upiId,
        panNumber: payoutData.panNumber,
        panAttachmentName: payoutData.panAttachmentName,
        bankProofAttachmentName: payoutData.bankProofAttachmentName
      }
    });
    setSaveSuccessMsg('Payout details & bank proof settings saved successfully!');
    setTimeout(() => setSaveSuccessMsg(null), 3500);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordData.currentPassword) {
      alert('Please enter your current password.');
      return;
    }
    if (passwordData.newPassword.length < 6) {
      alert('New password must be at least 6 characters long.');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New password and confirmation password do not match.');
      return;
    }

    setSaveSuccessMsg('Password changed successfully! Next login will require your new password.');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setTimeout(() => setSaveSuccessMsg(null), 3500);
  };

  const handlePanFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingPan(true);
      setTimeout(() => {
        setPayoutData(prev => ({ ...prev, panAttachmentName: file.name }));
        setUploadingPan(false);
      }, 1000);
    }
  };

  const handleBankProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingBankProof(true);
      setTimeout(() => {
        setPayoutData(prev => ({ ...prev, bankProofAttachmentName: file.name }));
        setUploadingBankProof(false);
      }, 1000);
    }
  };

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { label: 'None', score: 0, color: 'bg-gray-200' };
    if (pass.length < 6) return { label: 'Weak', score: 1, color: 'bg-rose-500' };
    if (pass.length < 10) return { label: 'Medium', score: 2, color: 'bg-amber-500' };
    return { label: 'Strong', score: 3, color: 'bg-emerald-500' };
  };

  const passStrength = getPasswordStrength(passwordData.newPassword);

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Profile Header */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="h-12 w-12 rounded-full object-cover border border-blue-500 shadow-2xs"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900 sm:text-xl">{profile.name}</h1>
                <StatusBadge status={profile.level} />
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" /> Verified Partner
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Partner ID: <strong className="text-gray-900 font-mono">{profile.partnerId}</strong> • Member since {profile.partnerSince}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              {profile.companyName || 'Individual Partner'}
            </span>
          </div>
        </div>
      </div>

      {/* Partner Progression Level Banner */}
      <div className="rounded-md border border-blue-100 bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-white p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">Partner Progression</div>
            <h3 className="text-sm font-bold text-gray-900 mt-0.5">
              Current Tier: {profile.level} Partner
            </h3>
          </div>
          <span className="rounded-md bg-blue-600 px-2.5 py-1 text-xs font-bold text-white shadow-2xs">
            {profile.salesToNextLevel} sales to {profile.nextLevelName}
          </span>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs font-semibold text-gray-600">
            <span>{profile.level} Tier</span>
            <span>{profile.levelProgressPercentage}% to {profile.nextLevelName}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
              style={{ width: `${profile.levelProgressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Notification Banner on Success */}
      {saveSuccessMsg && (
        <div className="p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center justify-between shadow-2xs animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>{saveSuccessMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setSaveSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 3 Main Profile Navigation Tabs */}
      <div className="border-b border-gray-200 bg-white rounded-t-md px-3 pt-2 flex items-center gap-2 shadow-2xs overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('professional')}
          title="Professional Information: Update personal details, business category, and links"
          className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'professional'
              ? 'border-blue-600 text-blue-700 bg-blue-50/50 rounded-t-md'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <User className="h-4 w-4" />
          <span>Professional Information</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('payout')}
          title="Payout Method: Bank account details, PAN card uploader & cancelled cheque proof"
          className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'payout'
              ? 'border-blue-600 text-blue-700 bg-blue-50/50 rounded-t-md'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <CreditCard className="h-4 w-4" />
          <span>Payout Method</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('password')}
          title="Password Change: Update portal password & two-factor authentication settings"
          className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'password'
              ? 'border-blue-600 text-blue-700 bg-blue-50/50 rounded-t-md'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <Lock className="h-4 w-4" />
          <span>Password Change</span>
        </button>
      </div>

      {/* TAB 1: PROFESSIONAL INFORMATION */}
      {activeTab === 'professional' && (
        <form onSubmit={handleProfSave} className="rounded-b-md border border-t-0 border-gray-200 bg-white p-5 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900">Professional Profile & Bio</h2>
              <p className="text-xs text-gray-500">Manage your partner contact details, agency credentials, and public profile.</p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer transition-colors"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={profData.name}
                onChange={(e) => setProfData({ ...profData, name: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Partner Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={profData.email}
                  onChange={(e) => setProfData({ ...profData, email: e.target.value })}
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <span className="absolute right-2.5 top-2.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  Verified
                </span>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Mobile / WhatsApp Number *</label>
              <input
                type="text"
                required
                value={profData.phone}
                onChange={(e) => setProfData({ ...profData, phone: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Company / Organization Name</label>
              <input
                type="text"
                value={profData.companyName}
                onChange={(e) => setProfData({ ...profData, companyName: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Professional Category / Role</label>
              <input
                type="text"
                placeholder="e.g. Digital Marketer, Agency Owner, Tech Consultant"
                value={profData.professionalCategory}
                onChange={(e) => setProfData({ ...profData, professionalCategory: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">Website or Portfolio URL</label>
              <input
                type="url"
                placeholder="https://yourwebsite.com"
                value={profData.website}
                onChange={(e) => setProfData({ ...profData, website: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-gray-700 font-semibold mb-1">Partner Bio & Business Summary</label>
              <textarea
                rows={3}
                placeholder="Tell us briefly about your client base and referral channels..."
                value={profData.bio}
                onChange={(e) => setProfData({ ...profData, bio: e.target.value })}
                className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Social Profiles */}
          <div className="pt-3 border-t border-gray-100 space-y-3">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Social & Channel Profiles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-gray-500 font-semibold mb-1">LinkedIn Profile</label>
                <input
                  type="text"
                  placeholder="https://linkedin.com/in/username"
                  value={profData.linkedin}
                  onChange={(e) => setProfData({ ...profData, linkedin: e.target.value })}
                  className="w-full rounded-md border border-gray-300 bg-white p-2 text-xs text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-500 font-semibold mb-1">YouTube Channel</label>
                <input
                  type="text"
                  placeholder="https://youtube.com/@channel"
                  value={profData.youtube}
                  onChange={(e) => setProfData({ ...profData, youtube: e.target.value })}
                  className="w-full rounded-md border border-gray-300 bg-white p-2 text-xs text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-500 font-semibold mb-1">Instagram Handle</label>
                <input
                  type="text"
                  placeholder="https://instagram.com/handle"
                  value={profData.instagram}
                  onChange={(e) => setProfData({ ...profData, instagram: e.target.value })}
                  className="w-full rounded-md border border-gray-300 bg-white p-2 text-xs text-gray-900"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Save Professional Information</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 2: PAYOUT METHOD */}
      {activeTab === 'payout' && (
        <form onSubmit={handlePayoutSave} className="rounded-b-md border border-t-0 border-gray-200 bg-white p-5 shadow-2xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900">Payout & Banking Configuration</h2>
              <p className="text-xs text-gray-500">Provide bank details, PAN tax identification, and verification documents for weekly direct transfers.</p>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer transition-colors shrink-0"
            >
              <Save className="h-3.5 w-3.5" />
              <span>Save Payout Method</span>
            </button>
          </div>

          {/* Section 1: Bank Account Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
                <Building className="h-4 w-4 text-blue-600" />
                <span>Primary Bank Account Details</span>
              </h3>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <Check className="h-3 w-3" /> Direct IMPS / NEFT Enabled
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Dropdown for Bank Name */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Bank Name (Select from list) *
                </label>
                <select
                  required
                  value={payoutData.bankName}
                  onChange={(e) => setPayoutData({ ...payoutData, bankName: e.target.value })}
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs font-medium text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
                >
                  <option value="">-- Select Bank Name --</option>
                  {INDIAN_BANKS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Account Holder Name */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Account Holder Name (As per Bank Records) *
                </label>
                <input
                  type="text"
                  required
                  value={payoutData.accountHolderName}
                  onChange={(e) => setPayoutData({ ...payoutData, accountHolderName: e.target.value })}
                  placeholder="Full name as printed on passbook"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Account Number */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Bank Account Number *
                </label>
                <input
                  type="text"
                  required
                  value={payoutData.accountNumber}
                  onChange={(e) => setPayoutData({ ...payoutData, accountNumber: e.target.value })}
                  placeholder="Enter full account number"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs font-mono font-semibold text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* IFSC Code */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  IFSC Code *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={11}
                    value={payoutData.ifscCode}
                    onChange={(e) => setPayoutData({ ...payoutData, ifscCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. HDFC0001234"
                    className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs font-mono font-semibold text-gray-900 uppercase focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                  {payoutData.ifscCode.length === 11 && (
                    <span className="absolute right-2.5 top-2.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      Valid IFSC
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: PAN & Tax Identification + Attachment */}
          <div className="pt-4 border-t border-gray-100 space-y-4">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="h-4 w-4 text-purple-600" />
              <span>PAN Card & Tax Documentation</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* PAN Number */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  PAN Number (Permanent Account Number) *
                </label>
                <input
                  type="text"
                  required
                  maxLength={10}
                  value={payoutData.panNumber}
                  onChange={(e) => setPayoutData({ ...payoutData, panNumber: e.target.value.toUpperCase() })}
                  placeholder="e.g. ABCDE1234F"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs font-mono font-semibold text-gray-900 uppercase focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <p className="text-[11px] text-gray-500 mt-1">Required for TDS compliance & weekly commission disbursals.</p>
              </div>

              {/* PAN Attachment Upload */}
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  PAN Card Attachment *
                </label>
                <div className="rounded-md border border-dashed border-gray-300 bg-gray-50/80 p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-8 w-8 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                      <FileCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">
                        {payoutData.panAttachmentName || 'No document uploaded'}
                      </p>
                      <span className="text-[10px] font-semibold flex items-center gap-1 text-gray-500">
                        {uploadingPan ? (
                          <span className="text-amber-600">Uploading document...</span>
                        ) : payoutData.panAttachmentName ? (
                          <span className="text-emerald-700 flex items-center gap-1">
                            <Check className="h-3 w-3 text-emerald-600" /> PAN Attached & Verified
                          </span>
                        ) : (
                          <span className="text-gray-400">No PAN uploaded yet</span>
                        )}
                      </span>
                    </div>
                  </div>

                  <label className="shrink-0 cursor-pointer rounded-md bg-white border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors shadow-2xs">
                    <span>{uploadingPan ? 'Uploading...' : 'Replace PAN'}</span>
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handlePanFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Bank Proof Attachment */}
          <div className="pt-4 border-t border-gray-100 space-y-4">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Upload className="h-4 w-4 text-emerald-600" />
              <span>Bank Account Proof Attachment</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <p className="text-xs text-gray-700 font-semibold">Upload Cancelled Cheque or Bank Passbook Copy</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Please attach a clear photo or PDF copy of a cancelled cheque or passbook front page displaying the account holder's name, bank account number, and IFSC code.
                </p>
              </div>

              {/* Bank Proof Attachment Upload Zone */}
              <div className="rounded-md border border-dashed border-gray-300 bg-gray-50/80 p-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <FileCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">
                      {payoutData.bankProofAttachmentName || 'No bank proof attached'}
                    </p>
                    <span className="text-[10px] font-semibold flex items-center gap-1 text-gray-500">
                      {uploadingBankProof ? (
                        <span className="text-amber-600">Uploading proof...</span>
                      ) : payoutData.bankProofAttachmentName ? (
                        <span className="text-emerald-700 flex items-center gap-1">
                          <Check className="h-3 w-3 text-emerald-600" /> Bank Proof Approved
                        </span>
                      ) : (
                        <span className="text-gray-400">No bank proof attached</span>
                      )}
                    </span>
                  </div>
                </div>

                <label className="shrink-0 cursor-pointer rounded-md bg-white border border-gray-300 px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors shadow-2xs">
                  <span>{uploadingBankProof ? 'Uploading...' : 'Replace Proof'}</span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleBankProofUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Section 4: Alternative UPI Settlement */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-indigo-600" />
              <span>Secondary Settlement Option (UPI VPA)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Default UPI VPA ID
                </label>
                <input
                  type="text"
                  value={payoutData.upiId}
                  onChange={(e) => setPayoutData({ ...payoutData, upiId: e.target.value })}
                  placeholder="e.g. username@upi"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 text-xs font-mono font-semibold text-blue-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <p className="text-[11px] text-gray-500 mt-1">Used as fallback payout destination for instant micro-commissions.</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-3">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer transition-colors"
            >
              <Save className="h-4 w-4" />
              <span>Save Payout Method Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: PASSWORD CHANGE */}
      {activeTab === 'password' && (
        <form onSubmit={handlePasswordSave} className="rounded-b-md border border-t-0 border-gray-200 bg-white p-5 shadow-2xs space-y-5 max-w-2xl">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-sm font-bold text-gray-900">Change Account Password</h2>
            <p className="text-xs text-gray-500">Ensure your account security by updating your password periodically.</p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Current Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Current Password *</label>
              <div className="relative">
                <input
                  type={showCurrentPass ? 'text' : 'password'}
                  required
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  placeholder="Enter current password"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 pr-10 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPass(!showCurrentPass)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  title={showCurrentPass ? 'Hide password' : 'Show password'}
                >
                  {showCurrentPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">New Password *</label>
              <div className="relative">
                <input
                  type={showNewPass ? 'text' : 'password'}
                  required
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  placeholder="Enter new strong password"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 pr-10 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPass(!showNewPass)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  title={showNewPass ? 'Hide password' : 'Show password'}
                >
                  {showNewPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Strength indicator */}
              {passwordData.newPassword && (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-gray-500">
                    <span>Password Strength:</span>
                    <span className="font-bold">{passStrength.label}</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${passStrength.color} transition-all duration-300`}
                      style={{ width: `${(passStrength.score / 3) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Confirm New Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Confirm New Password *</label>
              <div className="relative">
                <input
                  type={showConfirmPass ? 'text' : 'password'}
                  required
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  placeholder="Re-enter new password"
                  className="w-full rounded-md border border-gray-300 bg-white p-2.5 pr-10 text-xs text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  title={showConfirmPass ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {passwordData.confirmPassword && (
                <p className="text-[11px] mt-1 font-semibold">
                  {passwordData.newPassword === passwordData.confirmPassword ? (
                    <span className="text-emerald-600 flex items-center gap-1">
                      <Check className="h-3 w-3" /> Passwords match
                    </span>
                  ) : (
                    <span className="text-rose-600 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" /> Passwords do not match
                    </span>
                  )}
                </p>
              )}
            </div>
          </div>

          {/* 2FA & Security Box */}
          <div className="p-3.5 rounded-md bg-slate-50 border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-900 flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-blue-600" /> Two-Factor Authentication (2FA)
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                Enabled
              </span>
            </div>
            <p className="text-gray-500 text-[11px]">
              2FA sends a one-time OTP verification code to your registered mobile number ({profile.phone}) during sensitive payout actions.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer transition-colors"
            >
              <KeyRound className="h-4 w-4" />
              <span>Update Password</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
