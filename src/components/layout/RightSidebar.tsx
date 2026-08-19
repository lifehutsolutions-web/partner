import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  Sparkles,
  Calendar,
  ExternalLink,
  ChevronRight,
  MessageSquare,
  FileText,
  Clock,
  CheckCircle,
  Megaphone,
  ShieldCheck,
  TrendingUp,
  Award,
  Code2
} from 'lucide-react';

export const RightSidebar: React.FC = () => {
  const { widgets, navigateTo, availableForPayout, profile, userRole } = usePartner();

  const activeWidgets = widgets
    .filter((w) => w.isEnabled)
    .sort((a, b) => a.order - b.order);

  return (
    <aside className="w-full lg:w-72 xl:w-80 shrink-0 border-l border-gray-200/80 bg-slate-50/50 p-3 sm:p-4 space-y-4 font-sans text-xs">
      {/* Sidebar Header Bar */}
      <div className="flex items-center justify-between pb-1 border-b border-gray-200/60">
        <div className="flex items-center gap-1.5 font-bold text-gray-900 text-xs">
          <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-amber-400" />
          <span>Updates & Highlights</span>
        </div>
      </div>

      {/* Dynamic Enabled Widgets */}
      {activeWidgets.map((widget) => {
        if (widget.type === 'custom-html') {
          return (
            <div
              key={widget.id}
              className="rounded-lg border border-purple-200/80 bg-white p-3.5 shadow-2xs overflow-hidden"
            >
              <div className="flex items-center justify-between gap-1 mb-2 pb-1.5 border-b border-gray-100">
                <span className="font-bold text-gray-900 text-xs flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-purple-600" />
                  {widget.title}
                </span>
                {widget.badge && (
                  <span className="bg-purple-100 text-purple-800 border border-purple-200 font-bold text-[9px] px-1.5 py-0.5 rounded">
                    {widget.badge}
                  </span>
                )}
              </div>
              {widget.htmlContent ? (
                <div
                  className="custom-blogger-gadget text-[11px] text-gray-700 space-y-2 overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: widget.htmlContent }}
                />
              ) : (
                <p className="text-[11px] text-gray-400 italic">No HTML content provided.</p>
              )}
            </div>
          );
        }

        if (widget.type === 'stats') {
          return (
            <div
              key={widget.id}
              className="rounded-lg border border-blue-200/70 bg-gradient-to-br from-blue-50/90 to-indigo-50/50 p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="font-extrabold text-blue-900 text-xs flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-blue-600" />
                  {widget.title}
                </span>
                {widget.badge && (
                  <span className="bg-blue-600 text-white font-bold text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                    {widget.badge}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-gray-600 leading-snug">{widget.content}</p>
              
              <div className="mt-2.5 pt-2 border-t border-blue-200/50 flex items-center justify-between text-[11px]">
                <span className="text-gray-500 font-medium">Pending Release:</span>
                <span className="font-extrabold text-emerald-700 font-mono text-xs">
                  ₹{availableForPayout.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          );
        }

        if (widget.type === 'banner') {
          return (
            <div
              key={widget.id}
              className="relative overflow-hidden rounded-lg border border-purple-200 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 p-3.5 text-white shadow-sm"
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="font-bold text-amber-300 text-xs flex items-center gap-1">
                  <Megaphone className="h-3.5 w-3.5" />
                  {widget.title}
                </span>
                {widget.badge && (
                  <span className="bg-amber-400 text-gray-950 font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider">
                    {widget.badge}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-purple-100 leading-relaxed mb-3">{widget.content}</p>

              {widget.actionText && (
                <button
                  onClick={() => navigateTo(widget.actionUrl as any || 'my-links')}
                  className="w-full inline-flex items-center justify-center gap-1 rounded bg-amber-400 px-3 py-1.5 text-xs font-black text-gray-950 hover:bg-amber-300 transition-colors shadow-2xs"
                >
                  <span>{widget.actionText}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        }

        if (widget.type === 'announcement') {
          return (
            <div
              key={widget.id}
              className="rounded-lg border border-amber-200/80 bg-amber-50/70 p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="font-bold text-amber-900 text-xs flex items-center gap-1">
                  <Award className="h-3.5 w-3.5 text-amber-600" />
                  {widget.title}
                </span>
                {widget.badge && (
                  <span className="bg-amber-100 text-amber-800 border border-amber-300 font-bold text-[9px] px-1.5 py-0.5 rounded">
                    {widget.badge}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-amber-900/80 leading-snug">{widget.content}</p>
              {widget.actionText && (
                <button
                  onClick={() => navigateTo(widget.actionUrl as any || 'marketing-kit')}
                  className="mt-2 text-[11px] font-bold text-amber-800 hover:text-amber-950 underline inline-flex items-center gap-0.5"
                >
                  {widget.actionText} →
                </button>
              )}
            </div>
          );
        }

        if (widget.type === 'quick-links') {
          return (
            <div
              key={widget.id}
              className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-2xs"
            >
              <div className="font-bold text-gray-900 text-xs mb-2 pb-1 border-b border-gray-100">
                {widget.title}
              </div>
              <div className="space-y-1.5">
                {widget.links?.map((lnk, idx) =>
                  lnk.isExternal ? (
                    <a
                      key={idx}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded p-1.5 hover:bg-gray-50 text-gray-700 font-medium text-[11px] group transition-colors"
                    >
                      <span className="group-hover:text-blue-600">{lnk.label}</span>
                      <ExternalLink className="h-3 w-3 text-gray-400 group-hover:text-blue-600" />
                    </a>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => navigateTo(lnk.url as any)}
                      className="w-full flex items-center justify-between rounded p-1.5 hover:bg-gray-50 text-gray-700 font-medium text-[11px] group text-left transition-colors"
                    >
                      <span className="group-hover:text-blue-600">{lnk.label}</span>
                      <ChevronRight className="h-3 w-3 text-gray-400 group-hover:text-blue-600" />
                    </button>
                  )
                )}
              </div>
            </div>
          );
        }

        // Custom widget type
        return (
          <div
            key={widget.id}
            className="rounded-lg border border-gray-200 bg-white p-3.5 shadow-2xs"
          >
            <div className="font-bold text-gray-900 text-xs mb-1.5">{widget.title}</div>
            <p className="text-[11px] text-gray-600">{widget.content}</p>
          </div>
        );
      })}

      {/* Role-aware Admin Widget Shortcut Banner */}
      {userRole === 'admin' && (
        <div className="rounded-lg border border-dashed border-purple-300 bg-purple-50/80 p-3 text-center">
          <div className="text-[10px] font-bold text-purple-900 uppercase">Admin Widget Control</div>
          <p className="text-[10px] text-purple-700 mt-0.5">
            You can add, edit, or toggle these widgets from the Admin Console.
          </p>
          <button
            onClick={() => navigateTo('admin-widgets')}
            className="mt-2 inline-flex items-center gap-1 rounded bg-purple-700 px-2.5 py-1 text-[10px] font-bold text-white hover:bg-purple-800"
          >
            Manage Widgets
          </button>
        </div>
      )}
    </aside>
  );
};
