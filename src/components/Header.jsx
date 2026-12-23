import React from 'react';
import { Volume2, VolumeX, Sun, Moon, Sparkles } from 'lucide-react';

export function Header({ isMuted, onToggleMute, theme, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between gap-4 pb-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4E7] bg-white shadow-sm dark:border-[#27272A] dark:bg-[#18181B]">
          <Sparkles className="h-4 w-4 text-[#18181B] dark:text-[#FAFAFA]" strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
            DecideFast
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            One-minute decision maker
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute sound effects' : 'Mute sound effects'}
          title={isMuted ? 'Unmute sound' : 'Mute sound'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#18181B] focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-[#27272A] dark:bg-[#18181B] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-[#FAFAFA]"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#18181B] focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-[#27272A] dark:bg-[#18181B] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-[#FAFAFA]"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4" strokeWidth={1.75} />
          ) : (
            <Moon className="h-4 w-4" strokeWidth={1.75} />
          )}
        </button>
      </div>
    </header>
  );
}
