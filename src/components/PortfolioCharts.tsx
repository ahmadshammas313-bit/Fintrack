/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { Transaction } from '../types';
import { PieChart as PieIcon, BarChart2, Inbox } from 'lucide-react';

interface PortfolioChartsProps {
  transactions: Transaction[];
}

const CATEGORY_COLORS: Record<string, string> = {
  Food: '#f43f5e', // rose-500
  Rent: '#3b82f6', // blue-500
  Investments: '#a855f7', // purple-500
  Utilities: '#f59e0b', // amber-500
  Shopping: '#10b981', // emerald-500
  Travel: '#ec4899', // pink-500
  Entertainment: '#6366f1', // indigo-500
  Healthcare: '#14b8a6', // teal-500
  Others: '#64748b', // slate-500
  Salary: '#10b981', // emerald-500 (mainly income)
  Freelance: '#14b8a6', // teal-500 (mainly income)
  'Freelance Projects': '#06b6d4', // cyan-500
  Refunds: '#0ea5e9', // sky-500
  Gifts: '#f472b6', // pink-400
};

const DEFAULT_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#a855f7', '#64748b'];

export default function PortfolioCharts({ transactions }: PortfolioChartsProps) {
  // 1. Process Expenses by Category
  const expenseData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const grouped: Record<string, number> = {};

    expenses.forEach((t) => {
      grouped[t.category] = (grouped[t.category] || 0) + t.amount;
    });

    return Object.entries(grouped).map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || DEFAULT_COLORS[Math.abs(name.charCodeAt(0)) % DEFAULT_COLORS.length],
    })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  // 2. Process Monthly or Daily Trend for Income vs Expense
  const trendData = useMemo(() => {
    if (transactions.length === 0) return [];

    // Check if we need to group by Day (if all data is in same month) or Month
    const dates = transactions.map((t) => new Date(t.date));
    const uniqueMonths = new Set(dates.map((d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`));

    // If transactions span across multiple months, group by Month
    if (uniqueMonths.size > 1 || transactions.length >= 15) {
      const grouped: Record<string, { month: string; income: number; expense: number; timestamp: number }> = {};
      
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      transactions.forEach((t) => {
        const d = new Date(t.date);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        const label = `${monthNames[d.getMonth()]} ${d.getFullYear().toString().slice(-2)}`;

        if (!grouped[key]) {
          grouped[key] = {
            month: label,
            income: 0,
            expense: 0,
            timestamp: new Date(d.getFullYear(), d.getMonth(), 1).getTime(),
          };
        }

        if (t.type === 'income') {
          grouped[key].income += t.amount;
        } else {
          grouped[key].expense += t.amount;
        }
      });

      return Object.values(grouped)
        .sort((a, b) => a.timestamp - b.timestamp)
        .map(({ month, income, expense }) => ({
          period: month,
          Income: Number(income.toFixed(2)),
          Expense: Number(expense.toFixed(2)),
        }));
    } else {
      // Group by daily dates chronologically (last 7 recorded transaction dates)
      const grouped: Record<string, { date: string; income: number; expense: number; timestamp: number }> = {};

      transactions.forEach((t) => {
        const key = t.date; // YYYY-MM-DD
        const d = new Date(t.date);
        const dayLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

        if (!grouped[key]) {
          grouped[key] = {
            date: dayLabel,
            income: 0,
            expense: 0,
            timestamp: d.getTime(),
          };
        }

        if (t.type === 'income') {
          grouped[key].income += t.amount;
        } else {
          grouped[key].expense += t.amount;
        }
      });

      return Object.values(grouped)
        .sort((a, b) => a.timestamp - b.timestamp)
        .slice(-8) // Take last 8 active days
        .map(({ date, income, expense }) => ({
          period: date,
          Income: Number(income.toFixed(2)),
          Expense: Number(expense.toFixed(2)),
        }));
    }
  }, [transactions]);

  // Formatter for currency in charts
  const formatYAxis = (value: number) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}k`;
    return `$${value}`;
  };

  const customTooltipFormatter = (value: number) => {
    return [`$${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`];
  };

  return (
    <div id="portfolio-charts-container" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* 2. Expense Breakdown (Pie/Donut Chart) */}
      <div id="chart-card-expense-pie" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700/50 dark:bg-slate-800">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="rounded-lg bg-pink-50 p-2 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400">
            <PieIcon className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              Expense Breakdown
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visual breakdown of outgoing costs
            </p>
          </div>
        </div>

        {expenseData.length === 0 ? (
          <div id="no-expense-chart-placeholder" className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
            <Inbox className="h-10 w-10 stroke-1 mb-2" />
            <p className="text-sm">No expenses to display chart.</p>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={customTooltipFormatter}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-xs text-slate-600 dark:text-slate-350">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* 3. Income vs Expense Trend (Bar Chart) */}
      <div id="chart-card-trend-bar" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700/50 dark:bg-slate-800">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            <BarChart2 className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              Monthly Cashflow Trends
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Income compared against expenses
            </p>
          </div>
        </div>

        {trendData.length === 0 ? (
          <div id="no-trend-chart-placeholder" className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
            <Inbox className="h-10 w-10 stroke-1 mb-2" />
            <p className="text-sm">No transaction history to plot trend.</p>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} className="dark:stroke-slate-700/60" />
                <XAxis
                  dataKey="period"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={formatYAxis}
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                />
                <Tooltip
                  formatter={customTooltipFormatter}
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span className="text-xs text-slate-600 dark:text-slate-350">{value}</span>}
                />
                <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
                <Bar dataKey="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
