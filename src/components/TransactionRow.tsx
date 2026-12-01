import React from 'react';
import { Transaction } from '../types/ledger';
import {
  formatSignedCurrency,
  getAccountById,
  getCategoryById,
} from '../utils/formatters';
import CategoryIcon from './CategoryIcon';

export interface TransactionRowProps {
  readonly transaction: Transaction;
  readonly masked: boolean;
  readonly onSelect: (transaction: Transaction) => void;
  readonly isLast?: boolean;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  masked,
  onSelect,
  isLast = false,
}) => {
  const category = getCategoryById(transaction.categoryId);
  const account = getAccountById(transaction.accountId);
  const isIncome = transaction.type === 'income';

  return (
    <button
      type="button"
      onClick={() => onSelect(transaction)}
      className={`w-full flex items-center justify-between px-4 py-3 text-left bg-ios-card dark:bg-zinc-900 hover:bg-ios-tertiary/70 dark:hover:bg-zinc-800/70 active:scale-[0.985] transition-all ${
        !isLast ? 'border-b border-ios-sep dark:border-zinc-800' : ''
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${category.badgeClass}`}
        >
          <CategoryIcon name={category.iconName} className="w-[18px] h-[18px]" />
        </div>
        <div className="min-w-0 flex flex-col">
          <span className="text-[14px] font-semibold text-ios-ink dark:text-white tracking-tight truncate">
            {transaction.title}
          </span>
          <span className="text-[11px] text-ios-muted dark:text-zinc-400 truncate">
            {account.name} · {transaction.time}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-end shrink-0 pl-3">
        <span
          className={`text-[14px] font-bold tabular-nums ${
            isIncome
              ? 'text-ios-green'
              : 'text-ios-ink dark:text-white'
          }`}
        >
          {formatSignedCurrency(transaction.amount, transaction.type, masked)}
        </span>
        <span className="text-[10px] font-medium text-ios-muted dark:text-zinc-400">
          {category.name}
        </span>
      </div>
    </button>
  );
};

export default TransactionRow;
