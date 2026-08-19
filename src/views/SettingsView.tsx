import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import {
  Settings,
  Bell,
  Lock,
  Key,
  ShieldCheck,
  CheckCircle2,
  Copy,
  RefreshCw
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { profile } = usePartner();

  const [notifprofit, setNotifprofit] = useState(true);
  const [notifPayout, setNotifPayout] = useState(true);
  const [notifProduct, setNotifProduct] = useState(true);
  const [apiKey, setApiKey] = useState(`lh_live_${Math.random().toString(36).substring(2, 12)}`);
  const [copiedKey, setCopiedKey] = useState(false);

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Partner Account Settings
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Manage notification preferences, security configuration, and developer API integration.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Notification Preferences */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-2.5">
            <Bell className="h-4 w-4 text-blue-600" />
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Notification Alerts</h2>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 bg-gray-50">
              <div>
                <div className="font-bold text-gray-900">profit Earned Alerts</div>
                <div className="text-gray-500 text-[11px]">Receive real-time alerts when a referral sale is credited.</div>
              </div>
              <input
                type="checkbox"
                checked={notifprofit}
                onChange={(e) => setNotifprofit(e.target.checked)}
                className="h-4 w-4 rounded-md text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 bg-gray-50">
              <div>
                <div className="font-bold text-gray-900">Payout Transfers</div>
                <div className="text-gray-500 text-[11px]">Alerts when requested payouts are processed to your UPI/Bank.</div>
              </div>
              <input
                type="checkbox"
                checked={notifPayout}
                onChange={(e) => setNotifPayout(e.target.checked)}
                className="h-4 w-4 rounded-md text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-md border border-gray-200 bg-gray-50">
              <div>
                <div className="font-bold text-gray-900">New Product Announcements</div>
                <div className="text-gray-500 text-[11px]">Get notified when Lifehut launches new software tools & templates.</div>
              </div>
              <input
                type="checkbox"
                checked={notifProduct}
                onChange={(e) => setNotifProduct(e.target.checked)}
                className="h-4 w-4 rounded-md text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* API & Webhooks Integration */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-2.5">
            <Key className="h-4 w-4 text-indigo-600" />
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Developer API & Webhooks</h2>
          </div>

          <div className="space-y-2.5 text-xs">
            <p className="text-gray-600 text-[11px] leading-relaxed">
              Use your partner API key to programmatically track click webhooks, generate referral links in bulk, or sync leads to custom CRMs.
            </p>

            <div>
              <label className="block text-gray-500 font-semibold mb-1">Partner API Key</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={apiKey}
                  className="flex-1 rounded-md border border-gray-200 bg-gray-50 p-2 font-mono text-xs font-bold text-gray-800"
                />
                <button
                  onClick={copyApiKey}
                  className="inline-flex items-center gap-1 rounded-md bg-gray-900 px-3 py-2 text-xs font-semibold text-white hover:bg-gray-800"
                >
                  {copiedKey ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedKey ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="rounded-md border border-gray-200 bg-gray-50 p-2.5 space-y-1">
              <span className="font-bold text-gray-900 block">Webhook Endpoint</span>
              <span className="font-mono text-gray-500 text-[11px] block truncate">
                https://lifehutsolutions.com/api/v1/partners/{profile.partnerId}/events
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
