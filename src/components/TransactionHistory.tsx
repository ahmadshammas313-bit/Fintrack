/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Home,
  TrendingUp,
  Zap,
  ShoppingBag,
  Plane,
  Clapperboard,
  HeartPulse,
  HelpCircle,
  Trash2,
  Search,
  Gift,
  RotateCcw,
  Utensils,
  Laptop,
} from 'lucide-react';
import { Transaction } from '../types';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

// Icon helper corresponding to each category
const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Salary':
      return <Briefcase className="h-4 w-4 text-emerald-500" />;
    case 'Freelance':
    case 'Freelance Projects':
      return <Laptop className="h-4 w-4 text-teal-500" />;
    case 'Food':
      return <Utensils className="h-4 w-4 text-rose-500" />;
    case 'Rent':
      return <Home className="h-4 w-4 text-blue-500" />;
    case 'Investments':
      return <TrendingUp className="h-4 w-4 text-purple-500" />;
    case 'Utilities':
      return <Zap className="h-4 w-4 text-amber-500" />;
    case 'Shopping':
      return <ShoppingBag className="h-4 w-4 text-emerald-500" />;
    case 'Travel':
      return <Plane className="h-4 w-4 text-pink-500" />;
    case 'Entertainment':
      return <Clapperboard className="h-4 w-4 text-indigo-500" />;
    case 'Healthcare':
      return <HeartPulse className="h-4 w-4 text-teal-500" />;
    case 'Refunds':
      return <RotateCcw className="h-4 w-4 text-sky-500" />;
    case 'Gifts':
      return <Gift className="h-4 w-4 text-pink-400" />;
    default:
      return <HelpCircle className="h-4 w-4 text-slate-500" />;
  }
};

// Background class for icon container
const getCategoryIconBg = (category: string) => {
  switch (category) {
    case 'Salary':
      return 'bg-emerald-50 dark:bg-emerald-950/40';
    case 'Freelance':
    case 'Freelance Projects':
      return 'bg-teal-50 dark:bg-teal-950/40';
    case 'Food':
      return 'bg-rose-50 dark:bg-rose-950/40';
    case 'Rent':
      return 'bg-blue-50 dark:bg-blue-950/40';
    case 'Investments':
      return 'bg-purple-50 dark:bg-purple-950/40';
    case 'Utilities':
      return 'bg-amber-50 dark:bg-amber-950/40';
    case 'Shopping':
      return 'bg-emerald-50 dark:bg-emerald-950/40';
    case 'Travel':
      return 'bg-pink-50 dark:bg-pink-950/40';
    case 'Entertainment':
      return 'bg-indigo-50 dark:bg-indigo-950/40';
    case 'Healthcare':
      return 'bg-teal-50 dark:bg-teal-950/40';
    case 'Refunds':
      return 'bg-sky-50 dark:bg-sky-950/40';
    case 'Gifts':
      return 'bg-pink-50/75 dark:bg-pink-950/30';
    default:
      return 'bg-slate-50 dark:bg-slate-800';
  }
};

export default function TransactionHistory({ transactions, onDelete }: TransactionHistoryProps) {
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Currency helper
  const formatAmount = (amount: number, type: 'income' | 'expense') => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return type === 'income' ? `+${formatted}` : `-${formatted}`;
  };

  // Human friendly date helper
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC', // Ensure no timezone shifting happens for raw date entries
    });
  };

  // Filter & Search processing
  const filteredTransactions = useMemo(() => {
    // Sort transactions by date descending, and fall back to local stack order for secondary sorting
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .filter((t) => {
        const matchesType =
          filterType === 'all' ? true : t.type === filterType;
        const matchesSearch =
          t.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
      });
  }, [transactions, filterType, searchQuery]);

  return (
    <div id="transaction-history-card" className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700/50 dark:bg-slate-800 overflow-hidden">
      {/* Header controls */}
      <div className="border-b border-slate-100 p-6 dark:border-slate-700/70 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100">
              Recent Transactions
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Detailed ledger of all financial activities
            </p>
          </div>

          {/* Type filters */}
          <div id="filter-tabs" className="flex rounded-lg bg-slate-100 p-0.5 dark:bg-slate-900 self-start sm:self-auto">
            {(['all', 'income', 'expense'] as const).map((type) => (
              <button
                key={type}
                id={`btn-filter-${type}`}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all capitalize ${
                  filterType === type
                    ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-750 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Search input */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            id="input-search-history"
            placeholder="Search by category, description or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="block w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-700 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-150 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:placeholder-slate-600"
          />
        </div>
      </div>

      {/* Transaction list ledger */}
      <div id="scrollable-ledger-box" className="p-6">
        <div className="max-h-[350px] overflow-y-auto pr-1">
          {filteredTransactions.length === 0 ? (
            <div id="empty-history-placeholder" className="py-12 text-center text-slate-400 dark:text-slate-500">
              <p className="text-sm">No transaction records match current filter.</p>
            </div>
          ) : (
            <div className="space-y-1 divide-y divide-slate-100 dark:divide-slate-700/50">
              <AnimatePresence initial={false}>
                {filteredTransactions.map((t) => (
                  <motion.div
                    key={t.id}
                    id={`transaction-row-${t.id}`}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="group flex items-center justify-between gap-4 py-3.5 px-2 transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-700/30"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Icon */}
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getCategoryIconBg(t.category)}`}>
                        {getCategoryIcon(t.category)}
                      </div>

                      {/* Info lines */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-slate-850 dark:text-slate-100 truncate">
                            {t.category}
                          </span>
                          <span className="text-[10px] bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 rounded text-slate-400 uppercase tracking-wider font-medium">
                            {t.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          <span>{formatDate(t.date)}</span>
                          {t.notes && (
                            <>
                              <span className="text-slate-300 dark:text-slate-700">•</span>
                              <span className="truncate italic max-w-[150px] sm:max-w-xs">{t.notes}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Numeric and actions */}
                    <div className="flex items-center gap-4">
                      <span className={`font-mono font-bold text-sm text-right ${
                        t.type === 'income' ? 'text-emerald-500 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'
                      }`}>
                        {formatAmount(t.amount, t.type)}
                      </span>

                      {/* Delete Button */}
                      <button
                        id={`btn-delete-${t.id}`}
                        onClick={() => onDelete(t.id)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:text-slate-500 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 opacity-100 sm:opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete transaction"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
