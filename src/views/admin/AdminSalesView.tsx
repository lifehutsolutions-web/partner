import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  CreditCard,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  DollarSign,
  CheckSquare,
  Square,
  ShieldCheck,
  Check,
  RotateCcw,
  Zap,
  Copy,
  ExternalLink,
  HelpCircle,
  X,
  Code2,
  Send
} from 'lucide-react';

export const AdminSalesView: React.FC = () => {
  const { sales = [], leads = [], products = [], registeredPartners = [], updateSaleStatus, bulkUpdateSaleStatus, simulateNewSale } = usePartner();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'sales' | 'leads'>('sales');
  const [selectedSaleIds, setSelectedSaleIds] = useState<string[]>([]);
  const [isWebhookModalOpen, setIsWebhookModalOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeProductSnippetTab, setActiveProductSnippetTab] = useState<'smartquote' | 'studio' | 'workspace'>('smartquote');
  const [simPartnerId, setSimPartnerId] = useState(registeredPartners[0]?.partnerId || 'LH-PARTNER');
  const [simProductId, setSimProductId] = useState(products[0]?.id || 'prod-smart-quote');
  const [simulatedSuccessMsg, setSimulatedSuccessMsg] = useState(false);

  const safeSales = Array.isArray(sales) ? sales : [];
  const safeLeads = Array.isArray(leads) ? leads : [];

  const filteredSales = safeSales.filter((s) => {
    if (!s) return false;
    const customer = (s.customerName || '').toLowerCase();
    const product = (s.productName || '').toLowerCase();
    const order = (s.orderId || '').toLowerCase();
    const partner = (s.partnerName || s.partnerId || s.partnerEmail || '').toLowerCase();
    const q = (searchQuery || '').toLowerCase();

    const matchesSearch = customer.includes(q) || product.includes(q) || order.includes(q) || partner.includes(q);
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredLeads = safeLeads.filter((l) => {
    if (!l) return false;
    const customer = (l.customerName || '').toLowerCase();
    const product = (l.productName || '').toLowerCase();
    const lead = (l.leadCode || '').toLowerCase();
    const q = (searchQuery || '').toLowerCase();

    return customer.includes(q) || product.includes(q) || lead.includes(q);
  });

  const isAllSelected =
    filteredSales.length > 0 &&
    filteredSales.every((s) => selectedSaleIds.includes(s.id));

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedSaleIds([]);
    } else {
      setSelectedSaleIds(filteredSales.map((s) => s.id));
    }
  };

  const toggleSelectSale = (id: string) => {
    setSelectedSaleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkStatusChange = (status: 'Approved' | 'Refunded' | 'Cancelled' | 'Paid' | 'Pending') => {
    if (selectedSaleIds.length === 0) return;
    bulkUpdateSaleStatus(selectedSaleIds, status);
    setSelectedSaleIds([]);
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleRunSimulator = () => {
    simulateNewSale(simProductId);
    setSimulatedSuccessMsg(true);
    setTimeout(() => setSimulatedSuccessMsg(false), 3000);
  };

  const currentDomain = typeof window !== 'undefined' ? window.location.origin : 'https://your-app.pages.dev';
  const webhookUrl = `${currentDomain}/api/webhooks/razorpay`;

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-purple-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
              Admin Module
            </span>
            <span className="text-xs text-gray-500">Global Sales & Automated Webhooks</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl mt-0.5 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-purple-700" />
            Global Sales & Checkout Webhooks
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Automated Razorpay webhook synchronization with manual weekly payout ledger approvals.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsWebhookModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md bg-purple-50 border border-purple-200 px-3 py-1.5 text-xs font-bold text-purple-800 hover:bg-purple-100 transition-colors cursor-pointer shadow-2xs"
          >
            <Zap className="h-4 w-4 text-purple-700" />
            <span>Razorpay Webhook Guide</span>
          </button>

          <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded border border-gray-200 text-xs font-bold shrink-0">
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'sales' ? 'bg-purple-700 text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All Sales ({sales.length})
            </button>
            <button
              onClick={() => setActiveTab('leads')}
              className={`px-3 py-1 rounded transition-all ${
                activeTab === 'leads' ? 'bg-purple-700 text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Captured Leads ({leads.length})
            </button>
          </div>
        </div>
      </div>

      {/* Admin Weekly Payout Callout */}
      <div className="rounded-lg border border-purple-200 bg-purple-50/70 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-purple-950">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-purple-700 shrink-0" />
          <div>
            <span className="font-extrabold">Weekly Manual Payment Workflow:</span> Approve commissions, then click <span className="font-bold underline text-purple-900">Mark Paid</span> on individual items or use <span className="font-bold underline text-purple-900">Bulk Actions</span> after disbursing weekly earnings to partners. There is no minimum threshold constraint.
          </div>
        </div>
      </div>

      {/* Filter Bar & Bulk Actions */}
      {activeTab === 'sales' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search order ID, client name, or product..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded border border-gray-300 bg-gray-50 pl-8 pr-3 py-1 text-xs text-gray-900 focus:border-purple-600 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-semibold">Filter:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded border border-gray-300 bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-700 focus:border-purple-600 focus:bg-white"
              >
                <option value="all">All Sale Statuses</option>
                <option value="Approved">Approved</option>
                <option value="Pending">Pending</option>
                <option value="Paid">Paid Out</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>

          {/* Bulk Action Bar (Visible when items selected) */}
          {selectedSaleIds.length > 0 && (
            <div className="rounded-md border border-purple-300 bg-purple-900 text-white p-3 shadow-md flex flex-wrap items-center justify-between gap-2 text-xs animate-fade-in">
              <div className="flex items-center gap-2 font-bold">
                <CheckSquare className="h-4 w-4 text-purple-300" />
                <span>{selectedSaleIds.length} item(s) selected</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-purple-200 mr-1 font-semibold">Bulk Action:</span>
                <button
                  onClick={() => handleBulkStatusChange('Approved')}
                  className="rounded bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 transition-colors shadow-2xs flex items-center gap-1"
                >
                  <Check className="h-3 w-3" /> Approve Selected
                </button>
                <button
                  onClick={() => handleBulkStatusChange('Paid')}
                  className="rounded bg-blue-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-700 transition-colors shadow-2xs flex items-center gap-1"
                >
                  <DollarSign className="h-3 w-3" /> Mark Paid Selected
                </button>
                <button
                  onClick={() => handleBulkStatusChange('Refunded')}
                  className="rounded bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-700 transition-colors shadow-2xs flex items-center gap-1"
                >
                  <XCircle className="h-3 w-3" /> Refund Selected
                </button>
                <button
                  onClick={() => setSelectedSaleIds([])}
                  className="rounded bg-purple-800 border border-purple-700 px-2 py-1 text-[11px] font-semibold text-purple-200 hover:bg-purple-700 hover:text-white transition-colors"
                >
                  Clear Selection
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Sales Table */}
      {activeTab === 'sales' ? (
        <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-2.5 px-3 w-8 text-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      onChange={toggleSelectAll}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                      title="Select All Visible"
                    />
                  </th>
                  <th className="py-2.5 px-3">Order ID & Date</th>
                  <th className="py-2.5 px-3">Partner Reference</th>
                  <th className="py-2.5 px-3">Customer Info</th>
                  <th className="py-2.5 px-3">Product</th>
                  <th className="py-2.5 px-3">Order Amount</th>
                  <th className="py-2.5 px-3">Partner Comm</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Item-Wise Admin Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {filteredSales.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-8 text-center text-gray-500 text-xs">
                      No sales matching search query.
                    </td>
                  </tr>
                ) : (
                  filteredSales.map((sale) => {
                    const isSelected = selectedSaleIds.includes(sale.id);
                    const partnerInfo = registeredPartners.find(
                      (p) => p.partnerId === sale.partnerId || p.uid === sale.partnerId || (p.email && sale.partnerEmail && p.email.toLowerCase() === sale.partnerEmail.toLowerCase())
                    );
                    const partnerDisplayName = partnerInfo ? partnerInfo.name : (sale.partnerName || sale.partnerId || 'Direct / Platform');
                    const partnerDisplayId = partnerInfo ? partnerInfo.partnerId : (sale.partnerId || 'LH-GLOBAL');

                    return (
                      <tr
                        key={sale.id}
                        className={`transition-colors ${
                          isSelected ? 'bg-purple-50/60' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="py-2.5 px-3 text-center">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleSelectSale(sale.id)}
                            className="rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                          />
                        </td>
                        <td className="py-2.5 px-3 font-mono">
                          <div className="font-bold text-gray-900">{sale.orderId || 'ORD-N/A'}</div>
                          <div className="text-[10px] text-gray-400">{sale.date || 'Recent'}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-purple-900 truncate max-w-[140px]">{partnerDisplayName}</div>
                          <div className="text-[10px] font-mono text-purple-600">{partnerDisplayId}</div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-bold text-gray-900">{sale.customerName || 'Customer'}</div>
                          <div className="text-[10px] text-gray-500">{sale.customerEmailMasked || '***@***.com'}</div>
                        </td>
                        <td className="py-2.5 px-3 font-semibold text-gray-900">{sale.productName || 'Product'}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-gray-900">
                          ₹{(sale.orderValue ?? 0).toLocaleString('en-IN')}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-bold text-emerald-600">
                          ₹{(sale.commissionAmount ?? 0).toFixed(2)} ({sale.commissionRate ?? 15}%)
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              sale.status === 'Approved'
                                ? 'bg-emerald-100 text-emerald-800'
                                : sale.status === 'Paid'
                                ? 'bg-blue-100 text-blue-800'
                                : sale.status === 'Pending'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {sale.status === 'Paid' ? 'Paid Out' : sale.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <div className="flex items-center justify-end gap-1 flex-wrap">
                            {/* Item-wise action buttons */}
                            {sale.status !== 'Approved' && sale.status !== 'Paid' && (
                              <button
                                onClick={() => updateSaleStatus(sale.id, 'Approved')}
                                className="rounded bg-emerald-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-emerald-700 shadow-2xs transition-colors"
                                title="Approve Commission"
                              >
                                Approve
                              </button>
                            )}

                            {sale.status !== 'Paid' && (
                              <button
                                onClick={() => updateSaleStatus(sale.id, 'Paid')}
                                className="rounded bg-blue-600 px-2 py-1 text-[10px] font-bold text-white hover:bg-blue-700 shadow-2xs transition-colors flex items-center gap-0.5"
                                title="Mark as Paid to Partner"
                              >
                                <DollarSign className="h-3 w-3" />
                                Mark Paid
                              </button>
                            )}

                            {sale.status === 'Paid' && (
                              <span className="inline-flex items-center gap-1 text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded text-[10px] font-bold">
                                <CheckCircle className="h-3 w-3 text-blue-600" /> Paid Out
                              </span>
                            )}

                            {sale.status !== 'Refunded' && (
                              <button
                                onClick={() => updateSaleStatus(sale.id, 'Refunded')}
                                className="rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-700 hover:bg-rose-100 transition-colors"
                                title="Issue Refund"
                              >
                                Refund
                              </button>
                            )}

                            {sale.status !== 'Pending' && (
                              <button
                                onClick={() => updateSaleStatus(sale.id, 'Pending')}
                                className="rounded border border-gray-200 bg-gray-50 px-1.5 py-1 text-[10px] font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                                title="Reset to Pending"
                              >
                                Reset
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Captured Leads Table */
        <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-2.5 px-3">Lead Code & Date</th>
                  <th className="py-2.5 px-3">Customer Contact</th>
                  <th className="py-2.5 px-3">Interested Product</th>
                  <th className="py-2.5 px-3">Estimated Deal Value</th>
                  <th className="py-2.5 px-3">Lead Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500 text-xs">
                      No leads matching search query.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((ld) => (
                    <tr key={ld.id} className="hover:bg-gray-50">
                      <td className="py-2.5 px-3 font-mono">
                        <div className="font-bold text-gray-900">{ld.leadCode || 'LD-N/A'}</div>
                        <div className="text-[10px] text-gray-400">{ld.date || 'Recent'}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-gray-900">{ld.customerName || 'Lead Contact'}</div>
                        <div className="text-[10px] text-gray-500">{ld.emailMasked || '***@***.com'}</div>
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-gray-900">{ld.productName || 'Product'}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-gray-900">
                        ₹{(ld.estimatedValue ?? 0).toLocaleString('en-IN')}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                          {ld.status || 'New'}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Razorpay Webhook Guide & Simulator Modal */}
      {isWebhookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-2xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Razorpay Checkout Webhook Integration</h3>
                  <p className="text-[11px] text-gray-500">Connect Smart Quote, Studio & Workspace checkouts to Lifehut Partner Portal</p>
                </div>
              </div>
              <button
                onClick={() => setIsWebhookModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              {/* Step 1: Webhook URL */}
              <div className="rounded-lg border border-purple-200 bg-purple-50/60 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-purple-900 text-xs">1. Your Production Webhook Endpoint (Cloudflare Pages / Hosted URL)</span>
                  <span className="text-[10px] bg-purple-200/80 text-purple-800 font-bold px-2 py-0.5 rounded">POST Endpoint</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={webhookUrl}
                    className="flex-1 rounded border border-purple-300 bg-white px-3 py-1.5 font-mono text-xs text-purple-950 font-bold select-all focus:outline-none"
                  />
                  <button
                    onClick={() => handleCopy(webhookUrl, 'webhook-url')}
                    className="inline-flex items-center gap-1 rounded bg-purple-700 px-3 py-1.5 font-bold text-white hover:bg-purple-800 cursor-pointer shadow-2xs"
                  >
                    {copiedText === 'webhook-url' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedText === 'webhook-url' ? 'Copied' : 'Copy URL'}</span>
                  </button>
                </div>
                <p className="text-[11px] text-purple-800">
                  In Razorpay Dashboard → <strong>Settings</strong> → <strong>Webhooks</strong> → <strong>Add New Webhook</strong>, paste this URL and check events: <code>payment.captured</code> and <code>subscription.charged</code>.
                </p>
              </div>

              {/* Step 2: Code Snippets for 3 Products */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <span className="font-bold text-gray-900">2. Checkout Code Snippets for Your 3 Products</span>
                  <div className="flex items-center gap-1 bg-gray-100 p-0.5 rounded text-[11px] font-bold">
                    <button
                      onClick={() => setActiveProductSnippetTab('smartquote')}
                      className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                        activeProductSnippetTab === 'smartquote' ? 'bg-white text-purple-700 shadow-2xs' : 'text-gray-600'
                      }`}
                    >
                      Smart Quote (Static)
                    </button>
                    <button
                      onClick={() => setActiveProductSnippetTab('studio')}
                      className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                        activeProductSnippetTab === 'studio' ? 'bg-white text-purple-700 shadow-2xs' : 'text-gray-600'
                      }`}
                    >
                      Studio (Supabase)
                    </button>
                    <button
                      onClick={() => setActiveProductSnippetTab('workspace')}
                      className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                        activeProductSnippetTab === 'workspace' ? 'bg-white text-purple-700 shadow-2xs' : 'text-gray-600'
                      }`}
                    >
                      Workspace (Recurring)
                    </button>
                  </div>
                </div>

                {activeProductSnippetTab === 'smartquote' && (
                  <div className="space-y-2">
                    <p className="text-gray-600 text-[11px]">
                      Pass the partner ID inside the Razorpay Checkout <code>notes</code> parameter:
                    </p>
                    <pre className="rounded bg-slate-900 p-3 text-[11px] text-emerald-400 font-mono overflow-x-auto leading-relaxed">
{`// 1. Capture referral from URL (on landing page)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('ref')) localStorage.setItem('lh_ref', urlParams.get('ref'));

// 2. Attach to Razorpay Checkout popup
const rzpOptions = {
  key: "YOUR_RAZORPAY_KEY",
  amount: 249900, // ₹2,499
  currency: "INR",
  name: "Smart WhatsApp Quote Bot",
  notes: {
    partnerId: localStorage.getItem('lh_ref') || '',
    productId: "prod-smart-quote",
    productName: "Smart WhatsApp Quote Bot"
  }
};`}
                    </pre>
                  </div>
                )}

                {activeProductSnippetTab === 'studio' && (
                  <div className="space-y-2">
                    <p className="text-gray-600 text-[11px]">
                      Pass template ID and partner ID when creating the dynamic template payment order:
                    </p>
                    <pre className="rounded bg-slate-900 p-3 text-[11px] text-emerald-400 font-mono overflow-x-auto leading-relaxed">
{`// In your Supabase / Template Checkout:
const rzpOptions = {
  key: "YOUR_RAZORPAY_KEY",
  amount: templatePriceInPaise, // e.g. ₹999 or ₹4,999
  currency: "INR",
  name: templateTitle,
  notes: {
    partnerId: partnerIdFromCookie || '',
    productId: "prod-studio",
    productName: templateTitle,
    templateId: templateId
  }
};`}
                    </pre>
                  </div>
                )}

                {activeProductSnippetTab === 'workspace' && (
                  <div className="space-y-2">
                    <p className="text-gray-600 text-[11px]">
                      For monthly or yearly recurring billing, attach partner ID to the subscription object:
                    </p>
                    <pre className="rounded bg-slate-900 p-3 text-[11px] text-emerald-400 font-mono overflow-x-auto leading-relaxed">
{`// When creating Razorpay Subscription plan:
const subscriptionOptions = {
  plan_id: "plan_MonthlyWorkspace_1999",
  total_count: 12,
  notes: {
    partnerId: partnerIdFromCookie || '',
    productId: "prod-workspace",
    productName: "Lifehut Workspace Subscription"
  }
};`}
                    </pre>
                  </div>
                )}
              </div>

              {/* Step 3: Instant Live Test Simulator */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-bold">
                    <Send className="h-4 w-4 text-emerald-700" />
                    <span>3. Test Webhook Simulator (Verify Live Attribution)</span>
                  </div>
                  <span className="text-[10px] text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded">
                    Safe Demo Sandbox
                  </span>
                </div>
                <p className="text-emerald-800 text-[11px]">
                  Simulate a successful customer checkout right now to verify that commission calculations, partner wallet updates, and real-time alerts function seamlessly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div>
                    <label className="block font-bold text-gray-700 text-[11px] mb-1">Target Product</label>
                    <select
                      value={simProductId}
                      onChange={(e) => setSimProductId(e.target.value)}
                      className="w-full rounded border border-gray-300 bg-white p-1.5 text-xs text-gray-900 focus:outline-none"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (₹{p.price.toLocaleString('en-IN')})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={handleRunSimulator}
                      className="w-full rounded-md bg-emerald-700 py-2 text-xs font-bold text-white hover:bg-emerald-800 shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Zap className="h-3.5 w-3.5" />
                      <span>Simulate Razorpay Payment Capture</span>
                    </button>
                  </div>
                </div>

                {simulatedSuccessMsg && (
                  <div className="rounded bg-emerald-100 border border-emerald-300 p-2 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-fade-in">
                    <CheckCircle className="h-4 w-4 text-emerald-700 shrink-0" />
                    <span>Test sale recorded! Check the table below and partner dashboard for instant real-time commission credit.</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 flex justify-end border-t border-gray-100 pt-3">
              <button
                type="button"
                onClick={() => setIsWebhookModalOpen(false)}
                className="rounded-md bg-gray-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-gray-800 cursor-pointer shadow-2xs"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

