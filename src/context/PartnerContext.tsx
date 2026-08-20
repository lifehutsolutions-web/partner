import React, { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../firebase';
import {
  ActiveTab,
  Product,
  SaleTransaction,
  Lead,
  Campaign,
  ReferralLink,
  CouponCode,
  PayoutRecord,
  MarketingAsset,
  PartnerNotification,
  PartnerProfile,
  OnboardingState,
  SidebarWidget,
  UserRole,
  RegisteredPartner
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_PROFILE,
  INITIAL_SALES,
  INITIAL_LEADS,
  INITIAL_CAMPAIGNS,
  INITIAL_PAYOUTS,
  INITIAL_REFERRAL_LINKS,
  INITIAL_COUPONS,
  INITIAL_MARKETING_ASSETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_WIDGETS
} from '../data/initialData';

interface PartnerContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  dateRange: string;
  setDateRange: (range: string) => void;
  userRole: UserRole;
  switchRole: (role: UserRole) => void;
  
  // Data entities
  products: Product[];
  sales: SaleTransaction[];
  leads: Lead[];
  campaigns: Campaign[];
  referralLinks: ReferralLink[];
  coupons: CouponCode[];
  payouts: PayoutRecord[];
  marketingAssets: MarketingAsset[];
  notifications: PartnerNotification[];
  profile: PartnerProfile;
  registeredPartners: RegisteredPartner[];
  partnersCount: number;
  onboarding: OnboardingState;
  widgets: SidebarWidget[];
  isLoggedIn: boolean;
  isAuthenticated: boolean;
  authLoading: boolean;
  
  // Metrics
  totalSalesValue: number;
  totalCommissionEarned: number;
  pendingCommission: number;
  approvedCommission: number;
  availableForPayout: number;
  lifetimePaidOut: number;
  
  // Modals state
  isReferralModalOpen: boolean;
  setIsReferralModalOpen: (open: boolean) => void;
  isCouponModalOpen: boolean;
  setIsCouponModalOpen: (open: boolean) => void;
  isPayoutModalOpen: boolean;
  setIsPayoutModalOpen: (open: boolean) => void;
  isSocialGenModalOpen: boolean;
  setIsSocialGenModalOpen: (open: boolean) => void;
  isSimulateModalOpen: boolean;
  setIsSimulateModalOpen: (open: boolean) => void;
  
  // Actions
  navigateTo: (tab: ActiveTab, productId?: string) => void;
  openReferralModalForProduct: (productId?: string) => void;
  openCouponModalForProduct: (productId?: string) => void;
  generateReferralLink: (
    productId: string,
    campaignName: string,
    source: string,
    medium: string,
    customerDiscountPercentage?: number,
    customCouponCode?: string
  ) => ReferralLink;
  generateCouponCode: (
    productId: string,
    code: string,
    discountPercentage?: number,
    partnerCommissionPercentage?: number
  ) => CouponCode;
  requestPayout: (amount: number, method: 'UPI' | 'Bank Transfer', destination: string) => boolean;
  simulateNewSale: (productId: string) => void;
  completeOnboardingStep: (step: keyof OnboardingState) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateProfile: (updated: Partial<PartnerProfile>) => void;
  logout: () => void;
  login: (email?: string) => void;
  resetDemoData: () => void;

  // Admin Actions
  addProduct: (newProd: Omit<Product, 'id' | 'formattedPrice' | 'estimatedCommission' | 'marketingAssetCount' | 'totalPartnerSales'>) => Promise<void> | void;
  updateProduct: (id: string, updated: Partial<Product>) => Promise<void> | void;
  deleteProduct: (id: string) => Promise<void> | void;
  syncAllProductsToFirestore: () => Promise<{ success: boolean; message: string; count: number }>;
  toggleWidget: (id: string) => void;
  addWidget: (widget: Omit<SidebarWidget, 'id'>) => void;
  updateWidget: (id: string, updated: Partial<SidebarWidget>) => void;
  deleteWidget: (id: string) => void;
  moveWidgetUp: (id: string) => void;
  moveWidgetDown: (id: string) => void;
  reorderWidgets: (newWidgets: SidebarWidget[]) => void;
  disbursePayout: (payoutId: string, utrRef: string) => void;
  updateSaleStatus: (saleId: string, status: 'Approved' | 'Refunded' | 'Cancelled' | 'Paid' | 'Pending') => void;
  bulkUpdateSaleStatus: (saleIds: string[], status: 'Approved' | 'Refunded' | 'Cancelled' | 'Paid' | 'Pending') => void;
}


// Helper to recursively strip any undefined values from Firestore payloads (Firestore crashes on undefined values)
export function sanitizeFirestoreData<T extends Record<string, any>>(data: T): Record<string, any> {
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(data)) {
    if (val === undefined) {
      continue;
    }
    if (val !== null && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date) && typeof (val as any).toMillis !== 'function') {
      result[key] = sanitizeFirestoreData(val);
    } else {
      result[key] = val;
    }
  }
  return result;
}

const PartnerContext = createContext<PartnerContextType | undefined>(undefined);

export const PartnerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>(() => {
    return (localStorage.getItem('lifehut_user_role') as UserRole) || 'partner';
  });
  const [activeTab, setActiveTabState] = useState<ActiveTab>(() => {
    const savedRole = localStorage.getItem('lifehut_user_role');
    const savedTab = localStorage.getItem('lifehut_active_tab') as ActiveTab;
    if (savedTab) return savedTab;
    return savedRole === 'admin' ? 'admin-overview' : 'dashboard';
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>('prod-smart-quote');
  const [dateRange, setDateRange] = useState<string>('This Month');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Modals
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [isSocialGenModalOpen, setIsSocialGenModalOpen] = useState(false);
  const [isSimulateModalOpen, setIsSimulateModalOpen] = useState(false);

  // Sidebar Widgets state
  const [widgets, setWidgets] = useState<SidebarWidget[]>(() => {
    const saved = localStorage.getItem('lifehut_widgets');
    return saved ? JSON.parse(saved) : INITIAL_WIDGETS;
  });

  // Entities state with LocalStorage persistence fallback
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('lifehut_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });


const [sales, setSales] = useState<SaleTransaction[]>(() => {
  const saved = localStorage.getItem('lifehut_sales');
  return saved ? JSON.parse(saved) : [];
});
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('lifehut_leads');
    return saved ? JSON.parse(saved) : INITIAL_LEADS;
  });

  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
  const saved = localStorage.getItem('lifehut_campaigns');
  return saved ? JSON.parse(saved) : [];
});

  const [referralLinks, setReferralLinks] = useState<ReferralLink[]>(() => {
  const saved = localStorage.getItem('lifehut_referral_links');
  return saved ? JSON.parse(saved) : [];
});

  const [coupons, setCoupons] = useState<CouponCode[]>(() => {
    const saved = localStorage.getItem('lifehut_coupons');
    return saved ? JSON.parse(saved) : INITIAL_COUPONS;
  });
  
const [payouts, setPayouts] = useState<PayoutRecord[]>(() => {
  const saved = localStorage.getItem('lifehut_payouts');
  return saved ? JSON.parse(saved) : [];
});

  const [marketingAssets] = useState<MarketingAsset[]>(INITIAL_MARKETING_ASSETS);

 const [notifications, setNotifications] = useState<PartnerNotification[]>(() => {
  const saved = localStorage.getItem('lifehut_notifications');
  return saved ? JSON.parse(saved) : [];
});

  const [profile, setProfile] = useState<PartnerProfile>(INITIAL_PROFILE);
  const [registeredPartners, setRegisteredPartners] = useState<RegisteredPartner[]>([]);
  const [onboarding, setOnboarding] = useState<OnboardingState>(() => {
    const saved = localStorage.getItem('lifehut_onboarding');
    return saved
      ? JSON.parse(saved)
      : {
          profileCompleted: true,
          productExplored: true,
          linkGenerated: true,
          firstReferralMade: true,
        };
  });

  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      if (!user) {
        setIsLoggedIn(false);
        setAuthLoading(false);
        setProfile(INITIAL_PROFILE);
        return;
      }

      setIsLoggedIn(true);

      try {
        const profileRef = doc(db, 'users', user.uid);
        
        unsubscribeProfile = onSnapshot(profileRef, async (profileSnap) => {
          try {
            let isAdmin = false;

            if (profileSnap.exists()) {
              const data = profileSnap.data();
              const roleNormalized = (data.role || '').toString().toLowerCase().trim();
              isAdmin = roleNormalized === 'admin' || (user.email ? user.email.toLowerCase().includes('admin') : false);

              if (isAdmin) {
                setUserRole('admin');
                localStorage.setItem('lifehut_user_role', 'admin');
                setActiveTabState((prev) => (prev.startsWith('admin-') ? prev : 'admin-overview'));
                localStorage.setItem('lifehut_active_tab', 'admin-overview');
              } else {
                setUserRole('partner');
                localStorage.setItem('lifehut_user_role', 'partner');
                setActiveTabState((prev) => (prev.startsWith('admin-') ? 'dashboard' : prev));
              }

              const fullName = data.name || `${data.firstName || ''} ${data.lastName || ''}`.trim() || (user.displayName || (user.email ? user.email.split('@')[0] : 'Partner'));
              const partnerId = data.partnerId || ('LH' + user.uid.substring(0, 6).toUpperCase());
              const payoutData = data.payoutDetails || {};

              setProfile({
                id: user.uid,
                partnerId: partnerId,
                name: fullName,
                email: data.email || user.email || '',
                phone: data.phone || data.mobileNumber || '',
                avatarUrl: data.avatarUrl || user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
                companyName: data.companyName || data.companyWebsite || '',
                website: data.website || data.companyWebsite || '',
                professionalCategory: data.professionalCategory || '',
                bio: data.bio || '',
                skills: Array.isArray(data.skills) ? data.skills : [],
                socialLinks: data.socialLinks || {
                  linkedin: '',
                  youtube: '',
                  instagram: ''
                },
                payoutDetails: {
                  method: payoutData.method || 'Bank Transfer',
                  upiId: payoutData.upiId || '',
                  bankName: payoutData.bankName || '',
                  accountNumber: payoutData.accountNumber || '',
                  accountNumberMasked: payoutData.accountNumberMasked || (payoutData.accountNumber ? `****${payoutData.accountNumber.slice(-4)}` : ''),
                  ifscCode: payoutData.ifscCode || '',
                  accountHolderName: payoutData.accountHolderName || fullName || '',
                  panNumber: payoutData.panNumber || '',
                  panAttachmentName: payoutData.panAttachmentName || '',
                  bankProofAttachmentName: payoutData.bankProofAttachmentName || ''
                },
                verificationStatus: data.verificationStatus || 'Verified',
                partnerSince: data.partnerSince || (data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Aug 2026'),
                level: data.level || 'Growth',
                levelProgressPercentage: data.levelProgressPercentage ?? 0,
                nextLevelName: data.nextLevelName || 'Pro Partner',
                salesToNextLevel: data.salesToNextLevel ?? 5
              });
            } else {
              // Document doesn't exist yet in Firestore
              isAdmin = user.email ? user.email.toLowerCase().includes('admin') : false;
              const roleToSet = isAdmin ? 'admin' : 'partner';
              const partnerId = 'LH' + Math.random().toString(36).substring(2, 8).toUpperCase();
              
              if (isAdmin) {
                setUserRole('admin');
                localStorage.setItem('lifehut_user_role', 'admin');
                setActiveTabState('admin-overview');
                localStorage.setItem('lifehut_active_tab', 'admin-overview');
              } else {
                setUserRole('partner');
                localStorage.setItem('lifehut_user_role', 'partner');
              }

              // Auto-seed basic user profile to Firestore with empty company & bank fields
              const initialUserData = {
                role: roleToSet,
                status: 'active',
                partnerId,
                email: user.email || '',
                name: user.displayName || (isAdmin ? 'Admin' : 'Partner'),
                firstName: user.displayName ? user.displayName.split(' ')[0] : (isAdmin ? 'Admin' : 'Partner'),
                lastName: user.displayName ? user.displayName.split(' ').slice(1).join(' ') : '',
                companyName: '',
                companyWebsite: '',
                website: '',
                mobileNumber: '',
                phone: '',
                bio: '',
                professionalCategory: '',
                skills: [],
                socialLinks: { linkedin: '', youtube: '', instagram: '' },
                payoutDetails: {
                  method: 'Bank Transfer',
                  upiId: '',
                  bankName: '',
                  accountNumber: '',
                  accountNumberMasked: '',
                  ifscCode: '',
                  accountHolderName: '',
                  panNumber: '',
                  panAttachmentName: '',
                  bankProofAttachmentName: ''
                },
                createdAt: serverTimestamp(),
              };

              try {
                await setDoc(profileRef, sanitizeFirestoreData(initialUserData), { merge: true });
              } catch (seedErr) {
                console.error('Failed to auto-seed user document:', seedErr);
              }
            }
          } catch (error) {
            console.error('Failed to process user profile snapshot:', error);
          } finally {
            setAuthLoading(false);
          }
        }, (err) => {
          console.error('User profile subscription error:', err);
          setAuthLoading(false);
        });
      } catch (error) {
        console.error('Failed to initialize user profile listener:', error);
        setAuthLoading(false);
      }
    });

    return () => {
      unsubscribe();
      if (unsubscribeProfile) {
        unsubscribeProfile();
      }
    };
  }, []);

  // Listen to Products Collection in Firestore in real-time when configured, with safe local state persistence
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    let isMounted = true;
    const productsRef = collection(db, 'products');

    const unsubscribeProducts = onSnapshot(
      productsRef,
      async (snapshot) => {
        if (!isMounted) return;

        if (!snapshot.empty) {
          const loadedProducts: Product[] = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            const price = Number(data.price ?? 0);
            const commRate = Number(data.commissionRate ?? data.adminCommissionPool ?? 15);
            const estComm = Number(data.estimatedCommission ?? (price * commRate) / 100);

            return {
              id: docSnap.id,
              name: data.name || 'Product',
              tagline: data.tagline || '',
              description: data.description || '',
              category: data.category || 'Software',
              price,
              formattedPrice: data.formattedPrice || `₹${price.toLocaleString('en-IN')}`,
              adminCommissionPool: Number(data.adminCommissionPool ?? 20),
              commissionRate: commRate,
              estimatedCommission: estComm,
              partnerStatus: data.partnerStatus || 'Active',
              icon: data.icon || 'Zap',
              features: Array.isArray(data.features) ? data.features : [],
              cookiePeriodDays: Number(data.cookiePeriodDays ?? 60),
              refundPolicyDays: Number(data.refundPolicyDays ?? 14),
              productUrl: data.productUrl || `https://lifehutsolutions.com/${docSnap.id}`,
              demoUrl: data.demoUrl || data.productUrl || `https://lifehutsolutions.com/${docSnap.id}`,
              marketingAssetCount: Number(data.marketingAssetCount ?? 4),
              totalPartnerSales: Number(data.totalPartnerSales ?? 0),
              badge: data.badge || undefined,
            } as Product;
          });

          setProducts(loadedProducts);
          localStorage.setItem('lifehut_products', JSON.stringify(loadedProducts));
        } else {
          // If Firestore is empty, seed with current saved user products (preserving custom price changes)
          try {
            const savedRaw = localStorage.getItem('lifehut_products');
            const prodsToSeed: Product[] = savedRaw ? JSON.parse(savedRaw) : INITIAL_PRODUCTS;
            for (const prod of prodsToSeed) {
              await setDoc(doc(db, 'products', prod.id), sanitizeFirestoreData({
                ...prod,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              }), { merge: true });
            }
          } catch (seedErr) {
            console.warn('Could not auto-seed Firestore products:', seedErr);
          }
        }
      },
      (error) => {
        console.warn('Firestore products subscription notice:', error.message);
      }
    );

    return () => {
      isMounted = false;
      unsubscribeProducts();
    };
  }, []);

  // Listen to Users Collection in Firestore in real-time to compute real partner accounts & sales
  useEffect(() => {
    let isMounted = true;
    const usersRef = collection(db, 'users');

    const unsubscribeUsers = onSnapshot(
      usersRef,
      (snapshot) => {
        if (!isMounted) return;

        const partnersList: RegisteredPartner[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const uid = docSnap.id;
          const partnerId = data.partnerId || ('LH' + uid.substring(0, 6).toUpperCase());
          const name = data.name || `${data.firstName || ''} ${data.lastName || ''}`.trim() || data.email || 'Registered Partner';
          const email = data.email || '';
          
          // Compute partner-wise sales count & gross revenue from actual sales records (no fake data)
          const partnerSales = (sales || []).filter((s) => {
            if (!s) return false;
            const matchesPartnerId = s.partnerId && (s.partnerId === partnerId || s.partnerId === uid);
            const matchesPartnerEmail = s.partnerEmail && email && s.partnerEmail.toLowerCase() === email.toLowerCase();
            return Boolean(matchesPartnerId || matchesPartnerEmail);
          });

          const salesCount = partnerSales.length;
          const totalSalesValue = partnerSales.reduce((acc, s) => acc + (s.orderValue || 0), 0);
          const totalCommissionEarned = partnerSales.reduce((acc, s) => acc + (s.commissionAmount || 0), 0);

          return {
            uid,
            partnerId,
            name,
            email,
            phone: data.phone || data.mobileNumber || '',
            mobileNumber: data.mobileNumber || data.phone || '',
            companyName: data.companyName || data.companyWebsite || '',
            companyWebsite: data.companyWebsite || data.website || '',
            website: data.website || data.companyWebsite || '',
            role: data.role || 'partner',
            status: data.status || 'active',
            avatarUrl: data.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
            bio: data.bio || '',
            professionalCategory: data.professionalCategory || '',
            skills: Array.isArray(data.skills) ? data.skills : [],
            socialLinks: data.socialLinks || {},
            payoutDetails: data.payoutDetails || {},
            createdAt: data.createdAt,
            salesCount,
            totalSalesValue,
            totalCommissionEarned,
          };
        });

        // Filter and sort real registered partners
        const partnersOnly = partnersList.filter((p) => p.role !== 'admin');
        const listToUse = partnersOnly.length > 0 ? partnersOnly : partnersList;
        
        listToUse.sort((a, b) => {
          if (b.salesCount !== a.salesCount) return b.salesCount - a.salesCount;
          return a.name.localeCompare(b.name);
        });

        setRegisteredPartners(listToUse);
      },
      (error) => {
        console.warn('Firestore users read restricted by security rules:', error.message);
      }
    );

    return () => {
      isMounted = false;
      unsubscribeUsers();
    };
  }, [sales]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('lifehut_sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('lifehut_referral_links', JSON.stringify(referralLinks));
  }, [referralLinks]);

  useEffect(() => {
    localStorage.setItem('lifehut_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('lifehut_payouts', JSON.stringify(payouts));
  }, [payouts]);

  useEffect(() => {
    localStorage.setItem('lifehut_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem('lifehut_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('lifehut_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('lifehut_widgets', JSON.stringify(widgets));
  }, [widgets]);

  useEffect(() => {
    localStorage.setItem('lifehut_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('lifehut_onboarding', JSON.stringify(onboarding));
  }, [onboarding]);

  // Derived financial metrics
  const totalSalesValue = sales.reduce((acc, s) => acc + (s.status !== 'Cancelled' ? s.orderValue : 0), 0);
  
  const totalCommissionEarned = sales.reduce(
    (acc, s) => acc + (s.status !== 'Cancelled' && s.status !== 'Refunded' ? s.commissionAmount : 0),
    0
  );

  const pendingCommission = sales
    .filter((s) => s.status === 'Pending')
    .reduce((acc, s) => acc + s.commissionAmount, 0);

  const approvedCommission = sales
    .filter((s) => s.status === 'Approved')
    .reduce((acc, s) => acc + s.commissionAmount, 0);

  const lifetimePaidOut = payouts
    .filter((p) => p.status === 'Completed')
    .reduce((acc, p) => acc + p.amount, 0);

  // Available for payout = Approved commissions - Lifetime Paid Out - Processing Payouts
  const pendingPayoutAmount = payouts
    .filter((p) => p.status === 'Processing' || p.status === 'Pending Verification')
    .reduce((acc, p) => acc + p.amount, 0);

  const availableForPayout = Math.max(0, approvedCommission + sales.filter(s => s.status === 'Paid').reduce((acc, s) => acc + s.commissionAmount, 0) - lifetimePaidOut - pendingPayoutAmount);

  // Navigation Helper
  const navigateTo = (tab: ActiveTab, productId?: string) => {
    setActiveTabState(tab);
    localStorage.setItem('lifehut_active_tab', tab);
    if (productId) {
      setSelectedProductId(productId);
      completeOnboardingStep('productExplored');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openReferralModalForProduct = (productId?: string) => {
    if (productId) setSelectedProductId(productId);
    setIsReferralModalOpen(true);
  };

  const openCouponModalForProduct = (productId?: string) => {
    if (productId) setSelectedProductId(productId);
    setIsCouponModalOpen(true);
  };

  const generateReferralLink = (
    productId: string,
    campaignName: string,
    source: string,
    medium: string,
    customerDiscountPercentage = 0,
    customCouponCode?: string
  ): ReferralLink => {
    const product = products.find((p) => p.id === productId) || products[0];
    const adminPool = product.adminCommissionPool || product.commissionRate || 20;
    const discountPct = Math.min(adminPool, Math.max(0, customerDiscountPercentage));
    const partnerCommPct = Math.max(0, adminPool - discountPct);

    const cleanCamName = campaignName.trim() || 'General Promotion';
    const slug = product.id.replace('prod-', '');
    const rand = Math.floor(1000 + Math.random() * 9000);
    const partnerPrefix = (profile.partnerId || 'lh').toLowerCase();
    const shortCode = `${partnerPrefix}-${slug.substring(0, 4)}${rand.toString().slice(-2)}`;

    // Generate coupon code if discount > 0 or custom code provided
    let generatedCoupon = customCouponCode ? customCouponCode.trim().toUpperCase() : undefined;
    if (!generatedCoupon && discountPct > 0) {
      generatedCoupon = `${profile.name.split(' ')[0].toUpperCase()}-${discountPct}OFF`;
    }

    const couponQueryParam = generatedCoupon ? `&coupon=${encodeURIComponent(generatedCoupon)}&discount=${discountPct}` : '';

    // Use customized product URL if provided, otherwise fallback to lifehutsolutions.com/${slug}
    const rawProductBaseUrl = product.productUrl || product.demoUrl || `https://lifehutsolutions.com/${slug}`;
    const separator = rawProductBaseUrl.includes('?') ? '&' : '?';
    const fullTargetUrl = `${rawProductBaseUrl}${separator}ref=${profile.partnerId}${couponQueryParam}&utm_source=${encodeURIComponent(
      source
    )}&utm_campaign=${encodeURIComponent(cleanCamName)}`;

    const newLink: ReferralLink = {
      id: `lnk-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      campaignName: cleanCamName,
      source: source || 'Direct',
      medium: medium || 'Share',
      partnerCommissionPercentage: partnerCommPct,
      customerDiscountPercentage: discountPct,
      couponCode: generatedCoupon,
      fullUrl: fullTargetUrl,
      shortUrl: `https://lifehut.link/${shortCode}`,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`https://lifehut.link/${shortCode}`)}`,
      createdAt: new Date().toISOString().split('T')[0],
      clicks: 1,
      leads: 0,
      sales: 0,
      earnings: 0,
    };

    setReferralLinks((prev) => [newLink, ...prev]);

    // If a coupon code was generated, also record it in the coupons state
    if (generatedCoupon && discountPct > 0) {
      const existingCpn = coupons.find((c) => c.code === generatedCoupon);
      if (!existingCpn) {
        const newCoupon: CouponCode = {
          id: `cpn-${Date.now()}`,
          code: generatedCoupon,
          productId: product.id,
          productName: product.name,
          discountPercentage: discountPct,
          partnerCommissionPercentage: partnerCommPct,
          usageCount: 0,
          isActive: true,
          createdAt: new Date().toISOString().split('T')[0],
        };
        setCoupons((prev) => [newCoupon, ...prev]);
      }
    }

    // Check if campaign exists or create a new one
    const existingCmp = campaigns.find((c) => c.name.toLowerCase() === cleanCamName.toLowerCase());
    if (!existingCmp) {
      const newCampaign: Campaign = {
        id: `cmp-${Date.now()}`,
        name: cleanCamName,
        productId: product.id,
        productName: product.name,
        source: source || 'Social',
        medium: medium || 'Digital',
        targetAudience: 'Small Business Owners',
        startDate: new Date().toISOString().split('T')[0],
        clicks: 1,
        leads: 0,
        sales: 0,
        revenue: 0,
        commission: 0,
        conversionRate: 0,
        status: 'Active',
      };
      setCampaigns((prev) => [newCampaign, ...prev]);
    }

    completeOnboardingStep('linkGenerated');

    // Add a notification
    addNotification({
      title: 'Referral Link Generated',
      message: `Created tracking link for ${product.name} (${partnerCommPct}% Comm / ${discountPct}% Discount)`,
      type: 'campaign',
      linkView: 'my-links',
    });

    return newLink;
  };

  const generateCouponCode = (
    productId: string,
    code: string,
    discountPercentage = 5,
    partnerCommissionPercentage?: number
  ): CouponCode => {
    const product = products.find((p) => p.id === productId) || products[0];
    const adminPool = product.adminCommissionPool || product.commissionRate || 20;
    const discountPct = Math.min(adminPool, Math.max(0, discountPercentage));
    const partnerCommPct = partnerCommissionPercentage !== undefined 
      ? partnerCommissionPercentage 
      : Math.max(0, adminPool - discountPct);

    const cleanCode = (code.trim() || `${profile.name.split(' ')[0].toUpperCase()}-${discountPct}OFF`).toUpperCase();

    const newCoupon: CouponCode = {
      id: `cpn-${Date.now()}`,
      code: cleanCode,
      productId: product.id,
      productName: product.name,
      discountPercentage: discountPct,
      partnerCommissionPercentage: partnerCommPct,
      usageCount: 0,
      isActive: true,
      createdAt: new Date().toISOString().split('T')[0],
    };

    setCoupons((prev) => [newCoupon, ...prev]);

    addNotification({
      title: 'Coupon Code Active',
      message: `Coupon ${cleanCode} (${discountPct}% OFF / ${partnerCommPct}% Partner Comm) is active for ${product.name}`,
      type: 'product',
      linkView: 'my-links',
    });

    return newCoupon;
  };

  const requestPayout = (amount: number, method: 'UPI' | 'Bank Transfer', destination: string): boolean => {
    if (amount < 1000) {
      alert('Minimum payout threshold is ₹1,000');
      return false;
    }
    if (amount > availableForPayout) {
      alert('Requested amount exceeds available payout balance');
      return false;
    }

    const newPayout: PayoutRecord = {
      id: `po-${Date.now()}`,
      payoutId: `PO-${Math.floor(1000 + Math.random() * 9000)}`,
      amount,
      method,
      destinationMasked: destination,
      requestDate: new Date().toISOString().split('T')[0],
      status: 'Processing',
      processingFee: 0,
    };

    setPayouts((prev) => [newPayout, ...prev]);

    addNotification({
      title: `Payout Request Submitted: ₹${amount.toLocaleString('en-IN')}`,
      message: `Your payout request (${newPayout.payoutId}) is being processed. Expected credit in 24-48 hours.`,
      type: 'payout',
      linkView: 'payouts',
    });

    return true;
  };

  const simulateNewSale = (productId: string) => {
    const product = products.find((p) => p.id === productId) || products[0];
    const comm = (product.price * product.commissionRate) / 100;
    const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune'];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const randomName = `Client ${Math.floor(100 + Math.random() * 900)} (${randomCity})`;

    const newSale: SaleTransaction = {
      id: `sale-${Date.now()}`,
      customerName: randomName,
      customerEmailMasked: `client${Math.floor(100 + Math.random() * 900)}@business.in`,
      productId: product.id,
      productName: product.name,
      orderId: `ORD-${Math.floor(88000 + Math.random() * 1000)}`,
      date: new Date().toISOString().split('T')[0],
      orderValue: product.price,
      commissionRate: product.commissionRate,
      commissionAmount: comm,
      status: 'Approved',
      campaignName: 'Interactive Demo Share',
      paymentMethod: 'UPI',
    };

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      leadCode: `LD-${Math.floor(9000 + Math.random() * 1000)}`,
      customerName: randomName.split(' (')[0],
      emailMasked: `client${Math.floor(100 + Math.random() * 900)}@business.in`,
      productId: product.id,
      productName: product.name,
      date: new Date().toISOString().split('T')[0],
      source: 'Partner Referral Link',
      status: 'Converted',
      estimatedValue: product.price,
    };

    setSales((prev) => [newSale, ...prev]);
    setLeads((prev) => [newLead, ...prev]);

    // Update product partner sales
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, totalPartnerSales: p.totalPartnerSales + 1 } : p))
    );

    completeOnboardingStep('firstReferralMade');

    addNotification({
      title: `🎉 New Sale! ₹${comm.toFixed(2)} Commission`,
      message: `Referral sale recorded for ${product.name}! Commission ₹${comm.toFixed(2)} approved.`,
      type: 'commission',
      linkView: 'sales',
    });
  };

  const addNotification = (notif: Partial<PartnerNotification>) => {
    const newN: PartnerNotification = {
      id: `notif-${Date.now()}`,
      title: notif.title || 'Partner Alert',
      message: notif.message || '',
      type: notif.type || 'system',
      date: 'Just now',
      isRead: false,
      linkView: notif.linkView,
    };
    setNotifications((prev) => [newN, ...prev]);
  };

  const completeOnboardingStep = (step: keyof OnboardingState) => {
    setOnboarding((prev) => ({ ...prev, [step]: true }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };
const updateProfile = async (updated: Partial<PartnerProfile>) => {
  setProfile((prev) => ({ ...prev, ...updated }));

  try {
    const user = auth.currentUser;

    if (!user) {
      throw new Error('No logged-in user found.');
    }

    const payload: any = {
      ...updated,
      updatedAt: serverTimestamp(),
    };

    if (updated.name !== undefined) {
      payload.name = updated.name;
      const parts = updated.name.trim().split(' ');
      payload.firstName = parts[0] || '';
      payload.lastName = parts.slice(1).join(' ') || '';
    }
    if (updated.phone !== undefined) {
      payload.phone = updated.phone;
      payload.mobileNumber = updated.phone;
    }
    if (updated.companyName !== undefined) {
      payload.companyName = updated.companyName;
      payload.companyWebsite = updated.companyName;
    }
    if (updated.website !== undefined) {
      payload.website = updated.website;
    }
    if (updated.professionalCategory !== undefined) {
      payload.professionalCategory = updated.professionalCategory;
    }
    if (updated.bio !== undefined) {
      payload.bio = updated.bio;
    }
    if (updated.skills !== undefined) {
      payload.skills = updated.skills;
    }
    if (updated.socialLinks !== undefined) {
      payload.socialLinks = updated.socialLinks;
    }
    if (updated.payoutDetails !== undefined) {
      payload.payoutDetails = updated.payoutDetails;
    }

    await setDoc(doc(db, 'users', user.uid), sanitizeFirestoreData(payload), { merge: true });
  } catch (error) {
    console.error('Failed to save profile:', error);
  }
};
const logout = async () => {
  try {
    localStorage.removeItem('lifehut_user_role');
    localStorage.removeItem('lifehut_active_tab');
    await signOut(auth);
  } catch (error) {
    console.error('Logout failed:', error);
  }
};

const login = (userEmail?: string) => {
  // Firebase handles the actual login.
  if (userEmail) {
    setProfile((prev) => ({
      ...prev,
      email: userEmail,
    }));
  }
};

  const switchRole = (role: UserRole) => {
    setUserRole(role);
    localStorage.setItem('lifehut_user_role', role);
    if (role === 'admin') {
      setActiveTabState('admin-overview');
      localStorage.setItem('lifehut_active_tab', 'admin-overview');
    } else {
      setActiveTabState('dashboard');
      localStorage.setItem('lifehut_active_tab', 'dashboard');
    }
  };

  // Admin methods
  const addProduct = async (
    newProd: Omit<Product, 'id' | 'formattedPrice' | 'estimatedCommission' | 'marketingAssetCount' | 'totalPartnerSales'>
  ) => {
    const id = `prod-${Date.now()}`;
    const commRate = Number(newProd.commissionRate) || 15;
    const price = Number(newProd.price) || 0;
    const estComm = Number(((price * commRate) / 100).toFixed(2));
    const fullProduct: Product = {
      ...newProd,
      id,
      price,
      commissionRate: commRate,
      adminCommissionPool: Number(newProd.adminCommissionPool) || commRate,
      formattedPrice: `₹${price.toLocaleString('en-IN')}`,
      estimatedCommission: estComm,
      marketingAssetCount: 4,
      totalPartnerSales: 0,
      features: Array.isArray(newProd.features) ? newProd.features : ['Instant Access', '24/7 Support'],
      cookiePeriodDays: Number(newProd.cookiePeriodDays) || 60,
      refundPolicyDays: Number(newProd.refundPolicyDays) || 14,
      productUrl: newProd.productUrl || `https://lifehutsolutions.com/${id}`,
      demoUrl: newProd.demoUrl || newProd.productUrl || `https://lifehutsolutions.com/${id}`,
    };

    // Immediate state & local storage update
    setProducts((prev) => {
      const updated = [fullProduct, ...prev];
      localStorage.setItem('lifehut_products', JSON.stringify(updated));
      return updated;
    });

    // Persist to Firestore
    try {
      await setDoc(doc(db, 'products', id), sanitizeFirestoreData({
        ...fullProduct,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }), { merge: true });
    } catch (err) {
      console.warn('Firestore product add notice:', err);
    }

    addNotification({
      title: 'Admin: New Product Added',
      message: `${fullProduct.name} (Price ₹${fullProduct.price}, Pool ${fullProduct.adminCommissionPool}%) was added to the catalog.`,
      type: 'product',
      linkView: 'products'
    });
  };

  const updateProduct = async (id: string, updated: Partial<Product>) => {
    const existing = products.find((p) => p.id === id) || INITIAL_PRODUCTS.find((p) => p.id === id);
    const newPrice = updated.price !== undefined ? Number(updated.price) : (existing?.price ?? 0);
    const newCommRate = updated.commissionRate !== undefined 
      ? Number(updated.commissionRate) 
      : (existing?.commissionRate ?? (existing?.adminCommissionPool ?? 15));
    const newEstComm = Number(((newPrice * newCommRate) / 100).toFixed(2));

    const fullProductMerged: Product = {
      ...(existing || {}),
      ...updated,
      id,
      name: updated.name || existing?.name || 'Product',
      price: newPrice,
      commissionRate: newCommRate,
      adminCommissionPool: updated.adminCommissionPool !== undefined ? Number(updated.adminCommissionPool) : (existing?.adminCommissionPool ?? newCommRate),
      formattedPrice: `₹${newPrice.toLocaleString('en-IN')}`,
      estimatedCommission: newEstComm,
      tagline: updated.tagline !== undefined ? updated.tagline : (existing?.tagline || ''),
      description: updated.description !== undefined ? updated.description : (existing?.description || ''),
      productUrl: updated.productUrl || existing?.productUrl || `https://lifehutsolutions.com/${id}`,
      demoUrl: updated.demoUrl || existing?.demoUrl || updated.productUrl || existing?.productUrl || `https://lifehutsolutions.com/${id}`,
      features: updated.features || existing?.features || ['Instant Access'],
      cookiePeriodDays: updated.cookiePeriodDays !== undefined ? Number(updated.cookiePeriodDays) : (existing?.cookiePeriodDays ?? 60),
      refundPolicyDays: updated.refundPolicyDays !== undefined ? Number(updated.refundPolicyDays) : (existing?.refundPolicyDays ?? 14),
      category: updated.category || existing?.category || 'Software',
      partnerStatus: updated.partnerStatus || existing?.partnerStatus || 'Active',
      marketingAssetCount: existing?.marketingAssetCount ?? 4,
      totalPartnerSales: existing?.totalPartnerSales ?? 0,
    } as Product;

    // Immediate state & local storage update
    setProducts((prev) => {
      const updatedList = prev.map((p) => (p.id === id ? fullProductMerged : p));
      // If product wasn't in state list yet, prepend it
      if (!prev.some((p) => p.id === id)) {
        updatedList.unshift(fullProductMerged);
      }
      localStorage.setItem('lifehut_products', JSON.stringify(updatedList));
      return updatedList;
    });

    // Persist to Firestore with complete schema and sanitize undefined values
    try {
      await setDoc(
        doc(db, 'products', id),
        sanitizeFirestoreData({
          ...fullProductMerged,
          updatedAt: serverTimestamp(),
        }),
        { merge: true }
      );
    } catch (err) {
      console.warn('Firestore product update notice:', err);
    }
  };

  const deleteProduct = async (id: string) => {
    // Immediate state & local storage update
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem('lifehut_products', JSON.stringify(updated));
      return updated;
    });

    // Delete from Firestore
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (err) {
      console.warn('Firestore product delete notice:', err);
    }
  };

  const syncAllProductsToFirestore = async (): Promise<{ success: boolean; message: string; count: number }> => {
    try {
      let count = 0;
      for (const prod of products) {
        await setDoc(
          doc(db, 'products', prod.id),
          sanitizeFirestoreData({
            ...prod,
            updatedAt: serverTimestamp(),
          }),
          { merge: true }
        );
        count++;
      }
      return {
        success: true,
        message: `Successfully synchronized ${count} products directly to Firestore!`,
        count,
      };
    } catch (err: any) {
      console.error('Error syncing products to Firestore:', err);
      return {
        success: false,
        message: err.message || 'Failed to connect/sync to Firestore.',
        count: 0,
      };
    }
  };

  const toggleWidget = (id: string) => {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isEnabled: !w.isEnabled } : w))
    );
  };

  const addWidget = (widget: Omit<SidebarWidget, 'id'>) => {
    const newW: SidebarWidget = {
      ...widget,
      id: `w-${Date.now()}`
    };
    setWidgets((prev) => [...prev, newW]);
  };

  const updateWidget = (id: string, updated: Partial<SidebarWidget>) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, ...updated } : w)));
  };

  const deleteWidget = (id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
  };

  const moveWidgetUp = (id: string) => {
    setWidgets((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((w) => w.id === id);
      if (idx > 0) {
        const tempOrder = sorted[idx].order;
        sorted[idx].order = sorted[idx - 1].order;
        sorted[idx - 1].order = tempOrder;
      }
      return [...sorted].sort((a, b) => a.order - b.order);
    });
  };

  const moveWidgetDown = (id: string) => {
    setWidgets((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((w) => w.id === id);
      if (idx >= 0 && idx < sorted.length - 1) {
        const tempOrder = sorted[idx].order;
        sorted[idx].order = sorted[idx + 1].order;
        sorted[idx + 1].order = tempOrder;
      }
      return [...sorted].sort((a, b) => a.order - b.order);
    });
  };

  const reorderWidgets = (newWidgets: SidebarWidget[]) => {
    const updated = newWidgets.map((w, index) => ({ ...w, order: index + 1 }));
    setWidgets(updated);
  };

  const disbursePayout = (payoutId: string, utrRef: string) => {
    setPayouts((prev) =>
      prev.map((p) =>
        p.id === payoutId || p.payoutId === payoutId
          ? {
              ...p,
              status: 'Completed',
              processedDate: new Date().toISOString().split('T')[0],
              transactionRef: utrRef || `UTR-${Math.floor(100000 + Math.random() * 900000)}`
            }
          : p
      )
    );

    addNotification({
      title: `Payout Disbursed (${payoutId})`,
      message: `Weekly payout of has been disbursed via UTR Ref: ${utrRef}`,
      type: 'payout',
      linkView: 'payouts'
    });
  };

  const updateSaleStatus = (saleId: string, status: 'Approved' | 'Refunded' | 'Cancelled' | 'Paid' | 'Pending') => {
    setSales((prev) => prev.map((s) => (s.id === saleId ? { ...s, status } : s)));
  };

  const bulkUpdateSaleStatus = (saleIds: string[], status: 'Approved' | 'Refunded' | 'Cancelled' | 'Paid' | 'Pending') => {
    setSales((prev) => prev.map((s) => (saleIds.includes(s.id) ? { ...s, status } : s)));
  };

  const resetDemoData = () => {
    localStorage.clear();
    setProducts(INITIAL_PRODUCTS);
    setSales(INITIAL_SALES);
    setLeads(INITIAL_LEADS);
    setCampaigns(INITIAL_CAMPAIGNS);
    setReferralLinks(INITIAL_REFERRAL_LINKS);
    setCoupons(INITIAL_COUPONS);
    setPayouts(INITIAL_PAYOUTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setProfile(INITIAL_PROFILE);
    setWidgets(INITIAL_WIDGETS);
    setOnboarding({
      profileCompleted: true,
      productExplored: true,
      linkGenerated: true,
      firstReferralMade: true,
    });
    alert('Demo environment reset to initial state!');
  };

  return (
    <PartnerContext.Provider
      value={{
        activeTab,
        setActiveTab: setActiveTabState,
        selectedProductId,
        setSelectedProductId,
        dateRange,
        setDateRange,
        userRole,
        switchRole,
        products,
        sales,
        leads,
        campaigns,
        referralLinks,
        coupons,
        payouts,
        marketingAssets,
        notifications,
        profile,
        registeredPartners,
        partnersCount: registeredPartners.length,
        onboarding,
        widgets,
        isLoggedIn,
        isAuthenticated: isLoggedIn,
        authLoading,
        totalSalesValue,
        totalCommissionEarned,
        pendingCommission,
        approvedCommission,
        availableForPayout,
        lifetimePaidOut,
        isReferralModalOpen,
        setIsReferralModalOpen,
        isCouponModalOpen,
        setIsCouponModalOpen,
        isPayoutModalOpen,
        setIsPayoutModalOpen,
        isSocialGenModalOpen,
        setIsSocialGenModalOpen,
        isSimulateModalOpen,
        setIsSimulateModalOpen,
        navigateTo,
        openReferralModalForProduct,
        openCouponModalForProduct,
        generateReferralLink,
        generateCouponCode,
        requestPayout,
        simulateNewSale,
        completeOnboardingStep,
        markNotificationRead,
        markAllNotificationsRead,
        updateProfile,
        logout,
        login,
        resetDemoData,
        addProduct,
        updateProduct,
        deleteProduct,
        syncAllProductsToFirestore,
        toggleWidget,
        addWidget,
        updateWidget,
        deleteWidget,
        moveWidgetUp,
        moveWidgetDown,
        reorderWidgets,
        disbursePayout,
        updateSaleStatus,
        bulkUpdateSaleStatus
      }}
    >
      {children}
    </PartnerContext.Provider>
  );

};

export const usePartner = () => {
  const context = useContext(PartnerContext);
  if (!context) {
    throw new Error('usePartner must be used within a PartnerProvider');
  }
  return context;
};
