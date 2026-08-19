import React, { useState, useEffect } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { ReferralLink, Product } from '../../types';
import {
  Copy,
  Check,
  QrCode,
  Share2,
  X,
  ExternalLink,
  Sparkles,
  Layers,
  Globe
} from 'lucide-react';

export const ReferralLinkModal: React.FC = () => {
  const {
    products,
    selectedProductId,
    isReferralModalOpen,
    setIsReferralModalOpen,
    generateReferralLink,
    profile
  } = usePartner();

  const currentProduct: Product | undefined =
    products.find((p) => p.id === selectedProductId) || products[0];

  const [productId, setProductId] = useState(currentProduct?.id || 'prod-smart-quote');
  const [campaignName, setCampaignName] = useState('August Campaign');
  const [source, setSource] = useState('Instagram');
  const [medium, setMedium] = useState('Social Reel');
  
  // Commission vs Discount split state
  const activeProduct = products.find((p) => p.id === productId) || currentProduct;
  const adminPool = activeProduct?.adminCommissionPool || activeProduct?.commissionRate || 20;
  
  const [discountPercentage, setDiscountPercentage] = useState<number>(5);
  const [customCoupon, setCustomCoupon] = useState<string>(
    `${(profile.name.split(' ')[0] || 'PARTNER').toUpperCase()}-5OFF`
  );
  
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [createdLink, setCreatedLink] = useState<ReferralLink | null>(null);

  // Automatically synchronize active product whenever modal opens or selectedProductId changes
  useEffect(() => {
    if (isReferralModalOpen && selectedProductId) {
      setProductId(selectedProductId);
      setCreatedLink(null);
      const targetProd = products.find((p) => p.id === selectedProductId);
      if (targetProd) {
        const pool = targetProd.adminCommissionPool || targetProd.commissionRate || 20;
        const initialDiscount = Math.min(5, pool);
        setDiscountPercentage(initialDiscount);
        setCustomCoupon(`${(profile.name.split(' ')[0] || 'PARTNER').toUpperCase()}-${initialDiscount}OFF`);
      }
    }
  }, [isReferralModalOpen, selectedProductId, products, profile.name]);

  if (!isReferralModalOpen) return null;

  const partnerCommissionPct = Math.max(0, adminPool - discountPercentage);

  const handleDiscountChange = (newDiscount: number) => {
    const validDiscount = Math.min(adminPool, Math.max(0, newDiscount));
    setDiscountPercentage(validDiscount);
    setCustomCoupon(`${profile.name.split(' ')[0].toUpperCase()}-${validDiscount}OFF`);
    setCreatedLink(null);
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const link = generateReferralLink(
      productId,
      campaignName,
      source,
      medium,
      discountPercentage,
      customCoupon
    );
    setCreatedLink(link);
  };

  const activeSlug = activeProduct?.id ? activeProduct.id.replace('prod-', '') : 'product';
  const baseProdUrl = activeProduct?.productUrl || activeProduct?.demoUrl || `https://lifehutsolutions.com/${activeSlug}`;
  const sep = baseProdUrl.includes('?') ? '&' : '?';
  const couponParam = customCoupon && discountPercentage > 0 ? `&coupon=${encodeURIComponent(customCoupon)}&discount=${discountPercentage}` : '';

  const currentFullUrl =
    createdLink?.fullUrl ||
    `${baseProdUrl}${sep}ref=${profile.partnerId || 'LH-PARTNER'}${couponParam}&utm_source=${encodeURIComponent(
      source
    )}&utm_campaign=${encodeURIComponent(campaignName || 'General')}`;

  const currentShortUrl =
    createdLink?.shortUrl ||
    `https://lifehut.link/${(profile.partnerId || 'lh').toLowerCase()}-${activeSlug.substring(0, 4)}`;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    currentFullUrl
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Create Referral Link</h3>
              <p className="text-xs text-slate-500">Generate trackable partner URL for Lifehut products</p>
            </div>
          </div>
          <button
            onClick={() => setIsReferralModalOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleGenerate} className="mt-4 space-y-4">
          {/* Select Product */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Lifehut Product
            </label>
            <select
              value={productId}
              onChange={(e) => {
                setProductId(e.target.value);
                setCreatedLink(null);
              }}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-medium text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.formattedPrice} • {p.commissionRate}% Commission)
                </option>
              ))}
            </select>
          </div>

          {/* Commission vs Discount Split Configuration */}
          <div className="rounded-md border border-blue-200 bg-blue-50/50 p-3 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-gray-900 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-blue-600" />
                Commission & Discount Split Setup
              </span>
              <span className="text-[11px] font-mono font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                Admin Pool: {adminPool}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded bg-white border border-blue-100">
                <span className="text-[10px] text-gray-500 font-semibold block uppercase">Your Commission</span>
                <span className="text-sm font-extrabold text-emerald-600">{partnerCommissionPct}%</span>
                <span className="text-[10px] text-gray-500 block">Earnings per sale</span>
              </div>
              <div className="p-2 rounded bg-white border border-blue-100">
                <span className="text-[10px] text-gray-500 font-semibold block uppercase">Client Discount</span>
                <span className="text-sm font-extrabold text-purple-600">{discountPercentage}% OFF</span>
                <span className="text-[10px] text-gray-500 block">Savings at checkout</span>
              </div>
            </div>

            {/* Slider or Preset selector */}
            <div className="space-y-1">
              <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider">
                Select Customer Discount Share:
              </label>
              <div className="flex items-center gap-1.5">
                {[0, 5, 10, 15].filter(d => d <= adminPool).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleDiscountChange(preset)}
                    className={`flex-1 py-1 px-2 text-[11px] font-bold rounded border transition-colors ${
                      discountPercentage === preset
                        ? 'bg-blue-600 text-white border-blue-600 shadow-2xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {preset === 0 ? '0% (Max Comm)' : `${preset}% OFF`}
                  </button>
                ))}
              </div>
            </div>

            {/* Auto-generated coupon code box */}
            <div>
              <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-0.5">
                Auto-Generated Coupon Code:
              </label>
              <input
                type="text"
                value={customCoupon}
                onChange={(e) => {
                  setCustomCoupon(e.target.value.toUpperCase());
                  setCreatedLink(null);
                }}
                className="w-full rounded border border-gray-300 bg-white p-1.5 text-xs font-mono font-bold uppercase text-purple-700 focus:border-blue-500"
                placeholder="e.g. RAHUL5"
              />
            </div>
          </div>

          {/* Campaign & Attribution Parameters */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Campaign Name
              </label>
              <input
                type="text"
                value={campaignName}
                onChange={(e) => {
                  setCampaignName(e.target.value);
                  setCreatedLink(null);
                }}
                placeholder="e.g. August Reel"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Traffic Source
              </label>
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value);
                  setCreatedLink(null);
                }}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-hidden"
              >
                <option value="Instagram">Instagram</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="YouTube">YouTube</option>
                <option value="Facebook">Facebook</option>
                <option value="Email">Email</option>
                <option value="Website">Website / Blog</option>
                <option value="Direct">Direct Client</option>
              </select>
            </div>
          </div>

          {/* Link Output Cards */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Full Referral URL
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={currentFullUrl}
                  className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-xs font-mono text-slate-700 select-all"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(currentFullUrl, 'full')}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                >
                  {copiedType === 'full' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedType === 'full' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Branded Short Link
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={currentShortUrl}
                  className="flex-1 rounded-lg border border-slate-200 bg-white p-2 text-xs font-mono font-semibold text-blue-700 select-all"
                />
                <button
                  type="button"
                  onClick={() => copyToClipboard(currentShortUrl, 'short')}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedType === 'short' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedType === 'short' ? 'Copied' : 'Short'}</span>
                </button>
              </div>
            </div>

            {/* QR Code Preview */}
            {showQr && (
              <div className="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 animate-fade-in">
                <img src={qrUrl} alt="Referral QR Code" className="h-32 w-32 border p-1 rounded-lg" />
                <span className="mt-1 text-[11px] text-slate-500 font-medium">Scan to open referral link</span>
              </div>
            )}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              <QrCode className="h-4 w-4 text-blue-600" />
              <span>{showQr ? 'Hide QR Code' : 'Generate QR Code'}</span>
            </button>

            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `Check out ${activeProduct.name} - practical business automation by Lifehut Solutions: ${currentShortUrl}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share WhatsApp</span>
              </a>

              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Save to My Links
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
