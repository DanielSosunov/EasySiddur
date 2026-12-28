import { Check, Copy, Download, Share2, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface ShareMilestone {
  badgeLabel?: string;
  englishHeadline: string;
  hebrewTitle: string;
  hebrewSubtitle?: string;
  progressText?: string;
  progressPercent?: number;
  streakDays: number;
  sharePath: string;
}

interface ShareStoryModalProps {
  milestone: ShareMilestone | null;
  onClose: () => void;
}

const SITE_ORIGIN = 'https://www.easysiddur.com';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}

async function renderStoryCard(milestone: ShareMilestone): Promise<Blob | null> {
  await document.fonts.ready;
  await Promise.allSettled([
    document.fonts.load('700 92px "Frank Ruhl Libre"'),
    document.fonts.load('500 44px "Frank Ruhl Libre"'),
    document.fonts.load('700 58px "IBM Plex Sans"'),
    document.fonts.load('500 34px "IBM Plex Sans"'),
  ]);

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep midnight-indigo gradient
  const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
  bg.addColorStop(0, '#090C18');
  bg.addColorStop(0.5, '#12162A');
  bg.addColorStop(1, '#080A14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  // Warm gold & violet ambient glows
  const topGlow = ctx.createRadialGradient(220, 280, 10, 220, 280, 480);
  topGlow.addColorStop(0, 'rgba(124, 92, 230, 0.28)');
  topGlow.addColorStop(1, 'rgba(124, 92, 230, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, 1080, 1920);

  const centerGlow = ctx.createRadialGradient(540, 860, 20, 540, 860, 560);
  centerGlow.addColorStop(0, 'rgba(212, 175, 55, 0.22)');
  centerGlow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle decorative stars
  const stars: [number, number, number, number][] = [
    [180, 240, 3, 0.7],
    [880, 210, 2.5, 0.55],
    [140, 1480, 2.5, 0.5],
    [920, 1410, 3, 0.65],
    [540, 230, 2, 0.45],
  ];
  for (const [sx, sy, sr, alpha] of stars) {
    ctx.fillStyle = `rgba(243, 213, 116, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center Story Card (safe zone for 9:16 and 1:1 previews)
  const cardX = 88;
  const cardY = 360;
  const cardW = 904;
  const cardH = 1040;

  ctx.fillStyle = 'rgba(20, 24, 44, 0.86)';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fill();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.36)';
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.stroke();

  // Inner subtle border
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  drawRoundedRect(ctx, cardX + 18, cardY + 18, cardW - 36, cardH - 36, 36);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Top badge pill
  const badgeText = (milestone.badgeLabel || 'STUDY MILESTONE').toUpperCase();
  ctx.font = '600 28px "IBM Plex Sans", system-ui, sans-serif';
  const badgeMetrics = ctx.measureText(badgeText);
  const pillW = Math.min(cardW - 120, badgeMetrics.width + 76);
  const pillH = 62;
  const pillX = 540 - pillW / 2;
  const pillY = cardY + 86;

  ctx.fillStyle = 'rgba(212, 175, 55, 0.14)';
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 31);
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(229, 193, 88, 0.45)';
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 31);
  ctx.stroke();

  ctx.fillStyle = '#E5C158';
  ctx.fillText(badgeText, 540, pillY + pillH / 2 + 1);

  // Hebrew title (RTL)
  ctx.save();
  ctx.direction = 'rtl';
  ctx.fillStyle = '#FAF6EE';
  ctx.font = '700 94px "Frank Ruhl Libre", "Noto Serif Hebrew", serif';
  ctx.fillText(milestone.hebrewTitle, 540, cardY + 265, cardW - 120);

  if (milestone.hebrewSubtitle) {
    ctx.fillStyle = '#C8C2D8';
    ctx.font = '500 42px "Frank Ruhl Libre", "Noto Serif Hebrew", serif';
    ctx.fillText(milestone.hebrewSubtitle, 540, cardY + 355, cardW - 140);
  }
  ctx.restore();

  // Divider line
  const dividerY = milestone.hebrewSubtitle ? cardY + 420 : cardY + 375;
  const lineGrad = ctx.createLinearGradient(260, dividerY, 820, dividerY);
  lineGrad.addColorStop(0, 'rgba(212, 175, 55, 0)');
  lineGrad.addColorStop(0.5, 'rgba(212, 175, 55, 0.65)');
  lineGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, dividerY);
  ctx.lineTo(820, dividerY);
  ctx.stroke();

  // English Milestone Headline (wrapped safely)
  ctx.fillStyle = '#F3D574';
  ctx.font = '700 56px "IBM Plex Sans", system-ui, sans-serif';
  const headlineLines = wrapCanvasText(ctx, milestone.englishHeadline, cardW - 130).slice(0, 3);
  let headlineY = dividerY + 86;
  for (const line of headlineLines) {
    ctx.fillText(line, 540, headlineY);
    headlineY += 72;
  }

  // Optional progress bar + progress text
  let nextY = headlineY + 22;
  if (typeof milestone.progressPercent === 'number') {
    const barW = 560;
    const barH = 18;
    const barX = 540 - barW / 2;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    drawRoundedRect(ctx, barX, nextY, barW, barH, 9);
    ctx.fill();

    const pct = Math.max(0, Math.min(100, milestone.progressPercent));
    if (pct > 0) {
      const fillW = Math.max(barH, (barW * pct) / 100);
      const barGrad = ctx.createLinearGradient(barX, nextY, barX + fillW, nextY);
      barGrad.addColorStop(0, '#D4AF37');
      barGrad.addColorStop(1, '#34D399');
      ctx.fillStyle = barGrad;
      drawRoundedRect(ctx, barX, nextY, fillW, barH, 9);
      ctx.fill();
    }
    nextY += 54;
  }

  if (milestone.progressText) {
    ctx.fillStyle = '#E2DCEB';
    ctx.font = '500 34px "IBM Plex Sans", system-ui, sans-serif';
    ctx.fillText(milestone.progressText, 540, nextY, cardW - 120);
    nextY += 68;
  }

  // Streak Pill
  if (milestone.streakDays > 0) {
    const streakLabel = `${milestone.streakDays}-Day Study Streak`;
    ctx.font = '600 34px "IBM Plex Sans", system-ui, sans-serif';
    const sw = Math.min(cardW - 140, ctx.measureText(streakLabel).width + 96);
    const sh = 68;
    const sx = 540 - sw / 2;
    const sy = Math.min(cardY + cardH - 190, nextY + 6);

    ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
    drawRoundedRect(ctx, sx, sy, sw, sh, 34);
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, sx, sy, sw, sh, 34);
    ctx.stroke();

    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`★  ${streakLabel}`, 540, sy + sh / 2 + 1);
  }

  // Footer inside card
  ctx.fillStyle = '#F4EFE6';
  ctx.font = '600 34px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText('easysiddur.com', 540, cardY + cardH - 94);
  ctx.fillStyle = '#9B95B0';
  ctx.font = '400 25px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText('Learn Hebrew Prayers Phrase by Phrase', 540, cardY + cardH - 50);

  // Bottom prompt leaving clean space for Instagram Link Sticker
  ctx.fillStyle = '#A8A3BD';
  ctx.font = '500 30px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText('Add Link Sticker below to start studying ↓', 540, 1490);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export function ShareStoryModal({ milestone, onClose }: ShareStoryModalProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const shareUrl = milestone
    ? `${SITE_ORIGIN}${milestone.sharePath}${milestone.sharePath.includes('?') ? '&' : '?'}ref=share`
    : '';

  useEffect(() => {
    if (!milestone) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [milestone, onClose]);

  useEffect(() => {
    if (!milestone) {
      setImageFile(null);
      setPreviewUrl(null);
      setCopiedLink(false);
      setShareNote(null);
      return;
    }

    let cancelled = false;
    let createdUrl: string | null = null;
    setImageFile(null);
    setPreviewUrl(null);
    setCopiedLink(false);
    setShareNote(null);

    renderStoryCard(milestone).then((blob) => {
      if (!blob || cancelled) return;
      createdUrl = URL.createObjectURL(blob);
      setPreviewUrl(createdUrl);
      setImageFile(new File([blob], 'easysiddur-story.png', { type: 'image/png' }));
    });

    return () => {
      cancelled = true;
      if (createdUrl) URL.revokeObjectURL(createdUrl);
    };
  }, [milestone]);

  if (!milestone) return null;

  const canShareFiles =
    typeof navigator !== 'undefined' &&
    Boolean(imageFile && navigator.canShare?.({ files: [imageFile] }));

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setShareNote('Study link copied! Paste it into Instagram Stories → Stickers → Link.');
    } catch {
      setShareNote('Copy the link above and paste it into your Instagram Story Link Sticker.');
    }
  };

  const handleDownload = () => {
    if (!previewUrl) return;
    const a = document.createElement('a');
    a.href = previewUrl;
    a.download = 'easysiddur-story.png';
    a.click();
  };

  const handleNativeShare = async () => {
    if (!imageFile) return;

    // Copy link concurrently without awaiting so iOS Safari keeps the tap gesture active
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(shareUrl)
        .then(() => setCopiedLink(true))
        .catch(() => {});
    }

    setShareNote('Link copied! In Instagram Stories, tap Stickers → Link and paste.');

    try {
      await navigator.share({ files: [imageFile] });
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        handleDownload();
      }
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share study progress story"
    >
      <div
        className="w-full max-w-md max-h-[90dvh] flex flex-col rounded-2xl border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#1C1A17] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-parchment-200 dark:border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brass-600 dark:text-[#E2B869]" />
            <h2 className="text-sm font-semibold text-ink-900 dark:text-[#F1ECE2]">
              Share Story Card
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-500 dark:text-white/60 hover:bg-parchment-100 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-4">
          {/* Live 9:16 Preview */}
          <div className="flex justify-center">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={`Study milestone card: ${milestone.englishHeadline}`}
                className="max-h-[44dvh] w-auto aspect-[9/16] rounded-2xl border border-parchment-200 dark:border-white/15 shadow-lg object-contain bg-[#090C18]"
              />
            ) : (
              <div className="h-72 aspect-[9/16] rounded-2xl border border-parchment-200 dark:border-white/15 bg-[#090C18] flex items-center justify-center text-xs text-white/60">
                Preparing Story Card…
              </div>
            )}
          </div>

          {/* Share Link Box */}
          <div className="rounded-xl border border-parchment-200 dark:border-white/10 bg-parchment-50 dark:bg-white/[0.04] p-2.5 flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Shareable study link"
              onFocus={(e) => e.currentTarget.select()}
              className="min-w-0 flex-1 bg-transparent text-xs text-ink-700 dark:text-white/80 focus:outline-none truncate"
            />
            <button
              type="button"
              onClick={handleCopyLink}
              className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-parchment-200 dark:border-white/15 bg-white dark:bg-[#26231F] px-2.5 py-1.5 text-xs font-medium text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 transition-colors"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          {shareNote && (
            <p className="rounded-xl bg-brass-500/10 border border-brass-500/25 px-3 py-2 text-xs text-ink-800 dark:text-[#F1ECE2] leading-relaxed">
              {shareNote}
            </p>
          )}

          {/* Action Buttons */}
          <div className="space-y-2">
            {canShareFiles ? (
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleNativeShare}
                  disabled={!imageFile}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:opacity-95 disabled:opacity-50 transition-opacity shadow-sm"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share to Instagram / Apps</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={!previewUrl}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-parchment-200 dark:border-white/15 px-4 py-2.5 text-xs font-semibold text-ink-800 dark:text-[#F1ECE2] hover:bg-parchment-100 dark:hover:bg-white/10 disabled:opacity-50 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Save PNG</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  handleDownload();
                  void handleCopyLink();
                }}
                disabled={!previewUrl}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-brass-500 px-4 py-2.5 text-sm font-semibold text-parchment-50 hover:opacity-95 disabled:opacity-50 transition-opacity shadow-sm"
              >
                <Download className="h-4 w-4" />
                <span>Download Story PNG &amp; Copy Link</span>
              </button>
            )}

            <p className="text-[11px] text-center text-ink-500 dark:text-white/55 leading-relaxed">
              In Instagram Stories, choose this image and add a{' '}
              <span className="font-semibold text-ink-700 dark:text-white/80">
                Stickers → Link
              </span>{' '}
              sticker with your copied URL so friends tap right into study mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
