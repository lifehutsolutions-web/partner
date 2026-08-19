import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  Users,
  Search,
  Building,
  Mail,
  Phone,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  ShoppingBag,
  Eye,
  X,
  ExternalLink,
  ShieldCheck,
  Award
} from 'lucide-react';
import { RegisteredPartner } from '../../types';

export const AdminPartnersView: React.FC = () => {
  const { registeredPartners = [], sales = [], navigateTo } = usePartner();
  const [searchQuery, setSearchQuery] = useState('');
  const [payoutFilter, setPayoutFilter] = useState<'all' | 'configured' | 'pending'>('all');
  const [selectedPartner, setSelectedPartner] = useState<RegisteredPartner | null>(null);

  const safePartners = Array.isArray(registeredPartners) ? registeredPartners : [];
  const safeSales = Array.isArray(sales) ? sales : [];

  // Filter partners
  const filteredPartners = safePartners.filter((p) => {
    if (!p) return false;
    const name = (p.name || '').toLowerCase();
    const email = (p.email || '').toLowerCase();
    const partnerId = (p.partnerId || '').toLowerCase();
    const company = (p.companyName || p.companyWebsite || '').toLowerCase();
    const phone = (p.phone || p.mobileNumber || '').toLowerCase();
    const q = searchQuery.toLowerCase();

    const matchesSearch =
      name.includes(q) ||
      email.includes(q) ||
      partnerId.includes(q) ||
      company.includes(q) ||
      phone.includes(q);

    const hasPayout = Boolean(
      p.payoutDetails?.bankName ||
      p.payoutDetails?.accountNumber ||
      p.payoutDetails?.upiId
    );

    const matchesPayout =
      payoutFilter === 'all' ||
      (payoutFilter === 'configured' && hasPayout) ||
      (payoutFilter === 'pending' && !hasPayout);

    return matchesSearch && matchesPayout;
  });

  // Calculate real platform aggregates (No fake data)
  const totalPartnersCount = safePartners.length;
  const activePartnersCount = safePartners.filter((p) => p.status === 'active').length;
  const totalSalesCount = safePartners.reduce((acc, p) => acc + (p.salesCount || 0), 0);
  const totalCommissionDistributed = safePartners.reduce(
    (acc, p) => acc + (p.totalCommissionEarned || 0),
    0
  );

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-purple-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
              Admin Console
            </span>
            <span className="text-xs text-gray-500">• Real-Time Firestore Directory</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl mt-0.5 flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-700" />
            Registered Partner Accounts & Sales Breakdown
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            View live registered partner profiles, bank and payout details, and partner-wise sales performance.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="rounded-md bg-purple-50 border border-purple-200 px-3 py-1.5 text-xs">
            <span className="text-gray-500">Total Registered:</span>{' '}
            <span className="font-extrabold text-purple-900">{totalPartnersCount}</span>
          </div>
        </div>
      </div>

      {/* KPI Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Registered Partners
            </span>
            <div className="rounded-md bg-purple-50 p-1.5 text-purple-700">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">
            {totalPartnersCount}
          </div>
          <div className="text-[10px] text-gray-500 mt-0.5">
            {activePartnersCount} active in program
          </div>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Partnerwise Total Sales
            </span>
            <div className="rounded-md bg-blue-50 p-1.5 text-blue-600">
              <ShoppingBag className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">
            {totalSalesCount}
          </div>
          <div className="text-[10px] text-blue-600 font-semibold mt-0.5">
            Real orders placed
          </div>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Total Commission Pool
            </span>
            <div className="rounded-md bg-emerald-50 p-1.5 text-emerald-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">
            ₹{totalCommissionDistributed.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            Calculated across partners
          </div>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Banking Status
            </span>
            <div className="rounded-md bg-amber-50 p-1.5 text-amber-600">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">
            {safePartners.filter((p) => p.payoutDetails?.bankName || p.payoutDetails?.upiId).length} / {totalPartnersCount}
          </div>
          <div className="text-[10px] text-gray-500 mt-0.5">
            Payout methods configured
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by Partner ID, Name, Email, Company, or Phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded border border-gray-300 bg-gray-50 pl-8 pr-3 py-1.5 text-xs text-gray-900 focus:border-purple-600 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-gray-500 font-semibold">Payout Config:</span>
          <select
            value={payoutFilter}
            onChange={(e) => setPayoutFilter(e.target.value as any)}
            className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1.5 text-xs font-semibold text-gray-700 focus:border-purple-600 focus:bg-white"
          >
            <option value="all">All Partners</option>
            <option value="configured">Bank/UPI Configured</option>
            <option value="pending">Pending Configuration</option>
          </select>
        </div>
      </div>

      {/* Registered Partners Table */}
      <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Partner ID & Joined</th>
                <th className="py-2.5 px-3">Partner Profile</th>
                <th className="py-2.5 px-3">Company / Website</th>
                <th className="py-2.5 px-3">Contact Details</th>
                <th className="py-2.5 px-3">Payout & Banking</th>
                <th className="py-2.5 px-3 text-center">Sales Count</th>
                <th className="py-2.5 px-3">Earnings</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {filteredPartners.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-gray-500 text-xs">
                    <div className="flex flex-col items-center justify-center gap-1">
                      <Users className="h-8 w-8 text-gray-300" />
                      <span className="font-semibold text-gray-700">No partner accounts found</span>
                      <span className="text-[11px] text-gray-400">
                        {totalPartnersCount === 0
                          ? 'New partner registrations will appear here automatically in real time.'
                          : 'Try changing your search keywords or filter selection.'}
                      </span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredPartners.map((partner) => {
                  const hasBank = Boolean(partner.payoutDetails?.bankName && partner.payoutDetails?.accountNumber);
                  const hasUpi = Boolean(partner.payoutDetails?.upiId);

                  return (
                    <tr key={partner.uid} className="hover:bg-gray-50/80 transition-colors">
                      {/* Partner ID & Registration Date */}
                      <td className="py-2.5 px-3 font-mono">
                        <div className="font-bold text-purple-900">{partner.partnerId}</div>
                        <div className="text-[10px] text-gray-400">
                          {partner.createdAt?.toDate
                            ? partner.createdAt.toDate().toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                              })
                            : 'Registered'}
                        </div>
                      </td>

                      {/* Partner Profile & Name */}
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          {partner.avatarUrl && partner.avatarUrl.startsWith('http') && !partner.avatarUrl.includes('images.unsplash.com') ? (
                            <img
                              src={partner.avatarUrl}
                              alt={partner.name}
                              className="h-7 w-7 rounded-full object-cover border border-purple-200 shrink-0"
                            />
                          ) : (
                            <div className="h-7 w-7 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-[10px] shrink-0 border border-purple-200">
                              {(partner.name || partner.email || 'P').substring(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="font-bold text-gray-900 truncate max-w-[140px]">
                              {partner.name || '—'}
                            </div>
                            <span className="inline-flex items-center rounded bg-purple-50 px-1.5 py-0.2 text-[9px] font-bold text-purple-700 border border-purple-100 uppercase">
                              {partner.role || 'Partner'}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Company & Website */}
                      <td className="py-2.5 px-3">
                        {partner.companyName || partner.companyWebsite || partner.website ? (
                          <div className="max-w-[150px]">
                            {partner.companyName && (
                              <div className="font-semibold text-gray-900 truncate">
                                {partner.companyName}
                              </div>
                            )}
                            {(partner.website || partner.companyWebsite) && (
                              <div className="text-[10px] text-blue-600 truncate flex items-center gap-0.5">
                                <Building className="h-2.5 w-2.5 shrink-0" />
                                <span>{partner.website || partner.companyWebsite}</span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400 font-mono text-xs">—</span>
                        )}
                      </td>

                      {/* Contact Info */}
                      <td className="py-2.5 px-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1 text-gray-900 truncate max-w-[160px]">
                            <Mail className="h-3 w-3 text-gray-400 shrink-0" />
                            <span className="truncate">{partner.email || '—'}</span>
                          </div>
                          {(partner.phone || partner.mobileNumber) && (
                            <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono">
                              <Phone className="h-2.5 w-2.5 text-gray-400 shrink-0" />
                              <span>{partner.phone || partner.mobileNumber}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Payout & Banking */}
                      <td className="py-2.5 px-3">
                        {hasBank ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1 text-emerald-700 font-bold">
                              <CheckCircle2 className="h-3 w-3" />
                              <span className="truncate max-w-[120px]">{partner.payoutDetails?.bankName}</span>
                            </div>
                            <div className="text-[10px] font-mono text-gray-600">
                              {partner.payoutDetails?.accountNumberMasked || (partner.payoutDetails?.accountNumber ? `****${partner.payoutDetails.accountNumber.slice(-4)}` : '')}
                            </div>
                          </div>
                        ) : hasUpi ? (
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1 text-blue-700 font-bold">
                              <CheckCircle2 className="h-3 w-3" />
                              <span>UPI Configured</span>
                            </div>
                            <div className="text-[10px] font-mono text-gray-600 truncate max-w-[120px]">
                              {partner.payoutDetails?.upiId}
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400 font-mono text-xs">—</span>
                        )}
                      </td>

                      {/* Sales Count */}
                      <td className="py-2.5 px-3 text-center font-mono">
                        <span className="inline-block rounded bg-purple-50 px-2 py-0.5 text-xs font-extrabold text-purple-900 border border-purple-100">
                          {partner.salesCount}
                        </span>
                      </td>

                      {/* Earnings */}
                      <td className="py-2.5 px-3 font-mono font-bold text-gray-900">
                        <div>₹{(partner.totalSalesValue || 0).toLocaleString('en-IN')}</div>
                        <div className="text-[10px] text-emerald-600">
                          Comm: ₹{(partner.totalCommissionEarned || 0).toLocaleString('en-IN')}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => setSelectedPartner(partner)}
                          className="inline-flex items-center gap-1 rounded bg-purple-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-purple-800 transition-colors shadow-2xs cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          <span>View Details</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Partner Details Modal */}
      {selectedPartner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-xl rounded-xl bg-white p-6 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2.5">
                {selectedPartner.avatarUrl && selectedPartner.avatarUrl.startsWith('http') && !selectedPartner.avatarUrl.includes('images.unsplash.com') ? (
                  <img
                    src={selectedPartner.avatarUrl}
                    alt={selectedPartner.name}
                    className="h-10 w-10 rounded-full object-cover border border-purple-200"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-sm border border-purple-200">
                    {(selectedPartner.name || selectedPartner.email || 'P').substring(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <h3 className="text-base font-bold text-gray-900 leading-tight">
                    {selectedPartner.name || '—'}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-purple-700 font-mono font-bold mt-0.5">
                    <span>ID: {selectedPartner.partnerId}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600 font-sans">{selectedPartner.role}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedPartner(null)}
                className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Performance Stats Grid */}
            <div className="grid grid-cols-3 gap-2 rounded-lg bg-purple-50/70 p-3 text-center border border-purple-100">
              <div>
                <div className="text-[10px] font-bold uppercase text-purple-900">Total Sales Count</div>
                <div className="text-lg font-extrabold text-purple-950 mt-0.5">
                  {selectedPartner.salesCount}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase text-purple-900">Gross Sales Value</div>
                <div className="text-lg font-extrabold text-purple-950 mt-0.5">
                  ₹{(selectedPartner.totalSalesValue || 0).toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold uppercase text-emerald-800">Earned Commission</div>
                <div className="text-lg font-extrabold text-emerald-700 mt-0.5">
                  ₹{(selectedPartner.totalCommissionEarned || 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            {/* Contact & Company Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-gray-200 p-3 space-y-2 bg-gray-50/50">
                <div className="font-bold uppercase text-[10px] tracking-wider text-purple-900">
                  Account & Contact
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Email Address:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.email || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Phone Number:</span>
                  <span className="font-semibold text-gray-800 font-mono">{selectedPartner.phone || selectedPartner.mobileNumber || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Account Status:</span>
                  <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    {selectedPartner.status}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-gray-200 p-3 space-y-2 bg-gray-50/50">
                <div className="font-bold uppercase text-[10px] tracking-wider text-purple-900">
                  Organization / Entity
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Company Name:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.companyName || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Website:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.website || selectedPartner.companyWebsite || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Professional Category:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.professionalCategory || '—'}</span>
                </div>
              </div>
            </div>

            {/* Bank & Payout Configuration */}
            <div className="rounded-lg border border-gray-200 p-3 space-y-2 bg-white text-xs">
              <div className="flex items-center justify-between">
                <div className="font-bold text-gray-900 uppercase text-[10px] tracking-wider text-purple-900 flex items-center gap-1.5">
                  <CreditCard className="h-3.5 w-3.5 text-purple-700" />
                  <span>Banking & Payout Account Configuration</span>
                </div>
                {selectedPartner.payoutDetails?.bankName || selectedPartner.payoutDetails?.upiId ? (
                  <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" /> Configured
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> Not Configured
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-gray-500 block text-[10px]">Payout Method:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.payoutDetails?.method || (selectedPartner.payoutDetails?.bankName ? 'Bank Transfer' : selectedPartner.payoutDetails?.upiId ? 'UPI' : '—')}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Bank Name:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.payoutDetails?.bankName || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Account Holder Name:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.payoutDetails?.accountHolderName || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Account Number:</span>
                  <span className="font-mono font-semibold text-gray-800">
                    {selectedPartner.payoutDetails?.accountNumber || selectedPartner.payoutDetails?.accountNumberMasked || '—'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">IFSC Code:</span>
                  <span className="font-mono font-semibold text-gray-800">{selectedPartner.payoutDetails?.ifscCode || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">UPI ID:</span>
                  <span className="font-mono font-semibold text-gray-800">{selectedPartner.payoutDetails?.upiId || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">PAN Number:</span>
                  <span className="font-mono font-semibold text-gray-800">{selectedPartner.payoutDetails?.panNumber || '—'}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">Bank Proof Document:</span>
                  <span className="font-semibold text-gray-800">{selectedPartner.payoutDetails?.bankProofAttachmentName || '—'}</span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end gap-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setSelectedPartner(null)}
                className="rounded-lg bg-gray-100 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
