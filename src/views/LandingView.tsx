import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  TrendingUp,
  CreditCard,
  Users,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Building2,
  Share2,
  Award,
  BarChart3,
  Globe2,
  Check,
  Lock,
  Layers,
  ArrowUpRight,
  Megaphone
} from 'lucide-react';
import { usePartner } from '../context/PartnerContext';

interface LandingViewProps {
  onSelectAuthMode: (mode: 'login' | 'register') => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onSelectAuthMode }) => {
  const { products } = usePartner();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqItems = [
    {
      q: 'Is there any fee or cost to apply as a Lifehut Partner?',
      a: 'No, applying and joining the Lifehut Partner Program is 100% free with zero registration fees or hidden charges. You get instant access to tracking links, marketing materials, and your analytics portal.',
    },
    {
      q: 'How and when do I receive my commission payouts?',
      a: 'Payouts are processed weekly directly to your registered Indian Bank account (via IMPS/NEFT) or UPI ID. Every Monday, your approved commissions are disbursed automatically.',
    },
    {
      q: 'Is there a minimum payout threshold?',
      a: 'No! There is zero minimum threshold. Whether you earned ₹500 or ₹50,000 in a week, whatever you earn is paid out directly every single week.',
    },
    {
      q: 'How long do referral tracking cookies last?',
      a: 'We use a generous 60-day cookie window. If a customer clicks your partner link or uses your custom discount coupon code and purchases anytime within 60 days, you earn full commission.',
    },
    {
      q: 'Can I track my leads and earnings in real-time?',
      a: 'Yes! You get a dedicated Partner Dashboard featuring real-time click tracking, lead capture pipelines, approved commission breakdown, and automated payout receipts.',
    },
    {
      q: 'What marketing materials are provided to partners?',
      a: 'We provide an AI Social Asset Generator, high-converting WhatsApp message templates, email sequences, product banners, and customizable client pitch decks.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-purple-50/30 to-slate-50 text-slate-800 font-sans antialiased overflow-x-hidden selection:bg-purple-600 selection:text-white">
      {/* Subtle Pastel Background Mesh Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-[10%] left-[10%] w-[600px] h-[600px] rounded-full bg-purple-200/40 blur-[130px]" />
        <div className="absolute top-[30%] right-[-5%] w-[550px] h-[550px] rounded-full bg-indigo-200/40 blur-[140px]" />
        <div className="absolute bottom-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-blue-200/30 blur-[150px]" />
        {/* Subtle Light Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04]" 
          style={{
            backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      {/* Top Light Navigation Bar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/90 border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-600 p-0.5 shadow-md shadow-purple-900/10 flex items-center justify-center">
              <div className="h-full w-full bg-white rounded-[10px] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-purple-700" />
              </div>
            </div>
            <div>
              <span className="font-black text-base tracking-tight text-slate-900">
                Lifehut
              </span>
              <span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100 border border-purple-200 px-1.5 py-0.5 rounded">
                Partner
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <a href="#how-it-works" className="hover:text-purple-700 transition-colors">How It Works</a>
            <a href="#benefits" className="hover:text-purple-700 transition-colors">Partner Benefits</a>
            <a href="#products" className="hover:text-purple-700 transition-colors">Products & Commissions</a>
            <a href="#faq" className="hover:text-purple-700 transition-colors">FAQ</a>
          </nav>

          {/* Auth Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onSelectAuthMode('login')}
              className="text-xs font-bold text-slate-700 hover:text-purple-700 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
            >
              Partner Login
            </button>
            <button
              onClick={() => onSelectAuthMode('register')}
              className="text-xs font-extrabold text-white px-4 py-2 rounded-lg bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 hover:from-purple-800 hover:to-indigo-800 shadow-md shadow-purple-900/20 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>Apply as Partner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Light Hero Section */}
      <section className="relative z-10 pt-16 pb-20 md:pt-22 md:pb-26 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Highlight Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/90 border border-purple-200 text-purple-900 text-xs font-semibold mb-6 shadow-2xs">
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold text-purple-900">Weekly Payouts • 0 Minimum Threshold</span>
          <span className="text-purple-300">•</span>
          <span className="text-purple-800 font-extrabold">Earn up to 25% Commission</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-normal max-w-4xl mx-auto leading-[1.15]">
          Partner with Lifehut<br />
          <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-800 bg-clip-text text-transparent">
            Start Earning Today.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-5 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
          Recommend trusted digital tools to businesses and service providers in your network. Earn commissions when your referrals become customers. Enjoy automated weekly payouts directly to your bank or UPI.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-md mx-auto">
          <button
            onClick={() => onSelectAuthMode('register')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 text-white font-extrabold text-sm shadow-lg shadow-purple-900/25 hover:shadow-purple-900/40 hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center gap-2 group"
          >
            <span>Apply as Partner Now</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => onSelectAuthMode('login')}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm shadow-2xs transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Lock className="h-4 w-4 text-purple-700" />
            <span>Partner Login</span>
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex items-center justify-center gap-6 text-[11px] font-bold text-slate-600 flex-wrap">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>100% Free Application</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Weekly IMPS & UPI Payments</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>60-Day Cookie Window</span>
          </div>
        </div>

        {/* Hero Light Metric Cards */}
        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3.5 text-left">
          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-purple-300 transition-all">
            <div className="text-xs text-slate-500 font-bold">Total Paid Out</div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">₹2.45 Cr+</div>
            <div className="text-[10px] text-emerald-700 mt-1 font-extrabold flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> Disbursed to Partners
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-purple-300 transition-all">
            <div className="text-xs text-slate-500 font-bold">Active Partners</div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">1,240+</div>
            <div className="text-[10px] text-purple-700 mt-1 font-extrabold flex items-center gap-1">
              <Users className="h-3 w-3" /> Across India
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-purple-300 transition-all">
            <div className="text-xs text-slate-500 font-bold">Avg. Weekly Earning</div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">₹18,500</div>
            <div className="text-[10px] text-indigo-700 mt-1 font-extrabold flex items-center gap-1">
              <Zap className="h-3 w-3" /> Per Active Partner
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-purple-300 transition-all">
            <div className="text-xs text-slate-500 font-bold">Minimum Threshold</div>
            <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">₹0 (None)</div>
            <div className="text-[10px] text-slate-500 mt-1 font-semibold">
              Weekly Manual/Auto Payouts
            </div>
          </div>
        </div>
      </section>

      {/* How To Apply Light Section */}
      <section id="how-it-works" className="relative z-10 py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-1 rounded border border-purple-200">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              How to Apply & Start Earning
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Get onboarded in under 2 minutes and start monetizing your client relationships immediately.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 hover:border-purple-400 hover:bg-white transition-all space-y-3 relative group shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-black text-purple-700">01</span>
                <div className="h-9 w-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                  <Building2 className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-base">Submit Application</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Fill out the brief partner form with your name, company/website, and contact details. Approval is instant!
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 hover:border-purple-400 hover:bg-white transition-all space-y-3 relative group shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-black text-indigo-700">02</span>
                <div className="h-9 w-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Share2 className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-base">Get Custom Links & Coupons</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Generate custom tracked links or personalized client discount codes (e.g. YOURNAME-10OFF) in your portal.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 hover:border-purple-400 hover:bg-white transition-all space-y-3 relative group shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-black text-blue-700">03</span>
                <div className="h-9 w-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Megaphone className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-base">Promote Services</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Share Lifehut services with your client base, WhatsApp groups, or social media using our ready AI Marketing Kit.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 hover:border-purple-400 hover:bg-white transition-all space-y-3 relative group shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-black text-emerald-700">04</span>
                <div className="h-9 w-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CreditCard className="h-4 w-4" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-base">Get Weekly Payouts</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Receive weekly bank/UPI transfers for whatever you earned. Zero minimum threshold constraints!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Light Grid Section */}
      <section id="benefits" className="relative z-10 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded border border-indigo-200">
            Partner Advantages
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Built for Agencies, Consultants & Creators
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Everything you need to convert your business leads into reliable high-margin recurring income.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-purple-100 border border-purple-200 flex items-center justify-center text-purple-700">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Up to 25% High Commission</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Earn generous commission margins on every single order placed through your partner link or discount coupon code.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Zero Minimum Threshold</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              No need to wait until reaching ₹5,000 or ₹10,000. Whatever you earn in a week gets paid out straight away every Monday.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Real-Time Lead & Sale Analytics</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Track clicks, captured client leads, order statuses, and approved payouts with full transparency on your partner portal.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">AI Social Asset Generator</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Generate custom Instagram pitch reels, LinkedIn posts, and WhatsApp broadcast copy with your referral link pre-attached.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-700">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Custom Client Discount Coupons</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Incentivize your clients with custom discount codes (e.g. APEX-5OFF) that lock in tracking and guarantee your commission.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
            <div className="h-10 w-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Dedicated Partner Manager</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Get dedicated phone and WhatsApp support from your partner success manager to help close high-ticket client accounts.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products Showcase Light */}
      <section id="products" className="relative z-10 py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded border border-emerald-200">
                High-Margin Catalog
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Featured Partner Products
              </h2>
            </div>
            <button
              onClick={() => onSelectAuthMode('register')}
              className="text-xs font-bold text-purple-700 hover:text-purple-900 inline-flex items-center gap-1 bg-purple-50 border border-purple-200 px-3.5 py-2 rounded-lg cursor-pointer transition-colors"
            >
              <span>View Full Catalog</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(products || []).slice(0, 3).map((prod) => {
              const price = prod.price ?? 0;
              const commRate = prod.commissionRate ?? prod.adminCommissionPool ?? 15;
              const estCommission = prod.estimatedCommission ?? (price * commRate) / 100;
              const formattedPrice = prod.formattedPrice || `₹${price.toLocaleString('en-IN')}`;

              return (
                <div
                  key={prod.id}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-purple-400 hover:bg-white transition-all space-y-4 flex flex-col justify-between shadow-2xs"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-800 bg-purple-100 px-2 py-0.5 rounded border border-purple-200">
                        {prod.category || 'Software'}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-200">
                        Earn ₹{estCommission.toLocaleString('en-IN', { maximumFractionDigits: 2 })} / sale
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-base">{prod.name || 'Product'}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{prod.tagline || ''}</p>

                    <div className="pt-2 flex items-baseline justify-between border-t border-slate-200">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold block">Client Price</span>
                        <span className="text-base font-extrabold text-slate-900">{formattedPrice}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-500 font-bold block">Commission Rate</span>
                        <span className="text-sm font-extrabold text-emerald-700">{commRate}%</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectAuthMode('register')}
                    className="w-full py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs shadow-2xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Promote This</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Light Accordion Section */}
      <section id="faq" className="relative z-10 py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-700 bg-purple-100 px-2.5 py-1 rounded border border-purple-200">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Clear answers to help you get started with the Lifehut Partner Program.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white shadow-2xs overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 hover:text-purple-700 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-purple-600 shrink-0" />
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180 text-purple-700' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Light CTA Banner */}
      <section className="relative z-10 py-16 max-w-5xl mx-auto px-4 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 text-white shadow-xl shadow-purple-900/15 relative overflow-hidden">
          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Ready to Turn Your Client Network Into Recurring Revenue?
            </h2>
            <p className="text-xs sm:text-sm text-purple-100 max-w-xl mx-auto font-medium">
              Join over 1,200+ active partners earning weekly payouts with no minimum threshold.
            </p>
            <div className="pt-2 flex justify-center">
              <button
                onClick={() => onSelectAuthMode('register')}
                className="px-8 py-3.5 rounded-xl bg-white text-purple-900 font-black text-sm shadow-lg hover:bg-slate-50 hover:scale-[1.02] transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Apply as Partner Now</span>
                <ArrowRight className="h-4 w-4 text-purple-900" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded bg-purple-700 flex items-center justify-center font-bold text-white text-xs">
              LH
            </div>
            <span className="font-bold text-slate-800">Lifehut Solutions™ Partner Portal</span>
          </div>
          <div>© {new Date().getFullYear()} Lifehut Solutions. All rights reserved.</div>
          <div className="flex items-center gap-4 text-slate-600 font-medium">
            <a href="#faq" className="hover:text-purple-700 transition-colors">Privacy Policy</a>
            <a href="#faq" className="hover:text-purple-700 transition-colors">Terms of Service</a>
            <a href="#faq" className="hover:text-purple-700 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
