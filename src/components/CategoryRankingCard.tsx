import React from 'react';
import { APP_COPY } from '../data/mockData';
import { CategoryStatItem } from '../hooks/useLedgerStore';
import { TransactionType } from '../types/ledger';
import { formatCurrency } from '../utils/formatters';
import CategoryIcon from './CategoryIcon';

export interface CategoryRankingCardProps {
  readonly categories: readonly CategoryStatItem[];
  readonly flowType: TransactionType;
  readonly masked: boolean;
}

export const CategoryRankingCard: React.FC<CategoryRankingCardProps> = ({
  categories,
  flowType,
  masked,
}) => {
  return (
    <section
      aria-label="分类排行"
      className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios p-5 transition-colors duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-ios-ink dark:text-white">
          {flowType === 'expense'
            ? APP_COPY.stats.rankingTitleExpense
            : APP_COPY.stats.rankingTitleIncome}
        </h3>
        <span className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
          共 {categories.length} 项
        </span>
      </div>

      {categories.length === 0 ? (
        <p className="text-xs text-ios-muted dark:text-zinc-400 py-4 text-center">
          {APP_COPY.stats.emptyRanking}
        </p>
      ) : (
        <div className="space-y-4">
          {categories.map((cat) => (
            <div key={cat.categoryId} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${cat.badgeClass}`}
                  >
                    <CategoryIcon name={cat.iconName} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-semibold text-ios-ink dark:text-white truncate">
                        {cat.name}
                      </span>
                      <span className="text-[11px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
                        {cat.percentage.toFixed(1)}%
                      </span>
                    </div>
                    <p className="text-[10px] text-ios-muted dark:text-zinc-400 tabular-nums">
                      {cat.count} 笔记录
                    </p>
                  </div>
                </div>
                <span className="text-[13px] font-bold text-ios-ink dark:text-white tabular-nums shrink-0 pl-2">
                  ¥{formatCurrency(cat.amount, masked)}
                </span>
              </div>

              <div className="w-full h-1.5 rounded-full bg-ios-tertiary dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${Math.max(4, cat.percentage)}%`,
                    backgroundColor: cat.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default CategoryRankingCard;
