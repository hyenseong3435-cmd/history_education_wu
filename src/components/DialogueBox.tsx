import React, { useEffect, useMemo, useState } from 'react';
import type { ChoiceOption, CoreStats, GameFlags, Relations, StoryStep } from '../types/game';
import {
  AlertCircle,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  MapPin,
  Search,
  SkipForward,
  Type,
} from 'lucide-react';

interface DialogueBoxProps {
  step: StoryStep;
  stats: CoreStats;
  relations: Relations;
  flags: GameFlags;
  selectedChoiceIds?: string[];
  typewriterEnabled: boolean;
  onToggleTypewriter: () => void;
  onAdvance: () => void;
  onSelectChoice: (choice: ChoiceOption) => void;
  onJumpToEpisode?: (epId: string, stepId?: string) => void;
  onSkipPrologue?: () => void;
}

export function evaluateChoiceLock(
  choice: ChoiceOption,
  stats: CoreStats,
  relations: Relations,
  flags: GameFlags
): { locked: boolean; reason?: string } {
  const req = choice.requirement;
  if (!req) return { locked: false };

  if (req.forbidFlag && flags[req.forbidFlag]) {
    return { locked: true, reason: req.lockReason };
  }
  if (req.requireFlag && !flags[req.requireFlag]) {
    return { locked: true, reason: req.lockReason };
  }
  if (req.maxPalaceAlert !== undefined && relations.palaceAlert > req.maxPalaceAlert) {
    return { locked: true, reason: req.lockReason };
  }
  if (req.minStat) {
    for (const [k, minVal] of Object.entries(req.minStat)) {
      if ((stats[k as keyof CoreStats] ?? 0) < (minVal ?? 0)) {
        return { locked: true, reason: req.lockReason };
      }
    }
  }
  if (req.minRelation) {
    for (const [k, minVal] of Object.entries(req.minRelation)) {
      if ((relations[k as keyof Relations] ?? 0) < (minVal ?? 0)) {
        return { locked: true, reason: req.lockReason };
      }
    }
  }
  return { locked: false };
}

/**
 * Splits long Korean dialogue/narration into clean, readable pages without cutting mid-sentence
 * or mid-quotation so mobile players never have to scroll down inside a dialogue step.
 */
export function paginateDialogueText(rawText: string, isCompactMobile: boolean): string[] {
  const text = rawText.trim();
  if (!text) return [''];

  const maxChars = isCompactMobile ? 128 : 260;
  const maxParagraphsPerPage = isCompactMobile ? 2 : 4;

  const paragraphs = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (text.length <= maxChars && paragraphs.length <= maxParagraphsPerPage) {
    return [text];
  }

  // Expand any individual paragraph that exceeds maxChars into natural sentence units
  const units: { text: string; fromNewParagraph: boolean }[] = [];
  for (const para of paragraphs) {
    if (para.length <= maxChars) {
      units.push({ text: para, fromNewParagraph: true });
      continue;
    }

    // Split on Korean/punctuation sentence endings while keeping closing quotes attached
    const rawSentences = para
      .split(/(?<=[.!?。”’])\s+(?=[^\s”’])/u)
      .map((s) => s.trim())
      .filter(Boolean);

    // Re-join any accidental split inside an open “ ... ” quotation
    const balancedSentences: string[] = [];
    for (const seg of rawSentences) {
      const prev = balancedSentences[balancedSentences.length - 1];
      if (prev) {
        const openCount = (prev.match(/“/g) ?? []).length;
        const closeCount = (prev.match(/”/g) ?? []).length;
        if (openCount > closeCount) {
          balancedSentences[balancedSentences.length - 1] = `${prev} ${seg}`;
          continue;
        }
      }
      balancedSentences.push(seg);
    }

    balancedSentences.forEach((sentence, idx) => {
      units.push({ text: sentence, fromNewParagraph: idx === 0 });
    });
  }

  const pages: string[] = [];
  let currentParts: { text: string; fromNewParagraph: boolean }[] = [];
  let currentLen = 0;
  let currentParaCount = 0;

  const flush = () => {
    if (currentParts.length === 0) return;
    let combined = '';
    currentParts.forEach((part, idx) => {
      if (idx === 0) {
        combined = part.text;
      } else {
        combined += part.fromNewParagraph ? `\n${part.text}` : ` ${part.text}`;
      }
    });
    pages.push(combined);
    currentParts = [];
    currentLen = 0;
    currentParaCount = 0;
  };

  for (const unit of units) {
    const projectedLen = currentLen + (currentParts.length > 0 ? 1 : 0) + unit.text.length;
    const projectedParas = currentParaCount + (unit.fromNewParagraph ? 1 : 0);

    if (
      currentParts.length > 0 &&
      (projectedLen > maxChars || projectedParas > maxParagraphsPerPage)
    ) {
      flush();
    }

    currentParts.push(unit);
    currentLen += (currentParts.length > 1 ? 1 : 0) + unit.text.length;
    if (unit.fromNewParagraph) currentParaCount += 1;
  }
  flush();

  // Merge tiny trailing orphan chunk (< 32 chars) if it won't overload the prior page
  if (pages.length >= 2) {
    const last = pages[pages.length - 1];
    const prev = pages[pages.length - 2];
    if (last.length < 32 && prev.length + last.length <= maxChars + 26) {
      pages[pages.length - 2] = `${prev}\n${last}`;
      pages.pop();
    }
  }

  return pages.length > 0 ? pages : [text];
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  step,
  stats,
  relations,
  flags,
  selectedChoiceIds,
  typewriterEnabled,
  onToggleTypewriter,
  onAdvance,
  onSelectChoice,
  onJumpToEpisode,
  onSkipPrologue,
}) => {
  const [isCompactMobile, setIsCompactMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const update = () => setIsCompactMobile(window.innerWidth < 640);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const pages = useMemo(() => {
    if (step.type === 'black_sequence') return [''];
    return paginateDialogueText(step.text, isCompactMobile);
  }, [step.type, step.text, isCompactMobile]);

  const [pageIndex, setPageIndex] = useState(0);
  const safePageIndex = Math.min(pageIndex, Math.max(0, pages.length - 1));
  const currentPageText = pages[safePageIndex] ?? '';
  const hasMorePages = safePageIndex < pages.length - 1;
  const isFinalPage = !hasMorePages;

  const [displayedCount, setDisplayedCount] = useState(
    typewriterEnabled ? 0 : currentPageText.length
  );
  const [activeInspectId, setActiveInspectId] = useState<string | null>(null);
  const [inspectedIds, setInspectedIds] = useState<string[]>([]);

  useEffect(() => {
    setPageIndex(0);
    setActiveInspectId(null);
    setInspectedIds([]);
  }, [step.id]);

  useEffect(() => {
    if (!typewriterEnabled) {
      setDisplayedCount(currentPageText.length);
      return;
    }
    setDisplayedCount(0);
    if (!currentPageText) return;

    const timer = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= currentPageText.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 22);

    return () => window.clearInterval(timer);
  }, [step.id, safePageIndex, currentPageText, typewriterEnabled]);

  const isTyping = typewriterEnabled && displayedCount < currentPageText.length;
  const visibleText = currentPageText.slice(0, displayedCount);
  const hasChoices = step.type === 'choice' && step.choices && step.choices.length > 0;
  const showChoicesNow = hasChoices && isFinalPage && !isTyping;
  const inspectItems = step.inspectPanel?.items ?? [];
  const activeInspectItem =
    inspectItems.find((item) => item.id === activeInspectId) ?? null;

  const handleBoxClick = () => {
    if (isTyping) {
      setDisplayedCount(currentPageText.length);
      return;
    }
    if (hasMorePages) {
      setPageIndex((prev) => Math.min(pages.length - 1, prev + 1));
      return;
    }
    if (!hasChoices) {
      onAdvance();
    }
  };

  return (
    <div className="relative z-30 border-t border-[#c9a24d]/45 bg-[#160e0b]/95 px-3 py-3 backdrop-blur-md sm:px-6 sm:py-4 xl:max-h-[78%] xl:overflow-y-auto xl:bg-[#160e0b]/85">
      {/* Speaker & Typewriter Toggle Row */}
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-2.5">
        <div className="flex min-w-0 items-center gap-2">
          {step.speaker ? (
            <span className="inline-block max-w-full truncate border-b-2 border-[#c9a24d] bg-[#6e1410] px-2.5 py-0.5 font-display text-xs font-bold tracking-wide text-[#f9ebd2] sm:px-3.5 sm:py-1 sm:text-sm">
              {step.speaker}
            </span>
          ) : (
            <span className="text-xs font-semibold tracking-wider text-[#c9a24d]">
              {step.type === 'black_sequence' ? '장면 전환' : '서사 해설'}
            </span>
          )}
          {pages.length > 1 && (
            <span className="shrink-0 rounded-full border border-[#c9a24d]/40 bg-black/45 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#f3cf75]">
              {safePageIndex + 1} / {pages.length}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {onSkipPrologue && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSkipPrologue();
              }}
              className="flex h-7 items-center gap-1 rounded border border-[#c9a24d]/55 bg-[#5e1310]/80 px-2 text-[11px] font-semibold text-[#f7e7b4] transition hover:border-[#f0cf7b] hover:bg-[#7b1c17] sm:px-2.5"
            >
              <SkipForward className="h-3 w-3" />
              <span className="sm:hidden">스킵</span>
              <span className="hidden sm:inline">프롤로그 스킵</span>
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleTypewriter();
            }}
            className="flex h-7 items-center gap-1 rounded border border-[#c9a24d]/30 bg-black/35 px-2 text-[11px] text-[#d6c7b2] transition hover:border-[#c9a24d] hover:text-[#f7e7b4] sm:px-2.5"
          >
            <Type className="h-3 w-3" />
            <span className="sm:hidden">{typewriterEnabled ? '타자 ON' : '타자 OFF'}</span>
            <span className="hidden sm:inline">
              타자 효과 {typewriterEnabled ? '켜짐' : '꺼짐'}
            </span>
          </button>
        </div>
      </div>

      {/* Main Dialogue / Narration Area */}
      {step.type !== 'black_sequence' && (
        <div
          onClick={handleBoxClick}
          className={`${
            !showChoicesNow ? 'cursor-pointer' : ''
          } min-h-[60px] select-none text-[14px] leading-[1.7] text-[#f5efe6] sm:min-h-[68px] sm:text-[15.5px] sm:leading-relaxed`}
        >
          <p className="whitespace-pre-line">{visibleText}</p>
        </div>
      )}

      {/* Historical Fact vs Game Fiction Note (shown on final page) */}
      {isFinalPage && step.historicalDistinctionNote && (
        <div className="mt-2.5 rounded border border-[#c9a24d]/30 bg-[#241812] px-3 py-2 text-[11.5px] leading-relaxed text-[#e6d5b8] sm:mt-3 sm:text-xs">
          {step.historicalDistinctionNote}
        </div>
      )}

      {/* Terminology Glossary Box (shown on final page) */}
      {isFinalPage && step.glossary && step.glossary.length > 0 && (
        <div className="mt-2.5 rounded border border-[#c9a24d]/35 bg-[#21150f] px-3 py-2 text-[11.5px] text-[#ecdcc1] sm:mt-3 sm:px-3.5 sm:py-2.5 sm:text-xs">
          {step.glossary.map((item) => (
            <div key={item.term} className="flex items-start gap-2">
              <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e0b85c]" />
              <div>
                <span className="font-bold text-[#f7e7b4]">{item.term} : </span>
                <span>{item.explanation}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Historical Record Card (shown on final page) */}
      {isFinalPage && step.historicalRecordCard && (
        <div className="mt-2.5 rounded-lg border border-[#c9a24d]/50 bg-gradient-to-br from-[#281912] to-[#1a100c] px-3.5 py-2.5 text-xs text-[#f5efe6] shadow-inner sm:mt-3 sm:px-4 sm:py-3">
          <div className="mb-1.5 flex items-center gap-1.5 font-display text-sm font-bold text-[#f7e7b4]">
            <BookOpen className="h-4 w-4 shrink-0 text-[#e0b85c]" />
            <span>역사 기록 확인 · {step.historicalRecordCard.title}</span>
          </div>
          <ul className="space-y-1 text-[#e6d5b8]">
            {step.historicalRecordCard.bullets.map((bullet, i) => (
              <li key={i} className="leading-relaxed">
                • {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t border-[#c9a24d]/25 pt-1.5 text-[11px] font-semibold text-[#f3cf75]">
            핵심 개념 : {step.historicalRecordCard.keywords}
          </div>
        </div>
      )}

      {/* Interactive Click-to-Inspect Panel */}
      {isFinalPage && step.inspectPanel && !isTyping && (
        <div className="mt-3 rounded-lg border border-[#c9a24d]/50 bg-[#1e1410] p-3 text-xs text-[#f5efe6] sm:p-3.5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#f7e7b4]">
              <Search className="h-4 w-4 shrink-0 text-[#e0b85c]" />
              <span>{step.inspectPanel.title}</span>
            </div>
            <span className="rounded-full border border-[#c9a24d]/35 bg-black/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#e0b85c]">
              살펴본 항목 {inspectedIds.length} / {inspectItems.length}
            </span>
          </div>

          {step.inspectPanel.instruction && (
            <p className="mb-2.5 text-[11px] text-[#cbb99f]">{step.inspectPanel.instruction}</p>
          )}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {inspectItems.map((item) => {
              const isSelected = activeInspectId === item.id;
              const isSeen = inspectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveInspectId(item.id);
                    setInspectedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
                  }}
                  className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition ${
                    isSelected
                      ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2] shadow-md'
                      : isSeen
                      ? 'border-emerald-400/55 bg-emerald-950/30 text-[#e6f5ec] hover:border-[#f0cf7b]'
                      : 'border-[#c9a24d]/40 bg-[#291913] text-[#f5efe6] hover:border-[#f0cf7b] hover:bg-[#3a1f16]'
                  }`}
                >
                  <span className="font-semibold leading-snug">{item.label}</span>
                  {isSeen && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />}
                </button>
              );
            })}
          </div>

          {activeInspectItem && (
            <div className="mt-2.5 rounded-lg border border-[#c9a24d]/45 bg-black/45 px-3 py-2.5 sm:px-3.5">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-bold text-[#f7e7b4]">{activeInspectItem.label}</span>
                {activeInspectItem.badge && (
                  <span className="rounded bg-[#5e1310] px-2 py-0.5 text-[10px] font-semibold text-[#f9ebd2]">
                    {activeInspectItem.badge}
                  </span>
                )}
              </div>
              <p className="leading-relaxed text-[#ecdcc1]">{activeInspectItem.description}</p>
            </div>
          )}

          {step.inspectPanel.disclaimer && (
            <div className="mt-2.5 flex items-start gap-2 rounded border border-amber-400/35 bg-amber-950/30 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{step.inspectPanel.disclaimer}</span>
            </div>
          )}
        </div>
      )}

      {/* Choices Grid (2~4 Tang Crimson & Gold Options, shown on final page) */}
      {showChoicesNow && (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-4 sm:grid-cols-2 sm:gap-2.5">
          {step.choices!.map((choice) => {
            const { locked, reason } = evaluateChoiceLock(choice, stats, relations, flags);
            const wasSelected = Boolean(selectedChoiceIds?.includes(choice.id));
            return (
              <div key={choice.id} className="flex flex-col">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => !locked && onSelectChoice(choice)}
                  className={`group flex min-h-[48px] w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-all duration-150 sm:gap-3 sm:px-4 sm:py-3 ${
                    locked
                      ? 'cursor-not-allowed border-stone-700/70 bg-stone-900/70 text-stone-400 opacity-70'
                      : wasSelected
                      ? 'border-emerald-400/70 bg-gradient-to-r from-[#5a1411] to-[#3f0e0c] text-[#f9f1e4] shadow hover:border-[#f0cf7b] hover:from-[#7d1d18] hover:to-[#591411] hover:shadow-[0_0_18px_rgba(201,162,77,0.28)] active:scale-[0.985]'
                      : 'border-[#c9a24d]/65 bg-gradient-to-r from-[#5a1411] to-[#3f0e0c] text-[#f9f1e4] shadow hover:border-[#f0cf7b] hover:from-[#7d1d18] hover:to-[#591411] hover:shadow-[0_0_18px_rgba(201,162,77,0.28)] active:scale-[0.985]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-bold ${
                      locked
                        ? 'border-stone-600 bg-stone-800 text-stone-400'
                        : 'border-[#e0b85c]/80 bg-[#2b0907] text-[#f7e7b4] group-hover:bg-[#e0b85c] group-hover:text-[#1b0a08]'
                    }`}
                  >
                    {locked ? <Lock className="h-3.5 w-3.5" /> : choice.label}
                  </span>

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13.5px] font-medium leading-snug sm:text-sm">
                        {choice.text}
                      </span>
                      {wasSelected && (
                        <span
                          className="mt-0.5 inline-flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-emerald-300 sm:gap-1 sm:text-xs"
                          title="기존에 선택한 선택지"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.75] sm:h-4 sm:w-4" />
                          <span>선택됨</span>
                        </span>
                      )}
                    </div>
                    {locked && reason && (
                      <div className="mt-1 text-[11px] leading-snug text-amber-300/90">
                        [선택 불가] {reason}
                      </div>
                    )}
                  </div>
                </button>

                {locked && flags.merchantsBlocked && choice.id === 'ep04_wa_c' && onJumpToEpisode && (
                  <button
                    type="button"
                    onClick={() => onJumpToEpisode('ep02', 'e2_10')}
                    className="mt-1.5 self-start text-[11px] font-medium text-[#f0cf7b] underline underline-offset-2 hover:text-white"
                  >
                    → EP.02 상인 정책 선택 화면으로 돌아가 수정하기
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Navigation Footer (Previous chunk + Next / Continue) */}
      {(!showChoicesNow || safePageIndex > 0) && (
        <div className="mt-3 flex items-center justify-between gap-2">
          {safePageIndex > 0 ? (
            <button
              type="button"
              onClick={() => setPageIndex((prev) => Math.max(0, prev - 1))}
              className="flex min-h-[42px] items-center gap-1 rounded-md border border-[#c9a24d]/40 bg-[#231610] px-3 py-2 text-xs font-medium text-[#e6d5b8] transition hover:border-[#f0cf7b] hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>이전 문장</span>
            </button>
          ) : (
            <div />
          )}

          {!showChoicesNow && (
            <button
              type="button"
              onClick={handleBoxClick}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#c9a24d]/75 bg-gradient-to-r from-[#6e1410] to-[#4e100d] px-5 py-2 text-xs font-semibold text-[#f9ebd2] transition hover:border-[#f0cf7b] hover:from-[#8c1d18] hover:to-[#631511] active:scale-[0.99] sm:min-h-[40px] sm:text-sm ${
                safePageIndex === 0 ? 'w-full sm:w-auto' : 'flex-1 sm:flex-initial'
              }`}
            >
              {!isTyping && isFinalPage && step.returnToStepId && <MapPin className="h-3.5 w-3.5" />}
              <span>
                {isTyping
                  ? '전체 보기'
                  : hasMorePages
                  ? `계속 읽기 (${safePageIndex + 1}/${pages.length})`
                  : step.returnToStepId
                  ? '장안성 지도로 돌아가기'
                  : step.type === 'black_sequence'
                  ? '다음 장면'
                  : '다음'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
};
