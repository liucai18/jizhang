import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Eye, EyeOff } from 'lucide-react';
import { APP_COPY, AVAILABLE_MONTHS } from '../data/mockData';
import { DailyGroup } from '../hooks/useLedgerStore';
import { MonthOption, Transaction, TransactionType } from '../types/ledger';
import SummaryCard from '../components/SummaryCard';
import TransactionGroupCard from '../components/TransactionGroupCard';

export interface LedgerPageProps {
  readonly selectedMonth: string;
  readonly selectedMonthMeta: MonthOption;
  readonly onSelectMonth: (monthKey: string) => void;
  readonly monthlyExpense: number;
  readonly monthlyIncome: number;
  readonly monthlyBalance: number;
  readonly monthlyBudget: number;
  readonly privacyMasked: boolean;
  readonly onTogglePrivacy: () => void;
  readonly groupTransactions: (filter: 'all' | TransactionType) => DailyGroup[];
  readonly onSelectTransaction: (tx: Transaction) => void;
  readonly onNavigateToStats: () => void;
}

export const LedgerPage: React.FC<LedgerPageProps> = ({
  selectedMonth,
  selectedMonthMeta,
  onSelectMonth,
  monthlyExpense,
  monthlyIncome,
  monthlyBalance,
  monthlyBudget,
  privacyMasked,
  onTogglePrivacy,
  groupTransactions,
  onSelectTransaction,
  onNavigateToStats,
}) => {
  const [filter, setFilter] = useState<'all' | TransactionType>('all');
  const [monthMenuOpen, setMonthMenuOpen] = useState(false);

  const groups = groupTransactions(filter);
  const totalCount = groups.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-8 space-y-4">
      {/* Top Bar */}
      <header className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2.5">
          <h1 className="text-[22px] font-bold tracking-tight text-ios-ink dark:text-white">
            {APP_COPY.appName}
          </h1>

          {/* Month Switcher Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMonthMenuOpen((prev) => !prev)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 text-xs font-semibold text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
            >
              <span>{selectedMonthMeta.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-ios-muted transition-transform ${
                  monthMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {monthMenuOpen && (
              <div className="absolute left-0 mt-1.5 w-36 rounded-2xl bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-lg py-1 z-30">
                {AVAILABLE_MONTHS.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => {
                      onSelectMonth(m.key);
                      setMonthMenuOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-ios-tertiary dark:hover:bg-zinc-800 transition-colors ${
                      m.key === selectedMonth
                        ? 'text-ios-blue font-semibold'
                        : 'text-ios-ink dark:text-white'
                    }`}
                  >
                    <span>{m.label}</span>
                    {m.key === selectedMonth && (
                      <span className="w-1.5 h-1.5 rounded-full bg-ios-blue" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* One-Tap Amount Mask Toggle */}
        <button
          type="button"
          onClick={onTogglePrivacy}
          aria-label={privacyMasked ? '显示金额' : '隐藏金额'}
          aria-pressed={privacyMasked}
          className={`w-9 h-9 rounded-full border border-ios-sep dark:border-zinc-800 flex items-center justify-center shadow-sm active:scale-90 transition-all ${
            privacyMasked
              ? 'bg-ios-blue text-white'
              : 'bg-ios-card dark:bg-zinc-900 text-ios-muted dark:text-zinc-400'
          }`}
        >
          {privacyMasked ? (
            <EyeOff className="w-[18px] h-[18px]" />
          ) : (
            <Eye className="w-[18px] h-[18px]" />
          )}
        </button>
      </header>

      {/* Hero Monthly Summary Card */}
      <SummaryCard
        expense={monthlyExpense}
        income={monthlyIncome}
        balance={monthlyBalance}
        budget={monthlyBudget}
        daysInMonth={selectedMonthMeta.daysInMonth}
        masked={privacyMasked}
        onNavigateToStats={onNavigateToStats}
      />

      {/* Quick Filter Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {(
          [
            { id: 'all', label: APP_COPY.ledger.allFilter },
            { id: 'expense', label: APP_COPY.ledger.expenseOnly },
            { id: 'income', label: APP_COPY.ledger.incomeOnly },
          ] as const
        ).map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap active:scale-95 transition-all ${
                active
                  ? 'bg-ios-blue text-white shadow-sm'
                  : 'bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 text-ios-muted dark:text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Grouped Transaction Feed */}
      {groups.length === 0 ? (
        <div className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 p-8 text-center space-y-1.5">
          <p className="text-sm font-semibold text-ios-ink dark:text-white">
            {APP_COPY.ledger.emptyTitle}
          </p>
          <p className="text-xs text-ios-muted dark:text-zinc-400">
            {APP_COPY.ledger.emptySubtitle}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {groups.map((group) => (
            <TransactionGroupCard
              key={group.date}
              group={group}
              masked={privacyMasked}
              onSelectTransaction={onSelectTransaction}
            />
          ))}

          <div className="py-2 flex items-center justify-center gap-1.5 text-[11px] text-ios-muted dark:text-zinc-500 tabular-nums">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>
              {APP_COPY.ledger.loadedFooterPrefix} {totalCount}{' '}
              {APP_COPY.ledger.loadedFooterSuffix}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LedgerPage;
