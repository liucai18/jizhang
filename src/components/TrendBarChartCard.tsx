import React, { useState } from 'react';
import { APP_COPY } from '../data/mockData';
import { TrendBarPoint } from '../hooks/useLedgerStore';
import { TransactionType } from '../types/ledger';
import { formatCurrency } from '../utils/formatters';

export interface TrendBarChartCardProps {
  readonly data: readonly TrendBarPoint[];
  readonly period: 'week' | 'month';
  readonly flowType: TransactionType;
  readonly masked: boolean;
}

export const TrendBarChartCard: React.FC<TrendBarChartCardProps> = ({
  data,
  period,
  flowType,
  masked,
}) => {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const maxAmount = Math.max(100, ...data.map((d) => d.amount));
  const peakPoint = data.reduce<TrendBarPoint | null>(
    (best, cur) => (!best || cur.amount > best.amount ? cur : best),
    null
  );

  const highlightedKey = selectedKey ?? peakPoint?.key ?? null;
  const activePoint = data.find((d) => d.key === highlightedKey) ?? peakPoint;
  const barHighlightClass =
    flowType === 'income' ? 'bg-ios-green' : 'bg-ios-blue';
  const barMutedClass =
    flowType === 'income'
      ? 'bg-ios-green/25 dark:bg-ios-green/30'
      : 'bg-ios-blue/25 dark:bg-ios-blue/30';

  return (
    <section
      aria-label="收支趋势柱状图"
      className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios p-5 transition-colors duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-[15px] font-semibold text-ios-ink dark:text-white">
            {period === 'week'
              ? APP_COPY.stats.trendTitleWeek
              : APP_COPY.stats.trendTitleMonth}
          </h3>
          <p className="text-[11px] text-ios-muted dark:text-zinc-400 mt-0.5">
            点击柱条查看单{period === 'week' ? '日' : '月'}金额
          </p>
        </div>
        {activePoint && (
          <div className="px-2.5 py-1 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-[11px] font-semibold text-ios-ink dark:text-white tabular-nums">
            {activePoint.sublabel} · ¥{formatCurrency(activePoint.amount, masked)}
          </div>
        )}
      </div>

      {/* Bar Chart Canvas */}
      <div className="relative h-40 flex flex-col justify-end pt-4">
        {/* Subtle horizontal reference lines with left Y-axis gutter */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-4 bottom-6 flex flex-col justify-between pointer-events-none"
        >
          <div className="flex items-center gap-2">
            <span className="w-10 text-right text-[10px] text-ios-muted dark:text-zinc-500 tabular-nums shrink-0">
              {masked ? '••' : `¥${Math.round(maxAmount)}`}
            </span>
            <div className="flex-1 border-b border-dashed border-ios-sep dark:border-zinc-800" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-10 text-right text-[10px] text-ios-muted dark:text-zinc-500 tabular-nums shrink-0">
              {masked ? '••' : `¥${Math.round(maxAmount / 2)}`}
            </span>
            <div className="flex-1 border-b border-dashed border-ios-sep dark:border-zinc-800" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-10 text-right text-[10px] text-ios-muted dark:text-zinc-500 tabular-nums shrink-0">
              ¥0
            </span>
            <div className="flex-1 border-b border-ios-sep dark:border-zinc-800" />
          </div>
        </div>

        {/* Bars */}
        <div className="relative z-10 flex items-end justify-between gap-2 h-full pt-2 pl-12">
          {data.map((item) => {
            const pct = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0;
            const heightPct = item.amount > 0 ? Math.max(8, pct) : 4;
            const isSelected = item.key === highlightedKey;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() =>
                  setSelectedKey((prev) =>
                    prev === item.key ? null : item.key
                  )
                }
                className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group focus:outline-none"
              >
                <div className="w-full flex-1 flex items-end justify-center">
                  <div
                    className={`w-full max-w-[26px] rounded-t-lg transition-all duration-500 ease-out group-active:scale-95 ${
                      isSelected ? barHighlightClass : barMutedClass
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>
                <span
                  className={`text-[11px] tabular-nums transition-colors ${
                    isSelected
                      ? 'font-bold text-ios-ink dark:text-white'
                      : 'font-medium text-ios-muted dark:text-zinc-400'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrendBarChartCard;
