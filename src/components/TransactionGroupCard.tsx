import React from 'react';
import { DailyGroup } from '../hooks/useLedgerStore';
import { Transaction } from '../types/ledger';
import { formatChineseDateLabel, formatCurrency } from '../utils/formatters';
import TransactionRow from './TransactionRow';

export interface TransactionGroupCardProps {
  readonly group: DailyGroup;
  readonly masked: boolean;
  readonly onSelectTransaction: (transaction: Transaction) => void;
}

export const TransactionGroupCard: React.FC<TransactionGroupCardProps> = ({
  group,
  masked,
  onSelectTransaction,
}) => {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-semibold text-ios-muted dark:text-zinc-400">
          {formatChineseDateLabel(group.date)}
        </h3>
        <div className="flex items-center gap-2.5 text-[11px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums">
          {group.totalExpense > 0 && (
            <span>支出 -¥{formatCurrency(group.totalExpense, masked)}</span>
          )}
          {group.totalIncome > 0 && (
            <span className="text-ios-green">
              收入 +¥{formatCurrency(group.totalIncome, masked)}
            </span>
          )}
        </div>
      </div>

      <div className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios overflow-hidden transition-colors duration-300">
        {group.items.map((item, idx) => (
          <TransactionRow
            key={item.id}
            transaction={item}
            masked={masked}
            onSelect={onSelectTransaction}
            isLast={idx === group.items.length - 1}
          />
        ))}
      </div>
    </section>
  );
};

export default TransactionGroupCard;
