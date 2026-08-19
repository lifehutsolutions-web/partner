import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { PayoutRecord } from '../../types';
import {
  Wallet,
  CheckCircle,
  Clock,
  Send,
  Building2,
  QrCode,
  DollarSign,
  AlertCircle,
  X
} from 'lucide-react';

export const AdminPayoutsView: React.FC = () => {
  const { payouts, disbursePayout } = usePartner();

  const [selectedPayout, setSelectedPayout] = useState<PayoutRecord | null>(null);
  const [utrRefInput, setUtrRefInput] = useState('');

  const pendingPayouts = payouts.filter(
    (p) => p.status === 'Processing' || p.status === 'Pending Verification'
  );
  const completedPayouts = payouts.filter((p) => p.status === 'Completed');

  const handleDisburseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPayout) return;

    disbursePayout(selectedPayout.id, utrRefInput.trim() || `UTR-IN88219902`);
    setSelectedPayout(null);
    setUtrRefInput('');
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-purple-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
              Admin Module
            </span>
            <span className="text-xs text-gray-500">Weekly Payouts Disbursal</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl mt-0.5 flex items-center gap-2">
            <Wallet className="h-5 w-5 text-purple-700" />
            Weekly Partner Disbursals
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Process automated weekly partner payouts, upload banking UTR references, and confirm disbursal status.
          </p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded p-2.5 text-xs shrink-0">
          <div className="text-[10px] text-emerald-800 font-extrabold uppercase">Next Auto-Payout Cycle</div>
          <div className="font-extrabold text-emerald-900 text-sm mt-0.5">Monday @ 10:00 AM IST</div>
        </div>
      </div>

      {/* Pending Disbursals Section */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <h2 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-amber-600" />
          Pending Payout Requests ({pendingPayouts.length})
        </h2>

        {pendingPayouts.length === 0 ? (
          <div className="py-6 text-center text-xs text-gray-500 bg-gray-50 rounded border border-dashed border-gray-200">
            No pending payout requests requiring disbursal.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-2.5 px-3">Payout ID & Date</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Transfer Method</th>
                  <th className="py-2.5 px-3">Target Address</th>
                  <th className="py-2.5 px-3 text-right">Disbursal Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {pendingPayouts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="py-2.5 px-3 font-mono">
                      <div className="font-bold text-gray-900">{p.payoutId}</div>
                      <div className="text-[10px] text-gray-400">{p.requestDate}</div>
                    </td>
                    <td className="py-2.5 px-3 font-mono font-extrabold text-emerald-700 text-sm">
                      ₹{p.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-semibold text-gray-800 bg-gray-100 px-2 py-0.5 rounded text-[11px]">
                        {p.method}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-gray-900 font-bold">{p.destinationMasked}</td>
                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => setSelectedPayout(p)}
                        className="inline-flex items-center gap-1 rounded bg-purple-700 px-3 py-1 text-xs font-bold text-white hover:bg-purple-800 shadow-2xs"
                      >
                        <Send className="h-3 w-3" />
                        <span>Disburse Now</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Completed Disbursals History */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <h2 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-1.5">
          <CheckCircle className="h-4 w-4 text-emerald-600" />
          Disbursed Payout History
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Payout ID</th>
                <th className="py-2.5 px-3">Disbursed Amount</th>
                <th className="py-2.5 px-3">Method & Destination</th>
                <th className="py-2.5 px-3">Bank UTR Reference</th>
                <th className="py-2.5 px-3">Disbursal Date</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {completedPayouts.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{p.payoutId}</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-emerald-700">
                    ₹{p.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3">
                    <div>{p.method}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{p.destinationMasked}</div>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 inline-block my-1">
                    {p.transactionRef || 'UTR-88190012'}
                  </td>
                  <td className="py-2.5 px-3 text-gray-500">{p.processedDate || p.requestDate}</td>
                  <td className="py-2.5 px-3">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      Disbursed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Disburse Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Send className="h-4 w-4 text-purple-700" />
                Confirm Bank Disbursal
              </h3>
              <button
                onClick={() => setSelectedPayout(null)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleDisburseSubmit} className="mt-4 space-y-3 text-xs">
              <div className="bg-purple-50 p-3 rounded border border-purple-100 text-purple-900">
                <div className="text-[10px] uppercase font-bold text-purple-700">Disbursal Target</div>
                <div className="text-base font-extrabold text-purple-950 mt-0.5">
                  ₹{selectedPayout.amount.toLocaleString('en-IN')}
                </div>
                <div className="text-xs font-mono font-bold mt-1 text-purple-900">
                  {selectedPayout.method}: {selectedPayout.destinationMasked}
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Bank UTR / Transaction Reference Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. UTR-IN901823901"
                  value={utrRefInput}
                  onChange={(e) => setUtrRefInput(e.target.value)}
                  className="w-full rounded border border-gray-300 p-2 font-mono text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedPayout(null)}
                  className="rounded border border-gray-300 px-3 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-purple-700 px-4 py-1.5 font-bold text-white hover:bg-purple-800 shadow-2xs"
                >
                  Mark Disbursed
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
