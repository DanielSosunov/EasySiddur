import type { SourceSection } from '../../components/SourcesFooter';

export type GemaraIllustrationId =
  | 'cover'
  | 'well'
  | 'sling'
  | 'doorway'
  | 'standoff'
  | 'rain-dew'
  | 'seal-palms';

export interface GemaraVerseQuote {
  ref: string;
  edition?: string;
  text: string;
}

export interface GemaraFootnote {
  source: string;
  question: string;
  answer: string;
  extraPoints?: string[];
}

export interface GemaraSpeakerNode {
  name: string;
  role: string;
}

export interface GemaraPreviewItem {
  name: string;
  subtitle: string;
  outcome: string;
  tone: 'good' | 'bad';
}

export interface GemaraTripleItem {
  clause: string;
  ref: string;
  person: string;
  summary: string;
  meaning: string;
  tone: 'info' | 'bad' | 'good';
}

export interface GemaraComparisonSide {
  label: string;
  ref: string;
  quote: string;
  chips: { label: string; sub: string; ok: boolean }[];
  verdict: string;
}

export interface GemaraSummaryRow {
  who: string;
  risk: string;
  result: string;
  tone: 'good' | 'bad' | 'upgrade';
  jumpToPageIndex: number;
}

export interface GemaraPageBase {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  refBadge: string;
  hebrewSource?: string;
  verses?: GemaraVerseQuote[];
  footnote?: GemaraFootnote;
}

export type GemaraPage =
  | (GemaraPageBase & {
      kind: 'cover';
      illustration: 'cover';
      lead: string;
      promise: string;
      highlights: string[];
      ctaLabel: string;
    })
  | (GemaraPageBase & {
      kind: 'setup';
      narratorNote: string;
      speakers: [GemaraSpeakerNode, GemaraSpeakerNode];
      speakerLinkLabel: string;
      coreIdea: string;
      plainMeaning: string;
      previews: GemaraPreviewItem[];
    })
  | (GemaraPageBase & {
      kind: 'case';
      illustration: 'well' | 'sling' | 'doorway';
      sceneLabel: string;
      storySetup: string;
      verse: GemaraVerseQuote;
      riskTitle: string;
      riskBody: string;
      outcomeTone: 'good' | 'bad';
      outcomeTitle: string;
      outcomeBody: string;
    })
  | (GemaraPageBase & {
      kind: 'standoff';
      illustration: 'standoff';
      storySetup: string;
      verse: GemaraVerseQuote;
      verseMeaning: string;
      left: { name: string; role: string; quote: string };
      right: { name: string; role: string; quote: string };
      conflictLabel: string;
      conflictSub: string;
      aftermath: string;
    })
  | (GemaraPageBase & {
      kind: 'triples';
      storySetup: string;
      verse: GemaraVerseQuote;
      items: GemaraTripleItem[];
    })
  | (GemaraPageBase & {
      kind: 'upgrade';
      illustration: 'rain-dew' | 'seal-palms';
      bridgeNote: string;
      asked: GemaraComparisonSide;
      upgradeLabel: string;
      promised: GemaraComparisonSide;
    })
  | (GemaraPageBase & {
      kind: 'summary';
      rows: GemaraSummaryRow[];
      takeawayTitle: string;
      takeawayBody: string;
    });

export interface GemaraLesson {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tractate: string;
  tractateRef: string;
  category?: string;
  estimatedMinutes: number;
  pageCount?: number;
  pages: GemaraPage[];
  sources: SourceSection[];
  sourceDisclaimer: string;
}
