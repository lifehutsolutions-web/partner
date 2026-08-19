import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { MetricCard } from '../components/common/MetricCard';
import { OnboardingChecklist } from '../components/common/OnboardingChecklist';
import { StatusBadge } from '../components/common/StatusBadge';
import { GRAPH_DATA_30D } from '../data/initialData';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  ShoppingBag,
  TrendingUp,
  Clock,
  Wallet,
  ArrowRight,
  Sparkles,
  Link as LinkIcon,
  Share2,
  Megaphone,
  CreditCard,
  Plus,
  Users,
  ChevronRight,
  Filter,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  Zap
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    profile,
    dateRange,
    totalSalesValue,
    totalCommissionEarned,
    pendingCommission,
    availableForPayout,
    products,
    sales,
    navigateTo,
    openReferralModalForProduct,
    setIsPayoutModalOpen,
    setIsSocialGenModalOpen,
    setIsSimulateModalOpen,
  } = usePartner();

  const [metricTab, setMetricTab] = useState<'commission' | 'revenue' | 'sales' | 'clicks'>('commission');
  const [timePeriod, setTimePeriod] = useState<'7D' | '30D' | '3M' | '1Y'>('30D');

  // Compute top products based on sales
  const topProducts = (products || []).map((prod) => {
    const prodSales = (sales || []).filter((s) => s && s.productId === prod.id);
    const totalRev = prodSales.reduce((acc, s) => acc + (s.orderValue || 0), 0);
    const totalComm = prodSales.reduce((acc, s) => acc + (s.commissionAmount || 0), 0);
    return {
      ...prod,
      salesCount: prodSales.length || 0,
      totalRevenue: totalRev || (prod.price || 0) * 12,
      totalCommEarned: totalComm || ((prod.price || 0) * 12 * (prod.commissionRate || 0)) / 100,
    };
  });

  return (
    <div className="space-y-4 animate-fade-in pb-8">
      {/* Dashboard Hero Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-gray-900 tracking-normal sm:text-xl">
              Good morning, {(profile?.name || 'Partner').split(' ')[0] || 'Partner'} 👋
            </h1>
            <span
              className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 border border-emerald-200"
              title="Status: Active Partner with verified commission payout account"
            >
              Active Partner
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Grow with Lifehut Solutions™ — Recommend practical business tools and track your live commissions.
          </p>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => navigateTo('products')}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            title="Products Catalog - Browse all Lifehut software & service products"
            aria-label="Browse Products"
          >
            <ShoppingBag className="h-4 w-4 text-blue-600 shrink-0" />
            <span>Find Products</span>
          </button>

          <button
            onClick={() => openReferralModalForProduct('prod-smart-quote')}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-2xs transition-all shrink-0 cursor-pointer"
            title="Create Referral Link - Generate a unique trackable link or customer discount coupon code"
            aria-label="Create Referral Link"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>Create Referral Link</span>
          </button>
        </div>
      </div>

      {/* Onboarding Checklist Widget */}
      <OnboardingChecklist />

      {/* Four Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Total Sales Value"
          value={`₹${(totalSalesValue ?? 0).toLocaleString('en-IN')}`}
          change="+12.4%"
          isPositive={true}
          subtext={`Period: ${dateRange || 'This Month'}`}
          icon={<ShoppingBag className="h-4 w-4" />}
        />

        <MetricCard
          title="Commission Earned"
          value={`₹${(totalCommissionEarned ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          change="+18.2%"
          isPositive={true}
          subtext="Lifetime earnings"
          icon={<TrendingUp className="h-4 w-4" />}
          highlight={true}
        />

        <MetricCard
          title="Pending Commission"
          value={`₹${(pendingCommission ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          subtext="Awaiting refund window completion"
          icon={<Clock className="h-4 w-4" />}
          infoTooltip="Commissions move to Available status once product refund window expires."
        />

        <MetricCard
          title="Available for Payout"
          value={`₹${(availableForPayout ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          badge="Ready"
          subtext="Min. threshold ₹1,000"
          icon={<Wallet className="h-4 w-4" />}
        />
      </div>

      {/* Main Performance Graph & Sales Funnel Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recharts Area Chart (2 Cols) */}
        <div className="lg:col-span-2 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <div>
              <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Partner Performance Overview</h2>
              <p className="text-[11px] text-gray-500">Track commission trends, clicks, and revenue over time</p>
            </div>

            {/* Chart Metric Tabs & Time filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex rounded-md border border-gray-200 bg-gray-50 p-0.5 text-xs font-semibold">
                {(['commission', 'revenue', 'sales', 'clicks'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setMetricTab(tab)}
                    className={`rounded-md px-2 py-0.5 capitalize transition-all ${
                      metricTab === tab ? 'bg-white text-blue-600 shadow-2xs font-bold' : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex rounded-md border border-gray-200 bg-gray-50 p-0.5 text-[10px] font-bold">
                {(['7D', '30D', '3M', '1Y'] as const).map((tp) => (
                  <button
                    key={tp}
                    onClick={() => setTimePeriod(tp)}
                    className={`rounded-md px-1.5 py-0.5 ${
                      timePeriod === tp ? 'bg-gray-900 text-white' : 'text-gray-500'
                    }`}
                  >
                    {tp}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Area Chart Container */}
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GRAPH_DATA_30D} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#6b7280' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#6b7280' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '6px',
                    color: '#ffffff',
                    fontSize: '11px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                  }}
                  formatter={(val: any) => [
                    metricTab === 'commission' || metricTab === 'revenue' ? `₹${val}` : val,
                    metricTab.toUpperCase(),
                  ]}
                />
                <Area
                  type="monotone"
                  dataKey={metricTab}
                  stroke="#2563eb"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorMetric)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Funnel Visualization (1 Col) */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
          <div className="border-b border-gray-100 pb-2.5">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Partner Sales Funnel</h2>
            <p className="text-[11px] text-gray-500">Conversion stages from click to paid commission</p>
          </div>

          <div className="space-y-2.5">
            {[
              { stage: 'Referral Clicks', count: '12,450', pct: '100%', color: 'bg-blue-600' },
              { stage: 'Product Views', count: '2,180', pct: '17.5%', color: 'bg-indigo-600' },
              { stage: 'Captured Leads', count: '340', pct: '15.6%', color: 'bg-violet-600' },
              { stage: 'Checkouts Initiated', count: '87', pct: '25.5%', color: 'bg-purple-600' },
              { stage: 'Purchases Completed', count: '42', pct: '48.2%', color: 'bg-emerald-600' },
            ].map((st) => (
              <div key={st.stage} className="space-y-0.5">
                <div className="flex justify-between text-xs font-semibold text-gray-700">
                  <span className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${st.color}`} />
                    {st.stage}
                  </span>
                  <span className="text-gray-900 font-bold">{st.count}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div className={`h-full ${st.color}`} style={{ width: st.pct }} />
                </div>
                <div className="text-[10px] text-right text-gray-400 font-medium">Conv: {st.pct}</div>
              </div>
            ))}
          </div>

          <div className="rounded-md bg-gray-50 border border-gray-200 p-2.5 text-center">
            <div className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Overall Conversion Rate</div>
            <div className="text-base font-black text-emerald-600">3.37%</div>
            <div className="text-[10px] text-gray-400">Industry benchmark: 1.8%</div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Quick Actions</h2>
          <span className="text-[10px] text-gray-400 font-medium">Hover icon for action description</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          <button
            onClick={() => navigateTo('products')}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-gray-200 bg-gray-50/80 hover:bg-blue-50 hover:border-blue-300 transition-all text-xs font-semibold text-gray-800 text-center gap-1.5 cursor-pointer"
            title="Find Products: Browse catalog of Lifehut software tools and commission rates"
            aria-label="Find Products"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <span>Find Products</span>
          </button>

          <button
            onClick={() => openReferralModalForProduct('prod-smart-quote')}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-gray-200 bg-gray-50/80 hover:bg-emerald-50 hover:border-emerald-300 transition-all text-xs font-semibold text-gray-800 text-center gap-1.5 cursor-pointer"
            title="Create Referral Link: Generate unique referral link or discount coupon code for clients"
            aria-label="Create Referral Link"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-100 text-emerald-600">
              <LinkIcon className="h-4 w-4" />
            </div>
            <span>Create Link</span>
          </button>

          <button
            onClick={() => setIsSocialGenModalOpen(true)}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-gray-200 bg-gray-50/80 hover:bg-purple-50 hover:border-purple-300 transition-all text-xs font-semibold text-gray-800 text-center gap-1.5 cursor-pointer"
            title="Share Product: Generate AI social posts & WhatsApp promo messages with your tracking link"
            aria-label="Share Product"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-purple-100 text-purple-600">
              <Share2 className="h-4 w-4" />
            </div>
            <span>Share Asset</span>
          </button>

          <button
            onClick={() => navigateTo('marketing-kit')}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-gray-200 bg-gray-50/80 hover:bg-amber-50 hover:border-amber-300 transition-all text-xs font-semibold text-gray-800 text-center gap-1.5 cursor-pointer"
            title="Marketing Kit: Access banners, client pitch decks, and WhatsApp broadcast templates"
            aria-label="Marketing Kit"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-100 text-amber-600">
              <Megaphone className="h-4 w-4" />
            </div>
            <span>Marketing Kit</span>
          </button>

          <button
            onClick={() => setIsSimulateModalOpen(true)}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100 transition-all text-xs font-semibold text-emerald-900 text-center gap-1.5 cursor-pointer"
            title="Simulate Sale: Trigger a test purchase to demonstrate real-time commission tracking, lead entry, and weekly payout updates"
            aria-label="Simulate Sale"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-200 text-emerald-800">
              <Zap className="h-4 w-4 fill-emerald-600" />
            </div>
            <span>Simulate Sale</span>
          </button>

          <button
            onClick={() => setIsPayoutModalOpen(true)}
            className="flex flex-col items-center justify-center p-3 rounded-md border border-gray-200 bg-gray-50/80 hover:bg-rose-50 hover:border-rose-300 transition-all text-xs font-semibold text-gray-800 text-center gap-1.5 cursor-pointer col-span-2 sm:col-span-1"
            title="Request Payout: Withdraw your approved commission balance directly to your bank account or UPI"
            aria-label="Request Payout"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-rose-100 text-rose-600">
              <Wallet className="h-4 w-4" />
            </div>
            <span>Request Payout</span>
          </button>
        </div>
      </div>

      {/* Your Top Products Section */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Your Top Products</h2>
            <p className="text-[11px] text-gray-500">Products producing highest referral revenue & conversion rate</p>
          </div>
          <button
            onClick={() => navigateTo('products')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            <span>View All ({products.length})</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {topProducts.slice(0, 3).map((prod) => (
            <div
              key={prod.id}
              className="group relative flex flex-col justify-between rounded-md border border-gray-200 bg-gray-50/50 p-3.5 hover:border-blue-300 hover:bg-white transition-all"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="inline-flex rounded-md bg-blue-50 border border-blue-100 p-1.5 text-blue-600 font-bold text-xs">
                    {(prod.name || 'PR').substring(0, 2).toUpperCase()}
                  </span>
                  <StatusBadge status={prod.partnerStatus || 'Active'} />
                </div>

                <h3 className="mt-2.5 text-xs font-bold text-gray-900">{prod.name || 'Product'}</h3>
                <p className="mt-0.5 text-[11px] text-gray-500 line-clamp-2">{prod.tagline || ''}</p>

                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-200/80 pt-2.5 text-xs">
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-medium">Price</span>
                    <span className="font-bold text-gray-900">
                      {prod.formattedPrice || `₹${(prod.price ?? 0).toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block uppercase font-medium">Commission</span>
                    <span className="font-bold text-emerald-600">
                      {prod.commissionRate ?? 15}% (₹{((prod.estimatedCommission ?? ((prod.price ?? 0) * (prod.commissionRate ?? 15)) / 100) ?? 0).toFixed(0)})
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => openReferralModalForProduct(prod.id)}
                  className="flex-1 rounded-md bg-[#2563EB] py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors text-center"
                >
                  Get Link
                </button>
                <button
                  onClick={() => navigateTo('product-detail', prod.id)}
                  className="rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Product Cross-Sell Section */}
      <div className="rounded-md border border-indigo-200 bg-gradient-to-r from-indigo-50/80 via-purple-50/40 to-white p-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-700 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>Recommended Product Cross-Sell</span>
            </div>
            <h3 className="text-sm font-bold text-gray-900">
              Expand your earnings with Lifehut Studio™
            </h3>
            <p className="text-xs text-gray-600 max-w-xl">
              Clients using Smart Quote or Workspace often need visual graphic assets and website customization. Recommend Lifehut Studio™ to earn 25% commission (₹624.75 / sale).
            </p>
          </div>

          <button
            onClick={() => navigateTo('product-detail', 'prod-studio')}
            className="inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-gray-800 shrink-0"
          >
            <span>Promote Studio™</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
