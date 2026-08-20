import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Product, ProductCategory } from '../../types';
import {
  isFirebaseConfigured,
  currentFirebaseProjectId,
  saveCustomFirebaseConfig,
  resetCustomFirebaseConfig,
  FirebaseClientConfig
} from '../../firebase';
import {
  PackagePlus,
  Edit2,
  Trash2,
  Plus,
  ShoppingBag,
  Percent,
  CheckCircle,
  AlertCircle,
  X,
  Sparkles,
  ExternalLink,
  Globe,
  Database,
  RefreshCw,
  Settings,
  Key,
  Layers,
  HelpCircle,
  Check
} from 'lucide-react';

export const AdminProductsView: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct, syncAllProductsToFirestore } = usePartner();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isFirebaseModalOpen, setIsFirebaseModalOpen] = useState(false);

  // Sync state feedback
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  // Custom Firebase Config form state
  const [jsonConfigInput, setJsonConfigInput] = useState('');
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [projectIdInput, setProjectIdInput] = useState('');
  const [authDomainInput, setAuthDomainInput] = useState('');
  const [appIdInput, setAppIdInput] = useState('');
  const [configError, setConfigError] = useState<string | null>(null);

  // New product form state
  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('');
  const [description, setDescription] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Software');
  const [price, setPrice] = useState(2499);
  const [adminCommissionPool, setAdminCommissionPool] = useState(20);
  const [commissionRate, setCommissionRate] = useState(15);
  const [cookiePeriodDays, setCookiePeriodDays] = useState(90);
  const [refundPolicyDays, setRefundPolicyDays] = useState(14);
  const [partnerStatus, setPartnerStatus] = useState<'Active' | 'High Converting' | 'New' | 'Coming Soon'>('Active');
  const [badge, setBadge] = useState('');
  const [featuresInput, setFeaturesInput] = useState('Unlimited Usage, 24/7 Priority Support, Instant Setup');

  // Edit product features helper
  const [editFeaturesInput, setEditFeaturesInput] = useState('');

  const handleOpenEditModal = (prod: Product) => {
    setEditingProduct({ ...prod });
    setEditFeaturesInput(Array.isArray(prod.features) ? prod.features.join(', ') : '');
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert('Product name is required');

    const features = featuresInput.split(',').map((f) => f.trim()).filter(Boolean);
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const finalProductUrl = productUrl.trim() || `https://lifehutsolutions.com/products/${slug}`;

    await addProduct({
      name: name.trim(),
      tagline: tagline.trim() || 'High-converting business solution',
      description: description.trim() || 'Comprehensive growth tool for modern enterprises.',
      productUrl: finalProductUrl,
      demoUrl: finalProductUrl,
      category,
      price: Number(price),
      adminCommissionPool: Number(adminCommissionPool),
      commissionRate: Number(commissionRate),
      partnerStatus,
      icon: 'zap',
      badge: badge.trim() || '',
      features: features.length > 0 ? features : ['24/7 Support', 'Instant Access'],
      cookiePeriodDays: Number(cookiePeriodDays) || 90,
      refundPolicyDays: Number(refundPolicyDays) || 14,
    });

    setIsAddModalOpen(false);
    setSyncStatus({
      success: true,
      message: `Product "${name.trim()}" successfully created and saved to Firestore & local storage!`,
    });
    // Reset form
    setName('');
    setTagline('');
    setDescription('');
    setProductUrl('');
    setBadge('');
    setFeaturesInput('Unlimited Usage, 24/7 Priority Support, Instant Setup');
  };

  const handleUpdateProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const features = editFeaturesInput.split(',').map((f) => f.trim()).filter(Boolean);
    const finalUrl = (editingProduct.productUrl || editingProduct.demoUrl || '').trim();

    await updateProduct(editingProduct.id, {
      name: editingProduct.name.trim(),
      tagline: editingProduct.tagline?.trim() || '',
      description: editingProduct.description?.trim() || '',
      productUrl: finalUrl,
      demoUrl: finalUrl,
      price: Number(editingProduct.price),
      adminCommissionPool: Number(editingProduct.adminCommissionPool),
      commissionRate: Number(editingProduct.commissionRate),
      category: editingProduct.category,
      partnerStatus: editingProduct.partnerStatus || 'Active',
      badge: editingProduct.badge ? editingProduct.badge.trim() : '',
      cookiePeriodDays: Number(editingProduct.cookiePeriodDays) || 90,
      refundPolicyDays: Number(editingProduct.refundPolicyDays) || 14,
      features: features.length > 0 ? features : editingProduct.features,
    });

    const updatedName = editingProduct.name;
    setEditingProduct(null);
    setSyncStatus({
      success: true,
      message: `Product "${updatedName}" successfully updated and synchronized with Firestore!`,
    });
  };

  const handleSyncToFirestore = async () => {
    setIsSyncing(true);
    setSyncStatus(null);
    try {
      const result = await syncAllProductsToFirestore();
      setSyncStatus(result);
    } catch (err: any) {
      setSyncStatus({ success: false, message: err.message || 'Sync failed' });
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSaveJsonConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setConfigError(null);
    try {
      let parsed: any;
      if (jsonConfigInput.trim()) {
        let clean = jsonConfigInput.trim();
        // Support copying 'const firebaseConfig = { ... }'
        if (clean.includes('{') && clean.includes('}')) {
          clean = clean.substring(clean.indexOf('{'), clean.lastIndexOf('}') + 1);
        }
        // Fix unquoted keys if necessary
        clean = clean.replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":').replace(/'/g, '"');
        parsed = JSON.parse(clean);
      } else {
        if (!apiKeyInput.trim() || !projectIdInput.trim()) {
          setConfigError('API Key and Project ID are required.');
          return;
        }
        parsed = {
          apiKey: apiKeyInput.trim(),
          projectId: projectIdInput.trim(),
          authDomain: authDomainInput.trim() || `${projectIdInput.trim()}.firebaseapp.com`,
          appId: appIdInput.trim() || '1:1234567890:web:123456',
        };
      }

      if (!parsed.apiKey || !parsed.projectId) {
        setConfigError('Config must contain at least apiKey and projectId');
        return;
      }

      saveCustomFirebaseConfig({
        apiKey: parsed.apiKey,
        projectId: parsed.projectId,
        authDomain: parsed.authDomain || `${parsed.projectId}.firebaseapp.com`,
        storageBucket: parsed.storageBucket || `${parsed.projectId}.appspot.com`,
        messagingSenderId: parsed.messagingSenderId || '123456789012',
        appId: parsed.appId || '1:123456789012:web:123456',
      });
    } catch (err: any) {
      setConfigError('Invalid JSON format. Please paste a valid Firebase config object or use the individual fields.');
    }
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Firebase Cloud Connection Status Banner */}
      <div className={`rounded-md border p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs ${
        isFirebaseConfigured 
          ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' 
          : 'bg-amber-50/80 border-amber-200 text-amber-950'
      }`}>
        <div className="flex items-start gap-2.5">
          <div className={`p-1.5 rounded ${isFirebaseConfigured ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
            <Database className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold flex items-center gap-1.5">
                {isFirebaseConfigured ? (
                  <>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Firebase Firestore Live Connected: <span className="font-mono text-emerald-800 underline">{currentFirebaseProjectId}</span>
                  </>
                ) : (
                  <>
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    Local Persistent Storage Mode (Offline)
                  </>
                )}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                isFirebaseConfigured ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
              }`}>
                {isFirebaseConfigured ? 'Live Cloud Sync' : 'Ready to Connect'}
              </span>
            </div>
            <p className="text-[11px] mt-0.5 text-gray-600">
              {isFirebaseConfigured
                ? 'All product price changes, additions, and edits automatically save directly to your live Firebase Firestore collection "products".'
                : 'Changes are currently saved safely in your browser. Connect your Firebase project to sync directly to your live Firestore console.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={handleSyncToFirestore}
            disabled={isSyncing}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 shadow-2xs transition-colors disabled:opacity-50"
            title="Push all products to Firestore now"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-purple-700 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Catalog to Firestore'}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFirebaseModalOpen(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-purple-900 bg-purple-100 border border-purple-300 rounded hover:bg-purple-200 shadow-2xs transition-colors"
          >
            <Settings className="h-3.5 w-3.5" />
            <span>Firebase Settings</span>
          </button>
        </div>
      </div>

      {/* Sync Status Alert Banner */}
      {syncStatus && (
        <div className={`p-3 rounded border text-xs flex items-center justify-between ${
          syncStatus.success ? 'bg-emerald-100 border-emerald-300 text-emerald-900' : 'bg-red-100 border-red-300 text-red-900'
        }`}>
          <div className="flex items-center gap-2">
            {syncStatus.success ? <CheckCircle className="h-4 w-4 text-emerald-700" /> : <AlertCircle className="h-4 w-4 text-red-700" />}
            <span className="font-semibold">{syncStatus.message}</span>
          </div>
          <button onClick={() => setSyncStatus(null)} className="text-gray-500 hover:text-gray-700">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-purple-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-100 text-purple-800 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase">
              Admin Module
            </span>
            <span className="text-xs text-gray-500">Catalog & Commission Rules</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl mt-0.5 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-purple-700" />
            Manage Product Catalog & Admin Commission Pools
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Add products, configure unique landing page URLs on lifehutsolutions.com, set prices, and manage Partner Commission Pools.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-purple-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-purple-800 shadow-2xs transition-colors shrink-0"
        >
          <PackagePlus className="h-4 w-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="rounded-md border border-gray-200 bg-white shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Product Name & Category</th>
                <th className="py-2.5 px-3">Target Product URL</th>
                <th className="py-2.5 px-3">Selling Price</th>
                <th className="py-2.5 px-3">Admin Comm Pool %</th>
                <th className="py-2.5 px-3">Default Partner Rate</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="py-2.5 px-3">
                    <div className="font-bold text-gray-900 text-xs">{p.name}</div>
                    <div className="text-[10px] text-gray-500">{p.category} • {p.tagline}</div>
                  </td>
                  <td className="py-2.5 px-3 max-w-[200px]">
                    <a
                      href={p.productUrl || p.demoUrl || 'https://lifehutsolutions.com'}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-purple-700 hover:text-purple-900 hover:underline font-mono truncate max-w-full"
                    >
                      <Globe className="h-3 w-3 shrink-0" />
                      <span className="truncate">{p.productUrl || p.demoUrl || `https://lifehutsolutions.com/${p.id}`}</span>
                      <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-70" />
                    </a>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-gray-900">
                    ₹{(p.price ?? 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="font-extrabold text-purple-800 bg-purple-100 px-2 py-0.5 rounded border border-purple-200 text-xs">
                      {p.adminCommissionPool ?? p.commissionRate ?? 15}% Overall
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-gray-800">
                    {p.commissionRate ?? 15}%
                    <span className="text-[10px] text-gray-400 block">
                      (₹{(((p.price ?? 0) * (p.commissionRate ?? 15)) / 100).toFixed(0)} / sale)
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.partnerStatus === 'High Converting'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : p.partnerStatus === 'New'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {p.partnerStatus || 'Active'}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(p)}
                        className="inline-flex items-center gap-1 rounded bg-purple-50 px-2.5 py-1 text-[11px] font-bold text-purple-700 hover:bg-purple-100 border border-purple-200 transition-colors"
                      >
                        <Edit2 className="h-3 w-3" />
                        Edit Details
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete "${p.name}"?`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="rounded p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Plus className="h-4 w-4 text-purple-700" />
                Add New Product to Lifehut Catalog
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Lifehut Workspace CRM"
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="Software">Software</option>
                    <option value="Templates">Templates</option>
                    <option value="Digital Products">Digital Products</option>
                    <option value="Services">Services</option>
                    <option value="Automation">Automation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Product Landing Page URL on lifehutsolutions.com *
                </label>
                <input
                  type="url"
                  required
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  placeholder="https://lifehutsolutions.com/products/your-product"
                  className="w-full rounded border border-gray-300 p-2 text-xs font-mono text-gray-900 focus:border-purple-600 focus:outline-none"
                />
                <span className="text-[10px] text-gray-500">
                  The destination page where customer clicks land and conversions occur.
                </span>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Automated invoicing & real-time client tracking"
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Full Product Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide a detailed description of the product, key value propositions, target market, and operational features..."
                  className="w-full rounded border border-gray-300 p-2.5 text-xs text-gray-900 focus:border-purple-600 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Price (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Cookie Period (Days)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={365}
                    value={cookiePeriodDays}
                    onChange={(e) => setCookiePeriodDays(Number(e.target.value))}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Refund Policy (Days)</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={90}
                    value={refundPolicyDays}
                    onChange={(e) => setRefundPolicyDays(Number(e.target.value))}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-purple-50/70 p-3 rounded border border-purple-100">
                <div>
                  <label className="block font-extrabold text-purple-900 mb-1">Admin Comm Pool (%)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100}
                    value={adminCommissionPool}
                    onChange={(e) => setAdminCommissionPool(Number(e.target.value))}
                    className="w-full rounded border border-purple-300 p-2 text-xs font-extrabold text-purple-900 focus:border-purple-600 focus:outline-none bg-white"
                  />
                  <span className="text-[10px] text-purple-700">Total pool for Partner + Customer discount</span>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Default Partner Comm (%)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={adminCommissionPool}
                    value={commissionRate}
                    onChange={(e) => setCommissionRate(Number(e.target.value))}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none bg-white"
                  />
                  <span className="text-[10px] text-gray-500">Default rate without discount</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Partner Status</label>
                  <select
                    value={partnerStatus}
                    onChange={(e) => setPartnerStatus(e.target.value as 'Active' | 'High Converting' | 'New' | 'Coming Soon')}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="High Converting">High Converting</option>
                    <option value="New">New</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge (Optional)</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="e.g. Bestseller, High Payout, New"
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Features (comma separated)</label>
                <input
                  type="text"
                  value={featuresInput}
                  onChange={(e) => setFeaturesInput(e.target.value)}
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded border border-gray-300 px-3.5 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-purple-700 px-4 py-1.5 font-bold text-white hover:bg-purple-800 shadow-2xs"
                >
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Product Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Edit2 className="h-4 w-4 text-purple-700" />
                Edit All Product Details & Product URL
              </h3>
              <button
                onClick={() => setEditingProduct(null)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateProductSubmit} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Product Name *</label>
                  <input
                    type="text"
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="Software">Software</option>
                    <option value="Templates">Templates</option>
                    <option value="Digital Products">Digital Products</option>
                    <option value="Services">Services</option>
                    <option value="Automation">Automation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Product Landing Page URL</label>
                <input
                  type="url"
                  value={editingProduct.productUrl || editingProduct.demoUrl || ''}
                  onChange={(e) => setEditingProduct({
                    ...editingProduct,
                    productUrl: e.target.value,
                    demoUrl: e.target.value
                  })}
                  placeholder="https://lifehutsolutions.com/products/your-product"
                  className="w-full rounded border border-gray-300 p-2 text-xs font-mono text-gray-900 focus:border-purple-600 focus:outline-none"
                />
                <span className="text-[10px] text-gray-500">Live URL where partner traffic lands</span>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingProduct.tagline || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              {/* Full Description Editor */}
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  Full Product Description
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ''}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  placeholder="Detailed description of the product, key features and target buyers..."
                  className="w-full rounded border border-gray-300 p-2.5 text-xs text-gray-900 focus:border-purple-600 focus:outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Price (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Cookie Period (Days)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={365}
                    value={editingProduct.cookiePeriodDays ?? 90}
                    onChange={(e) => setEditingProduct({ ...editingProduct, cookiePeriodDays: Number(e.target.value) })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Refund Policy (Days)</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={90}
                    value={editingProduct.refundPolicyDays ?? 14}
                    onChange={(e) => setEditingProduct({ ...editingProduct, refundPolicyDays: Number(e.target.value) })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-purple-50/70 p-3 rounded border border-purple-100">
                <div>
                  <label className="block font-extrabold text-purple-900 mb-1">Admin Comm Pool (%)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100}
                    value={editingProduct.adminCommissionPool ?? 20}
                    onChange={(e) => setEditingProduct({ ...editingProduct, adminCommissionPool: Number(e.target.value) })}
                    className="w-full rounded border border-purple-300 p-2 text-xs font-extrabold text-purple-900 focus:border-purple-600 focus:outline-none bg-white"
                  />
                  <span className="text-[10px] text-purple-700">Total pool for Partner + Customer discount</span>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Default Partner Comm (%)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={editingProduct.adminCommissionPool ?? 20}
                    value={editingProduct.commissionRate ?? 15}
                    onChange={(e) => setEditingProduct({ ...editingProduct, commissionRate: Number(e.target.value) })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none bg-white"
                  />
                  <span className="text-[10px] text-gray-500">Default rate without discount</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Partner Status</label>
                  <select
                    value={editingProduct.partnerStatus || 'Active'}
                    onChange={(e) => setEditingProduct({ ...editingProduct, partnerStatus: e.target.value as 'Active' | 'High Converting' | 'New' | 'Coming Soon' })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="Active">Active</option>
                    <option value="High Converting">High Converting</option>
                    <option value="New">New</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge (Optional)</label>
                  <input
                    type="text"
                    value={editingProduct.badge || ''}
                    onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                    placeholder="e.g. Bestseller, Popular"
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Features (comma separated)</label>
                <input
                  type="text"
                  value={editFeaturesInput}
                  onChange={(e) => setEditFeaturesInput(e.target.value)}
                  placeholder="Feature 1, Feature 2, Feature 3"
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded border border-gray-300 px-3.5 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-purple-700 px-4 py-1.5 font-bold text-white hover:bg-purple-800 shadow-2xs"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Firebase Cloud Connection Modal */}
      {isFirebaseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-xl rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Database className="h-4 w-4 text-purple-700" />
                Connect Live Firebase Project
              </h3>
              <button
                onClick={() => setIsFirebaseModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="bg-purple-50 p-3 rounded border border-purple-200 text-purple-900 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-purple-700" />
                  How to get your Firebase Web App Configuration:
                </div>
                <ol className="list-decimal list-inside space-y-1 text-[11px] text-purple-800">
                  <li>Go to <strong>console.firebase.google.com</strong> and open your project (e.g. Workspace project).</li>
                  <li>Click <strong>Project Settings (⚙️)</strong> &gt; <strong>General</strong>.</li>
                  <li>Scroll down to <strong>Your apps</strong> and look for <strong>SDK setup and configuration</strong> (or add a Web App).</li>
                  <li>Copy the <code className="bg-purple-100 px-1 py-0.5 rounded font-mono">firebaseConfig</code> JSON object and paste it below.</li>
                </ol>
              </div>

              {configError && (
                <div className="bg-red-50 p-2.5 rounded border border-red-200 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
                  <span>{configError}</span>
                </div>
              )}

              <form onSubmit={handleSaveJsonConfig} className="space-y-3">
                <div>
                  <label className="block font-bold text-gray-800 mb-1">
                    Option 1: Paste Entire Firebase Config (Recommended)
                  </label>
                  <textarea
                    rows={4}
                    value={jsonConfigInput}
                    onChange={(e) => setJsonConfigInput(e.target.value)}
                    placeholder={`{\n  "apiKey": "AIzaSy...",\n  "authDomain": "my-project.firebaseapp.com",\n  "projectId": "my-project",\n  "appId": "1:1234..."\n}`}
                    className="w-full rounded border border-gray-300 p-2.5 text-xs font-mono text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-gray-200"></div>
                  <span className="flex-shrink mx-2 text-[10px] font-bold text-gray-400 uppercase">Or fill individual fields</span>
                  <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Firebase Project ID *</label>
                    <input
                      type="text"
                      value={projectIdInput}
                      onChange={(e) => setProjectIdInput(e.target.value)}
                      placeholder="e.g. my-firebase-project"
                      className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Firebase API Key *</label>
                    <input
                      type="text"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Auth Domain (Optional)</label>
                    <input
                      type="text"
                      value={authDomainInput}
                      onChange={(e) => setAuthDomainInput(e.target.value)}
                      placeholder="my-project.firebaseapp.com"
                      className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">App ID (Optional)</label>
                    <input
                      type="text"
                      value={appIdInput}
                      onChange={(e) => setAppIdInput(e.target.value)}
                      placeholder="1:1234567890:web:abcdef"
                      className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  {isFirebaseConfigured ? (
                    <button
                      type="button"
                      onClick={() => {
                        if (confirm('Disconnect custom Firebase configuration?')) {
                          resetCustomFirebaseConfig();
                        }
                      }}
                      className="text-xs font-bold text-red-600 hover:text-red-800"
                    >
                      Disconnect Firebase
                    </button>
                  ) : <div />}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsFirebaseModalOpen(false)}
                      className="rounded border border-gray-300 px-3.5 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded bg-purple-700 px-4 py-1.5 font-bold text-white hover:bg-purple-800 shadow-2xs"
                    >
                      Save & Connect Firebase
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
