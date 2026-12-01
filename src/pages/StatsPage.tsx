import React, { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { APP_COPY, AVAILABLE_MONTHS } from '../data/mockData';
import { CategoryStatItem, TrendBarPoint } from '../hooks/useLedgerStore';
import { MonthOption, TransactionType } from '../types/ledger';
import CategoryRankingCard from '../components/CategoryRankingCard';
import DonutChartCard from '../components/DonutChartCard';
import TrendBarChartCard from '../components/TrendBarChartCard';

export interface StatsPageProps {
  readonly selectedMonth: string;
  readonly selectedMonthMeta: MonthOption;
  readonly onSelectMonth: (monthKey: string) => void;
  readonly privacyMasked: boolean;
  readonly getStatsSnapshot: (
    period: 'week' | 'month',
    flowType: TransactionType
  ) => {
    totalAmount: number;
    dailyAverage: number;
    categoryStats: CategoryStatItem[];
    trendBars: TrendBarPoint[];
  };
}

export const StatsPage: React.FC<StatsPageProps> = ({
  selectedMonth,
  selectedMonthMeta,
  onSelectMonth,
  privacyMasked,
  getStatsSnapshot,
}) => {
  const [period, setPeriod] = useState<'week' | 'month'>('month');
  const [flowType, setFlowType] = useState<TransactionType>('expense');
  const [monthMenuOpen, setMonthMenuOpen] = useState(false);

  const snapshot = getStatsSnapshot(period, flowType);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-8 space-y-4">
      <header className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h1 className="text-[22px] font-bold tracking-tight text-ios-ink dark:text-white">
            {APP_COPY.stats.title}
          </h1>

          {/* Month Selector Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMonthMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 text-xs font-semibold text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
            >
              <Calendar className="w-3.5 h-3.5 text-ios-blue" />
              <span>{selectedMonthMeta.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-ios-muted transition-transform ${
                  monthMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {monthMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-36 rounded-2xl bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-lg py-1 z-30">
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

        {/* Segmented Controls Row */}
        <div className="flex items-center justify-between gap-2">
          {/* Expense / Income Toggle */}
          <div className="flex p-0.5 bg-ios-secondary/80 dark:bg-zinc-800 rounded-full w-36">
            <button
              type="button"
              onClick={() => setFlowType('expense')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition-all ${
                flowType === 'expense'
                  ? 'bg-ios-card dark:bg-zinc-700 text-ios-blue shadow-sm'
                  : 'text-ios-muted dark:text-zinc-400'
              }`}
            >
              {APP_COPY.stats.expense}
            </button>
            <button
              type="button"
              onClick={() => setFlowType('income')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-full transition-all ${
                flowType === 'income'
                  ? 'bg-ios-card dark:bg-zinc-700 text-ios-green shadow-sm'
                  : 'text-ios-muted dark:text-zinc-400'
              }`}
            >
              {APP_COPY.stats.income}
            </button>
          </div>

          {/* Week / Month Toggle */}
          <div className="flex p-0.5 bg-ios-secondary/80 dark:bg-zinc-800 rounded-full">
            <button
              type="button"
              onClick={() => setPeriod('week')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                period === 'week'
                  ? 'bg-ios-card dark:bg-zinc-700 text-ios-ink dark:text-white shadow-sm'
                  : 'text-ios-muted dark:text-zinc-400'
              }`}
            >
              {APP_COPY.stats.byWeek}
            </button>
            <button
              type="button"
              onClick={() => setPeriod('month')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all ${
                period === 'month'
                  ? 'bg-ios-card dark:bg-zinc-700 text-ios-ink dark:text-white shadow-sm'
                  : 'text-ios-muted dark:text-zinc-400'
              }`}
            >
              {APP_COPY.stats.byMonth}
            </button>
          </div>
        </div>
      </header>

      <DonutChartCard
        totalAmount={snapshot.totalAmount}
        dailyAverage={snapshot.dailyAverage}
        categories={snapshot.categoryStats}
        flowType={flowType}
        period={period}
        masked={privacyMasked}
      />

      <TrendBarChartCard
        data={snapshot.trendBars}
        period={period}
        flowType={flowType}
        masked={privacyMasked}
      />

      <CategoryRankingCard
        categories={snapshot.categoryStats}
        flowType={flowType}
        masked={privacyMasked}
      />
    </div>
  );
};

export default StatsPage;
