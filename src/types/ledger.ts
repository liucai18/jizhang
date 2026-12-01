export type TransactionType = 'expense' | 'income';

export type TabId = 'ledger' | 'stats' | 'budget';

export type AccountId = 'wechat' | 'alipay' | 'bank' | 'cash';

export type ThemePreference = 'system' | 'light' | 'dark';

export interface CategoryMeta {
  readonly id: string;
  readonly name: string;
  readonly type: TransactionType;
  readonly iconName: string;
  readonly badgeClass: string;
  readonly ringClass: string;
  readonly chartColor: string;
}

export interface AccountInfo {
  readonly id: AccountId;
  readonly name: string;
  readonly subtitle: string;
  readonly tag: string;
  readonly initialBalance: number;
  readonly iconName: string;
  readonly badgeClass: string;
}

export interface Transaction {
  readonly id: string;
  readonly type: TransactionType;
  readonly amount: number;
  readonly categoryId: string;
  readonly title: string;
  readonly note: string;
  readonly accountId: AccountId;
  readonly date: string; // YYYY-MM-DD
  readonly time: string; // HH:mm
}

export interface MonthOption {
  readonly key: string; // YYYY-MM
  readonly label: string;
  readonly daysInMonth: number;
}
