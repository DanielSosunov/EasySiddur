import type { PrayerSourceEntry } from '../types/prayer';

export interface SourceSection {
  label: string;
  entries?: readonly PrayerSourceEntry[];
}

interface SourcesFooterProps {
  sections: readonly SourceSection[];
  emptyMessage?: string;
  fallbackAttribution?: string;
  isCosmic?: boolean;
}

/**
 * Renders source, edition, and license attributions at the bottom of a page
 * in the same format used across prayer reader pages.
 */
export function SourcesFooter({
  sections,
  emptyMessage = 'Not yet sourced.',
  fallbackAttribution,
  isCosmic = false,
}: SourcesFooterProps) {
  return (
    <footer
      className={`mt-14 pt-6 border-t text-xs leading-relaxed space-y-3 transition-colors duration-700 ease-in-out ${
        isCosmic
          ? 'border-[#232742]/80 text-[#8D88A3]'
          : 'border-parchment-200 dark:border-white/10 text-ink-500 dark:text-white/45'
      }`}
    >
      <div className="space-y-2.5">
        {sections.map(({ label, entries }) => (
          <div key={label} className="space-y-0.5">
            <div
              className={`font-semibold uppercase tracking-wider text-[10px] transition-colors duration-700 ease-in-out ${
                isCosmic ? 'text-[#D6D1E6]' : 'text-ink-700 dark:text-white/70'
              }`}
            >
              {label}
            </div>
            {entries && entries.length > 0 ? (
              <div className="space-y-1">
                {entries.map((src, idx) => (
                  <div key={`${label}-${idx}`} className="space-y-0.5">
                    <div>
                      {src.url ? (
                        <>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-parchment-300 dark:decoration-white/25 hover:text-brass-600 dark:hover:text-[#E2B869]"
                          >
                            {src.title}
                          </a>{' '}
                          <span className="break-all opacity-80">({src.url})</span>
                        </>
                      ) : (
                        <span>{src.title}</span>
                      )}
                    </div>
                    {(src.edition || src.license) && (
                      <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                        {src.edition && <span>Edition: {src.edition}</span>}
                        {src.license && (
                          <span>
                            License:{' '}
                            {src.licenseUrl ? (
                              <a
                                href={src.licenseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-parchment-300 dark:decoration-white/25 hover:text-brass-600 dark:hover:text-[#E2B869]"
                              >
                                {src.license}
                              </a>
                            ) : (
                              src.license
                            )}
                          </span>
                        )}
                      </div>
                    )}
                    {src.notes && <p className="opacity-85">{src.notes}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="opacity-75">{emptyMessage}</p>
            )}
          </div>
        ))}
      </div>

      {fallbackAttribution && <p className="pt-1">{fallbackAttribution}</p>}
    </footer>
  );
}
