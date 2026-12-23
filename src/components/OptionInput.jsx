import React, { useState, useRef } from 'react';
import { Plus } from 'lucide-react';

export function OptionInput({ onAdd, optionCount, maxOptions, disabled }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);
  const isAtLimit = optionCount >= maxOptions;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || isAtLimit || disabled) return;

    const added = onAdd(trimmed);
    if (added) {
      setValue('');
      inputRef.current?.focus();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex items-center gap-2 rounded-xl border border-[#E4E4E7] bg-white p-1.5 shadow-sm transition-colors focus-within:border-zinc-400 dark:border-[#27272A] dark:bg-[#18181B] dark:focus-within:border-zinc-600">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled || isAtLimit}
          maxLength={80}
          placeholder={
            isAtLimit
              ? `Maximum of ${maxOptions} options reached`
              : 'Add an option (e.g. Pizza, Ramen, Tacos)...'
          }
          aria-label="Add a new option"
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-[#18181B] placeholder:text-zinc-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:text-[#FAFAFA] dark:placeholder:text-zinc-500"
        />
        <button
          type="submit"
          disabled={disabled || isAtLimit || !value.trim()}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#18181B] px-3.5 text-sm font-medium text-[#FAFAFA] transition-all hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#FAFAFA] dark:text-[#18181B] dark:hover:bg-zinc-200"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Add</span>
        </button>
      </div>
    </form>
  );
}
