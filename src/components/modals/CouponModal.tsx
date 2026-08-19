import React, { useState, useEffect } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Ticket, Copy, Check, X, ShieldAlert, Tag, Layers } from 'lucide-react';

export const CouponModal: React.FC = () => {
  const {
    products,
    selectedProductId,
    isCouponModalOpen,
    setIsCouponModalOpen,
    generateCouponCode,
    coupons,
    profile
  } = usePartner();

  const currentProduct =
    products.find((p) => p.id === selectedProductId) || products[0] || {
      id: 'prod-smart-quote',
      name: 'Smart WhatsApp Quote Bot',
      price: 2499,
      adminCommissionPool: 20,
      commissionRate: 15,
    };

  const [productId, setProductId] = useState(currentProduct.id);
  const activeProduct = products.find((p) => p.id === productId) || currentProduct;
  const adminPool = activeProduct.adminCommissionPool || activeProduct.commissionRate || 20;

  const [discountPercentage, setDiscountPercentage] = useState<number>(5);
  const [customCode, setCustomCode] = useState(
    `${(profile.name.split(' ')[0] || 'PARTNER').toUpperCase()}-5OFF`
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isCouponModalOpen && selectedProductId) {
      setProductId(selectedProductId);
      const targetProd = products.find((p) => p.id === selectedProductId);
      if (targetProd) {
        const pool = targetProd.adminCommissionPool || targetProd.commissionRate || 20;
        const initialDiscount = Math.min(5, pool);
        setDiscountPercentage(initialDiscount);
        setCustomCode(`${(profile.name.split(' ')[0] || 'PARTNER').toUpperCase()}-${initialDiscount}OFF`);
      }
    }
  }, [isCouponModalOpen, selectedProductId, products, profile.name]);

  if (!isCouponModalOpen) return null;

  const partnerCommissionPct = Math.max(0, adminPool - discountPercentage);

  const handleDiscountChange = (newDiscount: number) => {
    const validDiscount = Math.min(adminPool, Math.max(0, newDiscount));
    setDiscountPercentage(validDiscount);
    setCustomCode(`${profile.name.split(' ')[0].toUpperCase()}-${validDiscount}OFF`);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    generateCouponCode(productId, customCode, discountPercentage, partnerCommissionPct);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg rounded-md border border-gray-200 bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-purple-50 text-purple-600">
              <Ticket className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-900">Partner Coupon Generator</h3>
              <p className="text-[11px] text-gray-500">Custom coupon split between client discount & partner earnings</p>
            </div>
          </div>
          <button
            onClick={() => setIsCouponModalOpen(false)}
            className="rounded p-1 text-gray-400 hover:bg-gray-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleCreate} className="mt-3 space-y-3">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Select Product
            </label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full rounded border border-gray-300 bg-gray-50 p-2 text-xs font-medium text-gray-900 focus:border-purple-500 focus:bg-white"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.formattedPrice} • {p.adminCommissionPool}% Overall Pool)
                </option>
              ))}
            </select>
          </div>

          {/* Commission Pool Split Setup */}
          <div className="rounded border border-purple-200 bg-purple-50/50 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-900">
              <span className="flex items-center gap-1">
                <Layers className="h-3.5 w-3.5 text-purple-600" /> Commission Split Pool
              </span>
              <span className="bg-purple-100 text-purple-800 text-[10px] px-1.5 py-0.5 rounded font-mono">
                Admin Pool: {adminPool}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded bg-white border border-purple-100">
                <span className="text-[10px] text-gray-500 font-semibold block uppercase">Client Discount</span>
                <span className="text-sm font-extrabold text-purple-700">{discountPercentage}% OFF</span>
              </div>
              <div className="p-2 rounded bg-white border border-purple-100">
                <span className="text-[10px] text-gray-500 font-semibold block uppercase">Your Earnings Share</span>
                <span className="text-sm font-extrabold text-emerald-600">{partnerCommissionPct}% Commission</span>
              </div>
            </div>

            <div className="space-y-1">
              <span className="block text-[10px] font-bold text-gray-700 uppercase">Discount Presets:</span>
              <div className="flex gap-1">
                {[0, 5, 10, 15].filter(d => d <= adminPool).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleDiscountChange(preset)}
                    className={`flex-1 py-1 px-2 text-[11px] font-bold rounded border ${
                      discountPercentage === preset
                        ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                    }`}
                  >
                    {preset === 0 ? '0% OFF' : `${preset}% OFF`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Personalized Coupon Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value.toUpperCase())}
                placeholder="e.g. RAHUL5"
                className="flex-1 rounded border border-gray-300 bg-gray-50 p-2 text-xs font-mono font-bold uppercase text-purple-700 focus:border-purple-500 focus:bg-white"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded bg-purple-600 px-3 py-2 text-xs font-bold text-white hover:bg-purple-700 shadow-2xs"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Tag className="h-3.5 w-3.5" />}
                <span>{copied ? 'Created' : 'Activate Code'}</span>
              </button>
            </div>
          </div>

          {/* Active Coupons List */}
          <div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
              Your Active Coupons
            </span>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {coupons.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200 rounded text-xs"
                >
                  <div>
                    <span className="font-mono font-bold text-gray-900 mr-2">{c.code}</span>
                    <span className="text-[11px] font-semibold text-purple-700">({c.discountPercentage}% OFF)</span>
                    <span className="text-[10px] text-gray-500 ml-1">• {c.partnerCommissionPercentage}% Comm</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCode(c.code)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-600 hover:text-purple-800"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
