import React from 'react';
import { BACKGROUND_ASSETS, CHARACTER_ASSETS, TITLE_CREST_IMAGE, VIDEO_ASSETS } from '../data/assets';
import { STAT_MAX, computeInternationalSummary } from '../data/relationsConfig';
import type { ChoiceLogEntry, CoreStats, EndingData, GameFlags, Relations } from '../types/game';
import { BookOpen, History, RotateCcw, Undo2 } from 'lucide-react';
import { TransparentPortrait } from './TransparentPortrait';

interface EndingScreenProps {
  ending: EndingData;
  stats: CoreStats;
  relations: Relations;
  flags: GameFlags;
  choiceLog: ChoiceLogEntry[];
  canUndo: boolean;
  onUndoLastChoice: () => void;
  onRestartGame: () => void;
  onOpenArchive: () => void;
  onRevisitEp06Love?: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  ending,
  stats,
  relations,
  flags,
  choiceLog,
  canUndo,
  onUndoLastChoice,
  onRestartGame,
  onOpenArchive,
  onRevisitEp06Love,
}) => {
  const bg = ending.background ? BACKGROUND_ASSETS[ending.background] : BACKGROUND_ASSETS.palace_exterior_sunset;
  const char = ending.characterAsset ? CHARACTER_ASSETS[ending.characterAsset] : null;
  const isVictory = ending.tone === 'victory';
  const intlSummary = computeInternationalSummary(relations);

  const keyFlagBadges: { label: string; active: boolean }[] = [
    { label: '대운경 정당화 활용', active: flags.daeyunAccepted },
    { label: '서경업 반란 진압', active: flags.seoRebellionCrushed },
    { label: '불교·민생 문화 후원', active: flags.ep05CulturalSponsored },
    { label: '신라 적극 지원', active: flags.supportedSilla },
    { label: '소그드 상인 제재', active: flags.merchantsBlocked },
    { label: '왜국 사신 수용 거절', active: flags.ep04WaRejected },
  ].filter((f) => f.active);

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#c9a24d]/50 bg-[#140d0a] text-[#f5efe6] shadow-2xl">
      {/* Banner Header with Background Image */}
      <div
        className="relative flex flex-col items-center justify-center border-b border-[#c9a24d]/35 px-6 py-8 text-center sm:py-10"
        style={{ background: bg.fallbackGradient }}
      >
        {bg.src && (
          <img
            src={bg.src}
            alt={bg.label}
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/75 to-[#140d0a]" />

        <div className="relative z-10 flex max-w-2xl flex-col items-center">
          <span
            className={`text-xs font-semibold tracking-widest ${
              isVictory ? 'text-[#f3cf75]' : 'text-rose-300'
            }`}
          >
            {ending.category}
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#f9ebd2] sm:text-3xl">
            {ending.title}
          </h2>
          <p className="mt-2 text-sm font-medium text-[#e0b85c] sm:text-base">{ending.subtitle}</p>

          {ending.endingSymbol === 'peony_flame' ? (
            <div className="mt-5 overflow-hidden rounded-xl border border-rose-500/45 bg-black/85 p-3 shadow-[0_0_28px_rgba(225,29,72,0.3)]">
              <img
                src={TITLE_CREST_IMAGE}
                alt="타오르는 모란"
                className="h-40 w-40 object-contain sm:h-44 sm:w-44"
              />
            </div>
          ) : ending.endingSymbol === 'seal_crack' ? (
            <div className="mt-5 w-full max-w-sm overflow-hidden rounded-xl border border-rose-500/45 bg-black shadow-[0_12px_30px_rgba(0,0,0,0.75)]">
              <video
                src={VIDEO_ASSETS.seal_crack.src}
                autoPlay
                loop
                muted
                playsInline
                aria-label="떨어져서 깨지는 인장"
                className="aspect-video w-full object-cover"
              />
            </div>
          ) : ending.endingSymbol === 'yellow_butterfly' ? (
            <div className="mt-5 w-full max-w-sm overflow-hidden rounded-xl border border-[#c9a24d]/50 bg-black shadow-[0_12px_30px_rgba(0,0,0,0.75)]">
              <video
                src={VIDEO_ASSETS.butterfly_intro.src}
                autoPlay
                loop
                muted
                playsInline
                aria-label="노란 나비"
                className="aspect-video w-full object-cover"
              />
            </div>
          ) : (
            char?.src && (
              <div className="mt-5 flex h-48 w-40 items-end justify-center">
                <TransparentPortrait
                  src={char.src}
                  alt={char.name}
                  className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]"
                />
              </div>
            )
          )}

          {ending.quote && (
            <blockquote className="mt-5 rounded-lg border border-[#c9a24d]/35 bg-black/55 px-5 py-3 font-display text-sm italic leading-relaxed text-[#f7e7b4] sm:text-base">
              {ending.quote}
              {ending.speaker && (
                <footer className="mt-1 text-xs not-italic text-[#cbb99f]">— {ending.speaker}</footer>
              )}
            </blockquote>
          )}
        </div>
      </div>

      {/* Body Breakdown */}
      <div className="space-y-5 p-3.5 sm:space-y-6 sm:p-7">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
          {/* Narrative Result & Historical Comparison */}
          <div className="space-y-4">
            <div className="rounded-lg border border-[#c9a24d]/25 bg-[#1e1410] p-4">
              <h3 className="mb-2 text-sm font-bold text-[#f0cf7b]">결말 해설</h3>
              <p className="text-sm leading-relaxed text-[#ece1d2]">{ending.description}</p>
            </div>

            <div className="rounded-lg border border-amber-500/35 bg-[#241911] p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-[#f3cf75]">
                <BookOpen className="h-4 w-4" />
                <span>실제 역사 사건과의 비교</span>
              </h3>
              <p className="text-sm leading-relaxed text-[#e6d5b8]">
                {ending.historicalComparison}
              </p>
            </div>
          </div>

          {/* Stats, International Relations, Key Flags & Choice History */}
          <div className="space-y-4">
            <div className="rounded-lg border border-[#c9a24d]/25 bg-[#1e1410] p-3.5 sm:p-4">
              <h3 className="mb-3 text-sm font-bold text-[#f0cf7b]">
                최종 능력치 · 국제 관계 · 주요 분기 판정 요소
              </h3>
              <div className="grid grid-cols-5 gap-1.5 text-center sm:gap-2">
                {[
                  { label: '야망', val: stats.ambition },
                  { label: '명성', val: stats.reputation },
                  { label: '결단', val: stats.determination },
                  { label: '인내력', val: stats.endurance },
                  { label: '책략', val: stats.strategy },
                ].map((s) => (
                  <div key={s.label} className="rounded border border-[#c9a24d]/20 bg-black/35 px-1 py-2 sm:p-2">
                    <div className="text-[10px] text-[#cbb99f] sm:text-[11px]">{s.label}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold tabular-nums text-[#f7e7b4] sm:text-base">
                      {s.val}
                      <span className="hidden text-[10px] font-normal text-[#a8947a] sm:inline">/{STAT_MAX}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-xs text-[#d6c7b2] sm:grid-cols-2">
                <div>황실/조정 지지: <span className="font-mono font-bold text-[#f0cf7b]">{relations.court}</span></div>
                <div>신흥 관료 지지: <span className="font-mono font-bold text-[#f0cf7b]">{relations.newOfficials}</span></div>
                <div>불교계 관계: <span className="font-mono font-bold text-[#f0cf7b]">{relations.buddhists}</span></div>
                <div>삼이교 관계: <span className="font-mono font-bold text-[#f0cf7b]">{relations.samiReligions}</span></div>
                <div>총애: <span className="font-mono font-bold text-[#f0cf7b]">{relations.gaozongLove}</span></div>
                <div>국가 통제력: <span className="font-mono font-bold text-[#f0cf7b]">{relations.stateControl}</span></div>
                <div className="sm:col-span-2 mt-1 border-t border-white/10 pt-1.5">
                  국제 관계 복합 지수:{' '}
                  <span className={`font-mono font-bold ${intlSummary.toneClass}`}>
                    {intlSummary.compositeScore >= 0 ? `+${intlSummary.compositeScore}` : intlSummary.compositeScore} ({intlSummary.statusLabel})
                  </span>
                </div>
              </div>

              {keyFlagBadges.length > 0 && (
                <div className="mt-3 border-t border-white/10 pt-2.5">
                  <div className="mb-1.5 text-[11px] font-semibold text-[#e0b85c]">반영된 주요 역사 분기</div>
                  <div className="flex flex-wrap gap-1.5">
                    {keyFlagBadges.map((badge) => (
                      <span
                        key={badge.label}
                        className="rounded border border-[#c9a24d]/35 bg-[#2a1912] px-2 py-0.5 text-[11px] text-[#f7e7b4]"
                      >
                        ✓ {badge.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-lg border border-[#c9a24d]/25 bg-[#1e1410] p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-[#f0cf7b]">
                <History className="h-4 w-4" />
                <span>플레이어의 주요 선택 기록 ({choiceLog.length}건)</span>
              </h3>
              {choiceLog.length === 0 ? (
                <p className="text-xs text-[#a8947a]">기록된 선택이 없습니다.</p>
              ) : (
                <ul className="max-h-36 space-y-1.5 overflow-y-auto pr-1 text-xs">
                  {choiceLog.map((entry, idx) => (
                    <li key={idx} className="border-b border-white/5 pb-1 text-[#dfd0ba]">
                      <span className="font-semibold text-[#e0b85c]">[{entry.episodeCode}]</span>{' '}
                      <span className="font-mono font-bold text-[#f7e7b4]">{entry.chosenLabel}.</span>{' '}
                      {entry.chosenText}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Recovery & Restart Actions */}
        <div className="flex flex-col items-stretch justify-center gap-2.5 border-t border-[#c9a24d]/25 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          {ending.id === 'ep07_sang_favor_fail' && onRevisitEp06Love && (
            <button
              type="button"
              onClick={onRevisitEp06Love}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-4 py-2.5 text-xs font-semibold text-[#f9ebd2] transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto sm:px-5 sm:text-sm"
            >
              <Undo2 className="h-4 w-4 shrink-0" />
              <span>EP.06 소숙비·왕황후 선택(총애 분기)으로 돌아가기</span>
            </button>
          )}
          {canUndo && (
            <button
              type="button"
              onClick={onUndoLastChoice}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#c9a24d] bg-gradient-to-r from-[#6e1410] to-[#4e100d] px-5 py-2.5 text-sm font-semibold text-[#f9ebd2] transition hover:from-[#8c1d18] hover:to-[#631511] sm:w-auto"
            >
              <Undo2 className="h-4 w-4" />
              <span>이전 장면으로 돌아가기</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenArchive}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#c9a24d]/55 bg-[#231711] px-5 py-2.5 text-sm font-medium text-[#f0cf7b] transition hover:bg-[#332118] sm:w-auto"
          >
            <BookOpen className="h-4 w-4" />
            <span>사료 노트 열기</span>
          </button>
          <button
            type="button"
            onClick={onRestartGame}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-stone-600 bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-200 transition hover:border-[#c9a24d] hover:text-white sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" />
            <span>처음부터 다시 시작</span>
          </button>
        </div>
      </div>
    </div>
  );
};
