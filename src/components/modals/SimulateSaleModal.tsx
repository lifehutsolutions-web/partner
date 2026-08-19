import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Zap, CheckCircle2, Sparkles, X, ShoppingBag } from 'lucide-react';

export const SimulateSaleModal: React.FC = () => {
  const {
    products,
    isSimulateModalOpen,
    setIsSimulateModalOpen,
    simulateNewSale,
  } = usePartner();

  const [productId, setProductId] = useState(products[0]?.id || 'prod-smart-quote');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isSimulateModalOpen) return null;

  const selectedProduct = products.find((p) => p.id === productId) || products[0] || {
    id: 'prod-fallback',
    name: 'Lifehut Product',
    tagline: 'Business Automation',
    price: 1999,
    formattedPrice: '₹1,999',
    commissionRate: 15
  };

  const handleSimulate = () => {
    simulateNewSale(productId);
    const comm = ((selectedProduct.price || 0) * (selectedProduct.commissionRate || 15)) / 100;
    setSuccessMessage(`Simulated Sale Triggered! +₹${comm.toFixed(2)} added to approved commissions.`);
    setTimeout(() => {
      setSuccessMessage(null);
      setIsSimulateModalOpen(false);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Zap className="h-5 w-5 fill-emerald-500" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Interactive Prototype Sandbox</h3>
              <p className="text-xs text-slate-500">Test live metric & commission pipeline updates</p>
            </div>
          </div>
          <button
            onClick={() => setIsSimulateModalOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer"
            title="Close modal"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs text-emerald-900 leading-relaxed space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-emerald-800">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span>What is "Simulate Sale"?</span>
            </div>
            <p className="text-[11px] text-emerald-800">
              This sandbox feature lets you test how the partner tracking system handles customer purchases. Triggering a simulation creates a mock order, calculates your 25% commission, logs a new lead in your sales table, and updates your live earnings graph instantly.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Select Product to Simulate Sale
            </label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-medium text-slate-900 focus:border-emerald-500 focus:bg-white"
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.formattedPrice} • ₹{(p.price * p.commissionRate) / 100} Commission)
                </option>
              ))}
            </select>
          </div>

          {/* Product Preview Card */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-center justify-between text-xs">
            <div>
              <div className="font-bold text-slate-900">{selectedProduct.name}</div>
              <div className="text-slate-500">{selectedProduct.tagline}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-emerald-600">
                +₹{(selectedProduct.price * selectedProduct.commissionRate) / 100}
              </div>
              <div className="text-[10px] text-slate-400">{selectedProduct.commissionRate}% Rate</div>
            </div>
          </div>

          {successMessage ? (
            <div className="p-3 bg-emerald-600 text-white font-bold text-xs rounded-xl text-center flex items-center justify-center gap-2 animate-bounce">
              <CheckCircle2 className="h-4 w-4" />
              <span>{successMessage}</span>
            </div>
          ) : (
            <button
              onClick={handleSimulate}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white hover:bg-emerald-700 shadow-md transition-all"
            >
              <Zap className="h-4 w-4 fill-white" />
              <span>Simulate Referral Sale Now</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
