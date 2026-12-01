import React, { useEffect, useId, useRef } from 'react';
import { Trash2, X } from 'lucide-react';
import { Transaction } from '../types/ledger';
import {
  formatChineseDateLabel,
  formatSignedCurrency,
  getAccountById,
  getCategoryById,
} from '../utils/formatters';
import CategoryIcon from './CategoryIcon';

export interface TransactionDetailSheetProps {
  readonly transaction: Transaction | null;
  readonly masked: boolean;
  readonly onClose: () => void;
  readonly onDelete: (id: string) => void;
}

export const TransactionDetailSheet: React.FC<TransactionDetailSheetProps> = ({
  transaction,
  masked,
  onClose,
  onDelete,
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);

  const isOpen = transaction !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.show();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!transaction) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

  const category = getCategoryById(transaction.categoryId);
  const account = getAccountById(transaction.accountId);
  const isIncome = transaction.type === 'income';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onPointerDown={(e) => {
        const panel = panelRef.current;
        if (!panel) return;
        const r = panel.getBoundingClientRect();
        pressedOutsideRef.current =
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom;
      }}
      onPointerUp={(e) => {
        const panel = panelRef.current;
        if (!panel) return;
        const r = panel.getBoundingClientRect();
        const releasedOutside =
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom;
        if (pressedOutsideRef.current && releasedOutside) {
          onClose();
        }
      }}
      className="ios-sheet-dialog ios-fade-panel absolute inset-0 w-full h-full z-40 flex flex-col justify-end bg-black/45 backdrop-blur-[3px]"
    >
      <div
        ref={panelRef}
        className="ios-sheet-panel w-full bg-ios-card dark:bg-zinc-900 rounded-t-sheet shadow-2xl border-t border-ios-sep dark:border-zinc-800 p-5 pb-8 space-y-5"
      >
        <div className="flex items-center justify-between">
          <span className="w-8" />
          <div className="flex flex-col items-center gap-2">
            <span className="w-9 h-1 rounded-full bg-ios-secondary dark:bg-zinc-700" />
            <h2
              id={titleId}
              className="text-sm font-semibold text-ios-ink dark:text-white"
            >
              账单详情
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭详情"
            className="w-8 h-8 rounded-full bg-ios-tertiary dark:bg-zinc-800 flex items-center justify-center text-ios-muted dark:text-zinc-400 active:scale-90 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Summary */}
        <div className="flex flex-col items-center text-center gap-2 py-2">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center ${category.badgeClass}`}
          >
            <CategoryIcon name={category.iconName} className="w-7 h-7" />
          </div>
          <p className="text-base font-semibold text-ios-ink dark:text-white">
            {transaction.title}
          </p>
          <p
            className={`text-3xl font-extrabold tracking-tight tabular-nums ${
              isIncome ? 'text-ios-green' : 'text-ios-ink dark:text-white'
            }`}
          >
            {formatSignedCurrency(transaction.amount, transaction.type, masked)}
          </p>
        </div>

        {/* Metadata Rows */}
        <div className="rounded-2xl bg-ios-tertiary dark:bg-zinc-800/80 divide-y divide-ios-sep dark:divide-zinc-700/70 text-xs">
          <div className="flex justify-between px-4 py-3">
            <span className="text-ios-muted dark:text-zinc-400">收支分类</span>
            <span className="font-medium text-ios-ink dark:text-white">
              {category.name} · {isIncome ? '收入' : '支出'}
            </span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-ios-muted dark:text-zinc-400">结算账户</span>
            <span className="font-medium text-ios-ink dark:text-white">
              {account.name}
            </span>
          </div>
          <div className="flex justify-between px-4 py-3">
            <span className="text-ios-muted dark:text-zinc-400">记账时间</span>
            <span className="font-medium text-ios-ink dark:text-white tabular-nums">
              {formatChineseDateLabel(transaction.date)} {transaction.time}
            </span>
          </div>
          <div className="flex justify-between px-4 py-3 gap-4">
            <span className="text-ios-muted dark:text-zinc-400 shrink-0">备注</span>
            <span className="font-medium text-ios-ink dark:text-white text-right truncate">
              {transaction.note || '无备注'}
            </span>
          </div>
        </div>

        {/* Delete Button */}
        <button
          type="button"
          onClick={() => {
            onDelete(transaction.id);
            onClose();
          }}
          className="w-full py-3.5 rounded-2xl bg-ios-red/12 text-ios-red font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <Trash2 className="w-4 h-4" />
          <span>删除这条账单记录</span>
        </button>
      </div>
    </dialog>
  );
};

export default TransactionDetailSheet;
