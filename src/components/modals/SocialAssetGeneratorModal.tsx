import React, { useState, useEffect, useCallback } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Megaphone, Copy, Check, Sparkles, X, Share2, RefreshCw } from 'lucide-react';

export const SocialAssetGeneratorModal: React.FC = () => {
  const {
    products,
    selectedProductId,
    isSocialGenModalOpen,
    setIsSocialGenModalOpen,
    profile
  } = usePartner();

  const currentProduct =
    products.find((p) => p.id === selectedProductId) || products[0];

  const [productId, setProductId] = useState(currentProduct.id);
  const [platform, setPlatform] = useState<'Instagram' | 'LinkedIn' | 'WhatsApp' | 'Facebook' | 'Email'>('Instagram');
  const [language, setLanguage] = useState<'English' | 'Hindi' | 'Hinglish'>('Hinglish');
  const [copied, setCopied] = useState(false);
  const [editableCopy, setEditableCopy] = useState('');

  const activeProduct = products.find((p) => p.id === productId) || products[0];
  const refUrl = `https://lifehut.link/${profile.partnerId.toLowerCase()}-${activeProduct.id.replace('prod-', '').slice(0, 3)}`;

  // Generate dynamic marketing copy based on selections
  const generateCopy = useCallback(() => {
    if (platform === 'Instagram') {
      return `🚨 Don't let your service website be just a digital business card!

If you offer professional services, clients want quick answers and instant estimates.

With ${activeProduct.name}, your website can generate instant price quotes and alert you on WhatsApp in 5 seconds! 📱⚡

Try the live demo here: ${refUrl}

#LifehutSolutions #${activeProduct.name.replace(/[^a-zA-Z]/g, '')} #BusinessAutomation #SmallBusinessIndia #LeadGen`;
    }

    if (platform === 'LinkedIn') {
      return `How small business owners in India are scaling client acquisitions with practical software:

Most websites fail because they force prospective clients into a slow 3-day quotation back-and-forth.

Using ${activeProduct.name} by Lifehut Solutions™:
1. Visitors calculate custom estimates online 24/7.
2. Lead details automatically trigger WhatsApp notifications.
3. Conversion rates increase by over 200%.

Explore how ${activeProduct.name} works for your business:
${refUrl}

#B2B #Automation #SaaS #BusinessGrowth #LifehutSolutions`;
    }

    if (platform === 'WhatsApp') {
      return `Hi [Client Name]! 👋

Quick question: How much time does your team waste manually preparing price estimates and follow-ups?

Check out *${activeProduct.name}* by Lifehut Solutions. It automates client quotations and captures high-intent leads directly on your website!

Take a look at the live preview:
${refUrl}

Let me know if you'd like a quick 5-minute walkthrough!`;
    }

    return `Subject: Transform your lead capture process with ${activeProduct.name}

Dear Business Owner,

If you are looking for an affordable, modern way to convert website traffic into paying clients, ${activeProduct.name} is built specifically for service providers.

Key Benefits:
- ${activeProduct.features[0]}
- ${activeProduct.features[1]}
- ${activeProduct.features[2]}

Learn more and start your free trial:
${refUrl}

Best regards,
${profile.name}
Lifehut Partner`;
  }, [platform, activeProduct.name, activeProduct.features, refUrl, profile.name]);

  useEffect(() => {
    if (isSocialGenModalOpen && selectedProductId) {
      setProductId(selectedProductId);
    }
  }, [isSocialGenModalOpen, selectedProductId]);

  useEffect(() => {
    if (isSocialGenModalOpen) {
      setEditableCopy(generateCopy());
    }
  }, [isSocialGenModalOpen, generateCopy, productId]);

  if (!isSocialGenModalOpen) return null;

  const handleRegenerate = () => {
    setEditableCopy(generateCopy());
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editableCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Social Media Asset Generator</h3>
              <p className="text-xs text-slate-500">Generate high-converting promotional post scripts & captions</p>
            </div>
          </div>
          <button
            onClick={() => setIsSocialGenModalOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {/* Controls */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Product
              </label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold text-slate-800"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold text-slate-800"
              >
                <option value="Instagram">Instagram / Reels</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Email">Email Template</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold text-slate-800"
              >
                <option value="Hinglish">Hinglish</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>
          </div>

          {/* Text Area Content */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-700">Generated Copy (Editable)</span>
              <button
                onClick={handleRegenerate}
                className="inline-flex items-center gap-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Regenerate</span>
              </button>
            </div>

            <textarea
              rows={8}
              value={editableCopy}
              onChange={(e) => setEditableCopy(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800 font-sans leading-relaxed focus:border-blue-500 focus:bg-white"
            />
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-[11px] text-slate-400">
              Your tracking link is embedded automatically.
            </span>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 shadow-sm"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Copywriting'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
