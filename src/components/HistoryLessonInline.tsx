import React, { useEffect, useState } from 'react';
import { HISTORY_LESSONS } from '../data/historyNotes';
import { ArrowLeft, ArrowRight, BookMarked, GraduationCap, Landmark, X, ZoomIn } from 'lucide-react';

interface HistoryLessonInlineProps {
  lessonId: string;
  isFinalCalculation?: boolean;
  onContinue: () => void;
  onOpenFullArchive: (lessonId: string) => void;
}

export const HistoryLessonInline: React.FC<HistoryLessonInlineProps> = ({
  lessonId,
  isFinalCalculation,
  onContinue,
  onOpenFullArchive,
}) => {
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomedDiagram, setZoomedDiagram] = useState(false);

  useEffect(() => {
    setPageIndex(0);
    setZoomedDiagram(false);
  }, [lessonId]);

  const lesson = HISTORY_LESSONS[lessonId];
  if (!lesson) return null;

  const hasPages = Boolean(lesson.pages && lesson.pages.length > 0);
  const pages = lesson.pages ?? [];
  const safePageIndex = hasPages ? Math.min(pageIndex, pages.length - 1) : 0;
  const activePage = hasPages ? pages[safePageIndex] : null;
  const activeSections = activePage ? activePage.sections : lesson.sections;
  const activeSummary = activePage?.summary ?? lesson.summary;

  return (
    <div className="relative z-30 flex flex-col border-t border-[#c9a24d]/45 bg-[#18100c]/95 px-3 py-3 backdrop-blur-md sm:px-5 xl:h-full xl:overflow-hidden">
      {/* Pinned Top Banner & Archive Button */}
      <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c9a24d]/50 bg-gradient-to-r from-[#5e1310] via-[#41100d] to-[#22130e] px-3 py-2.5 sm:px-3.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <GraduationCap className="h-4 w-4 shrink-0 text-[#f3cf75] sm:h-5 sm:w-5" />
          <div className="min-w-0">
            <div className="font-display text-xs font-bold leading-snug text-[#f9ebd2] sm:truncate sm:text-base">
              {lesson.bannerTitle}
            </div>
            <div className="text-[10px] text-[#e6cfa0] sm:truncate sm:text-[11px]">{lesson.eraTag}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenFullArchive(lessonId)}
          className="shrink-0 whitespace-nowrap rounded border border-[#c9a24d]/70 bg-black/45 px-3 py-1.5 text-xs font-semibold text-[#f0cf7b] transition hover:bg-[#5a1411]"
        >
          사료 노트 전체 창으로 보기
        </button>
      </div>

      {/* Pinned Multi-page Tab Bar */}
      {hasPages && pages.length > 1 && (
        <div className="mb-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c9a24d]/30 bg-[#120b08] px-3 py-1.5">
          <div className="flex flex-wrap gap-1.5">
            {pages.map((p, idx) => (
              <button
                key={p.pageTitle}
                type="button"
                onClick={() => setPageIndex(idx)}
                className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
                  safePageIndex === idx
                    ? 'border border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                    : 'border border-transparent bg-[#211510] text-[#cbb99f] hover:text-white'
                }`}
              >
                {p.pageTitle}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-[#e0b85c]">
            {safePageIndex + 1} / {pages.length} 페이지
          </span>
        </div>
      )}

      {/* Single Clean Scrollable Reading Area */}
      <div className="max-h-[54dvh] min-h-0 flex-1 space-y-3 overflow-y-auto pr-1 xl:max-h-none">
        <p className="text-xs leading-relaxed text-[#ece1d2] sm:text-sm">{activeSummary}</p>

        {activeSections.map((sec) => (
          <div key={sec.heading} className="rounded-lg border border-[#c9a24d]/25 bg-[#201510] p-3.5">
            <h4 className="mb-1.5 flex items-center gap-1.5 font-display text-sm font-bold text-[#f7e7b4]">
              <BookMarked className="h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
              <span>{sec.heading}</span>
            </h4>
            <p className="whitespace-pre-line text-xs leading-relaxed text-[#e6d5b8] sm:text-sm">
              {sec.body}
            </p>

            {sec.quotes && sec.quotes.length > 0 && (
              <div className="mt-3 space-y-2.5">
                {sec.quotes.map((q) => (
                  <div
                    key={q.sourceTitle}
                    className="rounded border border-[#c9a24d]/25 bg-black/35 p-3 text-xs"
                  >
                    <div className="mb-1 font-bold text-[#f0cf7b]">{q.sourceTitle}</div>
                    <p className="mb-1.5 font-display leading-relaxed text-[#dfd0ba]">
                      {q.originalText}
                    </p>
                    <p className="leading-relaxed text-[#f5efe6]">
                      <span className="font-semibold text-[#c9a24d]">[해석] </span>
                      {q.translation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* East Asia Ritsuryo Comparison */}
        {lesson.ritsuryoComparison && (
          <div className="rounded-lg border border-[#c9a24d]/30 bg-[#201510] p-3.5">
            <h4 className="mb-2.5 flex items-center gap-1.5 font-display text-sm font-bold text-[#f7e7b4]">
              <Landmark className="h-4 w-4 shrink-0 text-[#c9a24d]" />
              <span>동아시아 각국의 율령 수용 비교 (당 · 발해 · 일본 · 신라)</span>
            </h4>

            {lesson.diagramImage && (
              <div className="mb-3 rounded-lg border border-[#c9a24d]/40 bg-[#140d0a] p-2.5">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px] text-[#e6cfa0]">
                  <span className="font-semibold">{lesson.diagramImage.caption}</span>
                  <button
                    type="button"
                    onClick={() => setZoomedDiagram(true)}
                    className="inline-flex shrink-0 items-center gap-1 rounded border border-[#c9a24d]/50 bg-[#281912] px-2 py-0.5 text-[11px] font-semibold text-[#f7e7b4] transition hover:bg-[#5a1411]"
                  >
                    <ZoomIn className="h-3 w-3" />
                    <span>크게 보기</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedDiagram(true)}
                  className="block w-full overflow-hidden rounded bg-white p-1.5 transition hover:ring-2 hover:ring-[#f0cf7b]"
                  title="클릭하여 크게 보기"
                >
                  <img
                    src={lesson.diagramImage.src}
                    alt={lesson.diagramImage.alt}
                    className="mx-auto max-h-60 w-full object-contain"
                  />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {lesson.ritsuryoComparison.map((item) => (
                <div
                  key={item.country}
                  className="rounded border border-[#c9a24d]/30 bg-black/35 p-3 text-xs"
                >
                  <div className="font-semibold text-[#e0b85c]">{item.country}</div>
                  <div className="font-display text-sm font-bold text-[#f9ebd2]">
                    {item.systemName}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium text-[#f0cf7b]">
                    {item.centralStructure}
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#d6c7b2]">
                    {item.adaptationNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Historical vs Fictional Note */}
        <div className="rounded border border-amber-500/35 bg-[#251a10] px-3.5 py-2.5 text-xs text-amber-100">
          {lesson.factVsFiction}
        </div>
      </div>

      {/* Pinned Footer Navigation */}
      <div className="mt-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#c9a24d]/20 pt-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {hasPages && safePageIndex > 0 && (
            <button
              type="button"
              onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
              className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#c9a24d]/50 bg-[#231711] px-3.5 py-1.5 text-xs font-semibold text-[#f0cf7b] transition hover:bg-[#342118] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>이전 페이지</span>
            </button>
          )}
          {hasPages && safePageIndex < pages.length - 1 && (
            <button
              type="button"
              onClick={() => setPageIndex((p) => Math.min(pages.length - 1, p + 1))}
              className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#f0cf7b] bg-[#3a1a12] px-3.5 py-1.5 text-xs font-semibold text-[#f9ebd2] transition hover:bg-[#522317] sm:text-sm"
            >
              <span>
                다음 페이지: {pages[safePageIndex + 1].pageTitle.replace(/^\d+페이지\s*·\s*/, '')}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="ml-auto flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#c9a24d] bg-gradient-to-r from-[#6e1410] to-[#4e100d] px-4 py-2 text-xs font-semibold text-[#f9ebd2] transition hover:from-[#8c1d18] hover:to-[#631511] sm:min-h-[38px] sm:w-auto sm:py-1.5 sm:text-sm"
        >
          <span>{isFinalCalculation ? '최종 엔딩 결과 확인하기' : '다음 에피소드로 계속하기'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Enlarged Diagram Modal */}
      {zoomedDiagram && lesson.diagramImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setZoomedDiagram(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/70 bg-[#18100c] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#c9a24d]/30 bg-[#231610] px-4 py-2.5">
              <span className="font-display text-sm font-bold text-[#f7e7b4]">
                {lesson.diagramImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setZoomedDiagram(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/40 text-[#f5efe6] hover:bg-[#7b1c17]"
                aria-label="도표 확대 창 닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-auto bg-white p-3 sm:p-5">
              <img
                src={lesson.diagramImage.src}
                alt={lesson.diagramImage.alt}
                className="mx-auto max-h-[78vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
