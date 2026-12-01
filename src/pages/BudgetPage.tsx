import React, { useState } from 'react';
import { APP_COPY } from '../data/mockData';
import { ThemePreference } from '../types/ledger';
import AccountsGrid, { AccountWithBalance } from '../components/AccountsGrid';
import BudgetProgressCard from '../components/BudgetProgressCard';
import SettingsCard from '../components/SettingsCard';

export interface BudgetPageProps {
  readonly monthLabel: string;
  readonly monthlyBudget: number;
  readonly monthlyExpense: number;
  readonly accounts: readonly AccountWithBalance[];
  readonly netWorth: number;
  readonly privacyMasked: boolean;
  readonly onTogglePrivacy: () => void;
  readonly isDark: boolean;
  readonly themePreference: ThemePreference;
  readonly onToggleDarkMode: () => void;
  readonly onSetThemePreference: (pref: ThemePreference) => void;
  readonly onOpenEditBudget: () => void;
  readonly onResetDemoData: () => void;
}

export const BudgetPage: React.FC<BudgetPageProps> = ({
  monthLabel,
  monthlyBudget,
  monthlyExpense,
  accounts,
  netWorth,
  privacyMasked,
  onTogglePrivacy,
  isDark,
  themePreference,
  onToggleDarkMode,
  onSetThemePreference,
  onOpenEditBudget,
  onResetDemoData,
}) => {
  const [resetFeedback, setResetFeedback] = useState<string | null>(null);

  const handleReset = () => {
    onResetDemoData();
    setResetFeedback(APP_COPY.budget.resetConfirmText);
    window.setTimeout(() => setResetFeedback(null), 2200);
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-3 pb-8 space-y-5">
      <header className="flex items-baseline justify-between pt-1">
        <h1 className="text-[22px] font-bold tracking-tight text-ios-ink dark:text-white">
          {APP_COPY.budget.title}
        </h1>
        <button
          type="button"
          onClick={onOpenEditBudget}
          className="text-sm font-semibold text-ios-blue active:opacity-60 transition-opacity"
        >
          调整预算
        </button>
      </header>

      <BudgetProgressCard
        monthLabel={monthLabel}
        monthlyBudget={monthlyBudget}
        monthlyExpense={monthlyExpense}
        masked={privacyMasked}
        onOpenEditBudget={onOpenEditBudget}
      />

      <AccountsGrid
        accounts={accounts}
        netWorth={netWorth}
        masked={privacyMasked}
      />

      <SettingsCard
        isDark={isDark}
        themePreference={themePreference}
        onToggleDarkMode={onToggleDarkMode}
        onSetThemePreference={onSetThemePreference}
        privacyMasked={privacyMasked}
        onTogglePrivacy={onTogglePrivacy}
        onResetDemoData={handleReset}
        resetFeedback={resetFeedback}
      />

      <p className="text-center text-[11px] text-ios-muted dark:text-zinc-500 pt-1">
        记帐能手 · Apple HIG 极简记账原型
      </p>
    </div>
  );
};

export default BudgetPage;
