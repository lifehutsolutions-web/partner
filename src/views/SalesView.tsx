import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { SaleTransaction } from '../types';
import {
  Search,
  Download,
  Eye,
  X
} from 'lucide-react';

export const SalesView: React.FC = () => {
  const { sales, leads } = usePartner();

  const [activeSubTab, setActiveSubTab] = useState<'sales' | 'leads'>('sales');

  // Sales state
  const [salesSearchQuery, setSalesSearchQuery] = useState('');
  const [selectedSalesStatus, setSelectedSalesStatus] = useState<string>('All');
  const [selectedSale, setSelectedSale] = useState<SaleTransaction | null>(null);

  // Leads state
  const [leadsSearchQuery, setLeadsSearchQuery] = useState('');
  const [selectedLeadStatus, setSelectedLeadStatus] = useState<string>('All');

  const salesStatuses = ['All', 'Approved', 'Pending', 'Paid', 'Refunded', 'Cancelled'];
  const leadStatuses = ['All', 'New', 'Contacted', 'Converted', 'Lost'];

  const filteredSales = sales.filter((s) => {
    const matchesStatus =
      selectedSalesStatus === 'All' || s.status.toLowerCase() === selectedSalesStatus.toLowerCase();
    const matchesSearch =
      s.customerName.toLowerCase().includes(salesSearchQuery.toLowerCase()) ||
      s.productName.toLowerCase().includes(salesSearchQuery.toLowerCase()) ||
      s.orderId.toLowerCase().includes(salesSearchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredLeads = leads.filter((l) => {
    const matchesStatus =
      selectedLeadStatus === 'All' || l.status.toLowerCase() === selectedLeadStatus.toLowerCase();
    const matchesSearch =
      l.customerName.toLowerCase().includes(leadsSearchQuery.toLowerCase()) ||
      l.productName.toLowerCase().includes(leadsSearchQuery.toLowerCase()) ||
      l.leadCode.toLowerCase().includes(leadsSearchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const exportSalesCsv = () => {
    const headers = ['Order ID,Customer,Product,Date,Order Value,Commission Rate,Commission Amount,Status\n'];
    const rows = filteredSales.map(
      (s) =>
        `${s.orderId},"${s.customerName}","${s.productName}",${s.date},${s.orderValue},${s.commissionRate}%,${s.commissionAmount},${s.status}\n`
    );
    const blob = new Blob([...headers, ...rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Partner_Sales_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Top Header */}
      <div>
        <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Sales & Captured Leads</h1>
        <p className="mt-0.5 text-xs text-gray-500">
          Track customer orders and lead inquiries attributed to your partner referral links.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-6">
          <button
            onClick={() => setActiveSubTab('sales')}
            className={`py-2 px-1 border-b-2 text-xs font-extrabold transition-colors ${
              activeSubTab === 'sales'
                ? 'border-orange-600 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Sales Ledger ({sales.length})
          </button>
          <button
            onClick={() => setActiveSubTab('leads')}
            className={`py-2 px-1 border-b-2 text-xs font-extrabold transition-colors ${
              activeSubTab === 'leads'
                ? 'border-orange-600 text-orange-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Captured Leads ({leads.length})
          </button>
        </nav>
      </div>

      {/* TAB 1: Sales Ledger */}
      {activeSubTab === 'sales' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            {/* Status Pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
              {salesStatuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedSalesStatus(st)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                    selectedSalesStatus === st
                      ? 'bg-gray-900 text-white shadow-2xs'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative min-w-[180px]">
                <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="text"
                  value={salesSearchQuery}
                  onChange={(e) => setSalesSearchQuery(e.target.value)}
                  placeholder="Search order ID, customer..."
                  className="w-full rounded-md border border-gray-200 bg-white py-1 pl-8 pr-3 text-xs text-gray-900 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <button
                onClick={exportSalesCsv}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1 text-xs font-bold text-gray-700 hover:bg-gray-50 shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="py-2.5 px-3">Order ID</th>
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Product</th>
                    <th className="py-2.5 px-3">Date</th>
                    <th className="py-2.5 px-3">Order Value</th>
                    <th className="py-2.5 px-3">Commission</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                  {filteredSales.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-gray-500">
                        No sales recorded for the selected filter.
                      </td>
                    </tr>
                  ) : (
                    filteredSales.map((s) => (
                      <tr key={s.id} className="hover:bg-gray-50/80 transition-colors">
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{s.orderId}</td>
                        <td className="py-2.5 px-3">
                          <div>
                            <div className="font-semibold text-gray-900">{s.customerName}</div>
                            <div className="text-[10px] text-gray-400">{s.customerEmailMasked}</div>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-800">{s.productName}</td>
                        <td className="py-2.5 px-3 text-gray-500">{s.date}</td>
                        <td className="py-2.5 px-3 font-bold text-gray-900">₹{(s.orderValue ?? 0).toLocaleString('en-IN')}</td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-emerald-600">
                            +₹{(s.commissionAmount ?? 0).toFixed(2)}
                          </div>
                          <div className="text-[10px] text-gray-400">({s.commissionRate ?? 0}%)</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <StatusBadge status={s.status} />
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <button
                            onClick={() => setSelectedSale(s)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-gray-700 hover:bg-gray-50"
                          >
                            <Eye className="h-3 w-3 text-blue-600" />
                            <span>Details</span>
                          </button>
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

      {/* TAB 2: Captured Leads */}
      {activeSubTab === 'leads' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
              {leadStatuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedLeadStatus(st)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                    selectedLeadStatus === st
                      ? 'bg-gray-900 text-white shadow-2xs'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="relative min-w-[200px]">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
              <input
                type="text"
                value={leadsSearchQuery}
                onChange={(e) => setLeadsSearchQuery(e.target.value)}
                placeholder="Search lead code, name..."
                className="w-full rounded-md border border-gray-200 bg-white py-1 pl-8 pr-3 text-xs text-gray-900 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xs">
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
      )}

      {/* Sale Detail Modal */}
      {selectedSale && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-md rounded-md border border-gray-200 bg-white p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
              <div>
                <h3 className="font-bold text-gray-900 text-sm">Transaction Details</h3>
                <p className="text-[11px] text-gray-500">Order #{selectedSale.orderId}</p>
              </div>
              <button
                onClick={() => setSelectedSale(null)}
                className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Customer Location:</span>
                <span className="font-semibold text-gray-900">{selectedSale.customerName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Product:</span>
                <span className="font-semibold text-gray-900">{selectedSale.productName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Date:</span>
                <span className="font-semibold text-gray-800">{selectedSale.date}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Campaign Source:</span>
                <span className="font-semibold text-blue-600">{selectedSale.campaignName || 'Direct'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Gross Order Amount:</span>
                <span className="font-bold text-gray-900">₹{(selectedSale.orderValue ?? 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100">
                <span className="text-gray-500">Your Commission ({selectedSale.commissionRate ?? 0}%):</span>
                <span className="font-bold text-emerald-600 text-xs">₹{(selectedSale.commissionAmount ?? 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Attribution Status:</span>
                <StatusBadge status={selectedSale.status} />
              </div>
            </div>

            <button
              onClick={() => setSelectedSale(null)}
              className="w-full rounded-md bg-gray-900 py-1.5 text-xs font-semibold text-white hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


