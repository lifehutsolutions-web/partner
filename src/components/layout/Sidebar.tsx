import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import { ActiveTab } from '../../types';
import {
  LayoutDashboard,
  ShoppingBag,
  Link as LinkIcon,
  CreditCard,
  TrendingUp,
  Megaphone,
  BarChart3,
  Trophy,
  Target,
  BookOpen,
  User,
  Settings,
  LogOut,
  RotateCcw,
  ChevronRight,
  LayoutGrid,
  DollarSign,
  PackagePlus,
  Users,
  X
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

interface NavItem {
  tab: ActiveTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { activeTab, navigateTo, profile, logout, resetDemoData, userRole, registeredPartners = [] } = usePartner();

  const handleNav = (tab: ActiveTab) => {
    navigateTo(tab);
    if (setMobileOpen) setMobileOpen(false);
  };

  const partnerNavGroups: NavGroup[] = [
    {
      title: 'MAIN',
      items: [
        { tab: 'dashboard' as ActiveTab, label: 'Dashboard', icon: LayoutDashboard },
        { tab: 'products' as ActiveTab, label: 'Products Catalog', icon: ShoppingBag },
        { tab: 'my-links' as ActiveTab, label: 'Referral Links', icon: LinkIcon },
      ],
    },
    {
      title: 'FINANCE & PERFORMANCE',
      items: [
        { tab: 'sales' as ActiveTab, label: 'Sales & Leads', icon: CreditCard },
        { tab: 'earnings' as ActiveTab, label: 'Earnings & Payouts', icon: TrendingUp },
        { tab: 'performance' as ActiveTab, label: 'Analytics & Traffic', icon: BarChart3 },
        { tab: 'leaderboard' as ActiveTab, label: 'Partner Leaderboard', icon: Trophy },
      ],
    },
    {
      title: 'MARKETING & SUPPORT',
      items: [
        { tab: 'marketing-kit' as ActiveTab, label: 'Marketing Kit', icon: Megaphone, badge: 'Hot' },
        { tab: 'campaigns' as ActiveTab, label: 'Campaigns', icon: Target },
        { tab: 'resources' as ActiveTab, label: 'Partner Resources', icon: BookOpen },
        { tab: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
        { tab: 'profile' as ActiveTab, label: 'My Profile', icon: User },
      ],
    },
  ];

  const adminNavGroups: NavGroup[] = [
    {
      title: 'ADMIN MANAGEMENT',
      items: [
        { tab: 'admin-overview' as ActiveTab, label: 'Platform Overview', icon: LayoutDashboard },
        { 
          tab: 'admin-partners' as ActiveTab, 
          label: 'Registered Partners', 
          icon: Users,
          badge: registeredPartners.length > 0 ? String(registeredPartners.length) : undefined
        },
        { tab: 'admin-products' as ActiveTab, label: 'Manage Products', icon: PackagePlus },
        { tab: 'admin-sales' as ActiveTab, label: 'Global Sales & Leads', icon: CreditCard },
        { tab: 'admin-payouts' as ActiveTab, label: 'Payout Disbursals', icon: DollarSign },
        { tab: 'admin-widgets' as ActiveTab, label: 'Right Sidebar Widgets', icon: LayoutGrid },
      ],
    },
    {
      title: 'SYSTEM & ACCOUNT',
      items: [
        { tab: 'settings' as ActiveTab, label: 'System Settings', icon: Settings },
        { tab: 'profile' as ActiveTab, label: 'Admin Profile', icon: User },
      ],
    },
  ];

  const currentNavGroups = userRole === 'admin' ? adminNavGroups : partnerNavGroups;

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={() => setMobileOpen && setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white text-gray-800 transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:z-30 ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 px-4">
          <div
            onClick={() => handleNav(userRole === 'admin' ? 'admin-overview' : 'dashboard')}
            className="flex cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-md text-white font-extrabold text-xs shadow-2xs ${
                userRole === 'admin' ? 'bg-purple-700' : 'bg-[#2563EB]'
              }`}
            >
              LH
            </div>
            <div>
              <div className="flex items-center gap-1 font-bold text-gray-900 tracking-normal text-sm leading-none">
                Lifehut{' '}
                <span
                  className={`text-[10px] font-extrabold uppercase tracking-wider ${
                    userRole === 'admin' ? 'text-purple-700' : 'text-[#2563EB]'
                  }`}
                >
                  {userRole === 'admin' ? 'ADMIN' : 'Partner'}
                </span>
              </div>
              <div className="text-[10px] text-gray-500 tracking-normal mt-0.5">
                {userRole === 'admin' ? 'Company Control Center' : 'Solutions™ Partner Portal'}
              </div>
            </div>
          </div>

          {setMobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="rounded-md p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 lg:hidden cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 scrollbar-thin">
          {currentNavGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div className="px-2 text-[10px] font-bold text-gray-400 tracking-wider uppercase">
                {group.title}
              </div>
              <nav className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.tab;
                  const isAdminItem = item.tab.startsWith('admin-');
                  return (
                    <button
                      key={item.tab}
                      onClick={() => handleNav(item.tab)}
                      title={`Navigate to ${item.label}`}
                      aria-label={item.label}
                      className={`group relative flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? isAdminItem
                            ? 'bg-purple-50 text-purple-700 font-bold border border-purple-200'
                            : 'bg-blue-50 text-[#2563EB] font-bold border border-blue-100'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive
                              ? isAdminItem
                                ? 'text-purple-700'
                                : 'text-[#2563EB]'
                              : 'text-gray-400 group-hover:text-gray-600'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 border border-rose-100 shrink-0">
                          {item.badge}
                        </span>
                      )}
                      {isActive && (
                        <ChevronRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isAdminItem ? 'text-purple-600' : 'text-blue-500'
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        {/* User Card & Footer Actions */}
        <div className="border-t border-gray-200 p-3 space-y-2 bg-gray-50/70 shrink-0">
          {/* User Snippet */}
          <div
            onClick={() => handleNav('profile')}
            className="flex items-center gap-2 p-1.5 rounded-md hover:bg-white border border-transparent hover:border-gray-200 transition-colors cursor-pointer"
            title="View Profile Details"
          >
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="h-7 w-7 rounded-full object-cover border border-gray-200 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-gray-900 truncate leading-tight">
                {profile.name}
              </div>
              <div className="text-[10px] text-gray-500 truncate flex items-center gap-1">
                {userRole === 'admin' ? (
                  <span className="text-purple-700 font-extrabold">ADMINISTRATOR</span>
                ) : (
                  <span>ID: {profile.partnerId}</span>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-1 pt-1 border-t border-gray-200/60">
            <button
              onClick={resetDemoData}
              title="Reset Demo Data: Restore original sample transactions, sales, and products"
              aria-label="Reset Demo Data"
              className="flex w-full items-center justify-center gap-1.5 rounded-md border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors shadow-2xs cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-gray-500" />
              <span>Reset Demo Data</span>
            </button>

            <button
              onClick={logout}
              title="Logout: Sign out of your Lifehut session"
              aria-label="Logout"
              className="flex w-full items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>

          <div className="text-center text-[10px] text-gray-400 pt-0.5">
            Lifehut Solutions™ v2.4
          </div>
        </div>
      </aside>
    </>
  );
};


