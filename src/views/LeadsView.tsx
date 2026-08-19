import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Lead } from '../types';
import { Users, Search, Filter, Phone, Mail, UserCheck } from 'lucide-react';

export const LeadsView: React.FC = () => {
  const { leads } = usePartner();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  const statuses = ['All', 'New', 'Contacted', 'Converted', 'Lost'];

  const filteredLeads = leads.filter((l) => {
    const matchesStatus =
      selectedStatus === 'All' || l.status.toLowerCase() === selectedStatus.toLowerCase();
    const matchesSearch =
      l.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.leadCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Captured Leads
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Prospects who submitted inquiries or started product demos via your partner referral links.
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Status Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                selectedStatus === st
                  ? 'bg-gray-900 text-white shadow-2xs'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[200px]">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lead code, name..."
            className="w-full rounded-md border border-gray-200 bg-white py-1 pl-8 pr-3 text-xs text-gray-900 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Leads Table */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Lead ID</th>
                <th className="py-2.5 px-3">Customer Name</th>
                <th className="py-2.5 px-3">Product Interest</th>
                <th className="py-2.5 px-3">Traffic Source</th>
                <th className="py-2.5 px-3">Inquiry Date</th>
                <th className="py-2.5 px-3">Est. Deal Value</th>
                <th className="py-2.5 px-3">Pipeline Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500">
                    No leads found matching criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((l) => (
                  <tr key={l.id} className="hover:bg-gray-50/80 transition-colors">
                    <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{l.leadCode}</td>
                    <td className="py-2.5 px-3">
                      <div>
                        <div className="font-semibold text-gray-900">{l.customerName}</div>
                        <div className="text-[10px] text-gray-400">{l.emailMasked}</div>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-gray-800">{l.productName}</td>
                    <td className="py-2.5 px-3 text-blue-600 font-medium">{l.source}</td>
                    <td className="py-2.5 px-3 text-gray-500">{l.date}</td>
                    <td className="py-2.5 px-3 font-bold text-gray-900">₹{l.estimatedValue.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3">
                      <StatusBadge status={l.status} />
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
