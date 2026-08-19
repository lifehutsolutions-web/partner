import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { Product, ProductCategory } from '../../types';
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
  Globe
} from 'lucide-react';

export const AdminProductsView: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = usePartner();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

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

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return alert('Product name is required');

    const features = featuresInput.split(',').map((f) => f.trim()).filter(Boolean);
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const finalProductUrl = productUrl.trim() || `https://lifehutsolutions.com/products/${slug}`;

    addProduct({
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
      badge: badge.trim() || undefined,
      features: features.length > 0 ? features : ['24/7 Support', 'Instant Access'],
      cookiePeriodDays: Number(cookiePeriodDays) || 90,
      refundPolicyDays: Number(refundPolicyDays) || 14,
    });

    setIsAddModalOpen(false);
    // Reset
    setName('');
    setTagline('');
    setDescription('');
    setProductUrl('');
    setBadge('');
    setFeaturesInput('Unlimited Usage, 24/7 Priority Support, Instant Setup');
  };

  const handleUpdateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const features = editFeaturesInput.split(',').map((f) => f.trim()).filter(Boolean);
    const finalUrl = (editingProduct.productUrl || editingProduct.demoUrl || '').trim();

    updateProduct(editingProduct.id, {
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
      badge: editingProduct.badge ? editingProduct.badge.trim() : undefined,
      cookiePeriodDays: Number(editingProduct.cookiePeriodDays) || 90,
      refundPolicyDays: Number(editingProduct.refundPolicyDays) || 14,
      features: features.length > 0 ? features : editingProduct.features,
    });

    setEditingProduct(null);
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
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
                  <td className="py-2.5 px-3">
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 text-xs">
                      {p.commissionRate ?? 15}% (₹{((p.estimatedCommission ?? ((p.price ?? 0) * (p.commissionRate ?? 15)) / 100) ?? 0).toFixed(2)})
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {p.partnerStatus}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <div className="inline-flex items-center gap-1.5 justify-end">
                      <button
                        onClick={() => handleOpenEditModal(p)}
                        className="inline-flex items-center gap-1 rounded border border-gray-300 bg-white px-2 py-1 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-2xs"
                      >
                        <Edit2 className="h-3 w-3 text-purple-700" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${p.name}" from the product catalog?`)) {
                            deleteProduct(p.id);
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50 shadow-2xs"
                        title="Delete Product"
                      >
                        <Trash2 className="h-3 w-3 text-red-500" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <PackagePlus className="h-4 w-4 text-purple-700" />
                Add New Catalog Product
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
                    placeholder="e.g. Lifehut WhatsApp Automation Suite"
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
                  Product Landing Page URL (on lifehutsolutions.com) *
                </label>
                <input
                  type="url"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                  placeholder="e.g. https://lifehutsolutions.com/products/whatsapp-automation"
                  className="w-full rounded border border-gray-300 p-2 text-xs font-mono text-gray-900 focus:border-purple-600 focus:outline-none"
                />
                <span className="text-[10px] text-gray-500">
                  The destination page where prospective buyers will be redirected via partner tracking links.
                </span>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Real-time sales telemetry & instant WhatsApp quote generation"
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              {/* Description Field */}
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
                Edit Product Details & Product URL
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
                    value={editingProduct.adminCommissionPool}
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
                    value={editingProduct.commissionRate}
                    onChange={(e) => setEditingProduct({ ...editingProduct, commissionRate: Number(e.target.value) })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none bg-white"
                  />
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
    </div>
  );
};
