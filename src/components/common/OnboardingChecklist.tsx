import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import { CheckCircle2, Circle, ArrowRight, Sparkles } from 'lucide-react';

export const OnboardingChecklist: React.FC = () => {
  const { onboarding, navigateTo, openReferralModalForProduct } = usePartner();

  const steps = [
    {
      key: 'profileCompleted' as const,
      label: 'Complete your partner profile',
      action: () => navigateTo('profile'),
      done: onboarding.profileCompleted,
    },
    {
      key: 'productExplored' as const,
      label: 'Explore Lifehut products to recommend',
      action: () => navigateTo('products'),
      done: onboarding.productExplored,
    },
    {
      key: 'linkGenerated' as const,
      label: 'Generate your first referral link',
      action: () => openReferralModalForProduct('prod-smart-quote'),
      done: onboarding.linkGenerated,
    },
    {
      key: 'firstReferralMade' as const,
      label: 'Share link & record your first referral sale',
      action: () => navigateTo('products'),
      done: onboarding.firstReferralMade,
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;
  const progressPercent = Math.round((completedCount / steps.length) * 100);

  if (progressPercent === 100) return null; // Fully completed onboarding hides banner cleanly

  return (
    <div className="relative overflow-hidden rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#2563EB] text-white">
              <Sparkles className="h-3 w-3" />
            </span>
            <h3 className="text-xs font-bold text-gray-900">Partner Onboarding Checklist</h3>
            <span className="rounded-md bg-blue-50 border border-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
              {progressPercent}% Complete
            </span>
          </div>
          <p className="text-[11px] text-gray-500">
            Complete these 4 steps to maximize your Lifehut referral earnings.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-44 space-y-1">
          <div className="flex justify-between text-[10px] font-semibold text-gray-500">
            <span>Progress</span>
            <span>{completedCount} of 4 steps</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full bg-[#2563EB] transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {steps.map((step, idx) => (
          <div
            key={idx}
            onClick={step.action}
            className={`flex items-center justify-between p-2.5 rounded-md border text-xs cursor-pointer transition-all ${
              step.done
                ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
                : 'border-gray-200 bg-gray-50/50 hover:border-blue-300 hover:bg-white text-gray-700'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0 pr-1">
              {step.done ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              ) : (
                <Circle className="h-4 w-4 text-gray-300 shrink-0" />
              )}
              <span className={`truncate ${step.done ? 'line-through text-gray-400 font-normal' : 'font-semibold'}`}>
                {step.label}
              </span>
            </div>
            {!step.done && <ArrowRight className="h-3.5 w-3.5 text-blue-600 shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
};
