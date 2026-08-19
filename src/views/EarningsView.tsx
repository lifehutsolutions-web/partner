import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { MetricCard } from '../components/common/MetricCard';
import {
  TrendingUp,
  Clock,
  CheckCircle2,
  Wallet,
  Search,
  Calendar,
  Download,
  Copy,
  Check,
  ShieldCheck
} from 'lucide-react';

export const EarningsView: React.FC = () => {
  const {
    totalCommissionEarned,
    pendingCommission,
    approvedCommission,
    availableForPayout,
    lifetimePaidOut,
    products,
    sales,
    payouts,
    profile,
    setIsPayoutModalOpen
  } = usePartner();

  const [activeSubTab, setActiveSubTab] = useState<'earnings' | 'payouts'>('earnings');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter sales for Earnings table
  const filteredSales = sales.filter((s) => {
    const query = searchQuery.toLowerCase();
    return (
      s.orderId.toLowerCase().includes(query) ||
      s.productName.toLowerCase().includes(query) ||
      s.customerName.toLowerCase().includes(query)
    );
  });

  const exportEarningsCsv = () => {
    const headers = ['Work Date,Item ID,Product Name,Customer,Order Amount,Commission Rate,Payable Commission,Type,Status\n'];
    const rows = filteredSales.map(
      (s) =>
        `${s.date},${s.orderId},"${s.productName}","${s.customerName}",₹${s.orderValue},${s.commissionRate}%,₹${s.commissionAmount.toFixed(2)},Sale,${s.status}\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Earnings_History_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  // Compute breakdown per product
  const productBreakdowns = products.map((prod) => {
    const prodSales = sales.filter((s) => s.productId === prod.id && s.status !== 'Cancelled');
    const salesCount = prodSales.length;
    const grossRev = prodSales.reduce((acc, s) => acc + s.orderValue, 0);
    const commEarned = prodSales.reduce((acc, s) => acc + s.commissionAmount, 0);
    const refunds = sales.filter((s) => s.productId === prod.id && s.status === 'Refunded').length;

    return {
      id: prod.id,
      name: prod.name,
      category: prod.category,
      salesCount,
      grossRev,
      rate: prod.commissionRate,
      commEarned,
      refunds,
      netComm: commEarned - (refunds * (prod.price * prod.commissionRate)) / 100,
    };
  });

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Past Earnings</h1>
        <p className="mt-0.5 text-xs text-gray-500">View detailed earnings and payout history.</p>
      </div>

      {/* Outlier-Style Sub-Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6">
          <button
            onClick={() => setActiveSubTab('earnings')}
            className={`py-2 px-1 border-b-2 text-xs font-extrabold transition-colors ${
              activeSubTab === 'earnings'
                ? 'border-orange-600 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Earnings
          </button>
          <button
            onClick={() => setActiveSubTab('payouts')}
            className={`py-2 px-1 border-b-2 text-xs font-extrabold transition-colors ${
              activeSubTab === 'payouts'
                ? 'border-orange-600 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Payouts
          </button>
        </nav>
      </div>

      {/* Sub-Tab 1: Earnings */}
      {activeSubTab === 'earnings' && (
        <div className="space-y-4">
          {/* Important Information Callout Banner (Matching Outlier) */}
          <div className="rounded-lg border border-gray-200 bg-gray-50/80 p-4 text-xs text-gray-600 space-y-1.5">
            <div className="font-bold text-gray-900 text-xs">Important information</div>
            <p className="text-[11px] leading-relaxed text-gray-600">
              Commissions from referral sales completed on Lifehut Solutions™ products update in real time. Accrued earnings enter a 14-day hold period to account for customer refund windows. Approved payouts are automatically processed weekly directly into your bank or UPI account.
            </p>
          </div>

          {/* Metric Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard
              title="Lifetime Earnings"
              value={`₹${(totalCommissionEarned ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              subtext="Total accrued partner commission"
              icon={<TrendingUp className="h-4 w-4" />}
              highlight={true}
            />
            <MetricCard
              title="Approved Balance"
              value={`₹${(approvedCommission ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              subtext="Passed refund window"
              icon={<CheckCircle2 className="h-4 w-4" />}
            />
            <MetricCard
              title="Pending Hold"
              value={`₹${(pendingCommission ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              subtext="In 14-day hold window"
              icon={<Clock className="h-4 w-4" />}
            />
            <MetricCard
              title="Lifetime Paid Out"
              value={`₹${(lifetimePaidOut ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              subtext="Transferred to bank/UPI"
              icon={<Wallet className="h-4 w-4" />}
            />
          </div>

          {/* Search, Filter & CSV Export Toolbar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[220px]">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Item ID, Product..."
                  className="w-full rounded-md border border-gray-300 bg-white py-1.5 pl-8 pr-3 text-xs text-gray-900 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-600 font-medium">
                <Calendar className="h-3.5 w-3.5 text-gray-400" />
                <span>All Date Ranges</span>
              </div>
            </div>

            <button
              onClick={exportEarningsCsv}
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-2xs shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download to CSV</span>
            </button>
          </div>

          {/* Earnings Ledger Table (Matching Outlier) */}
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-3.5">Work Date</th>
                    <th className="py-3 px-3.5">Item ID</th>
                    <th className="py-3 px-3.5">Product Name</th>
                    <th className="py-3 px-3.5">Order Amount</th>
                    <th className="py-3 px-3.5">Rate</th>
                    <th className="py-3 px-3.5">Payable</th>
                    <th className="py-3 px-3.5">Type</th>
                    <th className="py-3 px-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                  {filteredSales.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-gray-500">
                        No earnings entries found matching your search.
                      </td>
                    </tr>
                  ) : (
                    filteredSales.map((s) => (
                      <tr key={s.id} className="hover:bg-gray-50/80 transition-colors">
                        <td className="py-3 px-3.5 text-gray-600 whitespace-nowrap">{s.date}</td>
                        <td className="py-3 px-3.5 font-mono text-orange-600 font-bold whitespace-nowrap">
                          <span className="inline-flex items-center gap-1">
                            {s.orderId}
                            <button
                              onClick={() => copyToClipboard(s.orderId)}
                              title="Copy Item ID"
                              className="text-gray-400 hover:text-gray-700"
                            >
                              {copiedId === s.orderId ? (
                                <Check className="h-3 w-3 text-emerald-600" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          </span>
                        </td>
                        <td className="py-3 px-3.5 font-bold text-gray-900">{s.productName}</td>
                        <td className="py-3 px-3.5 text-gray-800">₹{s.orderValue.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-3.5 text-blue-600 font-bold">{s.commissionRate}%</td>
                        <td className="py-3 px-3.5 font-extrabold text-emerald-600">
                          ₹{s.commissionAmount.toFixed(2)}
                        </td>
                        <td className="py-3 px-3.5 text-gray-500 text-[11px] font-semibold">Sale</td>
                        <td className="py-3 px-3.5">
                          <StatusBadge status={s.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Product Breakdown Summary Table */}
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
            <div className="border-b border-gray-100 pb-2">
              <h2 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">Product Category Earnings Summary</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">Product</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Sales</th>
                    <th className="py-2.5 px-3">Gross Revenue</th>
                    <th className="py-2.5 px-3">Rate</th>
                    <th className="py-2.5 px-3 text-right">Net Commission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {productBreakdowns.map((pb) => (
                    <tr key={pb.id} className="hover:bg-gray-50">
                      <td className="py-2 px-3 font-bold text-gray-900">{pb.name}</td>
                      <td className="py-2 px-3 text-gray-500">{pb.category}</td>
                      <td className="py-2 px-3 font-semibold">{pb.salesCount}</td>
                      <td className="py-2 px-3 font-bold">₹{pb.grossRev.toLocaleString('en-IN')}</td>
                      <td className="py-2 px-3 text-blue-600 font-bold">{pb.rate}%</td>
                      <td className="py-2 px-3 text-right font-extrabold text-emerald-600">
                        ₹{pb.netComm.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: Payouts */}
      {activeSubTab === 'payouts' && (
        <div className="space-y-4">
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-2xs">
            <div>
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                Weekly Automated Payouts
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Every Monday 10:00 AM IST
                </span>
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                Weekly manual/automated payouts process whatever you earned—there is no minimum threshold. Direct fee-free transfer to your bank or UPI.
              </p>
            </div>

            <button
              onClick={() => setIsPayoutModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-2xs transition-colors shrink-0"
            >
              <Wallet className="h-3.5 w-3.5" />
              <span>Update Payout Details</span>
            </button>
          </div>

          {/* Payout Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard
              title="Available for Payout"
              value={`₹${availableForPayout.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              badge="Ready"
              subtext="Ready for weekly transfer"
              icon={<Wallet className="h-4 w-4" />}
              highlight={true}
            />
            <MetricCard
              title="Pending Hold Balance"
              value={`₹${pendingCommission.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              subtext="Unlocks after refund period"
              icon={<Clock className="h-4 w-4" />}
            />
            <MetricCard
              title="Lifetime Paid Out"
              value={`₹${lifetimePaidOut.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              subtext="Transferred to your bank/UPI"
              icon={<CheckCircle2 className="h-4 w-4" />}
            />
            <MetricCard
              title="Minimum Threshold"
              value="None (₹0)"
              subtext="Weekly payout for whatever earned"
              icon={<ShieldCheck className="h-4 w-4" />}
            />
          </div>

          {/* Configured Destinations */}
          <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-2xs space-y-2">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Configured Payout Destination</h3>
              <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Account Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 p-3 rounded-md border border-gray-200 bg-gray-50/70">
                <div className="flex h-9 w-9 items-center justify-center rounded bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
                  UPI
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">{profile.payoutDetails.upiId || 'rahul.kumar@okicici'}</div>
                  <div className="text-[10px] text-gray-500">Instant UPI VPA • Default Destination</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-md border border-gray-200 bg-gray-50/70">
                <div className="flex h-9 w-9 items-center justify-center rounded bg-emerald-100 text-emerald-700 font-bold text-xs shrink-0">
                  BANK
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-900">
                    {profile.payoutDetails.bankName || 'HDFC Bank'} ({profile.payoutDetails.accountNumberMasked || '****5689'})
                  </div>
                  <div className="text-[10px] text-gray-500">NEFT / RTGS Transfer • IFSC: HDFC0001234</div>
                </div>
              </div>
            </div>
          </div>

          {/* Payout History Ledger */}
          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
            <div className="border-b border-gray-100 pb-2">
              <h3 className="text-xs font-extrabold text-gray-900 uppercase tracking-wider">Payout History Ledger</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">Payout ID</th>
                    <th className="py-2.5 px-3">Request Date</th>
                    <th className="py-2.5 px-3">Method</th>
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
                        No payout transfers processed yet.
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
      )}
    </div>
  );
};

