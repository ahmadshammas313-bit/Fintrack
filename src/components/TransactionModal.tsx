/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, DollarSign, Calendar, Tag, FileText, ChevronDown } from 'lucide-react';
import { Transaction, TransactionType } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Omit<Transaction, 'id'>) => void;
}

const CATEGORIES_BY_TYPE: Record<TransactionType, string[]> = {
  income: ['Salary', 'Freelance', 'Investments', 'Freelance Projects', 'Refunds', 'Gifts', 'Others'],
  expense: ['Food', 'Rent', 'Investments', 'Utilities', 'Shopping', 'Travel', 'Entertainment', 'Healthcare', 'Others'],
};

export default function TransactionModal({ isOpen, onClose, onSave }: TransactionModalProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Reset fields on open/close or type switch
  useEffect(() => {
    if (isOpen) {
      // Create local YYYY-MM-DD date string based on timezone to prevent offset errors
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      
      setDate(`${year}-${month}-${day}`);
      setAmount('');
      setNotes('');
      setType('expense');
      setCategory(CATEGORIES_BY_TYPE['expense'][0]);
      setError('');
    }
  }, [isOpen]);

  // Handle category update when type changes
  useEffect(() => {
    setCategory(CATEGORIES_BY_TYPE[type][0]);
  }, [type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    if (!category) {
      setError('Please select a category.');
      return;
    }

    if (!date) {
      setError('Please pick a date.');
      return;
    }

    onSave({
      type,
      amount: parsedAmount,
      category,
      date,
      notes: notes.trim(),
    });

    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            id="modal-card"
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 dark:border-slate-700">
              <h2 id="modal-title" className="font-display text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                Add Transaction
              </h2>
              <button
                id="btn-close-modal"
                onClick={onClose}
                className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div id="modal-error-alert" className="mx-6 mt-4 rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-950/30 dark:text-rose-450 border border-rose-100 dark:border-rose-900/50">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Income / Expense Tabs */}
              <div id="type-tabs" className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-900">
                <button
                  type="button"
                  id="tab-income"
                  onClick={() => setType('income')}
                  className={`flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    type === 'income'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  Income
                </button>
                <button
                  type="button"
                  id="tab-expense"
                  onClick={() => setType('expense')}
                  className={`flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium rounded-lg transition-all ${
                    type === 'expense'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  Expense
                </button>
              </div>

              {/* Amount field */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Amount
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <DollarSign className={`h-5 w-5 ${type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`} />
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    id="input-amount"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    className={`block w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-lg font-medium text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-150 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-600 dark:focus:border-indigo-500`}
                  />
                </div>
              </div>

              {/* Category & Date Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Category
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Tag className="h-4 w-4 text-slate-400" />
                    </div>
                    <select
                      id="input-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="block w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-10 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-150 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                    >
                      {CATEGORIES_BY_TYPE[type].map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400">
                      <ChevronDown className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Date
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Calendar className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="date"
                      id="input-date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="block w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-150 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-250"
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Notes (Optional)
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute top-3 left-0 flex items-start pl-3">
                    <FileText className="h-4 w-4 text-slate-400" />
                  </div>
                  <textarea
                    id="input-notes"
                    placeholder="Describe transaction details..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    className="block w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-150 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 resize-none"
                  />
                </div>
              </div>

              {/* CTAs */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="btn-cancel-transaction"
                  onClick={onClose}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="btn-save-transaction"
                  className={`rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all ${
                    type === 'income'
                      ? 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-100 dark:hover:shadow-none'
                      : 'bg-rose-600 hover:bg-rose-500 hover:shadow-rose-100 dark:hover:shadow-none'
                  }`}
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
