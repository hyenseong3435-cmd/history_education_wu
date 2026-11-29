import React, { useEffect } from 'react';
import { TITLE_CREST_IMAGE } from '../data/assets';
import type { Episode } from '../types/game';
import { ArrowRight, Compass, Sparkles, X } from 'lucide-react';

interface ChapterTransitionModalProps {
  transition: {
    fromEpisode?: Episode;
    toEpisode: Episode;
  } | null;
  onClose: () => void;
}

export const ChapterTransitionModal: React.FC<ChapterTransitionModalProps> = ({
  transition,
  onClose,
}) => {
  useEffect(() => {
    if (!transition) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [transition, onClose]);

  if (!transition) return null;

  const { fromEpisode, toEpisode } = transition;
  const phaseChanged = Boolean(fromEpisode && fromEpisode.phase !== toEpisode.phase);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chapter-transition-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-stage-enter relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#c9a24d]/75 bg-gradient-to-b from-[#23140f] via-[#170e0b] to-[#110a08] text-center text-[#f5efe6] shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
      >
        {/* Top Crimson & Gold Accent Header */}
        <div className="flex items-center justify-between border-b border-[#c9a24d]/35 bg-gradient-to-r from-[#5e1310] via-[#45100d] to-[#24140e] px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#f7e7b4]">
            <Compass className="h-4 w-4 text-[#e0b85c]" />
            <span>
              {fromEpisode
                ? phaseChanged
                  ? `챕터 및 신분 전환 · ${fromEpisode.phase} → ${toEpisode.phase}`
                  : `챕터 전환 · ${fromEpisode.code} → ${toEpisode.code}`
                : '새로운 챕터 시작'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded border border-[#c9a24d]/35 bg-black/35 text-[#e6d5b8] transition hover:bg-[#7b1c17] hover:text-white"
            aria-label="챕터 전환 창 닫기"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-7 sm:px-8 sm:py-8">
          <div className="mx-auto mb-4 h-16 w-16 overflow-hidden rounded-full border border-[#c9a24d]/65 bg-black shadow-[0_0_24px_rgba(201,162,77,0.3)]">
            <img
              src={TITLE_CREST_IMAGE}
              alt="성세천하 모란 문양"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="text-xs font-bold tracking-[0.22em] text-[#e0b85c]">
            {toEpisode.code} · {toEpisode.phase}
          </p>

          <h2
            id="chapter-transition-title"
            className="mt-2 font-display text-2xl font-black tracking-tight text-[#f9ebd2] sm:text-3xl"
          >
            {toEpisode.title}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#cbb99f] sm:text-sm">{toEpisode.era}</p>

          {phaseChanged && fromEpisode && (
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-[#e0b85c]/50 bg-[#3a1611]/70 px-3 py-1 text-xs font-semibold text-[#f7e7b4]">
              <Sparkles className="h-3.5 w-3.5 text-[#f0cf7b]" />
              <span>
                신분이 ‘{fromEpisode.phase}’에서 ‘{toEpisode.phase}’(으)로 격상되었습니다
              </span>
            </div>
          )}

          <div className="mt-5 rounded-lg border border-[#c9a24d]/25 bg-black/35 px-4 py-3.5 text-left">
            <p className="text-xs leading-relaxed text-[#ecdcc1] sm:text-sm">
              {toEpisode.summary}
            </p>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-7 py-2.5 text-sm font-bold text-[#f9ebd2] shadow-lg transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto"
            >
              <span>챕터 시작하기</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
