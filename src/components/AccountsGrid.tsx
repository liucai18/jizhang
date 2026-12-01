import React from 'react';
import { APP_COPY } from '../data/mockData';
import { AccountInfo } from '../types/ledger';
import { formatCurrency } from '../utils/formatters';
import CategoryIcon from './CategoryIcon';

export interface AccountWithBalance extends AccountInfo {
  readonly balance: number;
}

export interface AccountsGridProps {
  readonly accounts: readonly AccountWithBalance[];
  readonly netWorth: number;
  readonly masked: boolean;
}

export const AccountsGrid: React.FC<AccountsGridProps> = ({
  accounts,
  netWorth,
  masked,
}) => {
  return (
    <section aria-label="多账户余额概览" className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-bold text-ios-ink dark:text-white">
            {APP_COPY.budget.accountsTitle}
          </h3>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-ios-secondary dark:bg-zinc-800 font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
            {accounts.length} 个账户
          </span>
        </div>
        <div className="text-xs font-medium text-ios-muted dark:text-zinc-400">
          {APP_COPY.budget.netWorthLabel}{' '}
          <span className="font-bold text-ios-ink dark:text-white text-sm ml-0.5 tabular-nums">
            ¥{formatCurrency(netWorth, masked)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios p-4 flex flex-col justify-between gap-3 transition-colors duration-300"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${acc.badgeClass}`}
              >
                <CategoryIcon name={acc.iconName} className="w-[18px] h-[18px]" />
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-ios-muted dark:text-zinc-400">
                {acc.tag}
              </span>
            </div>

            <div>
              <p className="text-xs font-medium text-ios-muted dark:text-zinc-400">
                {acc.name}
              </p>
              <p className="text-[17px] font-bold text-ios-ink dark:text-white tracking-tight tabular-nums mt-0.5">
                ¥{formatCurrency(acc.balance, masked)}
              </p>
              <p className="text-[10px] text-ios-muted dark:text-zinc-500 mt-0.5 truncate">
                {acc.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AccountsGrid;
