import React, { useState } from 'react';
import BottomTabBar from './components/BottomTabBar';
import BudgetEditSheet from './components/BudgetEditSheet';
import IPhoneFrame from './components/IPhoneFrame';
import QuickAddSheet from './components/QuickAddSheet';
import TransactionDetailSheet from './components/TransactionDetailSheet';
import { useLedgerStore } from './hooks/useLedgerStore';
import { useTheme } from './hooks/useTheme';
import BudgetPage from './pages/BudgetPage';
import LedgerPage from './pages/LedgerPage';
import StatsPage from './pages/StatsPage';
import { TabId, Transaction } from './types/ledger';

export interface AppProps {
  readonly initialTab?: TabId;
}

export const App: React.FC<AppProps> = ({ initialTab = 'ledger' }) => {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [budgetEditOpen, setBudgetEditOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const {
    preference,
    isDark,
    toggleDarkMode,
    setThemePreference,
  } = useTheme();

  const {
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
  } = useLedgerStore();

  const isOverlayOpen =
    quickAddOpen || budgetEditOpen || selectedTx !== null;

  const overlayLayer = (
    <>
      <QuickAddSheet
        isOpen={quickAddOpen}
        selectedMonth={selectedMonth}
        onClose={() => setQuickAddOpen(false)}
        onSubmit={addTransaction}
      />
      <TransactionDetailSheet
        transaction={selectedTx}
        masked={privacyMasked}
        onClose={() => setSelectedTx(null)}
        onDelete={deleteTransaction}
      />
      <BudgetEditSheet
        isOpen={budgetEditOpen}
        currentBudget={monthlyBudget}
        onClose={() => setBudgetEditOpen(false)}
        onSave={setMonthlyBudget}
      />
    </>
  );

  return (
    <IPhoneFrame
      isDark={isDark}
      overlay={overlayLayer}
      isOverlayOpen={isOverlayOpen}
    >
      {activeTab === 'ledger' && (
        <LedgerPage
          selectedMonth={selectedMonth}
          selectedMonthMeta={selectedMonthMeta}
          onSelectMonth={setSelectedMonth}
          monthlyExpense={monthlyExpense}
          monthlyIncome={monthlyIncome}
          monthlyBalance={monthlyBalance}
          monthlyBudget={monthlyBudget}
          privacyMasked={privacyMasked}
          onTogglePrivacy={togglePrivacyMasked}
          groupTransactions={groupTransactions}
          onSelectTransaction={setSelectedTx}
          onNavigateToStats={() => setActiveTab('stats')}
        />
      )}

      {activeTab === 'stats' && (
        <StatsPage
          selectedMonth={selectedMonth}
          selectedMonthMeta={selectedMonthMeta}
          onSelectMonth={setSelectedMonth}
          privacyMasked={privacyMasked}
          getStatsSnapshot={getStatsSnapshot}
        />
      )}

      {activeTab === 'budget' && (
        <BudgetPage
          monthLabel={selectedMonthMeta.label}
          monthlyBudget={monthlyBudget}
          monthlyExpense={monthlyExpense}
          accounts={accounts}
          netWorth={netWorth}
          privacyMasked={privacyMasked}
          onTogglePrivacy={togglePrivacyMasked}
          isDark={isDark}
          themePreference={preference}
          onToggleDarkMode={toggleDarkMode}
          onSetThemePreference={setThemePreference}
          onOpenEditBudget={() => setBudgetEditOpen(true)}
          onResetDemoData={resetDemoData}
        />
      )}

      <BottomTabBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenQuickAdd={() => setQuickAddOpen(true)}
      />
    </IPhoneFrame>
  );
};

export default App;
