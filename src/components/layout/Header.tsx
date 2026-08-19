import React, { useState } from 'react';
import { usePartner } from '../../context/PartnerContext';
import {
  Search,
  Bell,
  Calendar,
  Plus,
  Zap,
  Menu,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  X
} from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const {
    profile,
    userRole,
    dateRange,
    setDateRange,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    setIsReferralModalOpen,
    setIsSimulateModalOpen,
    navigateTo,
    products,
    sales
  } = usePartner();

  const [searchQuery, setSearchQuery] = useState('');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const dateOptions = ['Today', '7 Days', '30 Days', 'This Month', 'Custom'];

  // Global search quick filter matches
  const searchResults = searchQuery.trim()
    ? {
        products: products.filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        ),
        sales: sales.filter(
          (s) =>
            s.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.customerName.toLowerCase().includes(searchQuery.toLowerCase())
        ),
      }
    : null;

  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
      {/* Left: Mobile Menu + Search */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onOpenMobileMenu}
          className="rounded-md p-1.5 text-gray-600 hover:bg-gray-100 lg:hidden cursor-pointer"
          aria-label="Open sidebar menu"
          title="Open sidebar navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search */}
        <div className="relative min-w-[140px] sm:w-80">
          <div className="relative flex items-center">
            <Search className="absolute left-2.5 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              placeholder="Search products, links, sales..."
              title="Search products, links, and sales records"
              className="w-full rounded-md border border-gray-200 bg-gray-50 py-1 pl-8 pr-7 text-xs text-gray-900 placeholder-gray-400 focus:border-[#2563EB] focus:bg-white focus:outline-hidden transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                aria-label="Clear search query"
                title="Clear search query"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {isSearchFocused && searchResults && (
            <div className="absolute left-0 top-full mt-1.5 w-96 rounded-md border border-gray-200 bg-white p-3 shadow-lg z-50">
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
                Search Results
              </div>

              {searchResults.products.length === 0 && searchResults.sales.length === 0 ? (
                <div className="py-3 text-center text-xs text-gray-500">
                  No products or sales found for "{searchQuery}"
                </div>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {searchResults.products.length > 0 && (
                    <div>
                      <div className="text-[10px] font-bold text-gray-500 mb-1">Products</div>
                      {searchResults.products.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            navigateTo('products', p.id);
                            setSearchQuery('');
                          }}
                          className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md cursor-pointer text-xs"
                        >
                          <span className="font-medium text-gray-900">{p.name}</span>
                          <span className="text-blue-600 font-semibold">{p.formattedPrice}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchResults.sales.length > 0 && (
                    <div>
                      <div className="text-[10px] font-bold text-gray-500 mb-1">Sales</div>
                      {searchResults.sales.slice(0, 3).map((s) => (
                        <div
                          key={s.id}
                          onClick={() => {
                            navigateTo('sales');
                            setSearchQuery('');
                          }}
                          className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md cursor-pointer text-xs"
                        >
                          <div>
                            <div className="font-medium text-gray-900">{s.customerName}</div>
                            <div className="text-[10px] text-gray-400">{s.productName}</div>
                          </div>
                          <span className="text-emerald-600 font-semibold">+₹{s.commissionAmount}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Date Range Selector */}
        <div
          className="hidden sm:flex items-center gap-1 rounded-md border border-gray-200 bg-gray-50 p-1 text-xs"
          title="Calendar Filter: Change date range for sales & commission metrics"
        >
          <Calendar className="ml-1.5 h-3.5 w-3.5 text-gray-500 shrink-0" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent py-0.5 pr-2 text-xs font-semibold text-gray-700 focus:outline-hidden cursor-pointer"
            title="Select date range filter"
            aria-label="Filter date range"
          >
            {dateOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Live Simulation Button */}
        <button
          onClick={() => setIsSimulateModalOpen(true)}
          className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
          title="Simulate Sale: Trigger a test referral order to verify real-time commission calculations & dashboard metrics"
          aria-label="Simulate a referral sale"
        >
          <Zap className="h-3.5 w-3.5 text-emerald-600 fill-emerald-500 shrink-0" />
          <span>Simulate Sale</span>
        </button>

        {/* Quick Create Link CTA */}
        <button
          onClick={() => setIsReferralModalOpen(true)}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#2563EB] px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 shadow-2xs transition-all shrink-0 cursor-pointer"
          title="Create Referral Link: Generate unique tracking links & coupon codes to earn up to 25% commission"
          aria-label="Create Referral Link"
        >
          <Plus className="h-3.5 w-3.5 shrink-0" />
          <span className="inline">Get Link</span>
        </button>

        {/* Notifications Dropdown Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative rounded-md border border-gray-200 p-1.5 text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            aria-label="View notifications"
            title="Notifications: View real-time alerts for sales, earnings, and payout disbursals"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Panel */}
          {isNotifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-md border border-gray-200 bg-white p-3.5 shadow-lg z-50">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900 text-xs">Notifications</span>
                  {unreadCount > 0 && (
                    <span className="rounded-md bg-blue-50 border border-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs text-blue-600 hover:underline font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="mt-2 space-y-1.5 max-h-80 overflow-y-auto divide-y divide-gray-100">
                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-xs text-gray-500">No notifications</div>
                ) : (
                  notifications.slice(0, 5).map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markNotificationRead(n.id);
                        if (n.linkView) navigateTo(n.linkView as any);
                        setIsNotifOpen(false);
                      }}
                      className={`cursor-pointer p-2 rounded-md transition-colors ${
                        !n.isRead ? 'bg-blue-50/60 hover:bg-blue-50' : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-semibold text-xs text-gray-900">{n.title}</div>
                        <span className="text-[10px] text-gray-400 shrink-0">{n.date}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-gray-600 line-clamp-2">{n.message}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-2 border-t border-gray-100 pt-2 text-center">
                <button
                  onClick={() => {
                    setIsNotifOpen(false);
                    navigateTo('settings');
                  }}
                  className="text-xs text-gray-500 hover:text-gray-800 font-medium"
                >
                  Notification Preferences →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar & Status */}
        <div
          onClick={() => navigateTo(userRole === 'admin' ? 'admin-overview' : 'profile')}
          className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-200 p-1 pl-1.5 hover:bg-gray-50 transition-colors"
        >
          <img
            src={profile.avatarUrl}
            alt={profile.name}
            className="h-6 w-6 rounded-full object-cover border border-gray-200"
          />
          <div className="hidden md:block text-left pr-1">
            <div className="text-xs font-semibold text-gray-900 leading-tight">{profile.name}</div>
            <div className="text-[10px] font-bold text-gray-500">
              {userRole === 'admin' ? (
                <span className="text-purple-700 font-extrabold">ADMIN</span>
              ) : (
                `Partner ${profile.partnerId}`
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
