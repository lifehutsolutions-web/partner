import {
  Product,
  SaleTransaction,
  Lead,
  Campaign,
  PayoutRecord,
  MarketingAsset,
  LeaderboardEntry,
  PartnerNotification,
  PartnerProfile,
  ReferralLink,
  CouponCode
} from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-smart-quote',
    name: 'Lifehut Smart Quote™',
    tagline: 'Instant quotation and lead capture system for service businesses.',
    description: 'Empower small businesses, contractors, and agencies to deliver instant custom price estimates on their website while automatically capturing high-intent leads.',
    category: 'Software',
    price: 999,
    formattedPrice: '₹999',
    adminCommissionPool: 20,
    commissionRate: 20,
    estimatedCommission: 199.8,
    partnerStatus: 'High Converting',
    icon: 'Calculator',
    features: [
      'Instant AI & rule-based price calculation',
      'Automated PDF quotation generator',
      'Instant WhatsApp & email client alerts',
      'Custom branding & currency support',
      'Embed on any website (WordPress, Webflow, Custom)'
    ],
    cookiePeriodDays: 60,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/smart-quote',
    demoUrl: 'https://lifehutsolutions.com/smart-quote-demo',
    marketingAssetCount: 14,
    totalPartnerSales: 1840,
    badge: 'Best Seller'
  },
  {
    id: 'prod-workspace',
    name: 'Lifehut Workspace™',
    tagline: 'All-in-one business productivity & client portal.',
    description: 'A simple, affordable workspace for solopreneurs and small teams to manage client projects, invoice tracking, file sharing, and task workflows.',
    category: 'Software',
    price: 1499,
    formattedPrice: '₹1,499',
    adminCommissionPool: 20,
    commissionRate: 20,
    estimatedCommission: 299.8,
    partnerStatus: 'Active',
    icon: 'LayoutDashboard',
    features: [
      'Client portal with white-label option',
      'Milestone & task tracking',
      'GST-compliant invoice generator',
      'Secure document sharing',
      'Real-time client progress updates'
    ],
    cookiePeriodDays: 60,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/workspace',
    demoUrl: 'https://lifehutsolutions.com/workspace-demo',
    marketingAssetCount: 10,
    totalPartnerSales: 1120,
  },
  {
    id: 'prod-studio',
    name: 'Lifehut Studio™',
    tagline: 'Visual brand & layout design toolkit for non-designers.',
    description: 'High-speed visual site customization, social banner creation, and marketing collateral generator tailored specifically for local businesses.',
    category: 'Software',
    price: 2499,
    formattedPrice: '₹2,499',
    adminCommissionPool: 25,
    commissionRate: 25,
    estimatedCommission: 624.75,
    partnerStatus: 'Active',
    icon: 'Palette',
    features: [
      'Pre-built business graphics templates',
      'One-click website color scheme generator',
      'Export in print & web resolutions',
      'Indian festival & promotional campaign banners',
      'Zero learning curve visual editor'
    ],
    cookiePeriodDays: 90,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/studio',
    demoUrl: 'https://lifehutsolutions.com/studio-demo',
    marketingAssetCount: 18,
    totalPartnerSales: 950,
    badge: 'High Commission'
  },
  {
    id: 'prod-automate',
    name: 'Lifehut Automate™',
    tagline: 'No-code business workflow & lead responder connector.',
    description: 'Automate repetitive tasks: send instant WhatsApp welcome messages when a form is submitted, trigger follow-ups, and sync contacts to Google Sheets.',
    category: 'Automation',
    price: 1999,
    formattedPrice: '₹1,999',
    adminCommissionPool: 20,
    commissionRate: 20,
    estimatedCommission: 399.8,
    partnerStatus: 'Active',
    icon: 'Zap',
    features: [
      'Instant WhatsApp Webhook API integration',
      'Google Sheets & Email sync triggers',
      'Custom lead nurturing sequences',
      'Pre-built automation blueprints',
      'Zero monthly per-task surcharge'
    ],
    cookiePeriodDays: 60,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/automate',
    demoUrl: 'https://lifehutsolutions.com/automate-demo',
    marketingAssetCount: 8,
    totalPartnerSales: 730,
  },
  {
    id: 'prod-template-pack',
    name: 'Business Website Templates',
    tagline: 'High-converting responsive templates for local service providers.',
    description: 'Ready-to-launch website templates optimized for doctors, lawyers, construction companies, gyms, interior designers, and consultants.',
    category: 'Templates',
    price: 799,
    formattedPrice: '₹799',
    adminCommissionPool: 30,
    commissionRate: 30,
    estimatedCommission: 239.7,
    partnerStatus: 'High Converting',
    icon: 'FileCode',
    features: [
      'Mobile-first 100% responsive code',
      'SEO optimized structural markup',
      'Integrated lead contact forms',
      'One-click import package',
      'Free lifetime layout updates'
    ],
    cookiePeriodDays: 60,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/templates',
    demoUrl: 'https://lifehutsolutions.com/templates-demo',
    marketingAssetCount: 22,
    totalPartnerSales: 2410,
    badge: '30% Commission'
  },
  {
    id: 'prod-custom-service',
    name: 'Lifehut Custom Site & Setup',
    tagline: 'Full turn-key custom website setup and tool integration service.',
    description: 'For business owners who want Lifehut specialists to design, configure, and launch their complete digital presence from start to finish.',
    category: 'Services',
    price: 4999,
    formattedPrice: '₹4,999',
    adminCommissionPool: 15,
    commissionRate: 15,
    estimatedCommission: 749.85,
    partnerStatus: 'Active',
    icon: 'Briefcase',
    features: [
      'Dedicated Lifehut implementation specialist',
      'Domain & hosting configuration included',
      'Custom Smart Quote & Workspace integration',
      'Speed & mobile optimization',
      '30-day post-launch support'
    ],
    cookiePeriodDays: 90,
    refundPolicyDays: 14,
    productUrl: 'https://lifehutsolutions.com/setup-service',
    demoUrl: 'https://lifehutsolutions.com/setup-service',
    marketingAssetCount: 6,
    totalPartnerSales: 380,
  }
];

export const INITIAL_PROFILE: PartnerProfile = {
  id: '',
  partnerId: '',
  name: '',
  email: '',
  phone: '',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
  companyName: '',
  website: '',
  professionalCategory: '',
  bio: '',
  skills: [],
  socialLinks: {
    linkedin: '',
    youtube: '',
    instagram: ''
  },
  payoutDetails: {
    method: 'Bank Transfer',
    upiId: '',
    bankName: '',
    accountNumberMasked: '',
    accountNumber: '',
    ifscCode: '',
    accountHolderName: '',
    panNumber: '',
    panAttachmentName: '',
    bankProofAttachmentName: ''
  },
  verificationStatus: 'Verified',
  partnerSince: 'Aug 2026',
  level: 'Growth',
  levelProgressPercentage: 0,
  nextLevelName: 'Pro Partner',
  salesToNextLevel: 5
};

export const INITIAL_SALES: SaleTransaction[] = [
  {
    id: 'sale-901',
    customerName: 'Anil S. (Bangalore)',
    customerEmailMasked: 'a***l@techcorp.in',
    productId: 'prod-smart-quote',
    productName: 'Lifehut Smart Quote™',
    orderId: 'ORD-88102',
    date: '2026-08-10',
    orderValue: 999,
    commissionRate: 20,
    commissionAmount: 199.80,
    status: 'Approved',
    campaignName: 'August Construction Reel',
    paymentMethod: 'UPI'
  },
  {
    id: 'sale-902',
    customerName: 'Priya M. (Mumbai)',
    customerEmailMasked: 'p***a@designstudio.com',
    productId: 'prod-studio',
    productName: 'Lifehut Studio™',
    orderId: 'ORD-88109',
    date: '2026-08-09',
    orderValue: 2499,
    commissionRate: 25,
    commissionAmount: 624.75,
    status: 'Approved',
    campaignName: 'LinkedIn Design Automation',
    paymentMethod: 'Net Banking'
  },
  {
    id: 'sale-903',
    customerName: 'Vikram R. (Delhi)',
    customerEmailMasked: 'v***m@interiorcraft.in',
    productId: 'prod-smart-quote',
    productName: 'Lifehut Smart Quote™',
    orderId: 'ORD-88115',
    date: '2026-08-08',
    orderValue: 999,
    commissionRate: 20,
    commissionAmount: 199.80,
    status: 'Pending',
    campaignName: 'August Construction Reel',
    paymentMethod: 'UPI'
  },
  {
    id: 'sale-904',
    customerName: 'Kavita D. (Pune)',
    customerEmailMasked: 'k***a@consulting.in',
    productId: 'prod-workspace',
    productName: 'Lifehut Workspace™',
    orderId: 'ORD-88091',
    date: '2026-08-05',
    orderValue: 1499,
    commissionRate: 20,
    commissionAmount: 299.80,
    status: 'Paid',
    campaignName: 'Direct Referral',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'sale-905',
    customerName: 'Suresh P. (Hyderabad)',
    customerEmailMasked: 's***h@buildwell.co',
    productId: 'prod-custom-service',
    productName: 'Lifehut Custom Site & Setup',
    orderId: 'ORD-88040',
    date: '2026-08-01',
    orderValue: 4999,
    commissionRate: 15,
    commissionAmount: 749.85,
    status: 'Paid',
    campaignName: 'Agency Consultation',
    paymentMethod: 'Bank Transfer'
  },
  {
    id: 'sale-906',
    customerName: 'Rajesh V. (Chennai)',
    customerEmailMasked: 'r***h@gymfitness.in',
    productId: 'prod-template-pack',
    productName: 'Business Website Templates',
    orderId: 'ORD-87988',
    date: '2026-07-28',
    orderValue: 799,
    commissionRate: 30,
    commissionAmount: 239.70,
    status: 'Paid',
    campaignName: 'WhatsApp Group Promo',
    paymentMethod: 'UPI'
  },
  {
    id: 'sale-907',
    customerName: 'Neha T. (Ahmedabad)',
    customerEmailMasked: 'n***a@boutique.in',
    productId: 'prod-automate',
    productName: 'Lifehut Automate™',
    orderId: 'ORD-87910',
    date: '2026-07-22',
    orderValue: 1999,
    commissionRate: 20,
    commissionAmount: 399.80,
    status: 'Paid',
    campaignName: 'Direct Referral',
    paymentMethod: 'UPI'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-101',
    leadCode: 'LD-9410',
    customerName: 'Deepak Sharma',
    emailMasked: 'd***k@sharmaelectric.in',
    productId: 'prod-smart-quote',
    productName: 'Lifehut Smart Quote™',
    date: '2026-08-11',
    source: 'Instagram Reel',
    status: 'New',
    estimatedValue: 999
  },
  {
    id: 'lead-102',
    leadCode: 'LD-9408',
    customerName: 'Meera Menon',
    emailMasked: 'm***a@menonassociates.com',
    productId: 'prod-workspace',
    productName: 'Lifehut Workspace™',
    date: '2026-08-10',
    source: 'LinkedIn Newsletter',
    status: 'Contacted',
    estimatedValue: 1499
  },
  {
    id: 'lead-103',
    leadCode: 'LD-9401',
    customerName: 'Anil S.',
    emailMasked: 'a***l@techcorp.in',
    productId: 'prod-smart-quote',
    productName: 'Lifehut Smart Quote™',
    date: '2026-08-09',
    source: 'August Construction Reel',
    status: 'Converted',
    estimatedValue: 999
  },
  {
    id: 'lead-104',
    leadCode: 'LD-9390',
    customerName: 'Harish N.',
    emailMasked: 'h***h@harishdecor.com',
    productId: 'prod-studio',
    productName: 'Lifehut Studio™',
    date: '2026-08-06',
    source: 'YouTube Review',
    status: 'Contacted',
    estimatedValue: 2499
  },
  {
    id: 'lead-105',
    leadCode: 'LD-9382',
    customerName: 'Sujata K.',
    emailMasked: 's***a@catering.in',
    productId: 'prod-template-pack',
    productName: 'Business Website Templates',
    date: '2026-08-04',
    source: 'WhatsApp Broadcast',
    status: 'Lost',
    estimatedValue: 799
  }
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp-01',
    name: 'Construction Smart Quote Promotion',
    productId: 'prod-smart-quote',
    productName: 'Lifehut Smart Quote™',
    source: 'Instagram',
    medium: 'Reels / Short Video',
    targetAudience: 'Contractors, Interior Designers, Builders',
    startDate: '2026-08-01',
    clicks: 1420,
    leads: 38,
    sales: 11,
    revenue: 10989,
    commission: 2197.80,
    conversionRate: 2.68,
    status: 'Active'
  },
  {
    id: 'cmp-02',
    name: 'LinkedIn Automation Growth Post',
    productId: 'prod-automate',
    productName: 'Lifehut Automate™',
    source: 'LinkedIn',
    medium: 'Organic Post & Article',
    targetAudience: 'Agency Owners & Freelance Consultants',
    startDate: '2026-07-15',
    clicks: 890,
    leads: 24,
    sales: 6,
    revenue: 11994,
    commission: 2398.80,
    conversionRate: 2.50,
    status: 'Active'
  },
  {
    id: 'cmp-03',
    name: 'WhatsApp Business Broadcast Pack',
    productId: 'prod-template-pack',
    productName: 'Business Website Templates',
    source: 'WhatsApp',
    medium: 'Direct Broadcast',
    targetAudience: 'Local Shop Owners & Service Pros',
    startDate: '2026-07-01',
    clicks: 650,
    leads: 18,
    sales: 8,
    revenue: 6392,
    commission: 1917.60,
    conversionRate: 4.44,
    status: 'Active'
  }
];

export const INITIAL_PAYOUTS: PayoutRecord[] = [];

export const INITIAL_REFERRAL_LINKS: ReferralLink[] = [];

export const INITIAL_COUPONS: CouponCode[] = [];

export const INITIAL_MARKETING_ASSETS: MarketingAsset[] = [
  {
    id: 'ast-01',
    title: 'Instant Quotation Reel Script & Caption',
    category: 'Social Media',
    productIds: ['prod-smart-quote'],
    productName: 'Lifehut Smart Quote™',
    platform: 'Instagram',
    language: 'Hinglish',
    content: `🚨 Stop losing leads because you took 2 days to send a quote!

If you are a contractor, interior designer, or service provider, clients want INSTANT pricing.

With Lifehut Smart Quote™, your website gives clients an automated, exact estimate in 30 seconds and alerts you on WhatsApp immediately! 🚀

Try it today on your site! Link in bio.

#SmallBusinessIndia #ContractorLife #BusinessAutomation #LeadGeneration #LifehutSolutions`,
    hashtags: ['#BusinessAutomation', '#LeadGen', '#SmartQuote', '#LifehutSolutions'],
    downloadsCount: 342,
    copiesCount: 810
  },
  {
    id: 'ast-02',
    title: 'High-Converting WhatsApp Broadcast Template',
    category: 'WhatsApp',
    productIds: ['prod-smart-quote', 'prod-workspace'],
    productName: 'Lifehut Smart Quote™',
    platform: 'WhatsApp',
    language: 'English',
    content: `Hi [Name]! 👋

Quick question: How many hours per week do you spend manually preparing price quotes for your clients?

Lifehut Smart Quote™ allows your clients to get instant estimates directly on your website while automatically sending you their contact details.

Plus, get an exclusive 10% discount using my partner code *RAHUL10*.

Check out the live demo here: {{REFERRAL_LINK}}

Let me know if you need help setting it up!`,
    downloadsCount: 520,
    copiesCount: 1240
  },
  {
    id: 'ast-03',
    title: 'LinkedIn B2B Case Study Post',
    category: 'Social Media',
    productIds: ['prod-automate'],
    productName: 'Lifehut Automate™',
    platform: 'LinkedIn',
    language: 'English',
    content: `How an interior design firm increased website conversions by 310% without ad spending:

Most service websites have a passive "Contact Us" form that collects dust. When leads fill it out, they expect an immediate response.

By replacing standard contact forms with Lifehut Automate™ + WhatsApp webhook auto-responders:
1. Every lead receives a personal WhatsApp greeting in under 5 seconds.
2. The lead details are auto-logged into Google Sheets.
3. Conversion rate doubled in 14 days.

Technology doesn't have to be expensive or complicated.

Explore practical automation here: {{REFERRAL_LINK}}`,
    hashtags: ['#SaaS', '#B2BGrowth', '#CustomerExperience', '#Automation'],
    downloadsCount: 180,
    copiesCount: 430
  },
  {
    id: 'ast-04',
    title: 'Email Newsletter Template for Agency Clients',
    category: 'Email',
    productIds: ['prod-template-pack'],
    productName: 'Business Website Templates',
    platform: 'Email',
    language: 'English',
    content: `Subject: Upgrade your business website in under 2 hours (no coding required)

Hi {{FIRST_NAME}},

If your current website isn't bringing in consistent client inquiries, it might be time for a clean, modern refresh.

Lifehut Solutions™ released a brand new pack of 100% responsive, high-converting business site templates tailored specifically for service providers.

Why business owners love Lifehut Templates:
- Pre-built with lead capture forms
- Fast loading speed on mobile devices
- Affordable one-time price (₹799)

Take a look at the live template previews here:
{{REFERRAL_LINK}}

Best regards,
Rahul Kumar
Partner, Lifehut Solutions™`,
    downloadsCount: 290,
    copiesCount: 670
  }
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    partnerCode: 'LH8091',
    partnerName: 'Vikram Mehta',
    salesCount: 48,
    grossRevenue: 68400,
    commissionEarned: 14200,
    tier: 'Elite',
    badge: '🏆 Top Performer'
  },
  {
    rank: 2,
    partnerCode: 'LH7240',
    partnerName: 'Siddharth Rao',
    salesCount: 39,
    grossRevenue: 54200,
    commissionEarned: 11100,
    tier: 'Elite'
  },
  {
    rank: 3,
    partnerCode: 'LH1025',
    partnerName: 'Rahul Kumar (You)',
    salesCount: 31,
    grossRevenue: 48500,
    commissionEarned: 7275,
    tier: 'Growth',
    badge: '⚡ Fast Riser',
    isCurrentUser: true
  },
  {
    rank: 4,
    partnerCode: 'LH6110',
    partnerName: 'Ananya Sharma',
    salesCount: 28,
    grossRevenue: 41000,
    commissionEarned: 6800,
    tier: 'Pro'
  },
  {
    rank: 5,
    partnerCode: 'LH5012',
    partnerName: 'Karan Malhotra',
    salesCount: 22,
    grossRevenue: 32500,
    commissionEarned: 5400,
    tier: 'Pro'
  },
  {
    rank: 6,
    partnerCode: 'LH4902',
    partnerName: 'Neha Verma',
    salesCount: 19,
    grossRevenue: 27100,
    commissionEarned: 4300,
    tier: 'Growth'
  }
];

export const INITIAL_NOTIFICATIONS: PartnerNotification[] = [
  {
    id: 'notif-01',
    title: 'Welcome to Lifehut Partner Program',
    message: 'Explore our product catalog and generate your personalized referral links to start earning commissions.',
    type: 'system',
    date: 'Just now',
    isRead: false,
    linkView: 'products'
  }
];

// Interactive graph data points for 30D / 7D / 3M views
export const GRAPH_DATA_30D = [
  { date: 'Jul 12', revenue: 1200, sales: 1, clicks: 120, commission: 240 },
  { date: 'Jul 15', revenue: 2499, sales: 1, clicks: 180, commission: 624 },
  { date: 'Jul 18', revenue: 999, sales: 1, clicks: 210, commission: 199 },
  { date: 'Jul 21', revenue: 3998, sales: 2, clicks: 310, commission: 798 },
  { date: 'Jul 24', revenue: 1999, sales: 1, clicks: 260, commission: 399 },
  { date: 'Jul 28', revenue: 2298, sales: 2, clicks: 420, commission: 439 },
  { date: 'Aug 01', revenue: 4999, sales: 1, clicks: 510, commission: 749 },
  { date: 'Aug 05', revenue: 1499, sales: 1, clicks: 390, commission: 299 },
  { date: 'Aug 08', revenue: 999, sales: 1, clicks: 480, commission: 199 },
  { date: 'Aug 09', revenue: 2499, sales: 1, clicks: 610, commission: 624 },
  { date: 'Aug 10', revenue: 999, sales: 1, clicks: 580, commission: 199 },
  { date: 'Aug 11', revenue: 1998, sales: 2, clicks: 640, commission: 399 },
];

export const INITIAL_WIDGETS = [
  {
    id: 'w-payout-counter',
    title: 'Automated Weekly Payouts',
    type: 'stats' as const,
    badge: 'Auto Active',
    content: 'Every Monday @ 10:00 AM IST. Balances above ₹1,000 auto-transfer to your bank/UPI.',
    isEnabled: true,
    order: 1
  },
  {
    id: 'w-promo-banner',
    title: 'August Growth Blitz 🔥',
    type: 'banner' as const,
    badge: '25% Comm Pool',
    content: 'Promote Lifehut CRM Enterprise™ this month. Earn ₹3,749 per sale + ₹5,000 bonus on 10 sales!',
    actionText: 'Get Referral Link',
    actionUrl: 'my-links',
    isEnabled: true,
    order: 2
  },
  {
    id: 'w-announcement',
    title: 'New WhatsApp Automation Kit',
    type: 'announcement' as const,
    badge: 'Marketing',
    content: 'Pre-made WhatsApp broadcast scripts and high-converting image templates now available in Marketing Kit.',
    actionText: 'Open Marketing Kit',
    actionUrl: 'marketing-kit',
    isEnabled: true,
    order: 3
  },
  {
    id: 'w-quick-links',
    title: 'Partner Resources & Support',
    type: 'quick-links' as const,
    links: [
      { label: '💬 WhatsApp Partner Manager', url: 'https://wa.me/919876543210', isExternal: true },
      { label: '📚 Partner Onboarding Guide', url: 'resources', isExternal: false },
      { label: '📥 Download Product Catalog PDF', url: 'marketing-kit', isExternal: false }
    ],
    isEnabled: true,
    order: 4
  },
  {
    id: 'w-custom-html-gadget',
    title: 'Custom HTML / Video Gadget',
    type: 'custom-html' as const,
    badge: 'Blogger HTML',
    htmlContent: `<div style="background: linear-gradient(135deg, #1e1b4b, #312e81); padding: 12px; border-radius: 8px; color: #ffffff; text-align: center;">
  <div style="font-weight: 800; font-size: 12px; margin-bottom: 6px; color: #f59e0b;">🎥 Lifehut Studio™ Walkthrough</div>
  <div style="font-size: 11px; color: #e0e7ff; margin-bottom: 8px;">Watch product demo & share with potential clients</div>
  <iframe width="100%" height="150" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Product Showcase" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="border-radius: 6px; margin-bottom: 6px; width: 100%;"></iframe>
  <div style="font-size: 10px; color: #cbd5e1; margin-top: 4px;">Custom HTML gadget — paste your own embed code, banners or product videos!</div>
</div>`,
    isEnabled: true,
    order: 5
  }
];
