import React from 'react';
import { BarChart3, Plus, ReceiptText, Wallet } from 'lucide-react';
import { APP_COPY } from '../data/mockData';
import { TabId } from '../types/ledger';

export interface BottomTabBarProps {
  readonly activeTab: TabId;
  readonly onSelectTab: (tab: TabId) => void;
  readonly onOpenQuickAdd: () => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onSelectTab,
  onOpenQuickAdd,
}) => {
  const tabs: readonly {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }[] = [
    { id: 'ledger', label: APP_COPY.tabs.ledger, icon: ReceiptText },
    { id: 'stats', label: APP_COPY.tabs.stats, icon: BarChart3 },
    { id: 'budget', label: APP_COPY.tabs.budget, icon: Wallet },
  ];

  return (
    <nav
      aria-label="主导航"
      className="shrink-0 z-20 bg-ios-nav dark:bg-zinc-900/80 backdrop-blur-xl border-t border-ios-sep dark:border-zinc-800/80 pb-safe transition-colors duration-300"
    >
      <div className="h-[62px] px-3 grid grid-cols-4 items-center">
        {tabs.slice(0, 2).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center h-full gap-0.5 active:scale-90 transition-all ${
                isActive
                  ? 'text-ios-blue'
                  : 'text-ios-muted dark:text-zinc-400 hover:text-ios-ink dark:hover:text-white'
              }`}
            >
              <Icon className="w-[22px] h-[22px]" strokeWidth={isActive ? 2.3 : 1.8} />
              <span className={`text-[10px] tracking-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}

        {/* Central-Right Prominent Quick Add CTA */}
        <div className="flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={onOpenQuickAdd}
            aria-label={APP_COPY.tabs.quickAdd}
            className="w-12 h-9 rounded-full bg-ios-blue text-white shadow-md shadow-ios-blue/30 flex items-center justify-center active:scale-90 hover:brightness-105 transition-all"
          >
            <Plus className="w-5 h-5" strokeWidth={2.6} />
          </button>
          <span className="text-[10px] font-semibold text-ios-blue mt-0.5 tracking-tight">
            {APP_COPY.tabs.quickAdd}
          </span>
        </div>

        {/* Third Tab: Budget & Settings */}
        {tabs.slice(2).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center h-full gap-0.5 active:scale-90 transition-all ${
                isActive
                  ? 'text-ios-blue'
                  : 'text-ios-muted dark:text-zinc-400 hover:text-ios-ink dark:hover:text-white'
              }`}
            >
              <Icon className="w-[22px] h-[22px]" strokeWidth={isActive ? 2.3 : 1.8} />
              <span className={`text-[10px] tracking-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomTabBar;
