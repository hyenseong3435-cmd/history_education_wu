import React, { useState } from 'react';
import { CHARACTER_ASSETS } from '../data/assets';
import type { FactionRound } from '../types/game';
import { ArrowRight, Scale, ShieldAlert, Users } from 'lucide-react';
import { TransparentPortrait } from './TransparentPortrait';

interface FactionBattlePanelProps {
  rounds: FactionRound[];
  onComplete: (success: boolean, finalNoble: number, finalNewOfficials: number) => void;
}

export const FactionBattlePanel: React.FC<FactionBattlePanelProps> = ({ rounds, onComplete }) => {
  const [roundIdx, setRoundIdx] = useState(0);
  const [noblePower, setNoblePower] = useState(100);
  const [newOfficialPower, setNewOfficialPower] = useState(40);
  const [neutralPenaltyNext, setNeutralPenaltyNext] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{
    outcomeText: string;
    nobleDelta: number;
    newOfficialDelta: number;
    penaltyApplied: boolean;
  } | null>(null);

  const currentRound = rounds[roundIdx];
  const isFinished = roundIdx >= rounds.length;

  const handleOption = (opt: FactionRound['options'][number]) => {
    let actualNewDelta = opt.newOfficialDelta;
    let penaltyApplied = false;

    // 1번 B 중립 선택 시 다음 분기 1회만 신흥관료 증가 시 증가분의 -5 적용
    if (neutralPenaltyNext && opt.newOfficialDelta > 0) {
      actualNewDelta = Math.max(0, opt.newOfficialDelta - 5);
      penaltyApplied = true;
    }

    const nextNoble = Math.max(0, noblePower + opt.nobleDelta);
    const nextNew = Math.max(0, newOfficialPower + actualNewDelta);

    setNoblePower(nextNoble);
    setNewOfficialPower(nextNew);
    setNeutralPenaltyNext(Boolean(opt.setNeutralPenaltyNext));
    setLastFeedback({
      outcomeText: opt.outcomeText,
      nobleDelta: opt.nobleDelta,
      newOfficialDelta: actualNewDelta,
      penaltyApplied,
    });
  };

  const handleNextRound = () => {
    setLastFeedback(null);
    if (roundIdx + 1 >= rounds.length) {
      const success = noblePower <= 20 || newOfficialPower > noblePower;
      onComplete(success, noblePower, newOfficialPower);
    } else {
      setRoundIdx((i) => i + 1);
    }
  };

  if (isFinished || !currentRound) return null;

  const proposerMeta = CHARACTER_ASSETS[currentRound.proposerAsset];
  const noblePct = Math.min(100, Math.round((noblePower / 120) * 100));
  const newPct = Math.min(100, Math.round((newOfficialPower / 120) * 100));

  return (
    <div className="relative z-30 border-t border-[#c9a24d]/45 bg-[#160e0b]/94 px-3.5 py-3.5 backdrop-blur-md sm:px-6 sm:py-4 xl:max-h-[88%] xl:overflow-y-auto">
      {/* Top Power Comparison Meter */}
      <div className="mb-4 rounded-lg border border-[#c9a24d]/40 bg-[#21150f] p-3.5 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#e0b85c]" />
            <span className="font-display text-sm font-bold text-[#f7e7b4]">
              조정 대립 구도 ({roundIdx + 1} / {rounds.length}단계)
            </span>
          </div>
          <span className="text-xs text-[#d7c6ae]">
            승리 조건: 문벌 세력 20 이하 또는 신흥 관료 &gt; 문벌 세력
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Noble Faction */}
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-rose-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                문벌 세력 (관롱집단)
              </span>
              <span className="font-mono font-bold tabular-nums text-rose-200">{noblePower}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded bg-black/50">
              <div
                className="h-full bg-gradient-to-r from-[#8c1d18] to-rose-500 transition-all duration-300"
                style={{ width: `${noblePct}%` }}
              />
            </div>
          </div>

          {/* New Officials */}
          <div>
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-amber-200">
                <Users className="h-3.5 w-3.5" />
                신흥 관료 세력 (과거파)
              </span>
              <span className="font-mono font-bold tabular-nums text-amber-200">{newOfficialPower}</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded bg-black/50">
              <div
                className="h-full bg-gradient-to-r from-[#9e7422] to-[#f0cf7b] transition-all duration-300"
                style={{ width: `${newPct}%` }}
              />
            </div>
          </div>
        </div>

        {neutralPenaltyNext && !lastFeedback && (
          <div className="mt-2.5 text-xs text-amber-300">
            * 이전 중립 선택의 여파로, 이번 분기 신흥 관료 증가 시 증가분에서 -5 페널티가 적용됩니다.
          </div>
        )}
      </div>

      {/* Proposal Box */}
      <div className="mb-3.5 flex items-start gap-3 rounded-lg border border-[#c9a24d]/25 bg-[#1c120e] p-3 sm:mb-4 sm:gap-3.5 sm:p-3.5">
        {proposerMeta?.src && (
          <div className="flex h-16 w-12 shrink-0 items-end justify-center sm:h-20 sm:w-16">
            <TransparentPortrait
              src={proposerMeta.src}
              alt={currentRound.proposer}
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
            />
          </div>
        )}
        <div className="flex-1">
          <div className="mb-1 text-xs font-bold text-[#f0cf7b]">
            {currentRound.proposer}의 상주
          </div>
          <p className="text-sm leading-relaxed text-[#f5efe6]">{currentRound.proposal}</p>
        </div>
      </div>

      {/* Options or Round Result */}
      {!lastFeedback ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {currentRound.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleOption(opt)}
              className="flex min-h-[48px] items-start gap-2.5 rounded-lg border border-[#c9a24d]/60 bg-gradient-to-r from-[#5a1411] to-[#3f0e0c] px-3.5 py-3 text-left text-sm text-[#f9f1e4] transition hover:border-[#f0cf7b] hover:from-[#7d1d18] hover:to-[#591411]"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#e0b85c]/70 bg-[#2b0907] font-mono text-xs font-bold text-[#f7e7b4]">
                {opt.label}
              </span>
              <span className="leading-snug">{opt.text}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-[#c9a24d]/50 bg-[#241711] p-4">
          <div className="mb-2 flex flex-wrap items-center gap-4 text-xs font-semibold">
            <span className={lastFeedback.nobleDelta <= 0 ? 'text-emerald-300' : 'text-rose-300'}>
              문벌 세력 변화: {lastFeedback.nobleDelta > 0 ? `+${lastFeedback.nobleDelta}` : lastFeedback.nobleDelta}
            </span>
            <span className={lastFeedback.newOfficialDelta >= 0 ? 'text-amber-300' : 'text-rose-300'}>
              신흥 관료 변화:{' '}
              {lastFeedback.newOfficialDelta > 0
                ? `+${lastFeedback.newOfficialDelta}`
                : lastFeedback.newOfficialDelta}
            </span>
            {lastFeedback.penaltyApplied && (
              <span className="text-amber-200">(이전 중립 페널티 -5 적용됨)</span>
            )}
          </div>
          <p className="mb-3 text-sm text-[#f5efe6]">{lastFeedback.outcomeText}</p>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNextRound}
              className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded border border-[#c9a24d] bg-[#6e1410] px-4 py-2 text-xs font-semibold text-[#f9ebd2] transition hover:bg-[#8c1d18] sm:w-auto sm:text-sm"
            >
              <span>{roundIdx + 1 >= rounds.length ? '최종 결과 판정' : '다음 안건으로'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
