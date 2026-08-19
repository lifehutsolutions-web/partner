import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import {
  BookOpen,
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  FileText,
  ShieldCheck,
  Send,
  MessageSquare,
  CheckCircle2,
  X
} from 'lucide-react';

export const ResourcesView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMsg, setTicketMsg] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const faqs = [
    {
      q: 'How do I generate my unique partner referral link?',
      a: 'Navigate to Products -> select any product -> click "Get Referral Link". You can optionally add custom campaign names and traffic source parameters (e.g., Instagram, WhatsApp).',
    },
    {
      q: 'When do my earned profits become available for payout?',
      a: 'profits remain in "Pending" status during the product 14-day refund window. Once passed, the funds automatically move to "Available for Payout" status.',
    },
    {
      q: 'What is the minimum payout threshold and processing fee?',
      a: 'The minimum payout threshold is ₹1,000. All direct bank and UPI payouts are processed with zero fees.',
    },
    {
      q: 'How does attribution work if a client clicks multiple partner links?',
      a: 'Lifehut Solutions uses a last-click cookie model with a 60-day attribution window. The partner whose link was last clicked prior to checkout receives full profit.',
    },
    {
      q: 'Can I offer custom discount coupon codes to my clients?',
      a: 'Yes! Open the Coupon Generator modal from any product card. You can share personalized promo codes (e.g., RAHUL10) that give clients 10% OFF while securing your partner profit.',
    },
  ];

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketSubmitted(true);
    setTimeout(() => {
      setTicketSubmitted(false);
      setIsSupportModalOpen(false);
      setTicketSubject('');
      setTicketMsg('');
    }, 2000);
  };

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Partner Resources & Help Center
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Everything you need to understand profit rules, attribution logic, and promotion best practices.
          </p>
        </div>

        <button
          onClick={() => setIsSupportModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#2563EB] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs shrink-0"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>Contact Partner Support</span>
        </button>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 border border-blue-100 text-blue-600 font-bold text-xs">
            01
          </div>
          <h3 className="text-xs font-bold text-gray-900">Partner Guide & Playbook</h3>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Learn proven strategies for recommending Lifehut Smart Quote™ and Workspace to local business clients.
          </p>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50 border border-emerald-100 text-emerald-600 font-bold text-xs">
            02
          </div>
          <h3 className="text-xs font-bold text-gray-900">Attribution & Refund Policy</h3>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Detailed breakdown of 60-day cookie windows, last-click attribution rules, and 14-day refund hold periods.
          </p>
        </div>

        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-purple-50 border border-purple-100 text-purple-600 font-bold text-xs">
            03
          </div>
          <h3 className="text-xs font-bold text-gray-900">Brand & Compliance Guidelines</h3>
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Official Lifehut Solutions™ brand guidelines, logo usage assets, and prohibition of misleading income claims.
          </p>
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="border-b border-gray-100 pb-2.5">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-md border border-gray-200 bg-gray-50/50 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between p-3 text-left text-xs font-bold text-gray-900 hover:bg-gray-100/60"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                )}
              </button>

              {openFaq === idx && (
                <div className="border-t border-gray-200 bg-white p-3 text-xs text-gray-600 leading-relaxed animate-fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Support Ticket Modal */}
      {isSupportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs animate-fade-in">
          <div className="relative w-full max-w-md rounded-md border border-gray-200 bg-white p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
              <h3 className="font-bold text-gray-900 text-sm">Contact Lifehut Partner Support</h3>
              <button
                onClick={() => setIsSupportModalOpen(false)}
                className="rounded-md p-1 text-gray-400 hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {ticketSubmitted ? (
              <div className="py-6 text-center space-y-2">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-gray-900 text-sm">Support Ticket Sent!</h4>
                <p className="text-xs text-gray-500">
                  Our partner team will respond within 4 business hours to your registered email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendTicket} className="space-y-2.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. Question regarding Smart Quote attribution"
                    className="w-full rounded-md border border-gray-200 bg-gray-50 p-2 text-xs text-gray-900 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Message</label>
                  <textarea
                    rows={4}
                    required
                    value={ticketMsg}
                    onChange={(e) => setTicketMsg(e.target.value)}
                    placeholder="Describe your inquiry or technical question..."
                    className="w-full rounded-md border border-gray-200 bg-gray-50 p-2 text-xs text-gray-900 focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-md bg-[#2563EB] py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Submit Support Ticket</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
