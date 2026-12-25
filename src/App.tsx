import { useEffect, useMemo, useState } from 'react';
import { FlashcardSession } from './components/FlashcardSession';
import { PrayerReader } from './components/PrayerReader';
import { SettingsDrawer } from './components/SettingsDrawer';
import ShemaKavana from './components/ShemaKavana';
import { TopBar } from './components/TopBar';
import { getPrayer } from './data/prayers';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { FlashcardProgressMap } from './types/flashcard';
import type { ReaderSettings } from './types/prayer';
import { buildFlashcardDeck, getDeckStats } from './utils/flashcards';

const DEFAULT_SETTINGS: ReaderSettings = {
  nusach: 'edot-hamizrach',
  prayer: 'aleinu',
  showHebrew: true,
  showTranslit: true,
  showEnglish: true,
  showNikud: true,
  showCues: true,
  displayMode: 'vocab',
  translitStyle: 'beginner',
  hebrewFont: 'frank',
  textScale: 'md',
  englishTextScale: 'md',
  darkMode: false,
  season: 'winter',
  specialDay: 'none',
};

export default function App() {
  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    'siddur-learner-settings-v1',
    DEFAULT_SETTINGS,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeView, setActiveView] = useState<'pray' | 'study' | 'shema-kavana'>('pray');
  const [flashcardProgress, setFlashcardProgress] = useLocalStorage<FlashcardProgressMap>(
    'siddur-learner-flashcards-v1',
    {},
  );

  const activePrayer = useMemo(
    () => getPrayer(settings.nusach, settings.prayer),
    [settings.nusach, settings.prayer],
  );

  const dueCount = useMemo(() => {
    const deck = buildFlashcardDeck(activePrayer);
    const stats = getDeckStats(deck, flashcardProgress);
    return stats.newCount + stats.dueCount;
  }, [activePrayer, flashcardProgress]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  const updateSettings = (patch: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const toggleLayer = (layer: 'showHebrew' | 'showTranslit' | 'showEnglish') => {
    setSettings((prev) => {
      const nextValue = !prev[layer];
      const next = { ...prev, [layer]: nextValue };
      // Prevent turning off all three layers
      if (!next.showHebrew && !next.showTranslit && !next.showEnglish) {
        return prev;
      }
      return next;
    });
  };

  return (
    <div
      className={
        activeView === 'study'
          ? 'h-[100dvh] overflow-hidden flex flex-col'
          : 'min-h-screen flex flex-col'
      }
    >
      <div
        className={`no-print z-30 ${
          activeView === 'shema-kavana'
            ? 'absolute top-0 left-0 right-0'
            : 'sticky top-0'
        }`}
      >
        <TopBar
          settings={settings}
          activeView={activeView}
          dueCount={dueCount}
          onChangeView={setActiveView}
          onToggleSettings={() => setSettingsOpen((o) => !o)}
          onChangeNusach={(nusach) => updateSettings({ nusach })}
          onChangePrayer={(prayer) => updateSettings({ prayer })}
        />
      </div>

      {settingsOpen && (
        <SettingsDrawer
          settings={settings}
          onUpdate={updateSettings}
          onToggleLayer={toggleLayer}
          onToggleDark={() => updateSettings({ darkMode: !settings.darkMode })}
          onPrint={() => window.print()}
          onResetAllFlashcards={() => setFlashcardProgress({})}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {activeView === 'pray' ? (
        <PrayerReader
          key={`${settings.nusach}-${settings.prayer}`}
          prayer={activePrayer}
          settings={settings}
          onChangeSeason={(season) => updateSettings({ season })}
          onChangeSpecialDay={(specialDay) => updateSettings({ specialDay })}
        />
      ) : activeView === 'shema-kavana' ? (
        <ShemaKavana />
      ) : (
        <FlashcardSession
          key={`study-${settings.nusach}-${settings.prayer}`}
          prayer={activePrayer}
          settings={settings}
          progressMap={flashcardProgress}
          onUpdateProgress={(cardId, next) =>
            setFlashcardProgress((prev) => {
              if (next === undefined) {
                const copy = { ...prev };
                delete copy[cardId];
                return copy;
              }
              return { ...prev, [cardId]: next };
            })
          }
          onResetDeck={(cardIds) =>
            setFlashcardProgress((prev) => {
              const next = { ...prev };
              for (const id of cardIds) delete next[id];
              return next;
            })
          }
          onBackToReader={() => setActiveView('pray')}
        />
      )}
    </div>
  );
}
