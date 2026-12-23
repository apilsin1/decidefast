import React from 'react';
import { Check } from 'lucide-react';

export function Toast({ message, visible }) {
  if (!visible || !message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-toast-in pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-zinc-800 bg-[#18181B] px-3.5 py-2 text-xs font-medium text-[#FAFAFA] shadow-lg dark:border-zinc-200 dark:bg-[#FAFAFA] dark:text-[#18181B]"
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      <span>{message}</span>
    </div>
  );
}
