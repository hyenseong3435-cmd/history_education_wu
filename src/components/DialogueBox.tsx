import React, { useEffect, useState } from 'react';
import type { ChoiceOption, CoreStats, GameFlags, Relations, StoryStep } from '../types/game';
import { BookOpen, Check, ChevronRight, Lock, SkipForward, Type } from 'lucide-react';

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
  const fullText = step.type === 'black_sequence' ? '' : step.text;
  const [displayedCount, setDisplayedCount] = useState(
    typewriterEnabled ? 0 : fullText.length
  );

  useEffect(() => {
    if (!typewriterEnabled) {
      setDisplayedCount(fullText.length);
      return;
    }
    setDisplayedCount(0);
    if (!fullText) return;

    const timer = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 2;
      });
    }, 24);

    return () => window.clearInterval(timer);
  }, [step.id, fullText, typewriterEnabled]);

  const isTyping = typewriterEnabled && displayedCount < fullText.length;
  const visibleText = fullText.slice(0, displayedCount);
  const hasChoices = step.type === 'choice' && step.choices && step.choices.length > 0;

  const handleBoxClick = () => {
    if (isTyping) {
      setDisplayedCount(fullText.length);
      return;
    }
    if (!hasChoices) {
      onAdvance();
    }
  };

  return (
    <div className="relative z-30 border-t border-[#c9a24d]/45 bg-[#160e0b]/94 px-3.5 py-3.5 backdrop-blur-md sm:px-6 sm:py-4 xl:max-h-[78%] xl:overflow-y-auto xl:bg-[#160e0b]/85">
      {/* Speaker & Typewriter Toggle Row */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {step.speaker ? (
            <span className="inline-block border-b-2 border-[#c9a24d] bg-[#6e1410] px-3.5 py-1 font-display text-xs font-bold tracking-wide text-[#f9ebd2] sm:text-sm">
              {step.speaker}
            </span>
          ) : (
            <span className="text-xs font-semibold tracking-wider text-[#c9a24d]">
              {step.type === 'black_sequence' ? '장면 전환' : '서사 해설'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onSkipPrologue && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSkipPrologue();
              }}
              className="flex h-7 items-center gap-1 rounded border border-[#c9a24d]/55 bg-[#5e1310]/80 px-2.5 text-[11px] font-semibold text-[#f7e7b4] transition hover:border-[#f0cf7b] hover:bg-[#7b1c17]"
            >
              <SkipForward className="h-3 w-3" />
              <span>프롤로그 스킵</span>
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleTypewriter();
            }}
            className="flex h-7 items-center gap-1 rounded border border-[#c9a24d]/30 bg-black/35 px-2.5 text-[11px] text-[#d6c7b2] transition hover:border-[#c9a24d] hover:text-[#f7e7b4]"
          >
            <Type className="h-3 w-3" />
            <span>타자 효과 {typewriterEnabled ? '켜짐' : '꺼짐'}</span>
          </button>
        </div>
      </div>

      {/* Main Dialogue / Narration Area */}
      {step.type !== 'black_sequence' && (
        <div
          onClick={handleBoxClick}
          className={`${
            !hasChoices ? 'cursor-pointer' : ''
          } min-h-[52px] select-none text-[14px] leading-[1.68] text-[#f5efe6] sm:min-h-[68px] sm:text-[15.5px] sm:leading-relaxed`}
        >
          <p className="whitespace-pre-line">{visibleText}</p>
        </div>
      )}

      {/* Historical Fact vs Game Fiction Note */}
      {step.historicalDistinctionNote && (
        <div className="mt-3 rounded border border-[#c9a24d]/30 bg-[#241812] px-3 py-2 text-xs leading-relaxed text-[#e6d5b8]">
          {step.historicalDistinctionNote}
        </div>
      )}

      {/* Terminology Glossary Box (호선무 / 서시 etc.) */}
      {step.glossary && step.glossary.length > 0 && (
        <div className="mt-3 rounded border border-[#c9a24d]/35 bg-[#21150f] px-3.5 py-2.5 text-xs text-[#ecdcc1]">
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

      {/* Choices Grid (2~4 Tang Crimson & Gold Options) */}
      {hasChoices && !isTyping && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {step.choices!.map((choice) => {
            const { locked, reason } = evaluateChoiceLock(choice, stats, relations, flags);
            const wasSelected = Boolean(selectedChoiceIds?.includes(choice.id));
            return (
              <div key={choice.id} className="flex flex-col">
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => !locked && onSelectChoice(choice)}
                  className={`group flex min-h-[46px] w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left transition-all duration-150 sm:min-h-[48px] sm:gap-3 sm:px-4 sm:py-3 ${
                    locked
                      ? 'cursor-not-allowed border-stone-700/70 bg-stone-900/70 text-stone-400 opacity-70'
                      : wasSelected
                      ? 'border-emerald-400/70 bg-gradient-to-r from-[#5a1411] to-[#3f0e0c] text-[#f9f1e4] shadow hover:border-[#f0cf7b] hover:from-[#7d1d18] hover:to-[#591411] hover:shadow-[0_0_18px_rgba(201,162,77,0.28)] active:scale-[0.99]'
                      : 'border-[#c9a24d]/65 bg-gradient-to-r from-[#5a1411] to-[#3f0e0c] text-[#f9f1e4] shadow hover:border-[#f0cf7b] hover:from-[#7d1d18] hover:to-[#591411] hover:shadow-[0_0_18px_rgba(201,162,77,0.28)] active:scale-[0.99]'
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
                      <span className="text-sm font-medium leading-snug">{choice.text}</span>
                      {wasSelected && (
                        <span
                          className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-300"
                          title="기존에 선택한 선택지"
                        >
                          <Check className="h-4 w-4 stroke-[2.75]" />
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

      {/* Next / Advance Button when no choices or typing */}
      {(!hasChoices || isTyping) && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={handleBoxClick}
            className="flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#c9a24d]/70 bg-gradient-to-r from-[#6e1410] to-[#4e100d] px-5 py-2 text-xs font-semibold text-[#f9ebd2] transition hover:border-[#f0cf7b] hover:from-[#8c1d18] hover:to-[#631511] sm:text-sm"
          >
            <span>{isTyping ? '전체 보기' : step.type === 'black_sequence' ? '다음 장면' : '다음'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
};
