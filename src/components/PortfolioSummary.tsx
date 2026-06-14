/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Wallet, IndianRupee } from 'lucide-react';

interface PortfolioSummaryProps {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
}

export default function PortfolioSummary({ totalIncome, totalExpenses, netBalance }: PortfolioSummaryProps) {
  // Format as Currency helper
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div id="portfolio-summary-cards" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Net Balance Card */}
      <motion.div
        id="card-net-balance"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 to-white p-5 shadow-sm glow-accent-indigo dark:border-indigo-500/30 dark:bg-indigo-600/10 dark:from-indigo-600/10 dark:to-indigo-500/5"
      >
        <div className="absolute top-0 right-0 -mr-6 -mt-6 h-24 w-24 rounded-full bg-indigo-500/10 blur-xl pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
            <Wallet className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-indigo-300">
              Net Portfolio Balance
            </p>
            <h3 className={`font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-0.5 ${
              netBalance >= 0 ? 'text-slate-800 dark:text-white' : 'text-rose-600 dark:text-rose-400'
            }`}>
              {formatCurrency(netBalance)}
            </h3>
          </div>
        </div>
      </motion.div>

      {/* Total Income Card */}
      <motion.div
        id="card-total-income"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/50 to-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:from-slate-850 dark:to-slate-800"
      >
        <div className="absolute top-0 right-0 -mr-6 -mt-6 h-24 w-24 rounded-full bg-emerald-500/5 blur-xl pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600 dark:bg-emerald-450/10 dark:text-emerald-400">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              Total Income
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-0.5 text-emerald-600 dark:text-emerald-450">
              {formatCurrency(totalIncome)}
            </h3>
          </div>
        </div>
      </motion.div>

      {/* Total Expenses Card */}
      <motion.div
        id="card-total-expenses"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="relative overflow-hidden rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50/50 to-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:from-slate-850 dark:to-slate-800"
      >
        <div className="absolute top-0 right-0 -mr-6 -mt-6 h-24 w-24 rounded-full bg-rose-500/5 blur-xl pointer-events-none" />
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-rose-100 p-3 text-rose-600 dark:bg-rose-450/10 dark:text-rose-400">
            <TrendingDown className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
              Total Expenses
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight mt-0.5 text-rose-600 dark:text-rose-450">
              {formatCurrency(totalExpenses)}
            </h3>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
