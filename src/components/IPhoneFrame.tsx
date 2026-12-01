import React from 'react';
import { Wifi } from 'lucide-react';

export interface IPhoneFrameProps {
  readonly children: React.ReactNode;
  readonly isDark: boolean;
  readonly overlay?: React.ReactNode;
  readonly isOverlayOpen?: boolean;
}

export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({
  children,
  isDark,
  overlay,
  isOverlayOpen = false,
}) => {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center sm:py-6 sm:px-4 bg-ios-bg dark:bg-black sm:bg-ios-studio sm:dark:bg-zinc-950 transition-colors duration-300">
      {/* Desktop subtle device wrapper; edge-to-edge full screen on < 640px mobile viewports */}
      <div className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:rounded-[52px] sm:p-[10px] sm:bg-gradient-to-b sm:from-zinc-700 sm:via-zinc-800 sm:to-zinc-900 sm:shadow-ios-phone sm:ring-1 sm:ring-black/15 dark:sm:ring-white/15 flex flex-col">
        {/* Decorative hardware side buttons (desktop only) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[128px] w-[3px] h-7 rounded-l-sm bg-zinc-600"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[174px] w-[3px] h-12 rounded-l-sm bg-zinc-600"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -left-[3px] top-[234px] w-[3px] h-12 rounded-l-sm bg-zinc-600"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-[192px] w-[3px] h-16 rounded-r-sm bg-zinc-600"
        />

        {/* Inner iPhone Screen */}
        <div className="relative flex-1 w-full h-full bg-ios-bg dark:bg-black sm:rounded-[42px] overflow-hidden flex flex-col transition-colors duration-300">
          {/* Desktop Simulated Status Bar + Dynamic Island */}
          <div
            aria-hidden="true"
            className={`hidden sm:flex items-center justify-between px-7 pt-3 pb-1.5 shrink-0 select-none z-20 ${
              isDark ? 'text-white' : 'text-black'
            }`}
          >
            <span className="text-[14px] font-semibold tracking-tight tabular-nums w-12">
              15:25
            </span>
            <div className="w-[108px] h-[30px] rounded-full bg-black flex items-center justify-end pr-2.5 shadow-inner ring-1 ring-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-900 ring-1 ring-zinc-700/60" />
            </div>
            <div className="flex items-center gap-1.5 w-12 justify-end">
              <div className="flex items-end gap-[1.5px] h-2.5">
                <span className="w-[2.5px] h-1 rounded-full bg-current" />
                <span className="w-[2.5px] h-1.5 rounded-full bg-current" />
                <span className="w-[2.5px] h-2 rounded-full bg-current" />
                <span className="w-[2.5px] h-2.5 rounded-full bg-current" />
              </div>
              <Wifi className="w-3.5 h-3.5" strokeWidth={2.4} />
              <div className="w-5 h-2.5 rounded-[3px] border border-current/50 p-[1.5px] flex items-center">
                <div className="w-full h-full rounded-[1px] bg-current" />
              </div>
            </div>
          </div>

          {/* Main App Viewport (made inert when a modal sheet is open) */}
          <div
            className="relative flex-1 min-h-0 flex flex-col overflow-hidden"
            {...(isOverlayOpen ? { inert: true } : {})}
          >
            {children}
          </div>

          {/* Scoped Modal / Sheet Overlay Layer inside Phone Screen */}
          {overlay}

          {/* Home Indicator Bar (desktop simulator) */}
          <div
            aria-hidden="true"
            className="hidden sm:flex justify-center pb-2 pt-1 pointer-events-none z-30"
          >
            <div className="w-32 h-1 rounded-full bg-ios-ink/25 dark:bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPhoneFrame;
