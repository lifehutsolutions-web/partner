import React, { useState } from 'react';
import { PartnerProvider, usePartner } from './context/PartnerContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { RightSidebar } from './components/layout/RightSidebar';

// Partner Views
import { DashboardView } from './views/DashboardView';
import { ProductsView } from './views/ProductsView';
import { ProductDetailView } from './views/ProductDetailView';
import { MyLinksView } from './views/MyLinksView';
import { SalesView } from './views/SalesView';
import { LeadsView } from './views/LeadsView';
import { EarningsView } from './views/EarningsView';
import { PayoutsView } from './views/PayoutsView';
import { MarketingKitView } from './views/MarketingKitView';
import { PerformanceView } from './views/PerformanceView';
import { CampaignsView } from './views/CampaignsView';
import { LeaderboardView } from './views/LeaderboardView';
import { ProfileView } from './views/ProfileView';
import { SettingsView } from './views/SettingsView';
import { ResourcesView } from './views/ResourcesView';
import { AuthView } from './views/AuthView';
import { LandingView } from './views/LandingView';

// Admin Views
import { AdminOverviewView } from './views/admin/AdminOverviewView';
import { AdminPartnersView } from './views/admin/AdminPartnersView';
import { AdminProductsView } from './views/admin/AdminProductsView';
import { AdminSalesView } from './views/admin/AdminSalesView';
import { AdminPayoutsView } from './views/admin/AdminPayoutsView';
import { AdminWidgetsView } from './views/admin/AdminWidgetsView';

// Modals
import { ReferralLinkModal } from './components/modals/ReferralLinkModal';
import { CouponModal } from './components/modals/CouponModal';
import { PayoutModal } from './components/modals/PayoutModal';
import { SocialAssetGeneratorModal } from './components/modals/SocialAssetGeneratorModal';
import { SimulateSaleModal } from './components/modals/SimulateSaleModal';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, authLoading, activeTab } = usePartner();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [authViewMode, setAuthViewMode] = useState<'landing' | 'login' | 'register'>('landing');

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-sm font-semibold text-slate-600">
          Loading Partner Portal...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    if (authViewMode === 'login' || authViewMode === 'register') {
      return (
        <ErrorBoundary fallbackTitle="Sign In/Sign Up View Error">
          <AuthView
            initialMode={authViewMode}
            onBackToLanding={() => setAuthViewMode('landing')}
          />
        </ErrorBoundary>
      );
    }

    return (
      <ErrorBoundary fallbackTitle="Landing Page Error">
        <LandingView
          onSelectAuthMode={(mode) => setAuthViewMode(mode)}
        />
      </ErrorBoundary>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'products':
        return <ProductsView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'my-links':
        return <MyLinksView />;
      case 'sales':
      case 'leads':
        return <SalesView />;
      case 'earnings':
      case 'payouts':
        return <EarningsView />;
      case 'marketing-kit':
        return <MarketingKitView />;
      case 'performance':
        return <PerformanceView />;
      case 'campaigns':
        return <CampaignsView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return <SettingsView />;
      case 'resources':
      case 'help-center':
        return <ResourcesView />;

      // Admin Console Views
      case 'admin-overview':
        return <AdminOverviewView />;
      case 'admin-partners':
        return <AdminPartnersView />;
      case 'admin-products':
        return <AdminProductsView />;
      case 'admin-sales':
        return <AdminSalesView />;
      case 'admin-payouts':
        return <AdminPayoutsView />;
      case 'admin-widgets':
        return <AdminWidgetsView />;

      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] font-sans text-gray-900 antialiased selection:bg-blue-600 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0 transition-all">
        <Header onOpenMobileMenu={() => setMobileSidebarOpen(true)} />

        <div className="flex flex-1 flex-col lg:flex-row min-w-0">
          {/* Main View Container */}
          <main className="flex-1 px-4 py-5 sm:px-6 min-w-0">
            <div className="mx-auto max-w-7xl space-y-5">
              <ErrorBoundary key={activeTab}>
                {renderActiveView()}
              </ErrorBoundary>
            </div>
          </main>

          {/* Right Sidebar Widget Bar */}
          <RightSidebar />
        </div>
      </div>

      {/* Global Interactive Modals */}
      <ReferralLinkModal />
      <CouponModal />
      <PayoutModal />
      <SocialAssetGeneratorModal />
      <SimulateSaleModal />
    </div>
  );
};

export function App() {
  return (
    <PartnerProvider>
      <MainAppContent />
    </PartnerProvider>
  );
}

export default App;

