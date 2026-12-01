import React from 'react';
import { AlertTriangle, Calendar, SlidersHorizontal } from 'lucide-react';
import { APP_COPY } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';

export interface BudgetProgressCardProps {
  readonly monthLabel: string;
  readonly monthlyBudget: number;
  readonly monthlyExpense: number;
  readonly masked: boolean;
  readonly onOpenEditBudget: () => void;
}

export const BudgetProgressCard: React.FC<BudgetProgressCardProps> = ({
  monthLabel,
  monthlyBudget,
  monthlyExpense,
  masked,
  onOpenEditBudget,
}) => {
  const ratio = monthlyBudget > 0 ? (monthlyExpense / monthlyBudget) * 100 : 0;
  const clampedWidth = Math.min(100, ratio);
  const remaining = monthlyBudget - monthlyExpense;

  const isExceeded = ratio >= 100;
  const isWarning = !isExceeded && ratio >= 80;

  const badgeStyle = isExceeded
    ? 'bg-ios-red/12 text-ios-red'
    : isWarning
      ? 'bg-ios-orange/15 text-ios-orange'
      : 'bg-ios-blue/10 text-ios-blue';

  const barStyle = isExceeded
    ? 'bg-ios-red'
    : isWarning
      ? 'bg-ios-orange'
      : 'bg-gradient-to-r from-ios-blue to-ios-green';

  const statusText = isExceeded
    ? `已超支 ${ratio.toFixed(1)}%`
    : isWarning
      ? `预警 · 已用 ${ratio.toFixed(1)}%`
      : `已用 ${ratio.toFixed(1)}%`;

  return (
    <section
      aria-label="月度预算进度"
      className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios overflow-hidden transition-colors duration-300"
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-ios-blue/12 text-ios-blue flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
            <span className="text-[14px] font-semibold text-ios-ink dark:text-white">
              {monthLabel} 预算进度
            </span>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 tabular-nums ${badgeStyle}`}
          >
            {(isExceeded || isWarning) && (
              <AlertTriangle className="w-3 h-3" />
            )}
            {statusText}
          </span>
        </div>

        <div className="flex items-end justify-between mb-3.5">
          <div>
            <p className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 mb-0.5">
              {APP_COPY.budget.monthlyBudgetLabel}
            </p>
            <p className="text-[28px] leading-none font-extrabold tracking-tight text-ios-ink dark:text-white tabular-nums">
              <span className="text-base font-semibold mr-0.5">¥</span>
              {formatCurrency(monthlyBudget, masked)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 mb-0.5">
              {isExceeded
                ? APP_COPY.budget.overspentLabel
                : APP_COPY.budget.remainingLabel}
            </p>
            <p
              className={`text-lg font-bold tracking-tight tabular-nums ${
                isExceeded
                  ? 'text-ios-red'
                  : isWarning
                    ? 'text-ios-orange'
                    : 'text-ios-green'
              }`}
            >
              ¥{formatCurrency(Math.abs(remaining), masked)}
            </p>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-3 rounded-full bg-ios-tertiary dark:bg-zinc-800 p-0.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${barStyle}`}
              style={{ width: `${clampedWidth}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
            <span>已支出 ¥{formatCurrency(monthlyExpense, masked)}</span>
            <span>总限额 ¥{formatCurrency(monthlyBudget, masked)}</span>
          </div>
        </div>
      </div>

      {/* Footer Banner */}
      <div className="bg-ios-tertiary/80 dark:bg-zinc-800/60 border-t border-ios-sep dark:border-zinc-800 px-5 py-3 flex items-center justify-between gap-2">
        <span className="text-[11px] text-ios-muted dark:text-zinc-400 truncate">
          {isExceeded
            ? '本月支出已超过预算限额，建议控制非必要消费'
            : isWarning
              ? '预算使用已超 80% 预警线，请注意开支节奏'
              : '当前消费节奏健康，预算处于安全区间'}
        </span>
        <button
          type="button"
          onClick={onOpenEditBudget}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-700 text-xs font-semibold text-ios-blue shadow-sm active:scale-95 transition-all"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{APP_COPY.budget.adjustBudget}</span>
        </button>
      </div>
    </section>
  );
};

export default BudgetProgressCard;
