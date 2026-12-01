import React from 'react';
import { ChevronRight } from 'lucide-react';
import { APP_COPY } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';

export interface SummaryCardProps {
  readonly expense: number;
  readonly income: number;
  readonly balance: number;
  readonly budget: number;
  readonly daysInMonth: number;
  readonly masked: boolean;
  readonly onNavigateToStats: () => void;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  expense,
  income,
  balance,
  budget,
  daysInMonth,
  masked,
  onNavigateToStats,
}) => {
  const usedPercent = budget > 0 ? Math.min(100, (expense / budget) * 100) : 0;
  const remaining = budget - expense;
  const isOver = remaining < 0;
  const isWarning = !isOver && usedPercent >= 80;

  return (
    <section
      aria-label="当月收支汇总"
      className="relative overflow-hidden rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios p-5 transition-colors duration-300"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-ios-muted dark:text-zinc-400">
            {APP_COPY.ledger.monthlyExpense}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-[10px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
            {daysInMonth}天周期
          </span>
        </div>
        <button
          type="button"
          onClick={onNavigateToStats}
          className="flex items-center gap-0.5 text-xs font-medium text-ios-blue active:opacity-60 transition-opacity"
        >
          <span>{APP_COPY.ledger.viewStats}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hero Tabular Expense Amount */}
      <div className="flex items-baseline gap-1.5 mb-4">
        <span className="text-2xl font-bold text-ios-ink dark:text-white">¥</span>
        <span className="text-[34px] leading-none font-extrabold tracking-tight text-ios-ink dark:text-white tabular-nums">
          {formatCurrency(expense, masked)}
        </span>
      </div>

      {/* Income & Balance Sub-Cards */}
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <div className="rounded-2xl bg-ios-tertiary dark:bg-zinc-800/80 px-3 py-2.5">
          <p className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 mb-0.5">
            {APP_COPY.ledger.monthlyIncome}
          </p>
          <p className="text-sm font-bold text-ios-green tabular-nums">
            +¥ {formatCurrency(income, masked)}
          </p>
        </div>
        <div className="rounded-2xl bg-ios-tertiary dark:bg-zinc-800/80 px-3 py-2.5">
          <p className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 mb-0.5">
            {APP_COPY.ledger.monthlyBalance}
          </p>
          <p
            className={`text-sm font-bold tabular-nums ${
              balance < 0
                ? 'text-ios-red'
                : 'text-ios-ink dark:text-white'
            }`}
          >
            {balance < 0 ? '-' : ''}¥ {formatCurrency(Math.abs(balance), masked)}
          </p>
        </div>
      </div>

      {/* Subtle Budget Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 font-medium text-ios-muted dark:text-zinc-400">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isOver
                  ? 'bg-ios-red'
                  : isWarning
                    ? 'bg-ios-orange'
                    : 'bg-ios-green'
              }`}
            />
            {isOver
              ? APP_COPY.ledger.budgetExceeded
              : `${APP_COPY.ledger.budgetRemaining} ${Math.max(
                  0,
                  Math.round(100 - usedPercent)
                )}%`}
          </span>
          <span
            className={`font-semibold tabular-nums ${
              isOver
                ? 'text-ios-red'
                : 'text-ios-ink dark:text-white'
            }`}
          >
            {isOver ? '超支' : '剩余'} ¥{formatCurrency(Math.abs(remaining), masked)}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-ios-secondary dark:bg-zinc-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${
              isOver
                ? 'bg-ios-red'
                : isWarning
                  ? 'bg-ios-orange'
                  : 'bg-ios-blue'
            }`}
            style={{ width: `${usedPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
};

export default SummaryCard;
