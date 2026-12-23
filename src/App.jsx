import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Shuffle } from 'lucide-react';
import { Header } from './components/Header.jsx';
import { OptionInput } from './components/OptionInput.jsx';
import { OptionList } from './components/OptionList.jsx';
import { WinnerCard } from './components/WinnerCard.jsx';
import { PresetsBar } from './components/PresetsBar.jsx';
import { Toast } from './components/Toast.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { useSound } from './hooks/useSound.js';
import { getOptionsFromUrl, copyShareUrl } from './utils/shareUrl.js';

const MAX_OPTIONS = 12;

function createOption(label) {
  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  return { id, label };
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [theme, setTheme] = useLocalStorage('decidefast_theme', getInitialTheme);
  const [customPresets, setCustomPresets] = useLocalStorage(
    'decidefast_custom_presets',
    []
  );
  const { isMuted, toggleMute, playClick, playTick, playChime } = useSound();

  const [options, setOptions] = useState(() => {
    const shared = getOptionsFromUrl();
    return shared.map((label) => createOption(label));
  });
  const [isRolling, setIsRolling] = useState(false);
  const [activeOptionId, setActiveOptionId] = useState(null);
  const [winnerId, setWinnerId] = useState(null);
  const [excludePrevious, setExcludePrevious] = useState(false);
  const [excludedIds, setExcludedIds] = useState([]);

  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);
  const rollTimersRef = useRef([]);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Clean up any active animation/toast timers on unmount
  useEffect(() => {
    return () => {
      rollTimersRef.current.forEach(clearTimeout);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, visible: true });
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2200);
  }, []);

  const toggleTheme = useCallback(() => {
    playClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [playClick, setTheme]);

  const handleToggleMute = useCallback(() => {
    toggleMute();
  }, [toggleMute]);

  const clearDecisionState = useCallback(() => {
    setWinnerId(null);
    setActiveOptionId(null);
    setExcludedIds([]);
  }, []);

  const handleAddOption = useCallback(
    (label) => {
      const normalized = label.trim().toLowerCase();
      if (!normalized) return false;

      if (options.length >= MAX_OPTIONS) {
        showToast(`Maximum ${MAX_OPTIONS} options`);
        return false;
      }

      const exists = options.some(
        (opt) => opt.label.trim().toLowerCase() === normalized
      );
      if (exists) {
        showToast('Option already in list');
        return false;
      }

      playClick();
      setOptions((prev) => [...prev, createOption(label.trim())]);
      return true;
    },
    [options, playClick, showToast]
  );

  const handleEditOption = useCallback(
    (id, newLabel) => {
      const trimmed = newLabel.trim();
      if (!trimmed) return;

      const duplicate = options.some(
        (opt) =>
          opt.id !== id &&
          opt.label.trim().toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) {
        showToast('Option already exists');
        return;
      }

      playClick();
      setOptions((prev) =>
        prev.map((opt) => (opt.id === id ? { ...opt, label: trimmed } : opt))
      );
    },
    [options, playClick, showToast]
  );

  const handleDeleteOption = useCallback(
    (id) => {
      playClick();
      setOptions((prev) => prev.filter((opt) => opt.id !== id));
      setExcludedIds((prev) => prev.filter((excludedId) => excludedId !== id));
      if (winnerId === id) {
        setWinnerId(null);
      }
    },
    [playClick, winnerId]
  );

  const handleClearAll = useCallback(() => {
    playClick();
    setOptions([]);
    clearDecisionState();
  }, [playClick, clearDecisionState]);

  const handleLoadPreset = useCallback(
    (preset) => {
      if (isRolling) return;
      playClick();
      setOptions(
        preset.options.slice(0, MAX_OPTIONS).map((label) => createOption(label))
      );
      clearDecisionState();
      showToast(`Loaded "${preset.name}"`);
    },
    [isRolling, playClick, clearDecisionState, showToast]
  );

  const handleSavePreset = useCallback(
    (name) => {
      if (options.length < 2) return;
      playClick();
      const newPreset = {
        id: `custom-${Date.now()}`,
        name,
        options: options.map((o) => o.label),
      };
      setCustomPresets((prev) => [newPreset, ...prev]);
      showToast(`Preset "${name}" saved`);
    },
    [options, playClick, setCustomPresets, showToast]
  );

  const handleDeletePreset = useCallback(
    (presetId) => {
      playClick();
      setCustomPresets((prev) => prev.filter((p) => p.id !== presetId));
      showToast('Preset deleted');
    },
    [playClick, setCustomPresets, showToast]
  );

  const handleShare = useCallback(async () => {
    if (options.length === 0) return;
    playClick();
    try {
      await copyShareUrl(options);
      showToast('Link copied!');
    } catch {
      showToast('Could not copy link');
    }
  }, [options, playClick, showToast]);

  const fireConfetti = useCallback(() => {
    try {
      confetti({
        particleCount: 42,
        spread: 58,
        startVelocity: 28,
        gravity: 0.9,
        ticks: 160,
        origin: { y: 0.65 },
        colors: ['#18181B', '#52525B', '#A1A1AA', '#E4E4E7', '#10B981'],
        disableForReducedMotion: true,
      });
    } catch {
      // Ignore confetti errors in restricted environments
    }
  }, []);

  const runDecision = useCallback(
    (overrideExcludedIds = null) => {
      if (isRolling || options.length < 2) return;

      const currentExcluded =
        overrideExcludedIds !== null ? overrideExcludedIds : excludedIds;

      const eligible = excludePrevious
        ? options.filter((opt) => !currentExcluded.includes(opt.id))
        : options;

      if (eligible.length === 0) return;

      rollTimersRef.current.forEach(clearTimeout);
      rollTimersRef.current = [];

      setIsRolling(true);
      setWinnerId(null);

      // Select the winning option from the eligible pool up front
      const finalWinner =
        eligible[Math.floor(Math.random() * eligible.length)];

      // Decelerating tick schedule so final winner reveal lands at exactly 1200ms
      const stepDelays = [60, 70, 80, 90, 105, 120, 140, 165, 180, 190];
      const totalSteps = stepDelays.length + 1;
      const highlightPool = eligible.length >= 2 ? eligible : options;

      let elapsed = 0;
      let lastHighlightedId = activeOptionId;

      for (let step = 0; step < totalSteps; step++) {
        const triggerAt = elapsed;
        const isLastStep = step === totalSteps - 1;

        const timerId = setTimeout(() => {
          if (isLastStep) {
            setActiveOptionId(finalWinner.id);
            setWinnerId(finalWinner.id);
            setIsRolling(false);

            if (excludePrevious) {
              setExcludedIds((prev) =>
                prev.includes(finalWinner.id) ? prev : [...prev, finalWinner.id]
              );
            }

            playChime();
            fireConfetti();
            return;
          }

          // Pick a different item from the pool on each intermediate step
          const candidates = highlightPool.filter(
            (opt) => opt.id !== lastHighlightedId
          );
          const nextItem =
            candidates.length > 0
              ? candidates[Math.floor(Math.random() * candidates.length)]
              : highlightPool[0];

          lastHighlightedId = nextItem.id;
          setActiveOptionId(nextItem.id);
          playTick(step / (totalSteps - 2));
        }, triggerAt);

        rollTimersRef.current.push(timerId);
        if (!isLastStep) {
          elapsed += stepDelays[step];
        }
      }
    },
    [
      isRolling,
      options,
      excludedIds,
      excludePrevious,
      activeOptionId,
      playTick,
      playChime,
      fireConfetti,
    ]
  );

  const handleToggleExclude = useCallback(() => {
    playClick();
    setExcludePrevious((prev) => {
      const next = !prev;
      if (next && winnerId) {
        setExcludedIds((current) =>
          current.includes(winnerId) ? current : [...current, winnerId]
        );
      } else if (!next) {
        setExcludedIds([]);
      }
      return next;
    });
  }, [playClick, winnerId]);

  const handleResetExclusions = useCallback(() => {
    playClick();
    setExcludedIds([]);
    runDecision([]);
  }, [playClick, runDecision]);

  const winner = useMemo(
    () => options.find((opt) => opt.id === winnerId) || null,
    [options, winnerId]
  );

  const remainingCount = useMemo(() => {
    if (!excludePrevious) return options.length;
    return options.filter((opt) => !excludedIds.includes(opt.id)).length;
  }, [options, excludePrevious, excludedIds]);

  const canPick = options.length >= 2 && !isRolling;
  const isPoolExhausted =
    excludePrevious && remainingCount === 0 && options.length >= 2;

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#18181B] transition-colors duration-200 dark:bg-[#09090B] dark:text-[#FAFAFA]">
      <main className="mx-auto flex w-full max-w-lg flex-col gap-5 px-4 py-8 sm:px-6 sm:py-12">
        <Header
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <PresetsBar
          customPresets={customPresets}
          currentOptionsCount={options.length}
          onLoadPreset={handleLoadPreset}
          onSavePreset={handleSavePreset}
          onDeletePreset={handleDeletePreset}
          disabled={isRolling}
        />

        <OptionInput
          onAdd={handleAddOption}
          optionCount={options.length}
          maxOptions={MAX_OPTIONS}
          disabled={isRolling}
        />

        <OptionList
          options={options}
          activeOptionId={activeOptionId}
          winnerId={winnerId}
          excludedIds={excludedIds}
          excludePrevious={excludePrevious}
          isRolling={isRolling}
          onEdit={handleEditOption}
          onDelete={handleDeleteOption}
          onClearAll={handleClearAll}
          onShare={handleShare}
          maxOptions={MAX_OPTIONS}
        />

        <button
          type="button"
          onClick={() =>
            isPoolExhausted ? handleResetExclusions() : runDecision()
          }
          disabled={!canPick}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#18181B] px-5 text-sm font-semibold text-[#FAFAFA] shadow-sm transition-all hover:bg-zinc-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#FAFAFA] dark:text-[#18181B] dark:hover:bg-zinc-200"
        >
          <Shuffle
            className={`h-4 w-4 ${isRolling ? 'animate-spin' : ''}`}
            strokeWidth={2}
          />
          <span>
            {isRolling
              ? 'Picking...'
              : isPoolExhausted
              ? 'Reset pool & pick for me'
              : 'Pick for me'}
          </span>
        </button>

        <WinnerCard
          winner={winner}
          excludePrevious={excludePrevious}
          onToggleExclude={handleToggleExclude}
          onPickAgain={() => runDecision()}
          onResetExclusions={handleResetExclusions}
          remainingCount={remainingCount}
          totalCount={options.length}
          isRolling={isRolling}
        />
      </main>

      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
}
