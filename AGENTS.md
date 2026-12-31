# Project Rules

## 1. Strict Nusach Isolation
- When working on a specific nusach (e.g., `edot-hamizrach`), **never** read, search, reference, or edit other nusach directories (such as `ashkenaz`) unless explicitly instructed.
- **Never** fetch, cite, or fall back to `Siddur Ashkenaz` or any other non-target siddur on Sefaria.
- If a task updates an imported file under `src/data/shared/`, do **not** scan or inspect other nusach folders unless `npx tsc -b` reports an error there.

## 2. Network & Sefaria Policy
- For prayer texts and translations, query **only** `sefaria.org` (preferring direct `https://www.sefaria.org/api/` JSON endpoints). Do **not** run general web searches (`search_web`), open browser sessions, or fetch unrelated external websites.
- For `edot-hamizrach` prayers:
  1. Check `Siddur Edot HaMizrach` (`Shaliehsaboo Edition`, `CC0`) first.
  2. If a passage is not in `Siddur Edot HaMizrach`, fall back **only** to primary Tanakh, Mishnah, or Talmud texts on Sefaria—never to another siddur.
  3. For English translations, prefer `CC0` / Public Domain versions on Sefaria (e.g., `Sefaria Community Translation`).
- For `ashkenaz` prayers (only when explicitly requested):
  1. Check `Siddur Ashkenaz` on Sefaria (and reuse verbatim `CC0` passages already shared in `src/data/shared/` when they match word-for-word).
  2. Plain **`CC-BY`** versions (e.g., `The Metsudah siddur, 1981` / `Translation based on the Metsudah linear siddur, by Avrohom Davis, 1981`) are permitted as a fallback when `CC0` / Public Domain is unavailable, provided full attribution, license link, and a note of changes are recorded in `sources` and `attribution`.
  3. Never use `CC-BY-NC`, `ND`, or `unknown`-license versions.
- **Stop on miss/ambiguity:** If the expected Sefaria passage, edition, or `CC0` / Public Domain / plain `CC-BY` English translation cannot be found cleanly, **stop and ask the user** instead of searching the web or pulling from another nusach.

## 3. File Scope & Content Integrity
- Stick strictly to the files explicitly named in the user's request (plus `src/types/prayer.ts` and any explicitly named reference file).
- When a task targets prayer data files, do **not** read or modify UI, reader, settings, or other unrelated files unless explicitly asked.
- Never inspect git history (`git log`, `git show`) or `backups/` when asked to author or regenerate prayer data from scratch.
