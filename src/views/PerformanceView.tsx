import React, { useState } from 'react';
import { usePartner } from '../context/PartnerContext';
import { MetricCard } from '../components/common/MetricCard';
import { GRAPH_DATA_30D } from '../data/initialData';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { BarChart3, TrendingUp, Users, Target, MousePointer, Percent } from 'lucide-react';

export const PerformanceView: React.FC = () => {
  const { dateRange } = usePartner();

  return (
    <div className="space-y-4 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-md border border-gray-200 bg-white p-4 shadow-2xs">
        <div>
          <h1 className="text-lg font-bold text-gray-900 tracking-tight sm:text-xl">
            Performance Analytics
          </h1>
          <p className="mt-0.5 text-xs text-gray-500">
            Deep dive into traffic conversion, click-through rates, and campaign efficiency.
          </p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard
          title="Total Referral Clicks"
          value="12,450"
          change="+14.2%"
          isPositive={true}
          subtext="Unique traffic visitors"
          icon={<MousePointer className="h-4 w-4" />}
        />

        <MetricCard
          title="Conversion Rate"
          value="3.37%"
          change="+0.8%"
          isPositive={true}
          subtext="Clicks to paid sales"
          icon={<Percent className="h-4 w-4" />}
          highlight={true}
        />

        <MetricCard
          title="Top Campaign"
          value="Instagram Reel"
          subtext="11 Sales • ₹2,197 profit"
          icon={<Target className="h-4 w-4" />}
        />

        <MetricCard
          title="Top Traffic Source"
          value="Social Video"
          subtext="48.5% of total sales"
          icon={<BarChart3 className="h-4 w-4" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recharts Area: Clicks vs Conversions */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
          <div className="border-b border-gray-100 pb-2.5">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Traffic Clicks vs Sales Over Time</h2>
            <p className="text-[11px] text-gray-500">Correlation between link clicks and completed purchases</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GRAPH_DATA_30D} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '6px',
                    color: '#ffffff',
                    fontSize: '11px',
                  }}
                />
                <Area type="monotone" dataKey="clicks" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} />
                <Area type="monotone" dataKey="sales" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recharts Bar: Traffic Source Breakdown */}
        <div className="rounded-md border border-gray-200 bg-white p-4 shadow-2xs space-y-3">
          <div className="border-b border-gray-100 pb-2.5">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Revenue Contribution by Traffic Source</h2>
            <p className="text-[11px] text-gray-500">Gross revenue generated per promotion channel</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { source: 'Instagram', revenue: 18500 },
                  { source: 'LinkedIn', revenue: 14200 },
                  { source: 'WhatsApp', revenue: 9800 },
                  { source: 'YouTube', revenue: 6000 },
                ]}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="source" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#111827',
                    borderColor: '#374151',
                    borderRadius: '6px',
                    color: '#ffffff',
                    fontSize: '11px',
                  }}
                  formatter={(val: any) => [`₹${val}`, 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
