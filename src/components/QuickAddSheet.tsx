import React, { useEffect, useId, useRef, useState } from 'react';
import { Calendar, Check, Delete, Pencil, X } from 'lucide-react';
import {
  APP_COPY,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  INITIAL_ACCOUNTS,
} from '../data/mockData';
import { useQuickAddKeypad } from '../hooks/useQuickAddKeypad';
import { AccountId, TransactionType } from '../types/ledger';
import CategoryIcon from './CategoryIcon';

export interface QuickAddSheetProps {
  readonly isOpen: boolean;
  readonly selectedMonth: string;
  readonly onClose: () => void;
  readonly onSubmit: (payload: {
    type: TransactionType;
    amount: number;
    categoryId: string;
    note: string;
    accountId: AccountId;
    date: string;
  }) => void;
}

export const QuickAddSheet: React.FC<QuickAddSheetProps> = ({
  isOpen,
  selectedMonth,
  onClose,
  onSubmit,
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);

  const [txType, setTxType] = useState<TransactionType>('expense');
  const [categoryId, setCategoryId] = useState<string>(EXPENSE_CATEGORIES[0].id);
  const [accountId, setAccountId] = useState<AccountId>('wechat');
  const [dateValue, setDateValue] = useState<string>('2026-12-01');
  const [note, setNote] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const {
    expression,
    evaluatedAmount,
    hasOperator,
    pressDigit,
    pressOperator,
    pressBackspace,
    commitEvaluation,
    resetKeypad,
  } = useQuickAddKeypad();

  // Sync default date when selectedMonth changes
  useEffect(() => {
    if (selectedMonth === '2026-12') {
      setDateValue('2026-12-01');
    } else {
      setDateValue(`${selectedMonth}-15`);
    }
  }, [selectedMonth]);

  // Manage <dialog> open/close and Esc dismissal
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

  const categories =
    txType === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const activeCategory =
    categories.find((c) => c.id === categoryId) ?? categories[0];

  const handleSwitchType = (nextType: TransactionType) => {
    setTxType(nextType);
    setCategoryId(
      nextType === 'expense' ? EXPENSE_CATEGORIES[0].id : INCOME_CATEGORIES[0].id
    );
  };

  const handleCycleAccount = () => {
    const idx = INITIAL_ACCOUNTS.findIndex((a) => a.id === accountId);
    const next = INITIAL_ACCOUNTS[(idx + 1) % INITIAL_ACCOUNTS.length];
    setAccountId(next.id);
  };

  const dateChoices =
    selectedMonth === '2026-12'
      ? [
          { value: '2026-12-01', label: '今天 12/01' },
          { value: '2026-11-30', label: '昨天 11/30' },
        ]
      : [
          { value: `${selectedMonth}-15`, label: `${selectedMonth.slice(5)}/15` },
          { value: `${selectedMonth}-01`, label: `${selectedMonth.slice(5)}/01` },
        ];

  const handleCycleDate = () => {
    const idx = dateChoices.findIndex((d) => d.value === dateValue);
    const next = dateChoices[(idx + 1) % dateChoices.length];
    setDateValue(next.value);
  };

  const activeAccount =
    INITIAL_ACCOUNTS.find((a) => a.id === accountId) ?? INITIAL_ACCOUNTS[0];
  const activeDateLabel =
    dateChoices.find((d) => d.value === dateValue)?.label ?? dateValue;

  const handleCommit = (keepOpen: boolean) => {
    const amount = commitEvaluation();
    if (amount <= 0) {
      setToastMsg('请输入有效金额');
      window.setTimeout(() => setToastMsg(null), 1500);
      return;
    }
    onSubmit({
      type: txType,
      amount,
      categoryId: activeCategory.id,
      note,
      accountId,
      date: dateValue,
    });
    resetKeypad();
    setNote('');
    if (keepOpen) {
      setToastMsg('已保存，可继续记一笔');
      window.setTimeout(() => setToastMsg(null), 1500);
    } else {
      onClose();
    }
  };

  if (!isOpen) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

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
        className="ios-sheet-panel w-full bg-ios-card dark:bg-zinc-900 rounded-t-sheet shadow-2xl border-t border-ios-sep dark:border-zinc-800 overflow-hidden flex flex-col"
      >
        {/* Drag Indicator + Header */}
        <div className="pt-2.5 px-4 pb-2 flex items-center justify-between">
          <span className="w-8" />
          <div className="flex flex-col items-center gap-2">
            <span className="w-9 h-1 rounded-full bg-ios-secondary dark:bg-zinc-700" />
            <h2 id={titleId} className="sr-only">
              快速记一笔
            </h2>
            {/* Segmented Type Switcher */}
            <div className="flex p-0.5 bg-ios-tertiary dark:bg-zinc-800 rounded-full">
              <button
                type="button"
                onClick={() => handleSwitchType('expense')}
                className={`px-5 py-1 rounded-full text-xs font-semibold transition-all ${
                  txType === 'expense'
                    ? 'bg-ios-card dark:bg-zinc-700 text-ios-ink dark:text-white shadow-sm'
                    : 'text-ios-muted dark:text-zinc-400'
                }`}
              >
                {APP_COPY.quickAdd.expense}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchType('income')}
                className={`px-5 py-1 rounded-full text-xs font-semibold transition-all ${
                  txType === 'income'
                    ? 'bg-ios-card dark:bg-zinc-700 text-ios-green shadow-sm'
                    : 'text-ios-muted dark:text-zinc-400'
                }`}
              >
                {APP_COPY.quickAdd.income}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭记账抽屉"
            className="w-8 h-8 rounded-full bg-ios-tertiary dark:bg-zinc-800 flex items-center justify-center text-ios-muted dark:text-zinc-400 active:scale-90 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Meta Pills: Account & Date */}
        <div className="px-4 pb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCycleAccount}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-[11px] font-medium text-ios-ink dark:text-white active:scale-95 transition-transform"
            >
              <span className="w-2 h-2 rounded-full bg-ios-green" />
              <span>{activeAccount.name}</span>
              <span className="text-ios-muted">▾</span>
            </button>

            <button
              type="button"
              onClick={handleCycleDate}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-ios-tertiary dark:bg-zinc-800 text-[11px] font-medium text-ios-ink dark:text-white active:scale-95 transition-transform"
            >
              <Calendar className="w-3 h-3 text-ios-blue" />
              <span>{activeDateLabel}</span>
            </button>
          </div>

          {toastMsg && (
            <span className="text-[11px] font-semibold text-ios-blue animate-pulse">
              {toastMsg}
            </span>
          )}
        </div>

        {/* Amount & Category Banner */}
        <div className="px-4 py-2 border-y border-ios-sep dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl shrink-0 ${activeCategory.badgeClass}`}
            >
              <CategoryIcon name={activeCategory.iconName} className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold">{activeCategory.name}</span>
            </div>

            <div className="flex items-baseline justify-end min-w-0">
              <span
                className={`text-xl font-bold mr-1 ${
                  txType === 'income'
                    ? 'text-ios-green'
                    : 'text-ios-ink dark:text-white'
                }`}
              >
                ¥
              </span>
              <span
                className={`text-[34px] leading-none font-extrabold tracking-tight tabular-nums truncate ${
                  txType === 'income'
                    ? 'text-ios-green'
                    : 'text-ios-ink dark:text-white'
                }`}
              >
                {expression}
              </span>
              <span className="inline-block w-[2px] h-7 bg-ios-blue ml-1 rounded-full animate-pulse" />
            </div>
          </div>

          {hasOperator && (
            <p className="text-right text-[11px] font-medium text-ios-muted dark:text-zinc-400 tabular-nums mt-0.5">
              = ¥{evaluatedAmount.toFixed(2)}
            </p>
          )}

          {/* Note Input */}
          <div className="flex items-center gap-2 mt-2 pt-2 border-t border-ios-sep/60 dark:border-zinc-800/80">
            <Pencil className="w-3.5 h-3.5 text-ios-muted shrink-0" />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={APP_COPY.quickAdd.notePlaceholder}
              className="w-full bg-transparent text-xs text-ios-ink dark:text-white placeholder:text-ios-muted focus:outline-none"
            />
            {note && (
              <button
                type="button"
                onClick={() => setNote('')}
                aria-label="清除备注"
                className="text-ios-muted hover:text-ios-ink dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 4x2 High-Frequency Category Grid */}
        <div className="px-4 py-3 bg-ios-bg/60 dark:bg-black/40">
          <div className="grid grid-cols-4 gap-y-2.5 gap-x-2">
            {categories.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryId(cat.id)}
                  className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
                >
                  <div
                    className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
                      cat.badgeClass
                    } ${
                      isSelected
                        ? `ring-2 ${cat.ringClass} scale-105 shadow-sm`
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-ios-blue text-white flex items-center justify-center shadow">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <span
                    className={`text-[11px] truncate max-w-full ${
                      isSelected
                        ? 'font-semibold text-ios-ink dark:text-white'
                        : 'font-medium text-ios-muted dark:text-zinc-400'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Tactile 4x4 Numeric Keypad */}
        <div className="bg-ios-secondary/70 dark:bg-zinc-950 p-2 pb-safe">
          <div className="grid grid-cols-4 gap-1.5 tabular-nums">
            {['1', '2', '3'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pressDigit(d)}
                className="h-11 rounded-xl bg-ios-card dark:bg-zinc-800 text-lg font-medium text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={pressBackspace}
              aria-label="退格"
              className="h-11 rounded-xl bg-ios-secondary dark:bg-zinc-700/80 text-ios-ink dark:text-white flex items-center justify-center active:scale-95 transition-transform"
            >
              <Delete className="w-5 h-5" />
            </button>

            {['4', '5', '6'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pressDigit(d)}
                className="h-11 rounded-xl bg-ios-card dark:bg-zinc-800 text-lg font-medium text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => pressOperator('+')}
              className="h-11 rounded-xl bg-ios-secondary dark:bg-zinc-700/80 text-lg font-bold text-ios-ink dark:text-white active:scale-95 transition-transform"
            >
              +
            </button>

            {['7', '8', '9'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => pressDigit(d)}
                className="h-11 rounded-xl bg-ios-card dark:bg-zinc-800 text-lg font-medium text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
              >
                {d}
              </button>
            ))}
            <button
              type="button"
              onClick={() => pressOperator('-')}
              className="h-11 rounded-xl bg-ios-secondary dark:bg-zinc-700/80 text-lg font-bold text-ios-ink dark:text-white active:scale-95 transition-transform"
            >
              −
            </button>

            <button
              type="button"
              onClick={() => pressDigit('.')}
              className="h-11 rounded-xl bg-ios-card dark:bg-zinc-800 text-xl font-bold text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
            >
              .
            </button>
            <button
              type="button"
              onClick={() => pressDigit('0')}
              className="h-11 rounded-xl bg-ios-card dark:bg-zinc-800 text-lg font-medium text-ios-ink dark:text-white shadow-sm active:scale-95 transition-transform"
            >
              0
            </button>
            <button
              type="button"
              onClick={() => handleCommit(true)}
              className="h-11 rounded-xl bg-ios-secondary dark:bg-zinc-700/80 text-xs font-semibold text-ios-ink dark:text-white active:scale-95 transition-transform"
            >
              {APP_COPY.quickAdd.addAnother}
            </button>
            <button
              type="button"
              onClick={() => handleCommit(false)}
              className="h-11 rounded-xl bg-ios-blue text-white text-sm font-semibold shadow-sm active:scale-95 hover:brightness-105 transition-all"
            >
              {hasOperator ? '=' : APP_COPY.quickAdd.done}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default QuickAddSheet;
