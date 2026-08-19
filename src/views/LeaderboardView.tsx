import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { INITIAL_LEADERBOARD } from '../data/initialData';
import { StatusBadge } from '../components/common/StatusBadge';
import { Trophy, Award, Sparkles, ShieldCheck } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const { profile } = usePartner();
  const [timeframe, setTimeframe] = useState<'This Month' | 'Quarter' | 'All Time'>('This Month');

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
              Partner Performance Leaderboard
            </h1>
            <span className="rounded-md bg-amber-100 border border-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-800">
              Top Performers
            </span>
          </div>
          <p className="mt-0.5 text-xs text-gray-500">
            Recognizing top Lifehut partners driving practical business solution adoption across South Asia.
          </p>
        </div>

        {/* Timeframe Filter */}
        <div className="flex rounded-md border border-gray-200 bg-gray-50 p-0.5 text-xs font-semibold shrink-0">
          {(['This Month', 'Quarter', 'All Time'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`rounded-md px-2.5 py-1 text-xs transition-all ${
                timeframe === tf ? 'bg-gray-900 text-white shadow-2xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Podium Top 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {INITIAL_LEADERBOARD.slice(0, 3).map((item) => (
          <div
            key={item.rank}
            className={`relative flex flex-col justify-between rounded-md border p-4 transition-all ${
              item.isCurrentUser
                ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-500/20 shadow-2xs'
                : 'border-gray-200 bg-white shadow-2xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-md font-bold text-xs ${
                    item.rank === 1
                      ? 'bg-amber-400 text-amber-950'
                      : item.rank === 2
                      ? 'bg-gray-300 text-gray-900'
                      : 'bg-amber-700 text-white'
                  }`}
                >
                  #{item.rank}
                </span>

                <StatusBadge status={item.tier} />
              </div>

              <div className="mt-3">
                <h3 className="font-bold text-gray-900 text-sm">{item.partnerName}</h3>
                <span className="text-[11px] text-gray-400 font-mono">Code: {item.partnerCode}</span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-2.5 text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">Sales Count</span>
                  <span className="font-bold text-gray-900 text-xs">{item.salesCount}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase font-bold">profit</span>
                  <span className="font-bold text-emerald-600 text-xs">₹{item.profitEarned.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {item.badge && (
              <div className="mt-3 rounded-md bg-gray-100 border border-gray-200 p-1.5 text-center text-[11px] font-semibold text-gray-700">
                {item.badge}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Full Leaderboard Table */}
      <div className="overflow-hidden rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="border-b border-gray-100 pb-2.5">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Full Partner Rankings</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50 border-b border-gray-200 text-[10px] font-bold uppercase tracking-wider text-gray-500">
              <tr>
                <th className="py-2.5 px-3">Rank</th>
                <th className="py-2.5 px-3">Partner</th>
                <th className="py-2.5 px-3">Sales Delivered</th>
                <th className="py-2.5 px-3">Gross Revenue</th>
                <th className="py-2.5 px-3">profit Earned</th>
                <th className="py-2.5 px-3">Partner Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 font-medium">
              {INITIAL_LEADERBOARD.map((item) => (
                <tr
                  key={item.rank}
                  className={item.isCurrentUser ? 'bg-blue-50/60 font-bold' : 'hover:bg-gray-50'}
                >
                  <td className="py-2.5 px-3 font-bold text-gray-900">#{item.rank}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-gray-900">{item.partnerName}</span>
                      {item.isCurrentUser && (
                        <span className="rounded-md bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                          You
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-gray-900">{item.salesCount}</td>
                  <td className="py-2.5 px-3 font-bold text-gray-900">₹{item.grossRevenue.toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-600">₹{item.profitEarned.toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={item.tier} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
