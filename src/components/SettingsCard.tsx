import React from 'react';
import { ChevronRight, EyeOff, Moon, RotateCcw, Sun } from 'lucide-react';
import { APP_COPY } from '../data/mockData';
import { ThemePreference } from '../types/ledger';

export interface SettingsCardProps {
  readonly isDark: boolean;
  readonly themePreference: ThemePreference;
  readonly onToggleDarkMode: () => void;
  readonly onSetThemePreference: (pref: ThemePreference) => void;
  readonly privacyMasked: boolean;
  readonly onTogglePrivacy: () => void;
  readonly onResetDemoData: () => void;
  readonly resetFeedback: string | null;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({
  isDark,
  themePreference,
  onToggleDarkMode,
  onSetThemePreference,
  privacyMasked,
  onTogglePrivacy,
  onResetDemoData,
  resetFeedback,
}) => {
  return (
    <section aria-label="偏好与外观设置" className="space-y-2.5">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-[15px] font-bold text-ios-ink dark:text-white">
          {APP_COPY.budget.settingsTitle}
        </h3>
        {themePreference !== 'system' && (
          <button
            type="button"
            onClick={() => onSetThemePreference('system')}
            className="text-[11px] font-medium text-ios-blue active:opacity-60 transition-opacity"
          >
            {APP_COPY.budget.followSystemLabel}
          </button>
        )}
      </div>

      <div className="rounded-ios bg-ios-card dark:bg-zinc-900 border border-ios-sep dark:border-zinc-800 shadow-ios overflow-hidden transition-colors duration-300">
        {/* Dark Mode One-Tap Switch */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-ios-sep dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-ios-indigo/12 text-ios-indigo flex items-center justify-center">
              {isDark ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </div>
            <div>
              <p className="text-[14px] font-medium text-ios-ink dark:text-white">
                {APP_COPY.budget.darkModeLabel}
              </p>
              <p className="text-[11px] text-ios-muted dark:text-zinc-400">
                {themePreference === 'system'
                  ? `当前跟随系统（${isDark ? '深色' : '浅色'}）`
                  : APP_COPY.budget.darkModeDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={APP_COPY.budget.darkModeLabel}
            onClick={onToggleDarkMode}
            className={`relative w-[51px] h-[31px] rounded-full transition-colors duration-200 p-[2px] shrink-0 ${
              isDark ? 'bg-ios-green' : 'bg-ios-secondary dark:bg-zinc-700'
            }`}
          >
            <span
              className={`block w-[27px] h-[27px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                isDark ? 'translate-x-[20px]' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Privacy Mask Switch */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-ios-sep dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-ios-blue/12 text-ios-blue flex items-center justify-center">
              <EyeOff className="w-[18px] h-[18px]" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-ios-ink dark:text-white">
                {APP_COPY.budget.privacyModeLabel}
              </p>
              <p className="text-[11px] text-ios-muted dark:text-zinc-400">
                {APP_COPY.budget.privacyModeDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={privacyMasked}
            aria-label={APP_COPY.budget.privacyModeLabel}
            onClick={onTogglePrivacy}
            className={`relative w-[51px] h-[31px] rounded-full transition-colors duration-200 p-[2px] shrink-0 ${
              privacyMasked ? 'bg-ios-blue' : 'bg-ios-secondary dark:bg-zinc-700'
            }`}
          >
            <span
              className={`block w-[27px] h-[27px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                privacyMasked ? 'translate-x-[20px]' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Reset Demo Data */}
        <button
          type="button"
          onClick={onResetDemoData}
          className="w-full flex items-center justify-between px-4 py-3.5 text-left hover:bg-ios-tertiary/60 dark:hover:bg-zinc-800/60 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-ios-orange/12 text-ios-orange flex items-center justify-center">
              <RotateCcw className="w-[18px] h-[18px]" />
            </div>
            <div>
              <p className="text-[14px] font-medium text-ios-ink dark:text-white">
                {APP_COPY.budget.resetDataLabel}
              </p>
              <p className="text-[11px] text-ios-muted dark:text-zinc-400">
                {resetFeedback ?? APP_COPY.budget.resetDataDesc}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-ios-muted dark:text-zinc-500" />
        </button>
      </div>
    </section>
  );
};

export default SettingsCard;
