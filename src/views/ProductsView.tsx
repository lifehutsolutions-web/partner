import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { ProductCategory } from '../types';
import {
  Search,
  Filter,
  ShoppingBag,
  ExternalLink,
  Plus,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export const ProductsView: React.FC = () => {
  const {
    products,
    navigateTo,
    openReferralModalForProduct,
    openCouponModalForProduct,
  } = usePartner();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = [
    'All',
    'Software',
    'Automation',
    'Templates',
    'Services',
    'Coming Soon',
  ];

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      activeCategory === 'All' ||
      p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
                Partner Products
              </h1>
              <span className="rounded-md bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                {products.length} Products Available
              </span>
            </div>
            <p className="mt-0.5 text-xs text-gray-500">
              Discover Lifehut products you can recommend to your network and earn upfront commissions from every successful sale.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openCouponModalForProduct('prod-smart-quote')}
              className="inline-flex items-center gap-1.5 rounded-md border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700 hover:bg-purple-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Create Coupon Code</span>
            </button>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 border-t border-gray-100 pt-3">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-gray-900 text-white shadow-2xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[200px]">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search partner catalog..."
              className="w-full rounded-md border border-gray-200 bg-gray-50 py-1 pl-8 pr-3 text-xs text-gray-900 focus:border-blue-500 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Product Marketplace Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((p) => {
          const price = p.price ?? 0;
          const commRate = p.commissionRate ?? p.adminCommissionPool ?? 15;
          const estCommission = p.estimatedCommission ?? (price * commRate) / 100;
          const formattedPrice = p.formattedPrice || `₹${price.toLocaleString('en-IN')}`;

          return (
            <div
              key={p.id}
              className="group flex flex-col justify-between rounded-md border border-gray-200 bg-white p-4 shadow-2xs hover:border-blue-300 transition-all duration-200"
            >
              <div>
                {/* Product Card Top Badges */}
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex rounded-md bg-blue-50 border border-blue-100 p-2 text-blue-600 font-extrabold text-xs">
                    {(p.name || 'PR').substring(0, 2).toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.badge && (
                      <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
                        {p.badge}
                      </span>
                    )}
                    <StatusBadge status={p.partnerStatus || 'Active'} />
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="mt-3 text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {p.name || 'Unnamed Product'}
                </h3>
                <p className="mt-0.5 text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {p.tagline || p.description || ''}
                </p>

                {/* Key Features Bullet List */}
                <div className="mt-3 space-y-1 border-t border-gray-100 pt-2.5 text-xs text-gray-600">
                  {(p.features || []).slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing & Earnings Highlight Box */}
                <div className="mt-4 rounded-md border border-gray-200 bg-gray-50 p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-medium">Customer Price:</span>
                    <span className="font-bold text-gray-900 text-xs">{formattedPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-gray-200/80">
                    <span className="text-gray-500 font-medium">Admin Comm Pool:</span>
                    <span className="font-bold text-blue-700 text-xs">
                      {p.adminCommissionPool ?? commRate}% Overall
                    </span>
                  </div>
                  <div className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100 flex items-center justify-between font-bold">
                    <span>Up to ₹{estCommission.toFixed(2)}/sale</span>
                    <span>Set Comm % & Discount %</span>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => openReferralModalForProduct(p.id)}
                  className="flex-1 rounded-md bg-[#2563EB] py-1.5 text-xs font-semibold text-white hover:bg-blue-700 shadow-2xs transition-colors"
                >
                  Get Referral Link
                </button>

                <button
                  onClick={() => navigateTo('product-detail', p.id)}
                  className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Details
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
