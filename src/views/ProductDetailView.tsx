import React from 'react';
import { usePartner } from '../context/PartnerContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { Product } from '../types';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Clock,
  Sparkles,
  Ticket,
  Link as LinkIcon,
  ShoppingBag,
  Megaphone,
  AlertTriangle,
  Layers,
  ChevronRight
} from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    selectedProductId,
    navigateTo,
    openReferralModalForProduct,
    openCouponModalForProduct,
    setIsSocialGenModalOpen,
  } = usePartner();

  const fallbackProduct: Product = {
    id: 'prod-fallback',
    name: 'Lifehut Product',
    category: 'Software',
    tagline: 'Business Automation & Lead Growth Solutions',
    description: 'Streamline your operations with our modern suite of tools.',
    features: ['Automated Lead Routing', 'Client Follow-ups', 'Fast Setup'],
    price: 1999,
    formattedPrice: '₹1,999',
    commissionRate: 15,
    estimatedCommission: 300,
    adminCommissionPool: 25,
    cookiePeriodDays: 60,
    refundPolicyDays: 14,
    partnerStatus: 'Active',
    icon: 'zap',
    marketingAssetCount: 4,
    totalPartnerSales: 0,
    productUrl: 'https://lifehutsolutions.com',
    demoUrl: 'https://lifehutsolutions.com'
  };

  const product: Product =
    products.find((p) => p.id === selectedProductId) || products[0] || fallbackProduct;

  const price = product.price ?? 0;
  const commRate = product.commissionRate ?? product.adminCommissionPool ?? 15;
  const estCommission = product.estimatedCommission ?? (price * commRate) / 100;
  const formattedPrice = product.formattedPrice || `₹${price.toLocaleString('en-IN')}`;

  const relatedProducts = (products || []).filter((p) => p && p.id !== product.id).slice(0, 2);

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Back Button */}
      <button
        onClick={() => navigateTo('products')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Product Marketplace</span>
      </button>

      {/* Main Product Header Card */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#2563EB] text-white font-extrabold text-base shadow-2xs">
              {(product.name || 'PR').substring(0, 2).toUpperCase()}
            </div>
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1 className="text-lg font-bold text-gray-900 sm:text-xl">
                  {product.name || 'Product'}
                </h1>
                <StatusBadge status={product.partnerStatus || 'Active'} />
                <span className="rounded-md bg-gray-100 border border-gray-200 px-2 py-0.5 text-[10px] font-semibold text-gray-600">
                  {product.category || 'General'}
                </span>
              </div>
              <p className="text-xs font-medium text-gray-700">{product.tagline || ''}</p>
              <p className="text-xs text-gray-500 leading-relaxed max-w-2xl pt-1">
                {product.description || ''}
              </p>
            </div>
          </div>

          {/* Pricing & Earnings Card */}
          <div className="rounded-md border border-blue-200 bg-blue-50/50 p-3 shrink-0 lg:w-68 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600 font-medium">Customer Pricing:</span>
              <span className="font-bold text-gray-900 text-xs">{formattedPrice}</span>
            </div>
            <div className="flex justify-between text-xs border-t border-blue-200/80 pt-1.5">
              <span className="text-gray-600 font-medium">Commission Rate:</span>
              <span className="font-bold text-blue-700">{commRate}%</span>
            </div>
            <div className="flex justify-between text-xs border-t border-blue-200/80 pt-1.5">
              <span className="text-gray-600 font-medium">Your Commission:</span>
              <span className="font-bold text-emerald-600 text-sm">
                ₹{estCommission.toFixed(2)} / sale
              </span>
            </div>

            <button
              onClick={() => openReferralModalForProduct(product.id)}
              className="w-full rounded-md bg-[#2563EB] py-1.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs transition-colors text-center mt-1 cursor-pointer"
            >
              Generate Referral Link
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3">
          <button
            onClick={() => openReferralModalForProduct(product.id)}
            className="inline-flex items-center gap-1.5 rounded-md bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-gray-800"
          >
            <LinkIcon className="h-3.5 w-3.5" />
            <span>Create Link</span>
          </button>

          <button
            onClick={() => openCouponModalForProduct(product.id)}
            className="inline-flex items-center gap-1.5 rounded-md border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-semibold text-purple-700 hover:bg-purple-100"
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>Create Coupon</span>
          </button>

          <button
            onClick={() => setIsSocialGenModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100"
          >
            <Megaphone className="h-3.5 w-3.5 text-blue-600" />
            <span>Generate Copy</span>
          </button>

          {product.demoUrl && (
            <a
              href={product.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 ml-auto"
            >
              <span>Product Demo</span>
              <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
            </a>
          )}
        </div>
      </div>

      {/* Two Column Product Rules & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column (2 Cols): Features & Marketing Assets */}
        <div className="lg:col-span-2 space-y-4">
          {/* Key Product Features */}
          <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-2.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Product Capabilities & Value Proposition
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 rounded-md bg-gray-50/80 p-2.5 text-xs text-gray-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Assets Banner */}
          <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs flex items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-bold text-gray-900">
                {product.marketingAssetCount} Marketing Assets Available
              </h3>
              <p className="text-[11px] text-gray-500 mt-0.5">
                Access Instagram Reels scripts, WhatsApp templates, and product banners for {product.name}.
              </p>
            </div>
            <button
              onClick={() => navigateTo('marketing-kit')}
              className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-100 shrink-0"
            >
              <span>Marketing Kit</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right Column (1 Col): Partner Rules & Attribution */}
        <div className="space-y-4">
          <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Commission & Attribution Rules
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-blue-600" /> Cookie Window:
                </span>
                <span className="font-bold text-gray-900">{product.cookiePeriodDays} Days</span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> Refund Window:
                </span>
                <span className="font-bold text-gray-900">{product.refundPolicyDays} Days</span>
              </div>

              <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                <span className="text-gray-500">Attribution Model:</span>
                <span className="font-semibold text-gray-800">Last-Click Cookie</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500">Payout Eligibility:</span>
                <span className="font-semibold text-emerald-600">Immediate after refund window</span>
              </div>
            </div>

            <div className="rounded-md border border-amber-200 bg-amber-50/80 p-2.5 text-xs text-amber-900 space-y-0.5">
              <div className="flex items-center gap-1 font-bold text-xs">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-600" /> Partner Guidelines
              </div>
              <p className="text-[10px] text-amber-800 leading-relaxed">
                Self-referrals, spam email campaigns, and misleading claims are strictly prohibited and forfeit partner commissions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Cross-Sell Section */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
          Products Your Audience May Also Need
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {relatedProducts.map((rel) => (
            <div
              key={rel.id}
              className="flex items-center justify-between p-3 rounded-md border border-gray-200 bg-gray-50/50 hover:bg-white transition-all"
            >
              <div>
                <div className="font-bold text-gray-900 text-xs">{rel.name}</div>
                <div className="text-[11px] text-gray-500">{rel.tagline}</div>
                <div className="mt-1 text-xs font-bold text-emerald-600">
                  {rel.formattedPrice} • {rel.commissionRate}% Commission
                </div>
              </div>
              <button
                onClick={() => navigateTo('product-detail', rel.id)}
                className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 shrink-0 ml-2"
              >
                Promote
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
