import React, { useEffect, useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { BUDGET_PRESETS } from '../data/mockData';
import { formatCurrency } from '../utils/formatters';

export interface BudgetEditSheetProps {
  readonly isOpen: boolean;
  readonly currentBudget: number;
  readonly onClose: () => void;
  readonly onSave: (nextBudget: number) => void;
}

export const BudgetEditSheet: React.FC<BudgetEditSheetProps> = ({
  isOpen,
  currentBudget,
  onClose,
  onSave,
}) => {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOutsideRef = useRef(false);

  const [draft, setDraft] = useState<number>(currentBudget);

  useEffect(() => {
    if (isOpen) {
      setDraft(currentBudget);
    }
  }, [isOpen, currentBudget]);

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
              调整月度总预算
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭预算编辑"
            className="w-8 h-8 rounded-full bg-ios-tertiary dark:bg-zinc-800 flex items-center justify-center text-ios-muted dark:text-zinc-400 active:scale-90 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center space-y-1">
          <p className="text-xs text-ios-muted dark:text-zinc-400">
            月度消费上限（滑块或快捷预设）
          </p>
          <p className="text-3xl font-extrabold text-ios-ink dark:text-white tabular-nums">
            ¥ {formatCurrency(draft, false)}
          </p>
        </div>

        <div className="space-y-2">
          <input
            type="range"
            min={1000}
            max={20000}
            step={200}
            value={draft}
            onChange={(e) => setDraft(Number(e.target.value))}
            aria-label="月度预算滑块"
            className="w-full accent-ios-blue cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-ios-muted dark:text-zinc-400 tabular-nums">
            <span>¥1,000</span>
            <span>¥10,000</span>
            <span>¥20,000</span>
          </div>
        </div>

        {/* Preset Pills */}
        <div className="flex flex-wrap gap-2 justify-center">
          {BUDGET_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setDraft(preset)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold tabular-nums active:scale-95 transition-all ${
                draft === preset
                  ? 'bg-ios-blue text-white'
                  : 'bg-ios-tertiary dark:bg-zinc-800 text-ios-ink dark:text-white'
              }`}
            >
              ¥{preset.toLocaleString('zh-CN')}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            onSave(draft);
            onClose();
          }}
          className="w-full py-3.5 rounded-2xl bg-ios-blue text-white font-semibold text-sm shadow-sm active:scale-[0.98] transition-transform"
        >
          保存预算设置
        </button>
      </div>
    </dialog>
  );
};

export default BudgetEditSheet;
