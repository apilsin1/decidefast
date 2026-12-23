import React, { useState, useRef, useEffect } from 'react';
import { Pencil, X, Check, Share2, Trash2 } from 'lucide-react';

export function OptionList({
  options,
  activeOptionId,
  winnerId,
  excludedIds,
  excludePrevious,
  isRolling,
  onEdit,
  onDelete,
  onClearAll,
  onShare,
  maxOptions,
}) {
  const [editingId, setEditingId] = useState(null);
  const [draftLabel, setDraftLabel] = useState('');
  const editInputRef = useRef(null);

  useEffect(() => {
    if (editingId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingId]);

  useEffect(() => {
    if (isRolling && editingId) {
      setEditingId(null);
      setDraftLabel('');
    }
  }, [isRolling, editingId]);

  const startEditing = (option) => {
    if (isRolling) return;
    setEditingId(option.id);
    setDraftLabel(option.label);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setDraftLabel('');
  };

  const commitEditing = (id) => {
    const trimmed = draftLabel.trim();
    if (trimmed) {
      onEdit(id, trimmed);
    }
    setEditingId(null);
    setDraftLabel('');
  };

  return (
    <section
      aria-label="Options list"
      className="rounded-xl border border-[#E4E4E7] bg-white shadow-sm dark:border-[#27272A] dark:bg-[#18181B]"
    >
      <div className="flex items-center justify-between border-b border-[#E4E4E7] px-4 py-3 dark:border-[#27272A]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Options
          </span>
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 text-xs font-medium tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {options.length}/{maxOptions}
          </span>
          {options.length === 1 && (
            <span className="text-xs text-zinc-400 dark:text-zinc-500">
              Add 1 more
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onShare}
            disabled={options.length === 0 || isRolling}
            aria-label="Share list"
            title="Share list"
            className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-[#18181B] disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-[#FAFAFA]"
          >
            <Share2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="hidden sm:inline">Share</span>
          </button>

          {options.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              disabled={isRolling}
              className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Clear all</span>
            </button>
          )}
        </div>
      </div>

      {options.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Your list is empty.
          </p>
          <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
            Add 2 to {maxOptions} choices above or load a starter template below.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
          {options.map((option, index) => {
            const isHighlighted = activeOptionId === option.id;
            const isWinner = !isRolling && winnerId === option.id;
            const isExcluded =
              excludePrevious && excludedIds.includes(option.id);
            const isEditing = editingId === option.id;

            return (
              <li
                key={option.id}
                className={`group flex items-center justify-between gap-3 px-4 py-2.5 transition-all duration-100 ${
                  isHighlighted
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : isWinner
                    ? 'bg-zinc-100/90 dark:bg-zinc-800/70'
                    : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                }`}
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    className={`w-5 shrink-0 text-xs font-medium tabular-nums ${
                      isHighlighted
                        ? 'text-zinc-300 dark:text-zinc-600'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {index + 1}
                  </span>

                  {isEditing ? (
                    <input
                      ref={editInputRef}
                      type="text"
                      value={draftLabel}
                      maxLength={80}
                      onChange={(e) => setDraftLabel(e.target.value)}
                      onBlur={() => commitEditing(option.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          commitEditing(option.id);
                        } else if (e.key === 'Escape') {
                          e.preventDefault();
                          cancelEditing();
                        }
                      }}
                      aria-label={`Edit ${option.label}`}
                      className="min-w-0 flex-1 rounded-md border border-zinc-300 bg-white px-2 py-1 text-sm text-[#18181B] focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-[#09090B] dark:text-[#FAFAFA]"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => startEditing(option)}
                      disabled={isRolling}
                      title="Click to edit"
                      className={`min-w-0 flex-1 truncate text-left text-sm font-medium transition-opacity focus:outline-none ${
                        isExcluded && !isHighlighted
                          ? 'text-zinc-400 line-through dark:text-zinc-500'
                          : ''
                      }`}
                    >
                      {option.label}
                    </button>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  {isExcluded && !isEditing && (
                    <span
                      className={`mr-1 rounded px-1.5 py-0.5 text-[11px] font-medium ${
                        isHighlighted
                          ? 'bg-white/20 text-white dark:bg-zinc-900/15 dark:text-zinc-900'
                          : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                      }`}
                    >
                      Picked
                    </span>
                  )}

                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => commitEditing(option.id)}
                        aria-label="Save edit"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-600 hover:bg-zinc-200 hover:text-[#18181B] dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-white"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={cancelEditing}
                        aria-label="Cancel edit"
                        className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-200 hover:text-zinc-700 dark:hover:bg-zinc-700 dark:hover:text-zinc-200"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={2} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => startEditing(option)}
                        disabled={isRolling}
                        aria-label={`Edit ${option.label}`}
                        title="Edit"
                        className={`flex h-7 w-7 items-center justify-center rounded-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 disabled:pointer-events-none disabled:opacity-0 ${
                          isHighlighted
                            ? 'text-zinc-300 hover:bg-white/10 hover:text-white dark:text-zinc-600 dark:hover:bg-zinc-900/10'
                            : 'text-zinc-400 hover:bg-zinc-200/70 hover:text-[#18181B] dark:hover:bg-zinc-700/70 dark:hover:text-[#FAFAFA]'
                        }`}
                      >
                        <Pencil className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(option.id)}
                        disabled={isRolling}
                        aria-label={`Remove ${option.label}`}
                        title="Remove"
                        className={`flex h-7 w-7 items-center justify-center rounded-md transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 disabled:pointer-events-none disabled:opacity-0 ${
                          isHighlighted
                            ? 'text-zinc-300 hover:bg-white/10 hover:text-white dark:text-zinc-600 dark:hover:bg-zinc-900/10'
                            : 'text-zinc-400 hover:bg-zinc-200/70 hover:text-red-600 dark:hover:bg-zinc-700/70 dark:hover:text-red-400'
                        }`}
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
