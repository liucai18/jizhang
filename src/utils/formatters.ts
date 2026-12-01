import { ALL_CATEGORIES, INITIAL_ACCOUNTS } from '../data/mockData';
import { AccountId, AccountInfo, CategoryMeta } from '../types/ledger';

export function formatCurrency(value: number, masked = false): string {
  if (masked) {
    return '••••';
  }
  return value.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatSignedCurrency(
  value: number,
  type: 'expense' | 'income',
  masked = false
): string {
  if (masked) {
    return type === 'income' ? '+¥ ••••' : '-¥ ••••';
  }
  const formatted = formatCurrency(Math.abs(value), false);
  return type === 'income' ? `+¥ ${formatted}` : `-¥ ${formatted}`;
}

export function formatChineseDateLabel(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const dateObj = new Date(year, month - 1, day);
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const weekday = weekdays[dateObj.getDay()] ?? '';
  const prefix =
    dateStr === '2026-12-01'
      ? '今天 · '
      : dateStr === '2026-11-30'
        ? '昨天 · '
        : '';
  return `${prefix}${month}月${day}日 ${weekday}`;
}

export function getCategoryById(id: string): CategoryMeta {
  return (
    ALL_CATEGORIES.find((cat) => cat.id === id) ?? ALL_CATEGORIES[0]
  );
}

export function getAccountById(id: AccountId): AccountInfo {
  return (
    INITIAL_ACCOUNTS.find((acc) => acc.id === id) ?? INITIAL_ACCOUNTS[0]
  );
}
