import { Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AlefBetPage } from './components/AlefBetPage';
import { AmidahGame } from './components/AmidahGame';
import { AmidahOrderGame } from './components/AmidahOrderGame';
import { ExportDataPage } from './components/ExportDataPage';
import { FlashcardSession } from './components/FlashcardSession';
import Hitbodedut from './components/Hitbodedut';
import { PrayerReader } from './components/PrayerReader';
import { SettingsPage } from './components/SettingsPage';
import { ShareStoryModal, type ShareMilestone } from './components/ShareStoryModal';
import { ShemaCosmicBackdrop } from './components/ShemaKavana';
import { TopBar, type AmidahViewMode, type AppView } from './components/TopBar';
import { getPrayer } from './data/prayers';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Flashcard, FlashcardProgressMap } from './types/flashcard';
import type { PrayerId, ReaderSettings, SpecialDay } from './types/prayer';
import {
  DEFAULT_GAME_STATS,
  DEFAULT_SETTINGS,
  normalizeFlashcardProgress,
  VALID_PRAYERS,
  type GameStatsStorage,
} from './utils/backupData';
import {
  getDefaultStudyFilter,
  getStudyFilterLabel,
  getWeekdaySections,
  INSERTION_FILTER_PREFIX,
} from './utils/flashcards';
import { getStreakSummary, toLocalDateKey } from './utils/studyStreak';

const PRODUCTION_ORIGIN = 'https://www.easysiddur.com';

interface ParsedLocation {
  view: AppView;
  prayer?: PrayerId;
  section?: string;
  isShareRef: boolean;
  hashSection?: string;
  shemaKavana?: boolean;
  ashreiVisualize?: boolean;
}

function parseLocation(pathname: string, search = '', hash = ''): ParsedLocation {
  const clean = (pathname.replace(/\/+$/, '') || '/').toLowerCase();
  const params = new URLSearchParams(search);
  const section = params.get('section') || undefined;
  const isShareRef = params.get('ref') === 'share';
  const hashSection = hash.startsWith('#sec-') ? hash.slice(5) : undefined;

  if (
    clean === '/alef-bet' ||
    clean === '/alphabet' ||
    clean === '/learn/alphabet' ||
    clean === '/learn/alef-bet'
  ) {
    return { view: 'alef-bet', isShareRef };
  }
  if (clean === '/kabbalah/shema') {
    return { view: 'pray', prayer: 'shema', isShareRef, shemaKavana: true };
  }
  if (clean === '/kabbalah/ashrei' || clean === '/visualize/ashrei') {
    return { view: 'pray', prayer: 'ashrei', isShareRef, ashreiVisualize: true };
  }
  if (clean === '/kabbalah/hitbodedut') return { view: 'hitbodedut', isShareRef };
  if (
    clean === '/game/amidah' ||
    clean === '/game/amida' ||
    clean === '/game/memorize-amidah' ||
    clean === '/game/memorize-amida'
  ) {
    return { view: 'game-amidah', isShareRef };
  }
  if (
    clean === '/game/amidah-order' ||
    clean === '/game/amidah-match' ||
    clean === '/game/amidah-endings' ||
    clean === '/game/amidah-structure' ||
    clean === '/game/chatimot'
  ) {
    return { view: 'game-amidah-order', isShareRef };
  }
  if (clean === '/settings') return { view: 'settings', isShareRef };
  if (clean === '/export-data' || clean === '/save-data') {
    return { view: 'export-data', isShareRef };
  }

  const prayMatch = clean.match(/^\/pray\/([^/]+)$/);
  if (prayMatch && VALID_PRAYERS.includes(prayMatch[1] as PrayerId)) {
    return { view: 'pray', prayer: prayMatch[1] as PrayerId, isShareRef, hashSection };
  }
  const studyMatch = clean.match(/^\/study\/([^/]+)$/);
  if (studyMatch && VALID_PRAYERS.includes(studyMatch[1] as PrayerId)) {
    return { view: 'study', prayer: studyMatch[1] as PrayerId, section, isShareRef };
  }
  return { view: 'pray', isShareRef, hashSection };
}

function buildPath(view: AppView, prayer: PrayerId): string {
  if (view === 'alef-bet') return '/alef-bet';
  if (view === 'hitbodedut') return '/kabbalah/hitbodedut';
  if (view === 'game-amidah') return '/game/amidah';
  if (view === 'game-amidah-order') return '/game/amidah-order';
  if (view === 'settings') return '/settings';
  if (view === 'export-data') return '/export-data';
  if (view === 'study') return `/study/${prayer}`;
  return `/pray/${prayer}`;
}

export default function App() {
  const initialRoute = useMemo(
    () =>
      parseLocation(
        window.location.pathname,
        window.location.search,
        window.location.hash,
      ),
    [],
  );

  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    'siddur-learner-settings-v1',
    DEFAULT_SETTINGS,
  );
  const [activeView, setActiveView] = useState<AppView>(() => initialRoute.view);
  const [shemaKavana, setShemaKavana] = useLocalStorage<boolean>(
    'siddur-learner-shema-kavana-v1',
    false,
  );
  const [ashreiVisualize, setAshreiVisualize] = useLocalStorage<boolean>(
    'siddur-learner-ashrei-visualize-v1',
    false,
  );
  const [shemaScrolledPast, setShemaScrolledPast] = useState(false);
  const [shemaAnimationsOn, setShemaAnimationsOn] = useState(true);
  const [amidahViewMode, setAmidahViewMode] = useState<AmidahViewMode>('map');
  const [studySectionId, setStudySectionId] = useState<string | undefined>(
    () => initialRoute.section,
  );
  const [scrollTargetSection, setScrollTargetSection] = useState<string | null>(
    () => initialRoute.hashSection ?? null,
  );
  const [showShareWelcome, setShowShareWelcome] = useState<boolean>(
    () => initialRoute.isShareRef,
  );
  const [shareMilestone, setShareMilestone] = useState<ShareMilestone | null>(null);

  const [flashcardProgress, setFlashcardProgress] = useLocalStorage<FlashcardProgressMap>(
    'siddur-learner-flashcards-v1',
    {},
    (stored) => normalizeFlashcardProgress(stored).normalized,
  );
  const [gameStats, setGameStats] = useLocalStorage<GameStatsStorage>(
    'siddur-learner-game-stats-v1',
    DEFAULT_GAME_STATS,
  );

  const didInitRouteRef = useRef(false);

  const activePrayer = useMemo(
    () => getPrayer(settings.nusach, settings.prayer),
    [settings.nusach, settings.prayer],
  );

  const amidahPrayer = useMemo(
    () => getPrayer(settings.nusach, 'amidah'),
    [settings.nusach],
  );

  const streakSummary = useMemo(
    () => getStreakSummary(gameStats.studyDays, flashcardProgress),
    [gameStats.studyDays, flashcardProgress],
  );

  // Normalize persisted nusach to Edot HaMizrach while other nusachs are removed
  useEffect(() => {
    if (settings.nusach !== 'edot-hamizrach') {
      setSettings((prev) => ({ ...prev, nusach: 'edot-hamizrach' }));
    }
  }, [settings.nusach, setSettings]);

  // Sync initial route prayer if present in URL
  useEffect(() => {
    if (initialRoute.prayer && initialRoute.prayer !== settings.prayer) {
      setSettings((prev) => ({ ...prev, prayer: initialRoute.prayer! }));
    }
    if (initialRoute.shemaKavana) {
      setShemaKavana(true);
    }
    if (initialRoute.ashreiVisualize) {
      setAshreiVisualize(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync URL & document title/description/OG tags when view, prayer, or study section changes
  useEffect(() => {
    if (!didInitRouteRef.current) {
      didInitRouteRef.current = true;
      if (initialRoute.prayer && initialRoute.prayer !== settings.prayer) {
        return;
      }
    }

    const targetPath = buildPath(activeView, settings.prayer);
    const params = new URLSearchParams(window.location.search);
    if (activeView === 'study' && studySectionId) {
      params.set('section', studySectionId);
    } else {
      params.delete('section');
    }
    if (!showShareWelcome) {
      params.delete('ref');
    }

    const searchStr = params.toString();
    const targetHash =
      activeView === 'pray' && scrollTargetSection
        ? `#sec-${scrollTargetSection}`
        : activeView === 'pray' && window.location.pathname.toLowerCase() === targetPath
          ? window.location.hash
          : '';
    const targetUrl = `${targetPath}${searchStr ? `?${searchStr}` : ''}${targetHash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (currentUrl !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }

    const title =
      activeView === 'alef-bet'
        ? 'Learn the Hebrew Alphabet — Easy Siddur'
        : activeView === 'hitbodedut'
          ? 'Hitbodedut: Personal Prayer (Kabbalah) — Easy Siddur'
          : activeView === 'game-amidah'
            ? 'Game - Amidah — Easy Siddur'
            : activeView === 'game-amidah-order'
              ? 'Game - Amidah Order — Easy Siddur'
            : activeView === 'settings'
              ? 'Settings — Easy Siddur'
              : activeView === 'export-data'
                ? 'Save Data — Easy Siddur'
                : activeView === 'study'
                  ? `Study ${activePrayer.titleEn} — Easy Siddur`
                  : `${activePrayer.titleEn} — Easy Siddur`;
    document.title = title;

    const desc =
      activeView === 'alef-bet'
        ? 'Interactive guide to the 22 Hebrew letters, final forms, hard vs. soft letters, and nikkudot vowels (Edot HaMizrach).'
        : activeView === 'hitbodedut'
          ? 'Guided Hitbodedut (personal prayer in your own words) with a quiet timer, prompts, and Shema Koleinu tips.'
          : activeView === 'game-amidah'
            ? 'Track your word mastery across every piece of the Weekday Amidah and jump directly into study.'
            : activeView === 'game-amidah-order'
              ? 'Quickly sort and order all 19 blessings of the Weekday Amidah across Praise, Requests, and Thanks.'
            : activeView === 'settings'
              ? 'Customize text layers, Hebrew font, transliteration style, text size, and appearance.'
              : activeView === 'export-data'
                ? 'Export or import your Easy Siddur study progress, streaks, and reader settings.'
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
    const origin = siteUrl || (isLocalhost ? PRODUCTION_ORIGIN : window.location.origin);
    const canonicalUrl = `${origin}${targetPath}`;
    const ogImageUrl = `${origin}/og-image.png`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const ogTags: [string, string][] = [
      ['og:site_name', 'Easy Siddur'],
      ['og:title', title],
      ['og:description', desc],
      ['og:url', canonicalUrl],
      ['og:image', ogImageUrl],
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

    const twitterTags: [string, string][] = [
      ['twitter:card', 'summary_large_image'],
      ['twitter:title', title],
      ['twitter:description', desc],
      ['twitter:image', ogImageUrl],
    ];
    for (const [name, content] of twitterTags) {
      let tw = document.querySelector(`meta[name="${name}"]`);
      if (!tw) {
        tw = document.createElement('meta');
        tw.setAttribute('name', name);
        document.head.appendChild(tw);
      }
      tw.setAttribute('content', content);
    }
  }, [
    activeView,
    settings.prayer,
    studySectionId,
    scrollTargetSection,
    showShareWelcome,
    activePrayer.titleEn,
    activePrayer.subtitle,
    initialRoute.prayer,
  ]);

  // Handle browser Back / Forward buttons
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation(
        window.location.pathname,
        window.location.search,
        window.location.hash,
      );
      setActiveView(parsed.view);
      setStudySectionId(parsed.section);
      setScrollTargetSection(parsed.hashSection ?? null);
      if (parsed.prayer) {
        setSettings((prev) => ({ ...prev, prayer: parsed.prayer! }));
      }
      if (parsed.shemaKavana) {
        setShemaKavana(true);
      }
      if (parsed.ashreiVisualize) {
        setAshreiVisualize(true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [setSettings, setShemaKavana, setAshreiVisualize]);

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

  const recordStudyActivity = (
    card: Flashcard,
    scopeId: string,
    isExtraPractice: boolean,
  ) => {
    const today = toLocalDateKey();
    const isSpecificStation =
      scopeId !== 'all' &&
      scopeId !== 'weekday' &&
      scopeId !== `${INSERTION_FILTER_PREFIX}all`;
    const stationToRecord =
      !isExtraPractice && activePrayer.id === 'amidah'
        ? isSpecificStation
          ? scopeId
          : card.stationId
        : undefined;

    setGameStats((prev) => {
      const hasDay = prev.studyDays.includes(today);
      const prevStations = prev.studiedStations ?? [];
      const hasStation = !stationToRecord || prevStations.includes(stationToRecord);
      if (hasDay && hasStation) return prev;

      return {
        ...prev,
        studyDays: hasDay ? prev.studyDays : [...prev.studyDays, today],
        studiedStations: hasStation ? prevStations : [...prevStations, stationToRecord],
      };
    });
  };

  const handleStudyAmidahSection = (sectionId: string) => {
    updateSettings({ prayer: 'amidah' });
    setStudySectionId(sectionId);
    setActiveView('study');
  };

  const handleReadAmidahSection = (sectionId: string, specialDay?: SpecialDay) => {
    updateSettings({
      prayer: 'amidah',
      ...(specialDay ? { specialDay } : {}),
    });
    setScrollTargetSection(sectionId);
    setActiveView('pray');
  };

  const welcomeBannerText = useMemo(() => {
    if (!showShareWelcome) return null;
    if (activeView === 'study') {
      const targetName =
        getStudyFilterLabel(activePrayer, studySectionId) ?? activePrayer.titleEn;
      return `Welcome to Easy Siddur — tap the card below to study ${targetName} with pronunciation & meaning. No account required.`;
    }
    if (activeView === 'alef-bet') {
      return 'Welcome to Easy Siddur — explore the Hebrew alphabet, hard and soft letters, and nikkudot vowels. No account required.';
    }
    if (activeView === 'game-amidah') {
      return 'Welcome to Easy Siddur — pick any Amidah blessing below to start learning Hebrew words & meaning. No account required.';
    }
    if (activeView === 'game-amidah-order') {
      return 'Welcome to Easy Siddur — swap the blessings around to learn the order of all 19 Weekday Amidah blessings. No account required.';
    }
    return `Welcome to Easy Siddur — explore ${activePrayer.titleEn} with Hebrew, transliteration, and English. No account required.`;
  }, [showShareWelcome, activeView, studySectionId, activePrayer]);

  const isKavana = activeView === 'hitbodedut';
  const isShemaPage = activeView === 'pray' && settings.prayer === 'shema';
  const isShemaCosmic = isShemaPage && shemaKavana && !shemaScrolledPast;

  useEffect(() => {
    if (!isShemaPage || !shemaKavana) {
      setShemaScrolledPast(false);
    }
  }, [isShemaPage, shemaKavana]);

  return (
    <div
      className={
        activeView === 'study'
          ? 'h-[100dvh] overflow-hidden flex flex-col'
          : 'min-h-screen flex flex-col relative'
      }
    >
      {isShemaPage && (
        <ShemaCosmicBackdrop
          active={isShemaCosmic}
          animationsOn={shemaAnimationsOn}
        />
      )}

      <div
        className={`no-print z-30 ${
          isKavana ? 'absolute top-0 left-0 right-0' : 'sticky top-0'
        }`}
      >
        <TopBar
          settings={settings}
          activeView={activeView}
          amidahViewMode={amidahViewMode}
          isShemaCosmic={isShemaCosmic}
          onChangeAmidahViewMode={setAmidahViewMode}
          onChangeView={(nextView) => {
            if (nextView !== 'pray') setScrollTargetSection(null);
            setActiveView(nextView);
          }}
          onSelectPrayer={(prayer) => {
            setStudySectionId(undefined);
            setScrollTargetSection(null);
            updateSettings({ prayer });
            setActiveView('pray');
          }}
        />
      </div>

      {welcomeBannerText && !isKavana && (
        <div
          className={`no-print relative z-10 shrink-0 border-b px-4 py-2 transition-colors duration-700 ease-in-out ${
            isShemaCosmic
              ? 'border-[#D4AF37]/25 bg-[#15182B]/80 text-[#F1ECE2]'
              : 'border-brass-500/25 bg-brass-500/10 dark:bg-[#231E15] text-ink-800 dark:text-[#F1ECE2]'
          }`}
        >
          <div className="mx-auto max-w-4xl flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles
                className={`h-3.5 w-3.5 shrink-0 ${
                  isShemaCosmic ? 'text-[#E5C158]' : 'text-brass-600 dark:text-[#E2B869]'
                }`}
              />
              <span className="leading-snug">{welcomeBannerText}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowShareWelcome(false)}
              aria-label="Dismiss welcome message"
              className="shrink-0 rounded-md p-1 text-ink-500 dark:text-white/60 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {activeView === 'pray' ? (
        <PrayerReader
          key={`${settings.nusach}-${settings.prayer}`}
          prayer={activePrayer}
          settings={settings}
          scrollTargetSection={scrollTargetSection}
          onClearScrollTarget={() => setScrollTargetSection(null)}
          onChangeSeason={(season) => updateSettings({ season })}
          onChangeSpecialDay={(specialDay) => updateSettings({ specialDay })}
          onOpenStudy={() => {
            setStudySectionId(undefined);
            setActiveView('study');
          }}
          onOpenAmidahOrder={() => setActiveView('game-amidah-order')}
          shemaKavana={shemaKavana}
          onToggleShemaKavana={() => setShemaKavana((prev) => !prev)}
          isShemaCosmic={isShemaCosmic}
          shemaAnimationsOn={shemaAnimationsOn}
          onToggleShemaAnimations={() => setShemaAnimationsOn((prev) => !prev)}
          onShemaScrollPastChange={setShemaScrolledPast}
          ashreiVisualize={ashreiVisualize}
          onToggleAshreiVisualize={() => setAshreiVisualize((prev) => !prev)}
        />
      ) : activeView === 'alef-bet' ? (
        <AlefBetPage
          settings={settings}
          onGoToPray={() => setActiveView('pray')}
        />
      ) : activeView === 'hitbodedut' ? (
        <Hitbodedut />
      ) : activeView === 'game-amidah' ? (
        <AmidahGame
          prayer={amidahPrayer}
          settings={settings}
          progressMap={flashcardProgress}
          studiedStations={gameStats.studiedStations ?? []}
          streakSummary={streakSummary}
          viewMode={amidahViewMode}
          onChangeViewMode={setAmidahViewMode}
          onStudySection={handleStudyAmidahSection}
          onReadSection={handleReadAmidahSection}
          onShareMilestone={setShareMilestone}
        />
      ) : activeView === 'game-amidah-order' ? (
        <AmidahOrderGame
          prayer={amidahPrayer}
          settings={settings}
          onReadSection={handleReadAmidahSection}
        />
      ) : activeView === 'settings' ? (
        <SettingsPage
          settings={settings}
          onUpdate={updateSettings}
          onToggleLayer={toggleLayer}
          onToggleDark={() => updateSettings({ darkMode: !settings.darkMode })}
          onPrint={() => window.print()}
          onResetAllFlashcards={() => {
            setFlashcardProgress({});
            setGameStats(DEFAULT_GAME_STATS);
          }}
          onBackToReader={() => setActiveView('pray')}
        />
      ) : activeView === 'export-data' ? (
        <ExportDataPage
          settings={settings}
          flashcardProgress={flashcardProgress}
          gameStats={gameStats}
          streakSummary={streakSummary}
          onImportData={(next) => {
            setSettings(next.settings);
            setFlashcardProgress(
              normalizeFlashcardProgress(next.flashcardProgress).normalized,
            );
            setGameStats(next.gameStats);
          }}
          onBackToReader={() => setActiveView('pray')}
        />
      ) : (
        <FlashcardSession
          key={`study-${settings.nusach}-${settings.prayer}`}
          prayer={activePrayer}
          settings={settings}
          progressMap={flashcardProgress}
          initialSectionId={studySectionId}
          streakDays={streakSummary.currentStreak}
          onChangePrayer={(prayer) => {
            setStudySectionId(undefined);
            setScrollTargetSection(null);
            updateSettings({ prayer });
          }}
          onChangeSection={(nextId) =>
            setStudySectionId(
              nextId === getDefaultStudyFilter(activePrayer) ? undefined : nextId,
            )
          }
          onCardRated={recordStudyActivity}
          onOpenAmidahGame={() => setActiveView('game-amidah')}
          onShareMilestone={setShareMilestone}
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
          onResetDeck={(cardIds, scopeId) => {
            setFlashcardProgress((prev) => {
              const next = { ...prev };
              for (const id of cardIds) delete next[id];
              return next;
            });

            if (activePrayer.id === 'amidah') {
              setGameStats((prev) => {
                const prevStations = prev.studiedStations ?? [];
                if (prevStations.length === 0) return prev;

                let nextStations: string[];
                if (scopeId === 'all') {
                  nextStations = [];
                } else if (scopeId === 'weekday') {
                  const weekdayIds = new Set(
                    getWeekdaySections(activePrayer).map((sec) => sec.id),
                  );
                  nextStations = prevStations.filter((id) => !weekdayIds.has(id));
                } else if (scopeId === `${INSERTION_FILTER_PREFIX}all`) {
                  nextStations = prevStations.filter(
                    (id) => !id.startsWith(INSERTION_FILTER_PREFIX),
                  );
                } else {
                  nextStations = prevStations.filter((id) => id !== scopeId);
                }

                if (nextStations.length === prevStations.length) return prev;
                return { ...prev, studiedStations: nextStations };
              });
            }
          }}
          onBackToReader={() => setActiveView('pray')}
        />
      )}

      <ShareStoryModal
        milestone={shareMilestone}
        onClose={() => setShareMilestone(null)}
      />
    </div>
  );
}
