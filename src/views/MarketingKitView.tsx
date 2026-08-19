import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { MarketingAsset } from '../types';
import {
  Megaphone,
  Search,
  Copy,
  Download,
  Share2,
  Sparkles,
  Check,
  FileText,
  Video,
  Image as ImageIcon
} from 'lucide-react';

export const MarketingKitView: React.FC = () => {
  const { marketingAssets, setIsSocialGenModalOpen } = usePartner();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    'All',
    'Social Media',
    'WhatsApp',
    'Email',
    'Ad Copy',
    'Templates',
  ];

  const filteredAssets = marketingAssets.filter((a) => {
    return activeCategory === 'All' || a.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const handleCopyAsset = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Partner Marketing Kit
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Official high-converting promotional assets, social media captions, WhatsApp scripts, and email templates.
          </p>
        </div>

        <button
          onClick={() => setIsSocialGenModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-2xs hover:bg-blue-700 transition-colors shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Launch Copy Generator</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1 overflow-x-auto pb-0.5 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-gray-900 text-white shadow-2xs'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asset Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAssets.map((asset) => (
          <div
            key={asset.id}
            className="flex flex-col justify-between rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3 hover:border-blue-300 transition-all"
          >
            <div>
              {/* Asset Meta Header */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="rounded-md bg-blue-50 border border-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                    {asset.platform} • {asset.language}
                  </span>
                  <h3 className="mt-1.5 text-xs font-bold text-gray-900">{asset.title}</h3>
                </div>
                <span className="rounded-md bg-gray-100 border border-gray-200 px-1.5 py-0.5 text-[10px] font-semibold text-gray-600">
                  {asset.category}
                </span>
              </div>

              {/* Content Preview Box */}
              <div className="mt-2.5 rounded-md border border-gray-200 bg-gray-50 p-2.5 text-xs font-sans text-gray-800 leading-relaxed max-h-40 overflow-y-auto whitespace-pre-wrap">
                {asset.content}
              </div>

              {/* Hashtags */}
              {asset.hashtags && (
                <div className="mt-1.5 flex flex-wrap gap-1 text-[10px] font-mono text-blue-600">
                  {asset.hashtags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between border-t border-gray-100 pt-2.5">
              <span className="text-[10px] text-gray-400 font-medium">
                {asset.copiesCount} partners copied this
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyAsset(asset.id, asset.content)}
                  className="inline-flex items-center gap-1 rounded-md bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 shadow-2xs"
                >
                  {copiedId === asset.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copiedId === asset.id ? 'Copied!' : 'Copy Asset Text'}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
