import type { HebrewFont, ReaderSettings, TextScale, TranslitStyle } from '../types/prayer';

interface SettingsDrawerProps {
  settings: ReaderSettings;
  onUpdate: (patch: Partial<ReaderSettings>) => void;
}

const FONT_OPTIONS: { id: HebrewFont; label: string; className: string; desc: string }[] = [
  { id: 'frank', label: 'Frank Ruhl', className: 'font-he-frank', desc: 'Classic siddur serif' },
  { id: 'noto', label: 'Noto Serif', className: 'font-he-noto', desc: 'Crisp wide vowels' },
  { id: 'heebo', label: 'Heebo', className: 'font-he-heebo', desc: 'Clean modern sans' },
];

const SCALE_OPTIONS: { id: TextScale; label: string }[] = [
  { id: 'sm', label: 'S' },
  { id: 'md', label: 'M' },
  { id: 'lg', label: 'L' },
  { id: 'xl', label: 'XL' },
];

export function SettingsDrawer({ settings, onUpdate }: SettingsDrawerProps) {
  return (
    <div className="no-print border-b border-parchment-200 dark:border-white/10 bg-white/90 dark:bg-[#1C1A17] shadow-sm">
      <div className="mx-auto max-w-4xl px-4 py-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Quick Presets */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Quick View Presets
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'All 3', patch: { showHebrew: true, showTranslit: true, showEnglish: true } },
              { label: 'Hebrew Only', patch: { showHebrew: true, showTranslit: false, showEnglish: false } },
              { label: 'Translit Only', patch: { showHebrew: false, showTranslit: true, showEnglish: false } },
              { label: 'English Only', patch: { showHebrew: false, showTranslit: false, showEnglish: true } },
              { label: 'Heb + EN', patch: { showHebrew: true, showTranslit: false, showEnglish: true } },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => onUpdate(preset.patch)}
                className="px-2.5 py-1 rounded-md text-xs font-medium border border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Hebrew Font Picker with Live Nikud Preview */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Hebrew Font (Nikud Preview)
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {FONT_OPTIONS.map((font) => (
              <button
                key={font.id}
                type="button"
                onClick={() => onUpdate({ hebrewFont: font.id })}
                title={font.desc}
                className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
                  settings.hebrewFont === font.id
                    ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white'
                    : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5'
                }`}
              >
                <div className={`hebrew-text text-base leading-snug ${font.className}`}>שָׁלוֹם</div>
                <div className="text-[10px] text-ink-500 dark:text-white/55 mt-0.5 truncate">
                  {font.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Text Size */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Text Size
          </div>
          <div className="grid grid-cols-4 gap-1 rounded-lg bg-parchment-100 dark:bg-white/10 p-1">
            {SCALE_OPTIONS.map((scale) => (
              <button
                key={scale.id}
                type="button"
                onClick={() => onUpdate({ textScale: scale.id })}
                className={`py-1.5 rounded-md text-xs font-semibold transition-all ${
                  settings.textScale === scale.id
                    ? 'bg-white dark:bg-[#2A2621] text-ink-900 dark:text-white shadow-sm'
                    : 'text-ink-700 dark:text-white/65'
                }`}
              >
                {scale.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transliteration Style */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Transliteration
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'beginner', label: 'Beginner', sample: 'te-hi-la-TE-cha' },
                { id: 'advanced', label: 'Advanced', sample: 'tehilaTEcha' },
              ] as { id: TranslitStyle; label: string; sample: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onUpdate({ translitStyle: opt.id })}
                className={`rounded-lg border px-2 py-1.5 text-center transition-all ${
                  settings.translitStyle === opt.id
                    ? 'border-brass-500 bg-brass-500/10 text-ink-900 dark:text-white'
                    : 'border-parchment-200 dark:border-white/15 hover:bg-parchment-100 dark:hover:bg-white/5'
                }`}
              >
                <div className="text-xs font-semibold">{opt.label}</div>
                <div className="font-translit text-[11px] text-brass-600 dark:text-[#E2B869] mt-0.5 truncate">
                  {opt.sample}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Shul Cues */}
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
            Study Helpers
          </div>
          <label className="flex items-center justify-between gap-3 rounded-lg border border-parchment-200 dark:border-white/15 px-3 py-2 cursor-pointer hover:bg-parchment-50 dark:hover:bg-white/5">
            <div>
              <div className="text-xs font-semibold text-ink-900 dark:text-[#F1ECE2]">
                Posture & Custom Cues
              </div>
              <div className="text-[11px] text-ink-500 dark:text-white/55">
                Bowing, kavanah & notes
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.showCues}
              onChange={(e) => onUpdate({ showCues: e.target.checked })}
              className="h-4 w-4 accent-[#A67C32]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
