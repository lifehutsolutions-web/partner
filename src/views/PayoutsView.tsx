import React from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { MetricCard } from '../components/common/MetricCard';
import {
  Wallet,
  Clock,
  CheckCircle2,
  Building2,
  QrCode,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Lock
} from 'lucide-react';

export const PayoutsView: React.FC = () => {
  const {
    availableForPayout,
    pendingCommission,
    lifetimePaidOut,
    payouts,
    setIsPayoutModalOpen,
    navigateTo,
    profile
  } = usePartner();

  const hasUpi = Boolean(profile.payoutDetails?.upiId);
  const hasBank = Boolean(profile.payoutDetails?.bankName || profile.payoutDetails?.accountNumber);

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl flex items-center gap-2">
            Payout Management
            <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Automated Weekly
            </span>
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Weekly payments process whatever you earned with no minimum threshold, transferred directly to your bank account or UPI ID.
          </p>
        </div>

        <button
          onClick={() => setIsPayoutModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-2xs transition-colors shrink-0"
        >
          <Wallet className="h-3.5 w-3.5" />
          <span>Weekly Payout Details</span>
        </button>
      </div>

      {/* Payout Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Available Balance"
          value={`₹${(availableForPayout ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          badge="Ready"
          subtext="Available for weekly payout"
          icon={<Wallet className="h-4 w-4" />}
          highlight={true}
        />

        <MetricCard
          title="Pending Hold Balance"
          value={`₹${(pendingCommission ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtext="Unlocks after refund period"
          icon={<Clock className="h-4 w-4" />}
        />

        <MetricCard
          title="Lifetime Paid Out"
          value={`₹${(lifetimePaidOut ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtext="Transferred to your accounts"
          icon={<CheckCircle2 className="h-4 w-4" />}
        />

        <MetricCard
          title="Minimum Threshold"
          value="None (₹0)"
          subtext="Weekly payout whatever earned"
          icon={<ShieldCheck className="h-4 w-4" />}
        />
      </div>

      {/* Account Payout Destinations Card */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <div>
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Configured Payout Destinations</h2>
            <p className="text-[11px] text-gray-500">Verified accounts for commission disbursements</p>
          </div>
          {hasUpi || hasBank ? (
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> Account Verified
            </span>
          ) : (
            <button
              onClick={() => navigateTo('profile')}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
            >
              <span>Add Payout Details →</span>
            </button>
          )}
        </div>

        {!hasUpi && !hasBank ? (
          <div className="p-4 rounded-md bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="font-bold">No payout destinations linked yet.</p>
              <p className="text-[11px] text-amber-700 mt-0.5">
                Add your bank account details or UPI ID in your Profile settings to receive weekly automatic transfers.
              </p>
            </div>
            <button
              onClick={() => navigateTo('profile')}
              className="shrink-0 rounded-md bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs px-3 py-1.5 shadow-2xs transition-colors"
            >
              Configure in Profile
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
            {hasUpi && (
              <div className="flex items-center gap-2.5 p-3 rounded-md border border-gray-200 bg-gray-50/70">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
                  UPI
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">{profile.payoutDetails.upiId}</div>
                  <div className="text-[10px] text-gray-500">Instant UPI VPA • Active Destination</div>
                </div>
              </div>
            )}

            {hasBank && (
              <div className="flex items-center gap-2.5 p-3 rounded-md border border-gray-200 bg-gray-50/70">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-emerald-100 text-emerald-700 font-bold text-xs shrink-0">
                  BANK
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">
                    {profile.payoutDetails.bankName || 'Bank Account'} {profile.payoutDetails.accountNumberMasked ? `(${profile.payoutDetails.accountNumberMasked})` : ''}
                  </div>
                  <div className="text-[10px] text-gray-500">
                    {profile.payoutDetails.ifscCode ? `NEFT / RTGS • IFSC: ${profile.payoutDetails.ifscCode}` : 'Direct Bank Settlement'}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Payout History Ledger Table */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="border-b border-gray-100 pb-2.5">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Payout Transfer History</h2>
          <p className="text-[11px] text-gray-500">Audit trail of all requested and completed payouts</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Payout ID</th>
                <th className="py-2.5 px-3">Request Date</th>
                <th className="py-2.5 px-3">Payout Method</th>
                <th className="py-2.5 px-3">Destination</th>
                <th className="py-2.5 px-3">Amount</th>
                <th className="py-2.5 px-3">Transaction Ref</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
              {payouts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500">
                    No payout transfers requested yet.
                  </td>
                </tr>
              ) : (
                payouts.map((po) => (
                  <tr key={po.id} className="hover:bg-gray-50">
                    <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{po.payoutId}</td>
                    <td className="py-2.5 px-3 text-gray-500">{po.requestDate}</td>
                    <td className="py-2.5 px-3 font-semibold text-gray-800">{po.method}</td>
                    <td className="py-2.5 px-3 text-gray-600 font-mono">{po.destinationMasked}</td>
                    <td className="py-2.5 px-3 font-bold text-gray-900">₹{po.amount.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3 text-gray-500 font-mono text-[10px]">
                      {po.transactionRef || 'Pending Processing'}
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusBadge status={po.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
