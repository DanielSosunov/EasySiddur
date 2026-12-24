import { useEffect, useState } from 'react';
import { ControlsBar } from './components/ControlsBar';
import { PrayerReader } from './components/PrayerReader';
import { SettingsDrawer } from './components/SettingsDrawer';
import { TopBar } from './components/TopBar';
import { getPrayer } from './data/prayers';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { ReaderSettings } from './types/prayer';

const DEFAULT_SETTINGS: ReaderSettings = {
  nusach: 'edot-hamizrach',
  prayer: 'aleinu',
  showHebrew: true,
  showTranslit: true,
  showEnglish: true,
  showNikud: true,
  showCues: true,
  displayMode: 'sentence',
  translitStyle: 'beginner',
  hebrewFont: 'frank',
  textScale: 'md',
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
    <div className="min-h-screen flex flex-col">
      <div className="no-print sticky top-0 z-30">
        <TopBar
          settings={settings}
          settingsOpen={settingsOpen}
          onToggleSettings={() => setSettingsOpen((o) => !o)}
          onChangeNusach={(nusach) => updateSettings({ nusach })}
          onChangePrayer={(prayer) => updateSettings({ prayer })}
          onToggleDark={() => updateSettings({ darkMode: !settings.darkMode })}
          onPrint={() => window.print()}
        />

        <ControlsBar
          settings={settings}
          onToggleLayer={toggleLayer}
          onToggleNikud={() => updateSettings({ showNikud: !settings.showNikud })}
          onToggleTranslitStyle={() =>
            updateSettings({
              translitStyle: settings.translitStyle === 'beginner' ? 'advanced' : 'beginner',
            })
          }
          onChangeMode={(displayMode) => updateSettings({ displayMode })}
        />

        {settingsOpen && <SettingsDrawer settings={settings} onUpdate={updateSettings} />}
      </div>

      <PrayerReader
        key={`${settings.nusach}-${settings.prayer}`}
        prayer={getPrayer(settings.nusach, settings.prayer)}
        settings={settings}
        onChangeSeason={(season) => updateSettings({ season })}
        onChangeSpecialDay={(specialDay) => updateSettings({ specialDay })}
      />
    </div>
  );
}
