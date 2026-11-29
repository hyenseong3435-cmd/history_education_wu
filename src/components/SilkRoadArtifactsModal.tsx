import React, { useState } from 'react';
import { SILKROAD_ARTIFACTS } from '../data/assets';
import { AlertCircle, ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';

interface SilkRoadArtifactsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SilkRoadArtifactsModal: React.FC<SilkRoadArtifactsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!isOpen) return null;

  const artifact = SILKROAD_ARTIFACTS[activeIndex] ?? SILKROAD_ARTIFACTS[0];
  const total = SILKROAD_ARTIFACTS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/65 bg-[#160e0b] text-[#f5efe6] shadow-[0_24px_70px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#c9a24d]/30 bg-gradient-to-r from-[#5e1310] via-[#41100d] to-[#23130d] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <ImageIcon className="h-4 w-4 shrink-0 text-[#f3cf75]" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold tracking-wider text-[#e0b85c]">
                EP.02 장안 서시(西市) 교역 문물 자료실 ({activeIndex + 1} / {total})
              </div>
              <h2 className="truncate font-display text-sm font-bold text-[#f9ebd2] sm:text-base">
                {artifact.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/45 text-[#f5efe6] transition hover:bg-[#7b1c17]"
            aria-label="유물 창 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selector Tabs (single-focus viewer switchers) */}
        <div className="no-scrollbar flex shrink-0 flex-nowrap gap-1.5 overflow-x-auto border-b border-[#c9a24d]/20 bg-[#120b08] px-3 py-2 sm:flex-wrap sm:px-5">
          {SILKROAD_ARTIFACTS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
                  isSelected
                    ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                    : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#cbb99f] hover:border-[#c9a24d]/60 hover:text-white'
                }`}
              >
                {idx + 1}. {item.title.split(' (')[0]}
              </button>
            );
          })}
        </div>

        {/* Single Photo Display Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-6">
          <div className="relative flex flex-col items-center">
            <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#c9a24d]/35 bg-[#0b0705] p-3 sm:h-[360px]">
              <img
                key={artifact.id}
                src={artifact.src}
                alt={artifact.title}
                className="max-h-full w-auto max-w-full rounded-lg object-contain shadow-lg"
              />

              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a24d]/45 bg-black/70 text-[#f7e7b4] transition hover:bg-[#6e1410]"
                aria-label="이전 유물 사진"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#c9a24d]/45 bg-black/70 text-[#f7e7b4] transition hover:bg-[#6e1410]"
                aria-label="다음 유물 사진"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Required Roman Glass Caveat Directly Beneath the Photo */}
            {artifact.cautionNote && (
              <div className="mt-3 flex w-full items-start gap-2 rounded-lg border border-amber-400/45 bg-amber-950/35 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{artifact.cautionNote}</span>
              </div>
            )}

            {/* Historical Description */}
            <div className="mt-3.5 w-full rounded-lg border border-[#c9a24d]/25 bg-[#1f1410] p-3.5 sm:p-4">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#f7e7b4] sm:text-base">
                  {artifact.title}
                </span>
                <span className="rounded border border-[#c9a24d]/35 bg-black/35 px-2 py-0.5 text-[11px] text-[#e0b85c]">
                  {artifact.category}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#dfd0ba] sm:text-sm">
                {artifact.description}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-[#c9a24d]/25 bg-[#120b08] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handlePrev}
              className="flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-md border border-[#c9a24d]/40 bg-[#221611] px-3 py-1.5 text-xs font-medium text-[#e6d5b8] transition hover:border-[#f0cf7b] hover:text-white sm:flex-none"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>이전 사진</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex min-h-[38px] flex-1 items-center justify-center gap-1 rounded-md border border-[#c9a24d]/40 bg-[#221611] px-3 py-1.5 text-xs font-medium text-[#e6d5b8] transition hover:border-[#f0cf7b] hover:text-white sm:flex-none"
            >
              <span>다음 사진</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] w-full rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-4 py-2 text-xs font-bold text-[#f9ebd2] transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto sm:text-sm"
          >
            창 닫고 이야기 이어가기
          </button>
        </div>
      </div>
    </div>
  );
};
