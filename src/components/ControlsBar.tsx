import { AlignRight, LayoutGrid } from 'lucide-react';
import type { DisplayMode, ReaderSettings } from '../types/prayer';

interface ControlsBarProps {
  settings: ReaderSettings;
  onToggleLayer: (layer: 'showHebrew' | 'showTranslit' | 'showEnglish') => void;
  onToggleNikud: () => void;
  onToggleTranslitStyle: () => void;
  onChangeMode: (mode: DisplayMode) => void;
}

export function ControlsBar({
  settings,
  onToggleLayer,
  onToggleNikud,
  onToggleTranslitStyle,
  onChangeMode,
}: ControlsBarProps) {
  const layers: { key: 'showHebrew' | 'showTranslit' | 'showEnglish'; short: string; label: string }[] = [
    { key: 'showHebrew', short: 'עב', label: 'Hebrew' },
    { key: 'showTranslit', short: 'Aa', label: 'Translit' },
    { key: 'showEnglish', short: 'EN', label: 'English' },
  ];

  const activeCount = layers.filter((l) => settings[l.key]).length;

  return (
    <div className="no-print border-b border-parchment-200 dark:border-white/10 bg-parchment-100/95 dark:bg-[#1A1815]/95 backdrop-blur-md">
      <div className="mx-auto max-w-4xl px-4 py-2 flex flex-wrap items-center justify-between gap-2">
        {/* Layer toggles + Nikud */}
        <div className="flex flex-wrap items-center gap-1.5">
          {layers.map((layer) => {
            const active = settings[layer.key];
            const locked = active && activeCount === 1;
            return (
              <button
                key={layer.key}
                type="button"
                onClick={() => onToggleLayer(layer.key)}
                disabled={locked}
                title={locked ? 'At least one layer must remain visible' : `Toggle ${layer.label}`}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                  active
                    ? 'bg-ink-900 text-white border-ink-900 dark:bg-[#F1ECE2] dark:text-[#141311] dark:border-[#F1ECE2] shadow-sm'
                    : 'bg-white/70 dark:bg-white/5 text-ink-700 dark:text-white/70 border-parchment-300/80 dark:border-white/10 hover:bg-white dark:hover:bg-white/10'
                } ${locked ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span className={layer.key === 'showHebrew' ? 'font-he-frank text-sm leading-none' : 'opacity-80'}>
                  {layer.short}
                </span>
                <span>{layer.label}</span>
              </button>
            );
          })}

          {settings.showHebrew && (
            <button
              type="button"
              onClick={onToggleNikud}
              className={`ml-0.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1 ${
                settings.showNikud
                  ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869] border-brass-500/40'
                  : 'bg-white/70 dark:bg-white/5 text-ink-500 dark:text-white/60 border-parchment-300/80 dark:border-white/10'
              }`}
              title="Toggle Hebrew vowels (nikud)"
            >
              <span className="font-he-frank text-sm leading-none">
                {settings.showNikud ? 'בָּ' : 'ב'}
              </span>
              <span>Nikud {settings.showNikud ? 'On' : 'Off'}</span>
            </button>
          )}

          {settings.showTranslit && (
            <button
              type="button"
              onClick={onToggleTranslitStyle}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all border flex items-center gap-1 ${
                settings.translitStyle === 'advanced'
                  ? 'bg-brass-500/15 text-brass-600 dark:text-[#E2B869] border-brass-500/40'
                  : 'bg-white/70 dark:bg-white/5 text-ink-500 dark:text-white/60 border-parchment-300/80 dark:border-white/10'
              }`}
              title={
                settings.translitStyle === 'advanced'
                  ? 'Advanced transliteration (e.g., tehilaTEcha) — click for beginner'
                  : 'Beginner transliteration (e.g., te-hi-la-TE-cha) — click for advanced'
              }
            >
              <span className="opacity-80">Aa</span>
              <span>{settings.translitStyle === 'advanced' ? 'Advanced' : 'Beginner'}</span>
            </button>
          )}
        </div>

        {/* Sentence vs Vocab Mode */}
        <div
          className="flex items-center rounded-lg bg-parchment-200/70 dark:bg-white/10 p-0.5"
          role="group"
          aria-label="Reading mode"
        >
          <button
            type="button"
            onClick={() => onChangeMode('sentence')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
              settings.displayMode === 'sentence'
                ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
            }`}
          >
            <AlignRight className="h-3.5 w-3.5" />
            <span>Sentence</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('vocab')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
              settings.displayMode === 'vocab'
                ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                : 'text-ink-700 dark:text-white/65 hover:text-ink-900'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Vocab</span>
          </button>
        </div>
      </div>
    </div>
  );
}
