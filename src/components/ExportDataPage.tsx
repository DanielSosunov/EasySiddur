import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  GitMerge,
  RefreshCw,
  Upload,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState, type DragEvent } from 'react';
import { PRAYER_OPTIONS } from '../data/metadata';
import type { FlashcardProgressMap } from '../types/flashcard';
import type { ReaderSettings } from '../types/prayer';
import {
  applyBackupImport,
  createBackupPayload,
  formatDuration,
  getBackupFilename,
  getMergePreviewStats,
  parseBackupJson,
  type CurrentUserData,
  type GameStatsStorage,
  type ImportMode,
  type ParsedBackup,
} from '../utils/backupData';
import type { StreakSummary } from '../utils/studyStreak';

interface ExportDataPageProps {
  settings: ReaderSettings;
  flashcardProgress: FlashcardProgressMap;
  gameStats: GameStatsStorage;
  streakSummary: StreakSummary;
  onImportData: (next: CurrentUserData) => void;
  onBackToReader: () => void;
}

function formatSettingsSummary(settings: ReaderSettings): string {
  const prayerLabel =
    PRAYER_OPTIONS.find((p) => p.id === settings.prayer)?.label ?? settings.prayer;
  const theme = settings.darkMode ? 'Dark' : 'Light';
  const mode = settings.displayMode === 'vocab' ? 'Vocab' : 'Sentence';
  return `${prayerLabel} · ${theme} · ${mode}`;
}

function formatTimestamp(iso: string | null): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleString();
}

export function ExportDataPage({
  settings,
  flashcardProgress,
  gameStats,
  streakSummary,
  onImportData,
  onBackToReader,
}: ExportDataPageProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [copied, setCopied] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [loadedSourceName, setLoadedSourceName] = useState<string | null>(null);
  const [parsedBackup, setParsedBackup] = useState<ParsedBackup | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const [importMode, setImportMode] = useState<ImportMode>('merge');
  const [applySettingsOnMerge, setApplySettingsOnMerge] = useState(true);

  const currentData = useMemo<CurrentUserData>(
    () => ({ settings, flashcardProgress, gameStats }),
    [settings, flashcardProgress, gameStats],
  );

  const currentCards = useMemo(
    () => Object.values(flashcardProgress),
    [flashcardProgress],
  );
  const currentMasteredCount = useMemo(
    () => currentCards.filter((c) => c.interval >= 7).length,
    [currentCards],
  );
  const currentHitbodedut = gameStats.hitbodedutStats ?? { totalSeconds: 0, sessions: 0 };
  const incomingHitbodedut = parsedBackup?.gameStats.hitbodedutStats;

  const mergePreview = useMemo(() => {
    if (!parsedBackup) return null;
    return getMergePreviewStats(currentData, parsedBackup);
  }, [currentData, parsedBackup]);

  const handleDownloadBackup = () => {
    setExportError(null);
    const payload = createBackupPayload(currentData);
    const filename = getBackupFilename();
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    setExportNotice(`Downloaded ${filename}`);
  };

  const handleCopyBackup = async () => {
    setExportError(null);
    const payload = createBackupPayload(currentData);
    const json = JSON.stringify(payload, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setExportNotice('Backup JSON copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setExportError('Clipboard access was blocked. Use "Download Backup (.json)" instead.');
    }
  };

  const loadBackupFromText = (rawText: string, sourceName: string) => {
    setImportError(null);
    setImportSuccess(null);
    const result = parseBackupJson(rawText);
    if (!result.ok) {
      setParsedBackup(null);
      setLoadedSourceName(null);
      setImportError(result.error);
      return;
    }
    setParsedBackup(result.backup);
    setLoadedSourceName(sourceName);
    setImportMode('merge');
    setApplySettingsOnMerge(true);
  };

  const handleFileSelected = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      loadBackupFromText(text, file.name);
    } catch {
      setImportError('Could not read the selected file.');
    }
  };

  const handleDrop = async (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    await handleFileSelected(file);
  };

  const handleClearLoaded = () => {
    setParsedBackup(null);
    setLoadedSourceName(null);
    setImportError(null);
  };

  const handleApplyImport = () => {
    if (!parsedBackup) return;

    const shouldApplySettings =
      importMode === 'replace' ? parsedBackup.hasSettings : applySettingsOnMerge && parsedBackup.hasSettings;

    const next = applyBackupImport(currentData, parsedBackup, importMode, shouldApplySettings);
    onImportData(next);

    if (importMode === 'replace') {
      const prayerPart = incomingHitbodedut
        ? `, ${formatDuration(incomingHitbodedut.totalSeconds)} personal prayer`
        : '';
      setImportSuccess(
        `Replaced data from backup: ${parsedBackup.cardCount} ${
          parsedBackup.cardCount === 1 ? 'card' : 'cards'
        }, ${parsedBackup.studyDayCount} study ${
          parsedBackup.studyDayCount === 1 ? 'day' : 'days'
        }${prayerPart}${shouldApplySettings ? ', and reader settings applied' : ''}.`,
      );
    } else {
      const stats = mergePreview ?? getMergePreviewStats(currentData, parsedBackup);
      const prayerPart =
        stats.addedHitbodedutSeconds > 0
          ? `, +${formatDuration(stats.addedHitbodedutSeconds)} personal prayer`
          : '';
      setImportSuccess(
        `Merged backup: +${stats.addedCards} new ${
          stats.addedCards === 1 ? 'card' : 'cards'
        }, ${stats.updatedCards} updated, +${stats.addedStudyDays} study ${
          stats.addedStudyDays === 1 ? 'day' : 'days'
        }${prayerPart}${shouldApplySettings ? ', and reader settings applied' : ' (existing settings kept)'}.`,
      );
    }

    setParsedBackup(null);
    setLoadedSourceName(null);
    setPastedText('');
    setShowPasteBox(false);
  };

  const exportedAtLabel = parsedBackup ? formatTimestamp(parsedBackup.exportedAt) : null;

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-ink-900 dark:text-[#F1ECE2]">
            Save Data
          </h1>
          <p className="text-xs sm:text-sm text-ink-500 dark:text-white/55 mt-0.5">
            Export or import your study progress, streaks, and reader settings.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToReader}
          className="no-print inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3 py-1.5 text-xs font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Reader</span>
        </button>
      </div>

      {/* Current Device Snapshot */}
      <div className="mb-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
            Study Progress
          </div>
          <div className="mt-0.5 text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
            {currentCards.length} {currentCards.length === 1 ? 'word' : 'words'}
          </div>
          <div className="text-xs text-ink-500 dark:text-white/55">
            {currentMasteredCount} mastered
          </div>
        </div>

        <div className="rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
            Study Streaks
          </div>
          <div className="mt-0.5 text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
            {streakSummary.currentStreak}d streak
          </div>
          <div className="text-xs text-ink-500 dark:text-white/55">
            {streakSummary.totalStudyDays} total study{' '}
            {streakSummary.totalStudyDays === 1 ? 'day' : 'days'}
          </div>
        </div>

        <div className="rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
            Personal Prayer
          </div>
          <div className="mt-0.5 text-sm font-bold text-ink-900 dark:text-[#F1ECE2]">
            {formatDuration(currentHitbodedut.totalSeconds)}
          </div>
          <div className="text-xs text-ink-500 dark:text-white/55">
            {currentHitbodedut.sessions} completed{' '}
            {currentHitbodedut.sessions === 1 ? 'session' : 'sessions'}
          </div>
        </div>

        <div className="rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50">
            Current Settings
          </div>
          <div className="mt-0.5 text-sm font-bold text-ink-900 dark:text-[#F1ECE2] truncate">
            {formatSettingsSummary(settings)}
          </div>
          <div className="text-xs text-ink-500 dark:text-white/55">
            Font: {settings.hebrewFont} · Size: {settings.textScale.toUpperCase()}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {/* Export Section */}
        <section className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-sm p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-ink-900 dark:text-[#F1ECE2]">
                Export Data
              </h2>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-white/60 mt-1">
                Save a local backup file containing all flashcard progress, study days, personal
                prayer timer stats, and reader settings. Everything stays private on your device.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-parchment-50 dark:text-[#141311] hover:opacity-90 transition-opacity shadow-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Backup (.json)</span>
            </button>

            <button
              type="button"
              onClick={handleCopyBackup}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-parchment-200 dark:border-white/15 bg-parchment-50 dark:bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copied ? 'Copied JSON' : 'Copy Backup JSON'}</span>
            </button>
          </div>

          {exportNotice && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{exportNotice}</span>
            </div>
          )}

          {exportError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{exportError}</span>
            </div>
          )}
        </section>

        {/* Import Section */}
        <section className="rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-sm p-4 sm:p-6">
          <h2 className="text-sm sm:text-base font-bold text-ink-900 dark:text-[#F1ECE2]">
            Import Data
          </h2>
          <p className="text-xs sm:text-sm text-ink-500 dark:text-white/60 mt-1">
            Load a backup file to either merge with your current progress or replace everything on
            this device.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={(e) => {
              const file = e.target.files?.[0];
              void handleFileSelected(file);
              e.target.value = '';
            }}
            className="hidden"
          />

          {!parsedBackup && (
            <div className="mt-4 space-y-3">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  void handleDrop(e);
                }}
                className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors ${
                  isDragging
                    ? 'border-brass-500 bg-brass-500/10'
                    : 'border-parchment-300 dark:border-white/15 bg-parchment-50/70 dark:bg-white/[0.03]'
                }`}
              >
                <FileJson className="h-7 w-7 mx-auto text-brass-600 dark:text-[#E2B869]" />
                <div className="mt-2 text-xs sm:text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
                  Drop an Easy Siddur backup file here
                </div>
                <div className="text-[11px] text-ink-500 dark:text-white/55 mt-0.5">
                  or choose a <code className="font-mono">.json</code> file from your device
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-ink-900 dark:bg-[#F1ECE2] px-3.5 py-2 text-xs font-semibold text-white dark:text-[#141311] hover:opacity-90 transition-opacity"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Choose Backup File</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPasteBox((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-semibold text-ink-700 dark:text-white/80 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                  >
                    <span>{showPasteBox ? 'Hide Paste Box' : 'Paste JSON Instead'}</span>
                  </button>
                </div>
              </div>

              {showPasteBox && (
                <div className="rounded-xl border border-parchment-200 dark:border-white/15 bg-parchment-50/50 dark:bg-white/[0.02] p-3 space-y-2">
                  <label
                    htmlFor="paste-backup-json"
                    className="block text-xs font-semibold text-ink-700 dark:text-white/80"
                  >
                    Paste exported backup JSON
                  </label>
                  <textarea
                    id="paste-backup-json"
                    rows={5}
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    placeholder='{"format": "easy-siddur-backup", ...}'
                    className="w-full rounded-lg border border-parchment-300 dark:border-white/15 bg-white dark:bg-[#141311] px-3 py-2 text-xs font-mono text-ink-900 dark:text-[#F1ECE2] focus:outline-none focus:ring-2 focus:ring-brass-500/50"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => loadBackupFromText(pastedText, 'Pasted JSON')}
                      className="rounded-lg bg-ink-900 dark:bg-brass-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#141311] hover:opacity-90 transition-opacity"
                    >
                      Load Backup
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {importError && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{importError}</span>
            </div>
          )}

          {importSuccess && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{importSuccess}</span>
            </div>
          )}

          {/* Loaded Backup Preview + Replace / Merge Options */}
          {parsedBackup && (
            <div className="mt-4 rounded-xl border border-brass-500/35 bg-parchment-50/70 dark:bg-white/[0.03] p-4 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <FileJson className="h-4 w-4 text-brass-600 dark:text-[#E2B869] shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-ink-900 dark:text-[#F1ECE2] truncate">
                      {loadedSourceName ?? 'Backup Ready'}
                    </span>
                  </div>
                  {exportedAtLabel && (
                    <div className="text-[11px] text-ink-500 dark:text-white/55 mt-0.5">
                      Exported: {exportedAtLabel}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleClearLoaded}
                  className="h-7 w-7 shrink-0 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-200/70 dark:hover:bg-white/10"
                  aria-label="Clear selected backup"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                <div className="rounded-lg bg-white dark:bg-[#1C1A17] border border-parchment-200 dark:border-white/10 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-white/50 font-semibold">
                    Flashcards
                  </div>
                  <div className="font-bold text-ink-900 dark:text-[#F1ECE2] mt-0.5">
                    {parsedBackup.cardCount} words ({parsedBackup.masteredCount} mastered)
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#1C1A17] border border-parchment-200 dark:border-white/10 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-white/50 font-semibold">
                    Study Days
                  </div>
                  <div className="font-bold text-ink-900 dark:text-[#F1ECE2] mt-0.5">
                    {parsedBackup.studyDayCount}{' '}
                    {parsedBackup.studyDayCount === 1 ? 'day' : 'days'}
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#1C1A17] border border-parchment-200 dark:border-white/10 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-white/50 font-semibold">
                    Personal Prayer
                  </div>
                  <div className="font-bold text-ink-900 dark:text-[#F1ECE2] mt-0.5">
                    {incomingHitbodedut
                      ? `${formatDuration(incomingHitbodedut.totalSeconds)} (${incomingHitbodedut.sessions})`
                      : 'Not included'}
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-[#1C1A17] border border-parchment-200 dark:border-white/10 px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-white/50 font-semibold">
                    Settings
                  </div>
                  <div className="font-bold text-ink-900 dark:text-[#F1ECE2] mt-0.5 truncate">
                    {parsedBackup.hasSettings
                      ? formatSettingsSummary(parsedBackup.settings)
                      : 'Not included'}
                  </div>
                </div>
              </div>

              {parsedBackup.skippedEntries > 0 && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>
                    {parsedBackup.skippedEntries} invalid flashcard{' '}
                    {parsedBackup.skippedEntries === 1 ? 'entry was' : 'entries were'} skipped.
                  </span>
                </div>
              )}

              {/* Import Mode Choice */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-500 dark:text-white/50 mb-2">
                  Import Mode
                </div>
                <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Import mode">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={importMode === 'merge'}
                    onClick={() => setImportMode('merge')}
                    className={`text-left rounded-xl border p-3 transition-all ${
                      importMode === 'merge'
                        ? 'border-brass-500 bg-brass-500/10 dark:bg-brass-500/15 shadow-sm'
                        : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] hover:bg-parchment-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-ink-900 dark:text-[#F1ECE2]">
                      <GitMerge className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
                      <span>Merge</span>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-600 dark:text-white/65 leading-relaxed">
                      Combine progress from both devices. Keeps existing cards, takes newer
                      reviews, and combines study days.
                    </p>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={importMode === 'replace'}
                    onClick={() => setImportMode('replace')}
                    className={`text-left rounded-xl border p-3 transition-all ${
                      importMode === 'replace'
                        ? 'border-rose-500 bg-rose-500/10 dark:bg-rose-500/15 shadow-sm'
                        : 'border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] hover:bg-parchment-50 dark:hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-ink-900 dark:text-[#F1ECE2]">
                      <RefreshCw className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                      <span>Replace</span>
                    </div>
                    <p className="mt-1 text-[11px] text-ink-600 dark:text-white/65 leading-relaxed">
                      Overwrite current flashcards, study days, and settings on this device with
                      this backup.
                    </p>
                  </button>
                </div>
              </div>

              {importMode === 'merge' && mergePreview && (
                <div className="space-y-2.5">
                  <div className="rounded-lg bg-white dark:bg-[#1C1A17] border border-parchment-200 dark:border-white/10 px-3 py-2 text-xs text-ink-700 dark:text-white/75">
                    Merge preview:{' '}
                    <span className="font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      +{mergePreview.addedCards} new{' '}
                      {mergePreview.addedCards === 1 ? 'card' : 'cards'}
                    </span>
                    , {mergePreview.updatedCards} updated, {mergePreview.keptCards} kept as-is,{' '}
                    <span className="font-semibold text-ink-900 dark:text-[#F1ECE2]">
                      +{mergePreview.addedStudyDays} study{' '}
                      {mergePreview.addedStudyDays === 1 ? 'day' : 'days'}
                    </span>
                    {mergePreview.addedHitbodedutSeconds > 0 && (
                      <>
                        ,{' '}
                        <span className="font-semibold text-ink-900 dark:text-[#F1ECE2]">
                          +{formatDuration(mergePreview.addedHitbodedutSeconds)} personal prayer
                        </span>
                      </>
                    )}
                    .
                  </div>

                  {parsedBackup.hasSettings && (
                    <label className="flex items-center gap-2 text-xs text-ink-800 dark:text-[#F1ECE2] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={applySettingsOnMerge}
                        onChange={(e) => setApplySettingsOnMerge(e.target.checked)}
                        className="h-4 w-4 rounded border-parchment-300 text-brass-600 focus:ring-brass-500"
                      />
                      <span>Apply imported settings ({formatSettingsSummary(parsedBackup.settings)})</span>
                    </label>
                  )}
                </div>
              )}

              {importMode === 'replace' && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-800 dark:text-rose-300">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>
                    Replacing will overwrite your current {currentCards.length} tracked cards,{' '}
                    {streakSummary.totalStudyDays} study days,{' '}
                    {formatDuration(currentHitbodedut.totalSeconds)} personal prayer time, and
                    settings on this device.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleApplyImport}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors shadow-sm ${
                    importMode === 'replace'
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-ink-900 dark:bg-brass-500 text-parchment-50 dark:text-[#141311] hover:opacity-90'
                  }`}
                >
                  {importMode === 'replace' ? (
                    <RefreshCw className="h-4 w-4" />
                  ) : (
                    <GitMerge className="h-4 w-4" />
                  )}
                  <span>
                    {importMode === 'replace' ? 'Replace & Apply Backup' : 'Merge & Apply Backup'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleClearLoaded}
                  className="rounded-xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] px-3.5 py-2 text-xs font-semibold text-ink-700 dark:text-white/75 hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
