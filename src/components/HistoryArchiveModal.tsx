import React, { useEffect, useState } from 'react';
import { HISTORY_LESSONS } from '../data/historyNotes';
import { ArrowLeft, ArrowRight, BookMarked, GraduationCap, Landmark, X, ZoomIn } from 'lucide-react';

interface HistoryArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLessonId?: string;
}

const ARCHIVE_TAB_LABELS: Record<string, string> = {
  lesson_ep02_silkroad: 'EP.02 서시·호선무',
  lesson_ep03_anding_guanlong: 'EP.03 안정공주·관롱집단',
  lesson_ep04_east_asia: 'EP.04 (2) 율령 수용·변용',
  lesson_ep05_buddhism: 'EP.05 (3) 구법승·삼이교',
  lesson_ep06_wang_xiao: 'EP.06 (4) 왕황후·소숙비',
  lesson_ep08_zhou: 'EP.08 무주 건국',
};

export const HistoryArchiveModal: React.FC<HistoryArchiveModalProps> = ({
  isOpen,
  onClose,
  initialLessonId,
}) => {
  const lessonIds = Object.keys(HISTORY_LESSONS);
  const [selectedId, setSelectedId] = useState(
    initialLessonId && HISTORY_LESSONS[initialLessonId]
      ? initialLessonId
      : 'lesson_ep03_anding_guanlong'
  );
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomedDiagram, setZoomedDiagram] = useState(false);

  useEffect(() => {
    if (isOpen && initialLessonId && HISTORY_LESSONS[initialLessonId]) {
      setSelectedId(initialLessonId);
      setPageIndex(0);
      setZoomedDiagram(false);
    }
  }, [isOpen, initialLessonId]);

  useEffect(() => {
    setPageIndex(0);
    setZoomedDiagram(false);
  }, [selectedId]);

  if (!isOpen) return null;

  const lesson = HISTORY_LESSONS[selectedId] ?? HISTORY_LESSONS[lessonIds[0]];
  const hasPages = Boolean(lesson.pages && lesson.pages.length > 0);
  const pages = lesson.pages ?? [];
  const safePageIndex = hasPages ? Math.min(pageIndex, pages.length - 1) : 0;
  const activePage = hasPages ? pages[safePageIndex] : null;
  const activeSections = activePage ? activePage.sections : lesson.sections;
  const activeSummary = activePage?.summary ?? lesson.summary;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2.5 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/60 bg-[#18100c] text-[#f5efe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top "막간의 역사 수업!" Banner inside 사료 노트 */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#c9a24d]/35 bg-gradient-to-r from-[#5e1310] via-[#45100d] to-[#24140e] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 shrink-0 text-[#f3cf75]" />
            <div>
              <div className="font-display text-base font-bold text-[#f9ebd2] sm:text-lg">
                막간의 역사 수업! · 사료 노트
              </div>
              <div className="text-[11px] text-[#e6cfa0]">
                역사적 사료 원문과 동아시아 교류사 · 게임적 각색 비교 아카이브
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/40 text-[#f5efe6] transition hover:bg-[#7b1c17]"
            aria-label="사료 노트 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Lesson Tabs (scrollable strip on mobile, wrapped on desktop) */}
        <div className="no-scrollbar flex shrink-0 flex-nowrap gap-1.5 overflow-x-auto border-b border-[#c9a24d]/20 bg-[#120b08] px-3 py-2 sm:flex-wrap sm:overflow-visible sm:px-4 sm:py-2.5">
          {lessonIds.map((id) => {
            const item = HISTORY_LESSONS[id];
            const active = id === selectedId;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border border-[#c9a24d] bg-[#6e1410] text-[#f9ebd2]'
                    : 'border border-white/10 bg-[#211510] text-[#cbb99f] hover:border-[#c9a24d]/40 hover:text-white'
                }`}
              >
                {ARCHIVE_TAB_LABELS[id] ?? item.bannerTitle}
              </button>
            );
          })}
        </div>

        {/* Multi-Page Switcher (when lesson has multiple pages) */}
        {hasPages && pages.length > 1 && (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#c9a24d]/20 bg-[#1a110d] px-5 py-2">
            <div className="flex flex-wrap gap-2">
              {pages.map((p, idx) => (
                <button
                  key={p.pageTitle}
                  type="button"
                  onClick={() => setPageIndex(idx)}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    safePageIndex === idx
                      ? 'border border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                      : 'border border-[#c9a24d]/25 bg-[#231711] text-[#cbb99f] hover:text-white'
                  }`}
                >
                  {p.pageTitle}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-[#e0b85c]">
              {safePageIndex + 1} / {pages.length}
            </span>
          </div>
        )}

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <div className="border-b border-[#c9a24d]/20 pb-4">
            <div className="text-xs font-semibold text-[#e0b85c]">{lesson.eraTag}</div>
            <h3 className="mt-1 font-display text-xl font-bold text-[#f9ebd2]">
              {lesson.bannerTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#e6d5b8]">{activeSummary}</p>
          </div>

          {activeSections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h4 className="flex items-center gap-2 font-display text-base font-bold text-[#f7e7b4]">
                <BookMarked className="h-4 w-4 shrink-0 text-[#c9a24d]" />
                <span>{sec.heading}</span>
              </h4>
              <p className="whitespace-pre-line text-sm leading-relaxed text-[#ece1d2]">
                {sec.body}
              </p>

              {sec.quotes && sec.quotes.length > 0 && (
                <div className="space-y-3 pt-1">
                  {sec.quotes.map((q) => (
                    <div
                      key={q.sourceTitle}
                      className="rounded-lg border border-[#c9a24d]/35 bg-[#221610] p-4"
                    >
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#c9a24d]/20 pb-1.5">
                        <span className="text-xs font-bold text-[#f0cf7b]">{q.sourceTitle}</span>
                        {q.eraNote && (
                          <span className="text-[11px] text-[#cbb99f]">{q.eraNote}</span>
                        )}
                      </div>
                      <p className="mb-2.5 rounded bg-black/30 p-2.5 font-display text-xs leading-relaxed text-[#e8d9be] sm:text-sm">
                        {q.originalText}
                      </p>
                      <p className="text-xs leading-relaxed text-[#f5efe6] sm:text-sm">
                        <span className="font-semibold text-[#c9a24d]">[해석] </span>
                        {q.translation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* East Asia Ritsuryo Comparison Visual Diagram */}
          {lesson.ritsuryoComparison && (
            <div className="space-y-3">
              <h4 className="flex items-center gap-2 font-display text-base font-bold text-[#f7e7b4]">
                <Landmark className="h-4 w-4 shrink-0 text-[#c9a24d]" />
                <span>동아시아 각국의 율령 수용 현황 비교 (당 · 발해 · 일본 · 신라)</span>
              </h4>

              {lesson.diagramImage && (
                <div className="rounded-lg border border-[#c9a24d]/45 bg-[#120b08] p-3">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#e6cfa0]">
                    <span className="font-semibold">{lesson.diagramImage.caption}</span>
                    <button
                      type="button"
                      onClick={() => setZoomedDiagram(true)}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-[#c9a24d]/50 bg-[#281912] px-2.5 py-1 text-xs font-semibold text-[#f7e7b4] transition hover:bg-[#5a1411]"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                      <span>크게 보기</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setZoomedDiagram(true)}
                    className="block w-full overflow-hidden rounded-md bg-white p-2 transition hover:ring-2 hover:ring-[#f0cf7b]"
                    title="클릭하여 크게 보기"
                  >
                    <img
                      src={lesson.diagramImage.src}
                      alt={lesson.diagramImage.alt}
                      className="mx-auto max-h-80 w-full object-contain"
                    />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {lesson.ritsuryoComparison.map((item) => (
                  <div
                    key={item.country}
                    className="rounded-lg border border-[#c9a24d]/40 bg-[#231711] p-4"
                  >
                    <div className="text-xs font-semibold text-[#e0b85c]">{item.country}</div>
                    <div className="mt-0.5 font-display text-base font-bold text-[#f9ebd2]">
                      {item.systemName}
                    </div>
                    <div className="mt-2 rounded bg-black/35 p-2 text-xs font-medium text-[#f0cf7b]">
                      {item.centralStructure}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#dfd0ba]">
                      {item.adaptationNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Page Navigation Footer inside Archive */}
          {hasPages && pages.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#c9a24d]/20 pt-3">
              {safePageIndex > 0 ? (
                <button
                  type="button"
                  onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
                  className="flex items-center gap-1.5 rounded-lg border border-[#c9a24d]/50 bg-[#231711] px-4 py-2 text-xs font-semibold text-[#f0cf7b] transition hover:bg-[#342118]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>이전 페이지</span>
                </button>
              ) : (
                <div />
              )}
              {safePageIndex < pages.length - 1 && (
                <button
                  type="button"
                  onClick={() => setPageIndex((p) => Math.min(pages.length - 1, p + 1))}
                  className="flex items-center gap-1.5 rounded-lg border border-[#f0cf7b] bg-[#5e1310] px-4 py-2 text-xs font-semibold text-[#f9ebd2] transition hover:bg-[#7b1c17]"
                >
                  <span>
                    다음 페이지: {pages[safePageIndex + 1].pageTitle.replace(/^\d+페이지\s*·\s*/, '')}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          {/* Historical Fact vs Fiction Notice */}
          <div className="rounded-lg border border-amber-500/40 bg-[#261a10] p-3.5 text-xs leading-relaxed text-amber-100">
            {lesson.factVsFiction}
          </div>
        </div>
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
