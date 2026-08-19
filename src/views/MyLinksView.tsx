import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import {
  Link as LinkIcon,
  Plus,
  Copy,
  Check,
  QrCode,
  Search,
  ExternalLink,
  Ticket,
  Percent,
  Layers,
  Sparkles,
  Share2
} from 'lucide-react';

export const MyLinksView: React.FC = () => {
  const {
    referralLinks,
    coupons,
    openReferralModalForProduct,
    openCouponModalForProduct,
    products
  } = usePartner();

  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterProduct, setFilterProduct] = useState<string>('all');
  const [activeSubTab, setActiveSubTab] = useState<'links' | 'coupons'>('links');

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredLinks = referralLinks.filter((link) => {
    const matchesSearch =
      link.campaignName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.shortUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (link.couponCode && link.couponCode.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesProduct = filterProduct === 'all' || link.productId === filterProduct;
    return matchesSearch && matchesProduct;
  });

  const filteredCoupons = coupons.filter((cpn) => {
    const matchesSearch =
      cpn.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cpn.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProduct = filterProduct === 'all' || cpn.productId === filterProduct;
    return matchesSearch && matchesProduct;
  });

  const totalClicks = referralLinks.reduce((acc, l) => acc + (l.clicks || 0), 0);
  const totalConversions = referralLinks.reduce((acc, l) => acc + (l.sales || 0), 0);
  const overallConvRate = totalClicks > 0 ? ((totalConversions / totalClicks) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl flex items-center gap-2">
            <LinkIcon className="h-5 w-5 text-blue-600" />
            My Referral Links & Coupon Codes
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Manage your custom attribution links, track campaign click-throughs, and customize commission/discount splits.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => openCouponModalForProduct()}
            className="inline-flex items-center gap-1.5 rounded-md border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 hover:bg-purple-100 shadow-2xs transition-colors"
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>Create Coupon</span>
          </button>
          <button
            onClick={() => openReferralModalForProduct()}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Generate Link</span>
          </button>
        </div>
      </div>

      {/* Quick Metrics Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Active Links</span>
          <div className="text-xl font-extrabold text-gray-900 mt-0.5">{referralLinks.length}</div>
          <span className="text-[10px] text-gray-500">Across {products.length} Products</span>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Link Clicks</span>
          <div className="text-xl font-extrabold text-blue-600 mt-0.5">{totalClicks.toLocaleString('en-IN')}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">100% Attributed</span>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Active Coupons</span>
          <div className="text-xl font-extrabold text-purple-700 mt-0.5">{coupons.length}</div>
          <span className="text-[10px] text-gray-500">Client Discounts</span>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Avg Conversion Rate</span>
          <div className="text-xl font-extrabold text-emerald-600 mt-0.5">{overallConvRate}%</div>
          <span className="text-[10px] text-gray-500">{totalConversions} Completed Sales</span>
        </div>
      </div>

      {/* Tabs & Filter Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-3 shadow-2xs">
        <div className="flex items-center gap-1 rounded bg-gray-100 p-0.5 text-xs font-bold">
          <button
            onClick={() => setActiveSubTab('links')}
            className={`px-3 py-1 rounded transition-all ${
              activeSubTab === 'links'
                ? 'bg-white text-blue-700 shadow-2xs font-extrabold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Referral Links ({referralLinks.length})
          </button>
          <button
            onClick={() => setActiveSubTab('coupons')}
            className={`px-3 py-1 rounded transition-all ${
              activeSubTab === 'coupons'
                ? 'bg-white text-purple-700 shadow-2xs font-extrabold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Coupons ({coupons.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search box */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search campaign, code, or URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded border border-gray-300 bg-gray-50 pl-8 pr-3 py-1 text-xs text-gray-900 focus:border-blue-500 focus:bg-white"
            />
          </div>

          {/* Product Filter */}
          <select
            value={filterProduct}
            onChange={(e) => setFilterProduct(e.target.value)}
            className="rounded border border-gray-300 bg-gray-50 px-2 py-1 text-xs font-semibold text-gray-700 focus:border-blue-500 focus:bg-white"
          >
            <option value="all">All Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content Area */}
      {activeSubTab === 'links' ? (
        /* Referral Links View */
        <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-2.5 px-3">Campaign & Product</th>
                  <th className="py-2.5 px-3">Short URL / Full URL</th>
                  <th className="py-2.5 px-3">Source / Medium</th>
                  <th className="py-2.5 px-3">Comm / Discount Split</th>
                  <th className="py-2.5 px-3">Coupon</th>
                  <th className="py-2.5 px-3">Clicks</th>
                  <th className="py-2.5 px-3">Sales</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {filteredLinks.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-8 text-center text-gray-500 text-xs">
                      No referral links matching your search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredLinks.map((link) => (
                    <tr key={link.id} className="hover:bg-gray-50">
                      <td className="py-2.5 px-3">
                        <div className="font-bold text-gray-900">{link.campaignName}</div>
                        <div className="text-[11px] text-gray-500">{link.productName}</div>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-blue-600 text-[11px] bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                            {link.shortUrl}
                          </span>
                          <button
                            onClick={() => copyToClipboard(link.shortUrl, link.id)}
                            className="text-gray-400 hover:text-gray-700 p-0.5 rounded"
                            title="Copy link"
                          >
                            {copiedId === link.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <div className="text-[10px] text-gray-400 truncate max-w-[200px] mt-0.5">
                          {link.fullUrl}
                        </div>
                      </td>

                      <td className="py-2.5 px-3 text-gray-600">
                        <span className="inline-flex items-center rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700">
                          {link.source} • {link.medium}
                        </span>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-emerald-700 font-extrabold text-[11px] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                            {link.partnerCommissionPercentage ?? 20}% Comm
                          </span>
                          {link.customerDiscountPercentage ? (
                            <span className="text-purple-700 font-extrabold text-[11px] bg-purple-50 px-1.5 py-0.5 rounded border border-purple-100">
                              {link.customerDiscountPercentage}% OFF
                            </span>
                          ) : (
                            <span className="text-gray-400 text-[10px]">No Discount</span>
                          )}
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        {link.couponCode ? (
                          <span className="font-mono font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200 text-[11px]">
                            {link.couponCode}
                          </span>
                        ) : (
                          <span className="text-gray-400 text-[10px]">—</span>
                        )}
                      </td>

                      <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{link.clicks || 0}</td>

                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-600">{link.sales || 0}</td>

                      <td className="py-2.5 px-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => copyToClipboard(link.fullUrl, `${link.id}-full`)}
                            className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                            title="Copy Full Referral Link"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <a
                            href={link.fullUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                            title="Test Link"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Coupon Codes View */
        <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="py-2.5 px-3">Coupon Code</th>
                  <th className="py-2.5 px-3">Product Name</th>
                  <th className="py-2.5 px-3">Customer Discount</th>
                  <th className="py-2.5 px-3">Partner Earnings Rate</th>
                  <th className="py-2.5 px-3">Times Used</th>
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
                {filteredCoupons.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-500 text-xs">
                      No active coupon codes matching your query.
                    </td>
                  </tr>
                ) : (
                  filteredCoupons.map((cpn) => (
                    <tr key={cpn.id} className="hover:bg-gray-50">
                      <td className="py-2.5 px-3 font-mono font-extrabold text-purple-700 text-sm">
                        {cpn.code}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-gray-900">{cpn.productName}</td>
                      <td className="py-2.5 px-3">
                        <span className="font-extrabold text-purple-800 bg-purple-100 px-2 py-0.5 rounded text-xs">
                          {cpn.discountPercentage}% OFF
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-xs">
                          {cpn.partnerCommissionPercentage}% Commission
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono font-bold text-gray-900">{cpn.usageCount} uses</td>
                      <td className="py-2.5 px-3">
                        <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                          Active
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => copyToClipboard(cpn.code, cpn.id)}
                          className="inline-flex items-center gap-1 rounded bg-gray-100 px-2 py-1 text-xs font-bold text-gray-700 hover:bg-gray-200"
                        >
                          {copiedId === cpn.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
