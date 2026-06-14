/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Plus,
  Moon,
  Sun,
  RotateCcw,
  Trash2,
  Wallet,
  TrendingUp,
  LineChart,
} from 'lucide-react';
import { Transaction } from './types';
import TransactionModal from './components/TransactionModal';
import PortfolioSummary from './components/PortfolioSummary';
import PortfolioCharts from './components/PortfolioCharts';
import TransactionHistory from './components/TransactionHistory';

// Pre-seeded template data for beautiful initial preview
const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't-1',
    type: 'income',
    amount: 4500,
    category: 'Salary',
    date: '2026-06-01',
    notes: 'Primary monthly salary check',
  },
  {
    id: 't-2',
    type: 'expense',
    amount: 1250,
    category: 'Rent',
    date: '2026-06-02',
    notes: 'Apartment monthly rental payment',
  },
  {
    id: 't-3',
    type: 'income',
    amount: 850,
    category: 'Freelance',
    date: '2026-06-05',
    notes: 'UI/UX layout consulting milestone client',
  },
  {
    id: 't-4',
    type: 'expense',
    amount: 185.3,
    category: 'Food',
    date: '2026-06-08',
    notes: 'WholeFoods organic weekly groceries',
  },
  {
    id: 't-5',
    type: 'expense',
    amount: 110,
    category: 'Utilities',
    date: '2026-06-10',
    notes: 'Fiber internet & smart thermostat electric bills',
  },
  {
    id: 't-6',
    type: 'expense',
    amount: 500,
    category: 'Investments',
    date: '2026-06-11',
    notes: 'S&P 500 ETF direct stock buy',
  },
  {
    id: 't-7',
    type: 'expense',
    amount: 85.5,
    category: 'Entertainment',
    date: '2026-06-12',
    notes: 'Premium concert ticket seat booking',
  },
  {
    id: 't-8',
    type: 'expense',
    amount: 42.1,
    category: 'Shopping',
    date: '2026-06-13',
    notes: 'Office ergonomics seat cushion tool',
  },
];

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('accounting_portfolio_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load transactions, seeding default data', e);
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('accounting_tracker_dark_mode');
    return saved === null ? true : saved === 'true'; // Default to true (dark mode) for immediate Professional Polish aesthetic
  });

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('accounting_portfolio_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Handle HTML document body theme class styling
  useEffect(() => {
    localStorage.setItem('accounting_tracker_dark_mode', String(darkMode));
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Aggregate metrics
  const stats = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach((t) => {
      if (t.type === 'income') {
        totalIncome += t.amount;
      } else {
        totalExpenses += t.amount;
      }
    });

    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
    };
  }, [transactions]);

  // Core actions
  const handleSaveTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transactionWithId: Transaction = {
      ...newTx,
      id: `tx-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setTransactions((prev) => [transactionWithId, ...prev]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset the portfolio database back to demo template logs?')) {
      setTransactions(INITIAL_TRANSACTIONS);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('This will wipe out all transaction history logs. Are you sure?')) {
      setTransactions([]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-900 dark:text-slate-200 font-sans pb-24">
      {/* Navigation bar */}
      <header id="app-header" className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/80 backdrop-blur-md dark:border-slate-700/50 dark:bg-slate-800/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-150 dark:shadow-none">
              <LineChart className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display font-extrabold text-lg tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 bg-clip-text text-transparent dark:from-white dark:to-indigo-200">
                FinTrack Pro
              </span>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide dark:text-slate-400">
                Accounting & Portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Reset Seed Button */}
            <button
              id="btn-reset-demo"
              onClick={handleResetData}
              className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              title="Reset helper data template"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>

            {/* Clear ledger Button */}
            <button
              id="btn-clear-all"
              onClick={handleClearAll}
              className="hidden sm:flex items-center gap-1.5 rounded-lg border border-rose-100/60 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-950/40 dark:text-rose-450 dark:hover:bg-rose-950/20"
              title="Clear all operations logs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Wipe Data
            </button>

            {/* Theme Toggle */}
            <button
              id="btn-toggle-theme"
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 p-2 text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-250 cursor-pointer"
              title="Toggle view theme"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-radial from-indigo-50/10 via-transparent to-transparent">
          <div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-slate-900 dark:text-white">
              Financial Portfolio Hub
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              Track your revenue streams, categorize overhead costs, and monitor real-time investment growth with precision analytics.
            </p>
          </div>

          {/* Large Primary "+" Trigger */}
          <button
            id="btn-trigger-modal-header"
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-150 transition hover:bg-indigo-500 dark:shadow-none hover:translate-y-[-1px] cursor-pointer"
          >
            <Plus className="h-5 w-5" />
            Add Transaction
          </button>
        </div>

        {/* Portfolio Summary Dashboard cards */}
        <PortfolioSummary
          totalIncome={stats.totalIncome}
          totalExpenses={stats.totalExpenses}
          netBalance={stats.netBalance}
        />

        {/* Portfolio Trend and Expense division charts */}
        <PortfolioCharts transactions={transactions} />

        {/* Detailed Ledger Transaction History */}
        <TransactionHistory
          transactions={transactions}
          onDelete={handleDeleteTransaction}
        />

        {/* Action controls for mobile screens */}
        <div id="mobile-only-cleanup" className="flex sm:hidden justify-center gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <button
            onClick={handleResetData}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 rounded-lg border border-rose-100/60 px-3 py-2 text-xs font-semibold text-rose-600 dark:border-slate-700 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Wipe Data
          </button>
        </div>
      </main>

      {/* Primary prominent Floating Action Button (FAB) (Requirement 1) */}
      <motion.button
        id="btn-floating-fab-trigger"
        onClick={() => setIsModalOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-xl shadow-indigo-200 hover:bg-indigo-500 dark:shadow-indigo-950/45 cursor-pointer focus:outline-none focus:ring-4 focus:ring-indigo-300"
        title="Add transaction"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-20 animate-ping pointer-events-none" />
        <Plus className="h-7 w-7" />
      </motion.button>

      {/* Transaction Entry Modal popup */}
      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTransaction}
      />
    </div>
  );
}
