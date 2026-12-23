import React from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';

export function WinnerCard({
  winner,
  excludePrevious,
  onToggleExclude,
  onPickAgain,
  onResetExclusions,
  remainingCount,
  totalCount,
  isRolling,
}) {
  if (!winner) return null;

  const isExhausted = excludePrevious && remainingCount === 0;

  return (
    <section
      aria-live="polite"
      className="animate-fade-in-up rounded-xl border border-[#E4E4E7] bg-white p-5 shadow-sm dark:border-[#27272A] dark:bg-[#18181B]"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
          Decision made
        </span>

        {excludePrevious && (
          <span className="text-xs font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
            {remainingCount} of {totalCount} left
          </span>
        )}
      </div>

      <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl dark:text-[#FAFAFA]">
        {winner.label}
      </p>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#E4E4E7] pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#27272A]">
        <label className="inline-flex cursor-pointer select-none items-center gap-2.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <button
            type="button"
            role="switch"
            aria-checked={excludePrevious}
            onClick={onToggleExclude}
            disabled={isRolling}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 disabled:cursor-not-allowed disabled:opacity-50 ${
              excludePrevious
                ? 'bg-[#18181B] dark:bg-[#FAFAFA]'
                : 'bg-zinc-200 dark:bg-zinc-700'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform dark:bg-[#18181B] ${
                excludePrevious ? 'translate-x-[18px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
          <span>Exclude previous winner</span>
        </label>

        <div className="flex items-center gap-2">
          {excludePrevious && remainingCount < totalCount && !isExhausted && (
            <button
              type="button"
              onClick={onResetExclusions}
              disabled={isRolling}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E4E4E7] px-3 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#18181B] disabled:opacity-40 dark:border-[#27272A] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-[#FAFAFA]"
            >
              Reset
            </button>
          )}

          <button
            type="button"
            onClick={isExhausted ? onResetExclusions : onPickAgain}
            disabled={isRolling}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#18181B] px-4 text-sm font-medium text-[#FAFAFA] transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:flex-initial dark:bg-[#FAFAFA] dark:text-[#18181B] dark:hover:bg-zinc-200"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} />
            <span>{isExhausted ? 'Reset & pick again' : 'Pick again'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
