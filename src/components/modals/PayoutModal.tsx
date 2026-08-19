import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  Wallet,
  Building2,
  QrCode,
  X,
  CalendarClock,
  Zap,
  AlertCircle
} from 'lucide-react';

export const PayoutModal: React.FC = () => {
  const {
    availableForPayout,
    isPayoutModalOpen,
    setIsPayoutModalOpen,
    navigateTo,
    profile
  } = usePartner();

  if (!isPayoutModalOpen) return null;

  const hasUpi = Boolean(profile.payoutDetails?.upiId);
  const hasBank = Boolean(profile.payoutDetails?.bankName || profile.payoutDetails?.accountNumber);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg rounded-md border border-gray-200 bg-white p-5 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-emerald-50 text-emerald-600">
              <Wallet className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Automated Weekly Payout Schedule</h3>
              <p className="text-[11px] text-gray-500">Zero-request automated disbursement system</p>
            </div>
          </div>
          <button onClick={() => setIsPayoutModalOpen(false)} className="rounded p-1 text-gray-400 hover:bg-gray-100 cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-md border border-emerald-200 bg-emerald-50/60 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Unpaid Earnings Balance</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                <Zap className="h-3 w-3" /> Auto Payout Active
              </span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-900 mt-1">
              ₹{(availableForPayout ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-[11px] text-emerald-700 mt-1">
              Next automated disbursement scheduled for <strong>Monday, 10:00 AM IST</strong>
            </p>
          </div>

          <div className="rounded-md border border-gray-200 bg-gray-50 p-3 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-gray-900">
              <CalendarClock className="h-4 w-4 text-blue-600" />
              <span>How Weekly Automated Payouts Work</span>
            </div>
            <ul className="space-y-1.5 text-gray-600 text-[11px] pl-5 list-disc">
              <li><strong>No Manual Request Needed:</strong> Your earnings automatically trigger every Monday morning.</li>
              <li><strong>Threshold:</strong> Zero minimum threshold constraint — whatever you earned in the week is automatically processed.</li>
              <li><strong>Processing Time:</strong> Direct UPI or IMPS Bank credit within 2-4 hours on payout day.</li>
            </ul>
          </div>

          <div className="rounded-md border border-gray-200 p-3 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-700">Configured Payout Destination:</span>
              {(hasUpi || hasBank) && (
                <span className="text-[10px] bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded font-mono">
                  {hasUpi ? 'UPI' : 'Bank Account'}
                </span>
              )}
            </div>

            {hasUpi ? (
              <div className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-gray-200 font-mono text-xs font-bold text-gray-800">
                <QrCode className="h-4 w-4 text-purple-600" />
                <span>{profile.payoutDetails?.upiId}</span>
              </div>
            ) : hasBank ? (
              <div className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-gray-200 font-mono text-xs font-bold text-gray-800">
                <Building2 className="h-4 w-4 text-blue-600" />
                <span>
                  {profile.payoutDetails?.bankName || 'Bank Account'} • {profile.payoutDetails?.accountNumberMasked || profile.payoutDetails?.accountNumber}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between p-2.5 bg-amber-50 rounded border border-amber-200 text-amber-900 text-xs">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                  <span>No payout method added yet.</span>
                </div>
                <button
                  onClick={() => {
                    setIsPayoutModalOpen(false);
                    navigateTo('profile');
                  }}
                  className="font-bold text-blue-700 hover:text-blue-900 text-xs underline cursor-pointer"
                >
                  Configure Payout Settings →
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setIsPayoutModalOpen(false)}
              className="w-full rounded bg-gray-900 py-2 text-xs font-bold text-white hover:bg-gray-800 cursor-pointer"
            >
              Got It, Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
