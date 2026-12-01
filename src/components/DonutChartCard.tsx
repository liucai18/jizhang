import React, { useState } from 'react';
import { APP_COPY } from '../data/mockData';
import { CategoryStatItem } from '../hooks/useLedgerStore';
import { TransactionType } from '../types/ledger';
import { formatCurrency } from '../utils/formatters';

export interface DonutChartCardProps {
  readonly totalAmount: number;
  readonly dailyAverage: number;
  readonly categories: readonly CategoryStatItem[];
  readonly flowType: TransactionType;
  readonly period: 'week' | 'month';
  readonly masked: boolean;
}

const RADIUS = 60;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const DonutChartCard: React.FC<DonutChartCardProps> = ({
  totalAmount,
  dailyAverage,
  categories,
  flowType,
  period,
  masked,
}) => {
  const [activeCatId, setActiveCatId] = useState<string | null>(null);
  const activeSlice = categories.find((c) => c.categoryId === activeCatId);

  let cumulativeOffset = 0;
  const slices = categories.slice(0, 6).map((cat) => {
    const length = totalAmount > 0 ? (cat.amount / totalAmount) * CIRCUMFERENCE : 0;
    const gap = categories.length > 1 ? 3 : 0;
    const drawLen = Math.max(0, length - gap);
    const offset = -cumulativeOffset;
    cumulativeOffset += length;
    return {
      ...cat,
      drawLen,
      offset,
    };
  });

  const centerTitle = activeSlice
    ? `${activeSlice.name} (${Math.round(activeSlice.percentage)}%)`
    : `${period === 'week' ? '近7天' : '本月'}${
        flowType === 'expense'
          ? APP_COPY.stats.totalExpense
          : APP_COPY.stats.totalIncome
      }`;

  const centerValue = activeSlice ? activeSlice.amount : totalAmount;

  return (
    <section
      aria-label="分类占比环形图"
      className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios p-5 transition-colors duration-300"
    >
      <div className="flex flex-col items-center">
        <div className="relative w-52 h-52 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
            <circle
              cx="80"
              cy="80"
              r={RADIUS}
              fill="none"
              stroke="var(--ios-secondary)"
              strokeWidth="16"
            />
            {slices.map((slice) => {
              const isDimmed =
                activeCatId !== null && activeCatId !== slice.categoryId;
              return (
                <circle
                  key={slice.categoryId}
                  cx="80"
                  cy="80"
                  r={RADIUS}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth={activeCatId === slice.categoryId ? 19 : 16}
                  strokeDasharray={`${slice.drawLen} ${CIRCUMFERENCE}`}
                  strokeDashoffset={slice.offset}
                  strokeLinecap="round"
                  opacity={isDimmed ? 0.35 : 1}
                  className="transition-all duration-500 ease-out cursor-pointer"
                  onClick={() =>
                    setActiveCatId((prev) =>
                      prev === slice.categoryId ? null : slice.categoryId
                    )
                  }
                />
              );
            })}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
            <span className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 mb-0.5 truncate max-w-full">
              {centerTitle}
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-ios-ink dark:text-white tabular-nums">
              ¥ {formatCurrency(centerValue, masked)}
            </span>
            <div className="mt-1.5 px-2.5 py-0.5 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-[11px] font-medium text-ios-muted dark:text-zinc-400 flex items-center gap-1 tabular-nums">
              <span>
                {flowType === 'expense'
                  ? APP_COPY.stats.dailyAvgExpense
                  : APP_COPY.stats.dailyAvgIncome}
              </span>
              <span className="font-semibold text-ios-ink dark:text-white">
                ¥{formatCurrency(dailyAverage, masked)}
              </span>
            </div>
          </div>
        </div>

        {/* Category Legend Chips */}
        {slices.length > 0 ? (
          <div className="w-full grid grid-cols-3 gap-2 mt-4">
            {slices.map((slice) => {
              const isSelected = activeCatId === slice.categoryId;
              return (
                <button
                  key={slice.categoryId}
                  type="button"
                  onClick={() =>
                    setActiveCatId((prev) =>
                      prev === slice.categoryId ? null : slice.categoryId
                    )
                  }
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-left transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-ios-blue/10 ring-1 ring-ios-blue'
                      : 'bg-ios-tertiary dark:bg-zinc-800/80'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: slice.color }}
                  />
                  <div className="min-w-0 flex flex-col">
                    <span className="text-[11px] font-medium text-ios-ink dark:text-white truncate">
                      {slice.name}
                    </span>
                    <span className="text-[10px] text-ios-muted dark:text-zinc-400 tabular-nums">
                      {Math.round(slice.percentage)}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-ios-muted dark:text-zinc-400 mt-3">
            {APP_COPY.stats.emptyRanking}
          </p>
        )}
      </div>
    </section>
  );
};

export default DonutChartCard;
