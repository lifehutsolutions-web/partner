import React from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Target, Plus, TrendingUp, Users, ShoppingBag } from 'lucide-react';

export const CampaignsView: React.FC = () => {
  const { campaigns, openReferralModalForProduct } = usePartner();

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Partner Campaign Tracker
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Monitor and optimize custom promotional campaigns across social media, broadcast groups, and ads.
          </p>
        </div>

        <button
          onClick={() => openReferralModalForProduct('prod-smart-quote')}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>New Campaign Link</span>
        </button>
      </div>

      {/* Campaign List Table */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Campaign Name</th>
                <th className="py-2.5 px-3">Target Product</th>
                <th className="py-2.5 px-3">Source / Medium</th>
                <th className="py-2.5 px-3">Clicks</th>
                <th className="py-2.5 px-3">Leads</th>
                <th className="py-2.5 px-3">Sales</th>
                <th className="py-2.5 px-3">Gross Revenue</th>
                <th className="py-2.5 px-3">profit</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
              {campaigns.map((cmp) => (
                <tr key={cmp.id} className="hover:bg-gray-50">
                  <td className="py-2.5 px-3 font-bold text-gray-900">{cmp.name}</td>
                  <td className="py-2.5 px-3 font-semibold text-gray-800">{cmp.productName}</td>
                  <td className="py-2.5 px-3 text-blue-600">
                    {cmp.source} / {cmp.medium}
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{cmp.clicks}</td>
                  <td className="py-2.5 px-3 font-semibold text-gray-800">{cmp.leads}</td>
                  <td className="py-2.5 px-3 font-bold text-gray-900">{cmp.sales}</td>
                  <td className="py-2.5 px-3 font-bold text-gray-900">₹{cmp.revenue.toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-600">₹{cmp.profit.toFixed(2)}</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={cmp.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
