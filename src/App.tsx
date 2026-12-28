import { useEffect, useMemo, useState } from 'react';
import { FlashcardSession } from './components/FlashcardSession';
import { PrayerReader } from './components/PrayerReader';
import { SettingsPage } from './components/SettingsPage';
import Hitbodedut from './components/Hitbodedut';
import ShemaKavana from './components/ShemaKavana';
import { TopBar } from './components/TopBar';
import { getPrayer } from './data/prayers';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { FlashcardProgressMap } from './types/flashcard';
import type { PrayerId, ReaderSettings } from './types/prayer';

const VALID_PRAYERS: PrayerId[] = ['birkat-hatorah', 'shema', 'ashrei', 'amidah', 'aleinu'];
type ActiveView = 'pray' | 'study' | 'shema-kavana' | 'hitbodedut' | 'settings';

function parseRoute(pathname: string): { view: ActiveView; prayer?: PrayerId } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/kabbalah/shema') return { view: 'shema-kavana' };
  if (clean === '/kabbalah/hitbodedut') return { view: 'hitbodedut' };
  if (clean === '/settings') return { view: 'settings' };
  const prayMatch = clean.match(/^\/pray\/([^/]+)$/);
  if (prayMatch && VALID_PRAYERS.includes(prayMatch[1] as PrayerId)) {
    return { view: 'pray', prayer: prayMatch[1] as PrayerId };
  }
  const studyMatch = clean.match(/^\/study\/([^/]+)$/);
  if (studyMatch && VALID_PRAYERS.includes(studyMatch[1] as PrayerId)) {
    return { view: 'study', prayer: studyMatch[1] as PrayerId };
  }
  return { view: 'pray' };
}

function buildPath(view: ActiveView, prayer: PrayerId): string {
  if (view === 'shema-kavana') return '/kabbalah/shema';
  if (view === 'hitbodedut') return '/kabbalah/hitbodedut';
  if (view === 'settings') return '/settings';
  if (view === 'study') return `/study/${prayer}`;
  return `/pray/${prayer}`;
}
import { buildFlashcardDeck, getDeckStats } from './utils/flashcards';

const DEFAULT_SETTINGS: ReaderSettings = {
  nusach: 'edot-hamizrach',
  prayer: 'aleinu',
  showHebrew: true,
  showTranslit: true,
  showEnglish: true,
  showNikud: true,
  displayMode: 'vocab',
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
  const [activeView, setActiveView] = useState<ActiveView>(() => parseRoute(window.location.pathname).view);
  const [flashcardProgress, setFlashcardProgress] = useLocalStorage<FlashcardProgressMap>(
    'siddur-learner-flashcards-v1',
    {},
  );

  const activePrayer = useMemo(
    () => getPrayer(settings.nusach, settings.prayer),
    [settings.nusach, settings.prayer],
  );

  // Normalize persisted nusach to Edot HaMizrach while other nusachs are removed
  useEffect(() => {
    if (settings.nusach !== 'edot-hamizrach') {
      setSettings((prev) => ({ ...prev, nusach: 'edot-hamizrach' }));
    }
  }, [settings.nusach, setSettings]);

  // Sync initial route prayer if present in URL
  useEffect(() => {
    const initial = parseRoute(window.location.pathname);
    if (initial.prayer && initial.prayer !== settings.prayer) {
      setSettings((prev) => ({ ...prev, prayer: initial.prayer! }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync URL & document title/description when view or prayer changes
  useEffect(() => {
    const targetPath = buildPath(activeView, settings.prayer);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }

    const title =
      activeView === 'shema-kavana'
        ? 'Shema Declaration (Kabbalah) — Easy Siddur'
        : activeView === 'hitbodedut'
          ? 'Hitbodedut: Personal Prayer (Kabbalah) — Easy Siddur'
          : activeView === 'settings'
            ? 'Settings — Easy Siddur'
            : activeView === 'study'
              ? `Study ${activePrayer.titleEn} — Easy Siddur`
              : `${activePrayer.titleEn} — Easy Siddur`;
    document.title = title;

    const desc =
      activeView === 'shema-kavana'
        ? 'Guided Shema Yisrael kavana with posture, 3D Echad map, and Baruch Shem meditation.'
        : activeView === 'hitbodedut'
          ? 'Guided Hitbodedut (personal prayer in your own words) with a quiet timer, prompts, and Shema Koleinu tips.'
          : activeView === 'settings'
          ? 'Customize text layers, Hebrew font, transliteration style, text size, and appearance.'
          : `${activePrayer.titleEn} (${activePrayer.subtitle}) with Hebrew, transliteration, and English.`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', desc);

    const isLocalhost =
      window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
    const siteUrl = (import.meta as unknown as { env?: { VITE_SITE_URL?: string } }).env
      ?.VITE_SITE_URL;
    const origin = siteUrl || (isLocalhost ? '' : window.location.origin);
    const canonicalUrl = `${origin}${targetPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ogTags: [string, string][] = [
      ['og:title', title],
      ['og:description', desc],
      ['og:url', canonicalUrl],
      ['og:type', 'website'],
    ];
    for (const [property, content] of ogTags) {
      let og = document.querySelector(`meta[property="${property}"]`);
      if (!og) {
        og = document.createElement('meta');
        og.setAttribute('property', property);
        document.head.appendChild(og);
      }
      og.setAttribute('content', content);
    }
  }, [activeView, settings.prayer, activePrayer.titleEn, activePrayer.subtitle]);

  // Handle browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRoute(window.location.pathname);
      setActiveView(parsed.view);
      if (parsed.prayer) {
        setSettings((prev) => ({ ...prev, prayer: parsed.prayer! }));
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [setSettings]);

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
          activeView === 'shema-kavana' || activeView === 'hitbodedut'
            ? 'absolute top-0 left-0 right-0'
            : 'sticky top-0'
        }`}
      >
        <TopBar
          settings={settings}
          activeView={activeView}
          dueCount={dueCount}
          onChangeView={setActiveView}
          onChangePrayer={(prayer) => updateSettings({ prayer })}
        />
      </div>

      {activeView === 'pray' ? (
        <PrayerReader
          key={`${settings.nusach}-${settings.prayer}`}
          prayer={activePrayer}
          settings={settings}
          onChangeSeason={(season) => updateSettings({ season })}
          onChangeSpecialDay={(specialDay) => updateSettings({ specialDay })}
        />
      ) : activeView === 'shema-kavana' ? (
        <ShemaKavana nusach={settings.nusach} />
      ) : activeView === 'hitbodedut' ? (
        <Hitbodedut />
      ) : activeView === 'settings' ? (
        <SettingsPage
          settings={settings}
          onUpdate={updateSettings}
          onToggleLayer={toggleLayer}
          onToggleDark={() => updateSettings({ darkMode: !settings.darkMode })}
          onPrint={() => window.print()}
          onResetAllFlashcards={() => setFlashcardProgress({})}
          onBackToReader={() => setActiveView('pray')}
        />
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
