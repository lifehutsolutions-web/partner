import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import { SidebarWidget } from '../../types';
import {
  LayoutGrid,
  Plus,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Code2,
  FileCode,
  X,
  ArrowUp,
  ArrowDown,
  GripVertical
} from 'lucide-react';

export const AdminWidgetsView: React.FC = () => {
  const {
    widgets,
    toggleWidget,
    addWidget,
    deleteWidget,
    updateWidget,
    moveWidgetUp,
    moveWidgetDown
  } = usePartner();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingWidget, setEditingWidget] = useState<SidebarWidget | null>(null);

  // New Widget form state
  const [title, setTitle] = useState('');
  const [type, setType] = useState<SidebarWidget['type']>('custom-html');
  const [badge, setBadge] = useState('');
  const [content, setContent] = useState('');
  const [orderInput, setOrderInput] = useState<number>(widgets.length + 1);
  const [htmlContent, setHtmlContent] = useState(
    `<div style="background: linear-gradient(135deg, #0f172a, #1e1b4b); padding: 12px; border-radius: 8px; color: #fff; text-align: center;">\n  <div style="font-weight: bold; color: #f59e0b; font-size: 13px;">🎥 Product Video Showcase</div>\n  <p style="font-size: 11px; color: #cbd5e1; margin: 4px 0 8px 0;">Paste any video embed HTML or banner code below!</p>\n  <iframe width="100%" height="150" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen style="border-radius:6px;"></iframe>\n</div>`
  );
  const [actionText, setActionText] = useState('');
  const [actionUrl, setActionUrl] = useState('');

  const sortedWidgets = [...widgets].sort((a, b) => a.order - b.order);

  const handleAddWidgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return alert('Widget title is required');

    addWidget({
      title: title.trim(),
      type,
      badge: badge.trim() || undefined,
      content: content.trim() || undefined,
      htmlContent: type === 'custom-html' ? htmlContent.trim() : undefined,
      actionText: actionText.trim() || undefined,
      actionUrl: actionUrl.trim() || undefined,
      isEnabled: true,
      order: orderInput || widgets.length + 1,
    });

    setIsAddModalOpen(false);
    // Reset
    setTitle('');
    setContent('');
    setBadge('');
    setActionText('');
  };

  const handleUpdateWidgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWidget) return;

    updateWidget(editingWidget.id, {
      title: editingWidget.title,
      badge: editingWidget.badge,
      content: editingWidget.content,
      htmlContent: editingWidget.htmlContent,
      actionText: editingWidget.actionText,
      actionUrl: editingWidget.actionUrl,
      type: editingWidget.type,
      order: Number(editingWidget.order) || 1,
    });

    setEditingWidget(null);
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
            <span className="text-xs text-gray-500">Right Sidebar Control</span>
          </div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl mt-0.5 flex items-center gap-2">
            <LayoutGrid className="h-5 w-5 text-purple-700" />
            Right Sidebar Widget Manager
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Control the order, layout, announcement cards, sponsor banners, custom HTML gadgets (Blogger style), and product videos visible on the partner UI.
          </p>
        </div>

        <button
          onClick={() => {
            setOrderInput(widgets.length + 1);
            setIsAddModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-purple-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-purple-800 shadow-2xs transition-colors shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Custom HTML / Gadget</span>
        </button>
      </div>

      {/* Gadget Order Info Callout */}
      <div className="rounded-lg border border-purple-200 bg-purple-50/60 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-purple-900">
        <div className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 text-purple-700 shrink-0" />
          <div>
            <span className="font-extrabold">Organize Gadget Display Order:</span> Use the <span className="font-bold underline">Move Up</span> and <span className="font-bold underline">Move Down</span> buttons on any gadget to re-order how gadgets appear in the right sidebar.
          </div>
        </div>
        <div className="text-[11px] font-bold bg-purple-200/80 text-purple-900 px-2.5 py-1 rounded shrink-0">
          Total Gadgets: {widgets.length} ({widgets.filter((w) => w.isEnabled).length} Visible)
        </div>
      </div>

      {/* Widgets List with Order Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sortedWidgets.map((widget, index) => (
          <div
            key={widget.id}
            className={`rounded-lg border p-4 shadow-2xs transition-all relative ${
              widget.isEnabled
                ? 'border-purple-200 bg-white'
                : 'border-gray-200 bg-gray-50 opacity-75'
            }`}
          >
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <span className="bg-purple-900 text-white font-mono font-bold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
                  <GripVertical className="h-3 w-3 text-purple-300" />
                  Order #{widget.order || index + 1}
                </span>

                <span className="font-extrabold text-gray-900 text-sm flex items-center gap-1.5">
                  {widget.type === 'custom-html' && <Code2 className="h-4 w-4 text-purple-700" />}
                  {widget.title}
                </span>
                {widget.badge && (
                  <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-1.5 py-0.5 rounded">
                    {widget.badge}
                  </span>
                )}
              </div>

              {/* Action Buttons & Move Up / Down */}
              <div className="flex items-center gap-1">
                {/* Reorder Buttons */}
                <div className="flex items-center bg-gray-100 rounded p-0.5 border border-gray-200 mr-1">
                  <button
                    onClick={() => moveWidgetUp(widget.id)}
                    disabled={index === 0}
                    className="p-1 text-gray-700 hover:text-purple-700 hover:bg-white rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="Move Gadget Up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => moveWidgetDown(widget.id)}
                    disabled={index === sortedWidgets.length - 1}
                    className="p-1 text-gray-700 hover:text-purple-700 hover:bg-white rounded disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    title="Move Gadget Down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => toggleWidget(widget.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold ${
                    widget.isEnabled
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  title="Toggle Widget Visibility"
                >
                  {widget.isEnabled ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  <span>{widget.isEnabled ? 'Visible' : 'Hidden'}</span>
                </button>

                <button
                  onClick={() => setEditingWidget({ ...widget })}
                  className="p-1 text-gray-500 hover:text-purple-700 hover:bg-gray-100 rounded"
                  title="Edit Widget"
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => deleteWidget(widget.id)}
                  className="p-1 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded"
                  title="Delete Widget"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-2.5 text-xs text-gray-600 space-y-1.5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-semibold text-gray-500">Widget Type:</span>{' '}
                  <span className="uppercase text-[10px] font-extrabold text-purple-800 bg-purple-100 px-1.5 py-0.5 rounded border border-purple-200">
                    {widget.type === 'custom-html' ? 'Custom Blogger HTML Gadget' : widget.type}
                  </span>
                </div>
              </div>

              {widget.type === 'custom-html' && widget.htmlContent && (
                <div className="mt-2 rounded bg-slate-900 p-2 font-mono text-[10px] text-amber-300 max-h-24 overflow-y-auto border border-slate-800">
                  <div className="text-[9px] text-slate-400 font-bold uppercase mb-1">HTML Code Snippet:</div>
                  <code className="whitespace-pre-wrap">{widget.htmlContent}</code>
                </div>
              )}

              {widget.content && <p className="text-gray-700 italic">"{widget.content}"</p>}
              {widget.actionText && (
                <div className="text-[11px] font-bold text-blue-600">
                  CTA Action: {widget.actionText} → ({widget.actionUrl})
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Widget Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Code2 className="h-4 w-4 text-purple-700" />
                Add Blogger-Style Custom HTML Gadget
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddWidgetSubmit} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-bold text-gray-700 mb-1">Widget Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Product Video Showcase or Special Ad Banner"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={orderInput}
                    onChange={(e) => setOrderInput(parseInt(e.target.value) || 1)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Gadget Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  >
                    <option value="custom-html">Custom HTML / Video Gadget (Blogger Style)</option>
                    <option value="banner">Promo Banner</option>
                    <option value="announcement">Announcement Notice</option>
                    <option value="stats">Stats / Countdown</option>
                    <option value="quick-links">Quick Links</option>
                    <option value="custom">Custom Text Card</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Badge Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Hot, Video, HTML"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              </div>

              {type === 'custom-html' ? (
                <div>
                  <label className="block font-extrabold text-purple-900 mb-1 flex items-center gap-1">
                    <FileCode className="h-3.5 w-3.5 text-purple-700" />
                    Paste Custom HTML Code (YouTube Embeds, Images, Banners, Video, Links):
                  </label>
                  <textarea
                    rows={6}
                    required
                    placeholder="<iframe src='...' ...></iframe> or <img src='...' /> or custom html..."
                    value={htmlContent}
                    onChange={(e) => setHtmlContent(e.target.value)}
                    className="w-full rounded border border-purple-300 p-2.5 font-mono text-[11px] text-gray-900 focus:border-purple-600 focus:outline-none bg-slate-50"
                  />
                  <p className="text-[10px] text-gray-500 mt-0.5">
                    Supports inline CSS styles, YouTube/Vimeo video iframes, HTML images, buttons, and custom code.
                  </p>

                  {/* Live HTML Preview Box */}
                  <div className="mt-3 rounded border border-purple-200 bg-purple-50/50 p-2.5">
                    <div className="text-[10px] font-extrabold uppercase text-purple-900 mb-1">Live HTML Render Preview:</div>
                    <div
                      className="bg-white p-3 rounded border border-purple-100 text-xs overflow-hidden"
                      dangerouslySetInnerHTML={{ __html: htmlContent }}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Content / Message</label>
                  <textarea
                    rows={3}
                    placeholder="Enter message text shown to partners in the right sidebar..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded border border-gray-300 px-3 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded bg-purple-700 px-4 py-1.5 font-bold text-white hover:bg-purple-800 shadow-2xs"
                >
                  Save & Add Gadget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Widget Modal */}
      {editingWidget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-lg rounded-lg border border-gray-200 bg-white p-5 shadow-xl animate-scale-in my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                <Edit className="h-4 w-4 text-purple-700" />
                Edit Sidebar Gadget / Widget
              </h3>
              <button
                onClick={() => setEditingWidget(null)}
                className="rounded p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUpdateWidgetSubmit} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-bold text-gray-700 mb-1">Widget Title</label>
                  <input
                    type="text"
                    required
                    value={editingWidget.title}
                    onChange={(e) => setEditingWidget({ ...editingWidget, title: e.target.value })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={editingWidget.order}
                    onChange={(e) => setEditingWidget({ ...editingWidget, order: parseInt(e.target.value) || 1 })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Badge Text</label>
                <input
                  type="text"
                  value={editingWidget.badge || ''}
                  onChange={(e) => setEditingWidget({ ...editingWidget, badge: e.target.value })}
                  className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                />
              </div>

              {editingWidget.type === 'custom-html' ? (
                <div>
                  <label className="block font-extrabold text-purple-900 mb-1">
                    Edit Custom HTML Code:
                  </label>
                  <textarea
                    rows={6}
                    value={editingWidget.htmlContent || ''}
                    onChange={(e) => setEditingWidget({ ...editingWidget, htmlContent: e.target.value })}
                    className="w-full rounded border border-purple-300 p-2.5 font-mono text-[11px] text-gray-900 focus:border-purple-600 focus:outline-none bg-slate-50"
                  />

                  {/* Live HTML Preview Box */}
                  <div className="mt-3 rounded border border-purple-200 bg-purple-50/50 p-2.5">
                    <div className="text-[10px] font-extrabold uppercase text-purple-900 mb-1">Live HTML Render Preview:</div>
                    <div
                      className="bg-white p-3 rounded border border-purple-100 text-xs overflow-hidden"
                      dangerouslySetInnerHTML={{ __html: editingWidget.htmlContent || '' }}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Content / Message</label>
                  <textarea
                    rows={3}
                    value={editingWidget.content || ''}
                    onChange={(e) => setEditingWidget({ ...editingWidget, content: e.target.value })}
                    className="w-full rounded border border-gray-300 p-2 text-xs text-gray-900 focus:border-purple-600 focus:outline-none"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingWidget(null)}
                  className="rounded border border-gray-300 px-3 py-1.5 font-bold text-gray-600 hover:bg-gray-50"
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


