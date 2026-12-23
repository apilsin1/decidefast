import React, { useState, useEffect, useRef } from 'react';
import { Bookmark, BookmarkPlus, Trash2, X } from 'lucide-react';
import { DEFAULT_PRESETS } from '../utils/defaultPresets.js';

export function PresetsBar({
  customPresets,
  currentOptionsCount,
  onLoadPreset,
  onSavePreset,
  onDeletePreset,
  disabled,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [presetName, setPresetName] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isModalOpen) {
      setTimeout(() => nameInputRef.current?.focus(), 40);
    }
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleSaveSubmit = (e) => {
    e.preventDefault();
    const trimmed = presetName.trim();
    if (!trimmed || currentOptionsCount < 2) return;

    onSavePreset(trimmed);
    setPresetName('');
  };

  return (
    <>
      <section aria-label="Templates and presets" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Quick templates
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              disabled={disabled}
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#27272A] dark:bg-[#18181B] dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {currentOptionsCount >= 2 ? (
                <BookmarkPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
              ) : (
                <Bookmark className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>
                Saved{customPresets.length > 0 ? ` (${customPresets.length})` : ''}
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DEFAULT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onLoadPreset(preset)}
              disabled={disabled}
              className="inline-flex h-8 items-center rounded-lg border border-[#E4E4E7] bg-white px-3 text-xs font-medium text-zinc-700 shadow-sm transition-all hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#27272A] dark:bg-[#18181B] dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800/80"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </section>

      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Saved presets"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-t-2xl border border-[#E4E4E7] bg-white p-5 shadow-xl sm:rounded-2xl dark:border-[#27272A] dark:bg-[#18181B]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4">
              <div>
                <h2 className="text-base font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                  Custom Presets
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Save your current list or load a saved set.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close presets drawer"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-[#18181B] dark:hover:bg-zinc-800 dark:hover:text-[#FAFAFA]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <form onSubmit={handleSaveSubmit} className="mb-4 flex gap-2">
              <input
                ref={nameInputRef}
                type="text"
                value={presetName}
                onChange={(e) => setPresetName(e.target.value)}
                maxLength={40}
                disabled={currentOptionsCount < 2}
                placeholder={
                  currentOptionsCount < 2
                    ? 'Add at least 2 options to save'
                    : 'Name current list (e.g. Friday Dinner)'
                }
                aria-label="New preset name"
                className="min-w-0 flex-1 rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 text-sm text-[#18181B] placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#FAFAFA] dark:placeholder:text-zinc-500"
              />
              <button
                type="submit"
                disabled={currentOptionsCount < 2 || !presetName.trim()}
                className="shrink-0 rounded-lg bg-[#18181B] px-3.5 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#FAFAFA] dark:text-[#18181B] dark:hover:bg-zinc-200"
              >
                Save
              </button>
            </form>

            <div className="thin-scrollbar max-h-64 overflow-y-auto">
              {customPresets.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#E4E4E7] px-4 py-6 text-center dark:border-[#27272A]">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    No saved presets yet.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {customPresets.map((preset) => (
                    <li
                      key={preset.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-2.5 dark:border-[#27272A] dark:bg-[#09090B]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onLoadPreset(preset);
                          setIsModalOpen(false);
                        }}
                        className="min-w-0 flex-1 text-left focus:outline-none"
                      >
                        <div className="truncate text-sm font-medium text-[#18181B] dark:text-[#FAFAFA]">
                          {preset.name}
                        </div>
                        <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {preset.options.length} options ·{' '}
                          {preset.options.slice(0, 3).join(', ')}
                          {preset.options.length > 3 ? '...' : ''}
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeletePreset(preset.id)}
                        aria-label={`Delete ${preset.name}`}
                        title="Delete preset"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-200/70 hover:text-red-600 dark:hover:bg-zinc-800 dark:hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
