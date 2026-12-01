import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AVAILABLE_MONTHS,
  HISTORICAL_MONTH_TOTALS,
  INITIAL_ACCOUNTS,
  INITIAL_MONTHLY_BUDGET,
  INITIAL_TRANSACTIONS,
} from '../data/mockData';
import { AccountId, Transaction, TransactionType } from '../types/ledger';
import { getCategoryById } from '../utils/formatters';

const TRANSACTIONS_KEY = 'jizhang-transactions-v1';
const BUDGET_KEY = 'jizhang-monthly-budget-v1';
const PRIVACY_KEY = 'jizhang-privacy-masked-v1';

export interface DailyGroup {
  readonly date: string;
  readonly items: readonly Transaction[];
  readonly totalExpense: number;
  readonly totalIncome: number;
}

export interface CategoryStatItem {
  readonly categoryId: string;
  readonly name: string;
  readonly amount: number;
  readonly percentage: number;
  readonly count: number;
  readonly color: string;
  readonly iconName: string;
  readonly badgeClass: string;
}

export interface TrendBarPoint {
  readonly key: string;
  readonly label: string;
  readonly sublabel: string;
  readonly amount: number;
}

function loadStoredTransactions(): Transaction[] {
  try {
    const raw = localStorage.getItem(TRANSACTIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Transaction[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to initial transactions
  }
  return [...INITIAL_TRANSACTIONS];
}

function loadStoredBudget(): number {
  try {
    const raw = localStorage.getItem(BUDGET_KEY);
    if (raw) {
      const num = Number(raw);
      if (Number.isFinite(num) && num > 0) return num;
    }
  } catch {
    // Fallback
  }
  return INITIAL_MONTHLY_BUDGET;
}

function loadStoredPrivacy(): boolean {
  try {
    return localStorage.getItem(PRIVACY_KEY) === 'true';
  } catch {
    return false;
  }
}

export function useLedgerStore() {
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    loadStoredTransactions()
  );
  const [selectedMonth, setSelectedMonth] = useState<string>(
    AVAILABLE_MONTHS[0].key
  );
  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(() =>
    loadStoredBudget()
  );
  const [privacyMasked, setPrivacyMaskedState] = useState<boolean>(() =>
    loadStoredPrivacy()
  );

  useEffect(() => {
    try {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore
    }
  }, [transactions]);

  useEffect(() => {
    try {
      localStorage.setItem(BUDGET_KEY, String(monthlyBudget));
    } catch {
      // Ignore
    }
  }, [monthlyBudget]);

  useEffect(() => {
    try {
      localStorage.setItem(PRIVACY_KEY, String(privacyMasked));
    } catch {
      // Ignore
    }
  }, [privacyMasked]);

  const selectedMonthMeta = useMemo(
    () =>
      AVAILABLE_MONTHS.find((m) => m.key === selectedMonth) ??
      AVAILABLE_MONTHS[0],
    [selectedMonth]
  );

  const monthTransactions = useMemo(
    () =>
      transactions
        .filter((tx) => tx.date.startsWith(selectedMonth))
        .sort((a, b) => {
          if (a.date !== b.date) return b.date.localeCompare(a.date);
          return b.time.localeCompare(a.time);
        }),
    [transactions, selectedMonth]
  );

  const monthlyExpense = useMemo(
    () =>
      monthTransactions
        .filter((tx) => tx.type === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0),
    [monthTransactions]
  );

  const monthlyIncome = useMemo(
    () =>
      monthTransactions
        .filter((tx) => tx.type === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0),
    [monthTransactions]
  );

  const monthlyBalance = monthlyIncome - monthlyExpense;

  const groupTransactions = useCallback(
    (filter: 'all' | TransactionType): DailyGroup[] => {
      const filtered =
        filter === 'all'
          ? monthTransactions
          : monthTransactions.filter((tx) => tx.type === filter);

      const map = new Map<string, Transaction[]>();
      for (const tx of filtered) {
        const list = map.get(tx.date) ?? [];
        list.push(tx);
        map.set(tx.date, list);
      }

      return Array.from(map.entries())
        .sort(([d1], [d2]) => d2.localeCompare(d1))
        .map(([date, items]) => ({
          date,
          items,
          totalExpense: items
            .filter((i) => i.type === 'expense')
            .reduce((s, i) => s + i.amount, 0),
          totalIncome: items
            .filter((i) => i.type === 'income')
            .reduce((s, i) => s + i.amount, 0),
        }));
    },
    [monthTransactions]
  );

  // Compute account balances dynamically relative to initial seed transactions
  const accounts = useMemo(() => {
    const initialIds = new Set(INITIAL_TRANSACTIONS.map((t) => t.id));
    const currentIds = new Set(transactions.map((t) => t.id));

    return INITIAL_ACCOUNTS.map((acc) => {
      let delta = 0;
      for (const tx of transactions) {
        if (tx.accountId === acc.id && !initialIds.has(tx.id)) {
          delta += tx.type === 'income' ? tx.amount : -tx.amount;
        }
      }
      for (const initTx of INITIAL_TRANSACTIONS) {
        if (initTx.accountId === acc.id && !currentIds.has(initTx.id)) {
          delta -= initTx.type === 'income' ? initTx.amount : -initTx.amount;
        }
      }
      return {
        ...acc,
        balance: Math.max(0, acc.initialBalance + delta),
      };
    });
  }, [transactions]);

  const netWorth = useMemo(
    () => accounts.reduce((sum, acc) => sum + acc.balance, 0),
    [accounts]
  );

  const getStatsSnapshot = useCallback(
    (period: 'week' | 'month', flowType: TransactionType) => {
      // Recent 7 days window anchored on 2026-11-25..2026-12-01
      const weekDates = [
        { date: '2026-11-25', label: '周三', short: '11/25' },
        { date: '2026-11-26', label: '周四', short: '11/26' },
        { date: '2026-11-27', label: '周五', short: '11/27' },
        { date: '2026-11-28', label: '周六', short: '11/28' },
        { date: '2026-11-29', label: '周日', short: '11/29' },
        { date: '2026-11-30', label: '周一', short: '11/30' },
        { date: '2026-12-01', label: '周二', short: '12/01' },
      ];
      const weekDateSet = new Set(weekDates.map((d) => d.date));

      const scopedTransactions =
        period === 'week'
          ? transactions.filter(
              (tx) => tx.type === flowType && weekDateSet.has(tx.date)
            )
          : monthTransactions.filter((tx) => tx.type === flowType);

      const totalAmount = scopedTransactions.reduce(
        (sum, tx) => sum + tx.amount,
        0
      );
      const dayDivisor =
        period === 'week' ? 7 : selectedMonthMeta.daysInMonth;
      const dailyAverage = totalAmount / dayDivisor;

      const byCat = new Map<string, { amount: number; count: number }>();
      for (const tx of scopedTransactions) {
        const entry = byCat.get(tx.categoryId) ?? { amount: 0, count: 0 };
        entry.amount += tx.amount;
        entry.count += 1;
        byCat.set(tx.categoryId, entry);
      }

      const categoryStats: CategoryStatItem[] = Array.from(byCat.entries())
        .map(([categoryId, data]) => {
          const meta = getCategoryById(categoryId);
          return {
            categoryId,
            name: meta.name,
            amount: data.amount,
            percentage: totalAmount > 0 ? (data.amount / totalAmount) * 100 : 0,
            count: data.count,
            color: meta.chartColor,
            iconName: meta.iconName,
            badgeClass: meta.badgeClass,
          };
        })
        .sort((a, b) => b.amount - a.amount);

      const trendBars: TrendBarPoint[] =
        period === 'week'
          ? weekDates.map((d) => ({
              key: d.date,
              label: d.label,
              sublabel: d.short,
              amount: transactions
                .filter((tx) => tx.type === flowType && tx.date === d.date)
                .reduce((s, tx) => s + tx.amount, 0),
            }))
          : [
              '2026-07',
              '2026-08',
              '2026-09',
              '2026-10',
              '2026-11',
              '2026-12',
            ].map((monthKey) => {
              const hist = HISTORICAL_MONTH_TOTALS[monthKey];
              if (hist) {
                return {
                  key: monthKey,
                  label: hist.label,
                  sublabel: monthKey,
                  amount: flowType === 'expense' ? hist.expense : hist.income,
                };
              }
              const liveTotal = transactions
                .filter(
                  (tx) => tx.type === flowType && tx.date.startsWith(monthKey)
                )
                .reduce((s, tx) => s + tx.amount, 0);
              const monthNum = Number(monthKey.split('-')[1]);
              return {
                key: monthKey,
                label: `${monthNum}月`,
                sublabel: monthKey,
                amount: liveTotal,
              };
            });

      return {
        totalAmount,
        dailyAverage,
        categoryStats,
        trendBars,
      };
    },
    [transactions, monthTransactions, selectedMonthMeta]
  );

  const addTransaction = useCallback(
    (payload: {
      type: TransactionType;
      amount: number;
      categoryId: string;
      note: string;
      accountId: AccountId;
      date: string;
    }) => {
      const cat = getCategoryById(payload.categoryId);
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const newTx: Transaction = {
        id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: payload.type,
        amount: Number(payload.amount.toFixed(2)),
        categoryId: payload.categoryId,
        title: payload.note.trim() || cat.name,
        note: payload.note.trim(),
        accountId: payload.accountId,
        date: payload.date,
        time,
      };
      setTransactions((prev) => [newTx, ...prev]);
    },
    []
  );

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }, []);

  const setMonthlyBudget = useCallback((amount: number) => {
    if (Number.isFinite(amount) && amount >= 100) {
      setMonthlyBudgetState(Math.round(amount));
    }
  }, []);

  const togglePrivacyMasked = useCallback(() => {
    setPrivacyMaskedState((prev) => !prev);
  }, []);

  const resetDemoData = useCallback(() => {
    setTransactions([...INITIAL_TRANSACTIONS]);
    setMonthlyBudgetState(INITIAL_MONTHLY_BUDGET);
    setPrivacyMaskedState(false);
    setSelectedMonth(AVAILABLE_MONTHS[0].key);
  }, []);

  return {
    transactions,
    monthTransactions,
    selectedMonth,
    setSelectedMonth,
    selectedMonthMeta,
    monthlyExpense,
    monthlyIncome,
    monthlyBalance,
    monthlyBudget,
    setMonthlyBudget,
    privacyMasked,
    togglePrivacyMasked,
    groupTransactions,
    accounts,
    netWorth,
    getStatsSnapshot,
    addTransaction,
    deleteTransaction,
    resetDemoData,
  };
}
