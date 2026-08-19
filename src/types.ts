export type PartnerLevel = 'Starter' | 'Growth' | 'Pro' | 'Elite';

export type ProductCategory = 'Software' | 'Templates' | 'Digital Products' | 'Services' | 'Website' | 'Automation';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  price: number; // in INR ₹
  formattedPrice: string;
  adminCommissionPool: number; // Admin set overall commission pool percentage e.g. 20 for 20%
  commissionRate: number; // default default partner commission rate
  estimatedCommission: number; // calculated default earnings per sale
  partnerStatus: 'Active' | 'High Converting' | 'New' | 'Coming Soon';
  icon: string;
  features: string[];
  cookiePeriodDays: number;
  refundPolicyDays: number;
  productUrl?: string;
  demoUrl?: string;
  marketingAssetCount: number;
  totalPartnerSales: number;
  badge?: string;
}

export interface ReferralLink {
  id: string;
  productId: string;
  productName: string;
  campaignName: string;
  campaignId?: string;
  source: string;
  medium: string;
  partnerCommissionPercentage: number; // % kept by partner e.g. 15%
  customerDiscountPercentage: number;  // % given to customer e.g. 5%
  couponCode?: string; // auto-generated coupon code e.g. "RAHUL-5OFF"
  fullUrl: string;
  shortUrl: string;
  qrCodeUrl?: string;
  createdAt: string;
  clicks: number;
  leads: number;
  sales: number;
  earnings: number;
}

export interface CouponCode {
  id: string;
  code: string;
  productId: string;
  productName: string;
  discountPercentage: number;
  partnerCommissionPercentage: number;
  usageCount: number;
  maxUsage?: number;
  expiryDate?: string;
  isActive: boolean;
  createdAt: string;
}

export interface SaleTransaction {
  id: string;
  customerName: string; // privacy masked e.g. "Arun K. (Bangalore)"
  customerEmailMasked: string; // e.g. "a***n@gmail.com"
  productId: string;
  productName: string;
  orderId: string;
  date: string;
  orderValue: number;
  commissionRate: number;
  commissionAmount: number;
  status: 'Pending' | 'Approved' | 'Paid' | 'Refunded' | 'Cancelled';
  campaignName?: string;
  paymentMethod?: string;
  partnerId?: string;
  partnerName?: string;
  partnerEmail?: string;
}

export interface Lead {
  id: string;
  leadCode: string; // e.g. "LD-8821"
  customerName: string;
  emailMasked: string;
  productId: string;
  productName: string;
  date: string;
  source: string;
  status: 'New' | 'Contacted' | 'Converted' | 'Lost';
  estimatedValue: number;
}

export interface Campaign {
  id: string;
  name: string;
  productId: string;
  productName: string;
  source: string;
  medium: string;
  targetAudience: string;
  startDate: string;
  clicks: number;
  leads: number;
  sales: number;
  revenue: number;
  commission: number;
  conversionRate: number;
  status: 'Active' | 'Paused' | 'Completed';
}

export interface PayoutRecord {
  id: string;
  payoutId: string; // e.g. "PO-4091"
  amount: number;
  method: 'UPI' | 'Bank Transfer' | 'PayPal';
  destinationMasked: string; // e.g. "rah***@upi" or "****1234"
  requestDate: string;
  processedDate?: string;
  status: 'Processing' | 'Completed' | 'Rejected' | 'Pending Verification';
  transactionRef?: string;
  processingFee: number;
}

export interface MarketingAsset {
  id: string;
  title: string;
  category: 'Social Media' | 'WhatsApp' | 'Email' | 'Videos' | 'Images' | 'Screenshots' | 'Ad Copy' | 'Templates';
  productIds: string[];
  productName: string;
  platform: 'Instagram' | 'Facebook' | 'LinkedIn' | 'WhatsApp' | 'Email' | 'General';
  language: 'English' | 'Hindi' | 'Hinglish';
  previewText?: string;
  thumbnailUrl?: string;
  content: string;
  hashtags?: string[];
  downloadsCount: number;
  copiesCount: number;
}

export interface LeaderboardEntry {
  rank: number;
  partnerCode: string; // e.g. "Partner #104" or "Rahul K."
  partnerName: string;
  salesCount: number;
  grossRevenue: number;
  commissionEarned: number;
  tier: PartnerLevel;
  badge?: string;
  isCurrentUser?: boolean;
}

export interface PartnerNotification {
  id: string;
  title: string;
  message: string;
  type: 'commission' | 'payout' | 'product' | 'campaign' | 'policy' | 'system';
  date: string;
  isRead: boolean;
  linkView?: string;
}

export interface PartnerProfile {
  id: string;
  partnerId: string; // e.g. "LH1025"
  name: string;
  email: string;
  phone: string;
  avatarUrl: string;
  companyName: string;
  website: string;
  professionalCategory: string; // e.g., "Digital Marketer / Consultant"
  bio: string;
  skills: string[];
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  payoutDetails: {
    method: 'UPI' | 'Bank Transfer';
    upiId?: string;
    bankName?: string;
    accountNumberMasked?: string;
    accountNumber?: string;
    ifscCode?: string;
    accountHolderName?: string;
    panNumber?: string;
    panAttachmentName?: string;
    bankProofAttachmentName?: string;
  };
  verificationStatus: 'Verified' | 'Pending Verification' | 'Unverified';
  partnerSince: string;
  level: PartnerLevel;
  levelProgressPercentage: number; // 0 - 100
  nextLevelName: string;
  salesToNextLevel: number;
}

export interface OnboardingState {
  profileCompleted: boolean;
  productExplored: boolean;
  linkGenerated: boolean;
  firstReferralMade: boolean;
}

export interface SidebarWidget {
  id: string;
  title: string;
  type: 'announcement' | 'banner' | 'stats' | 'quick-links' | 'custom' | 'custom-html';
  badge?: string;
  content?: string;
  htmlContent?: string;
  imageUrl?: string;
  actionText?: string;
  actionUrl?: string;
  links?: { label: string; url: string; isExternal?: boolean }[];
  isEnabled: boolean;
  order: number;
}

export interface RegisteredPartner {
  uid: string;
  partnerId: string;
  name: string;
  email: string;
  phone?: string;
  mobileNumber?: string;
  companyName?: string;
  companyWebsite?: string;
  website?: string;
  role: string;
  status: string;
  avatarUrl?: string;
  bio?: string;
  professionalCategory?: string;
  skills?: string[];
  socialLinks?: {
    linkedin?: string;
    youtube?: string;
    instagram?: string;
  };
  payoutDetails?: {
    method?: string;
    upiId?: string;
    bankName?: string;
    accountNumber?: string;
    accountNumberMasked?: string;
    ifscCode?: string;
    accountHolderName?: string;
    panNumber?: string;
    panAttachmentName?: string;
    bankProofAttachmentName?: string;
  };
  createdAt?: any;
  salesCount: number;
  totalSalesValue: number;
  totalCommissionEarned: number;
}

export type UserRole = 'partner' | 'admin';

export type ActiveTab =
  | 'dashboard'
  | 'products'
  | 'product-detail'
  | 'my-links'
  | 'sales'
  | 'leads'
  | 'earnings'
  | 'payouts'
  | 'marketing-kit'
  | 'performance'
  | 'campaigns'
  | 'leaderboard'
  | 'profile'
  | 'settings'
  | 'resources'
  | 'help-center'
  | 'admin-overview'
  | 'admin-partners'
  | 'admin-products'
  | 'admin-sales'
  | 'admin-payouts'
  | 'admin-widgets';
