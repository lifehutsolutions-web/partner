import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  Users,
  ShoppingBag,
  CreditCard,
  Wallet,
  TrendingUp,
  PackagePlus,
  LayoutGrid,
  CheckCircle,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';

export const AdminOverviewView: React.FC = () => {
  const { products, sales, payouts, navigateTo, switchRole, widgets, registeredPartners = [] } = usePartner();

  const totalSalesVal = (sales || []).reduce((acc, s) => acc + (s && s.status !== 'Cancelled' ? s.orderValue || 0 : 0), 0);
  const totalCommissionDistributed = (sales || []).reduce(
    (acc, s) => acc + (s && (s.status === 'Approved' || s.status === 'Paid') ? s.commissionAmount || 0 : 0),
    0
  );
  const pendingPayoutsVal = (payouts || [])
    .filter((p) => p && (p.status === 'Processing' || p.status === 'Pending Verification'))
    .reduce((acc, p) => acc + (p.amount || 0), 0);

  const activeWidgetCount = widgets.filter((w) => w.isEnabled).length;
  const partnersCount = registeredPartners.length;

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Admin Banner */}
      <div className="rounded-lg border border-purple-200 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-4 text-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-500/30 text-purple-200 border border-purple-400/40 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider">
              Admin Console Active
            </span>
            <span className="text-xs text-purple-200">• Company Management Portal</span>
          </div>
          <h1 className="text-xl font-extrabold tracking-tight mt-1">Lifehut Company Platform Dashboard</h1>
          <p className="text-xs text-purple-100/80 mt-0.5">
            Maintain catalog products, default admin commission pools, disburse payouts, and configure partner sidebar widgets.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => navigateTo('admin-products')}
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-purple-900 hover:bg-purple-50 transition-colors shadow-2xs"
          >
            <PackagePlus className="h-4 w-4 text-purple-700" />
            <span>Add New Product</span>
          </button>
          <button
            onClick={() => switchRole('partner')}
            className="inline-flex items-center gap-1.5 rounded-md border border-purple-400/50 bg-purple-800/60 px-3 py-1.5 text-xs font-bold text-white hover:bg-purple-800 transition-colors"
          >
            <span>Preview Partner UI</span>
          </button>
        </div>
      </div>

      {/* Global Platform KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Gross Platform Revenue</span>
            <div className="rounded-md bg-blue-50 p-1.5 text-blue-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-gray-900 mt-1">₹{(totalSalesVal ?? 0).toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5 flex items-center">
            <ArrowUpRight className="h-3 w-3 mr-0.5" /> Across all registered partners
          </div>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Partner Commission Paid</span>
            <div className="rounded-md bg-emerald-50 p-1.5 text-emerald-600">
              <CreditCard className="h-4 w-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">₹{(totalCommissionDistributed ?? 0).toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-gray-500 mt-0.5">Approved & Paid Commissions</div>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3.5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Pending Payout Disbursals</span>
            <div className="rounded-md bg-amber-50 p-1.5 text-amber-600">
              <Wallet className="h-4 w-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-amber-700 mt-1">₹{(pendingPayoutsVal ?? 0).toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-gray-500 mt-0.5">{payouts.filter(p => p.status === 'Processing').length} Weekly Payout Requests</div>
        </div>

        <div 
          onClick={() => navigateTo('admin-partners')}
          className="rounded-md border border-purple-200 bg-purple-50/40 p-3.5 shadow-2xs hover:border-purple-300 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-900">Registered Partners</span>
            <div className="rounded-md bg-purple-100 p-1.5 text-purple-700">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="text-xl font-extrabold text-purple-950 mt-1">
            {partnersCount} Partners
          </div>
          <div className="text-[10px] text-purple-700 font-bold mt-0.5 flex items-center justify-between">
            <span>Live Firestore directory</span>
            <span>View →</span>
          </div>
        </div>
      </div>

      {/* Admin Modules Quick Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Products Management Card */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-purple-700" />
              <h2 className="font-bold text-gray-900 text-sm">Product Catalog & Admin Pools</h2>
            </div>
            <button
              onClick={() => navigateTo('admin-products')}
              className="text-xs font-bold text-purple-700 hover:underline"
            >
              Manage Products →
            </button>
          </div>

          <div className="space-y-2">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center justify-between p-2 rounded bg-gray-50 border border-gray-100 text-xs">
                <div>
                  <span className="font-bold text-gray-900">{p.name}</span>
                  <div className="text-[10px] text-gray-500">{p.category} • ₹{p.price.toLocaleString('en-IN')}</div>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 text-[11px]">
                    {p.adminCommissionPool}% Admin Pool
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar Widgets Management Card */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2.5 mb-3">
            <div className="flex items-center gap-2">
              <LayoutGrid className="h-4 w-4 text-purple-700" />
              <h2 className="font-bold text-gray-900 text-sm">Right Sidebar Widgets Control</h2>
            </div>
            <button
              onClick={() => navigateTo('admin-widgets')}
              className="text-xs font-bold text-purple-700 hover:underline"
            >
              Manage Widgets →
            </button>
          </div>

          <div className="space-y-2">
            {widgets.map((w) => (
              <div key={w.id} className="flex items-center justify-between p-2 rounded bg-gray-50 border border-gray-100 text-xs">
                <div>
                  <span className="font-bold text-gray-900">{w.title}</span>
                  <span className="ml-2 text-[10px] text-gray-500 uppercase">{w.type}</span>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                  w.isEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                }`}>
                  {w.isEnabled ? 'Active' : 'Disabled'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
