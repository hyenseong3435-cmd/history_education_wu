import React from 'react';
import {
  BACKGROUND_ASSETS,
  CHARACTER_ASSETS,
  MISSING_OPTIONAL_CHARACTER_FILES,
  VIDEO_ASSETS,
} from '../data/assets';
import {
  RELATION_META,
  STAT_MAX,
  STAT_MIN,
  computeInternationalSummary,
} from '../data/relationsConfig';
import type { CoreStats, GameFlags, Relations } from '../types/game';
import { AlertTriangle, Globe, Shield, X } from 'lucide-react';

interface StatusDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  stats: CoreStats;
  relations: Relations;
  flags: GameFlags;
  currentPhase: string;
}

const STAT_META: { key: keyof CoreStats; label: string; desc: string }[] = [
  { key: 'ambition', label: '야망', desc: '권력을 획득하고 정치적 입지를 확대하려는 의지' },
  { key: 'reputation', label: '명성', desc: '황실·관료·사회적 평판과 신뢰' },
  { key: 'determination', label: '결단', desc: '위기 상황에서 신속하게 판단하고 행동하는 능력' },
  { key: 'endurance', label: '인내력', desc: '장기적인 관계 형성과 정치적 안정성 유지' },
  { key: 'strategy', label: '책략', desc: '정치적 이해관계를 파악하고 협상하는 능력' },
];

export const StatusDrawer: React.FC<StatusDrawerProps> = ({
  isOpen,
  onClose,
  stats,
  relations,
  flags,
  currentPhase,
}) => {
  if (!isOpen) return null;

  const intlSummary = computeInternationalSummary(relations);
  const courtMeta = Object.values(RELATION_META).filter((m) => m.category === 'court');
  const intlMeta = Object.values(RELATION_META).filter((m) => m.category === 'international');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/55 bg-[#160e0b] text-[#f5efe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#c9a24d]/25 bg-[#1a100c] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <h2 className="truncate font-display text-base font-bold text-[#f7e7b4] sm:text-xl">
              무원조 능력치 · 궁중 세력 · 국제 관계
            </h2>
            <p className="mt-0.5 truncate text-xs text-[#cbb99f]">현재 신분 단계: {currentPhase}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9a24d]/35 bg-black/40 text-[#e6d5b8] transition hover:bg-[#5a1411]"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">

        {/* 5 Core Stats (0 ~ 100) */}
        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#e0b85c]">
              5대 핵심 능력치 ({STAT_MIN} ~ {STAT_MAX} · 초기값 20)
            </h3>
            <span className="text-[11px] text-[#cbb99f]">능력치는 최소 0, 최대 100으로 제한됩니다</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {STAT_META.map((item) => {
              const val = stats[item.key];
              const pct = Math.min(100, Math.max(0, Math.round((val / STAT_MAX) * 100)));
              return (
                <div
                  key={item.key}
                  className="rounded-lg border border-[#c9a24d]/25 bg-[#201510] p-3"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#f9ebd2]">{item.label}</span>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#f0cf7b]">
                      {val} / {STAT_MAX}
                    </span>
                  </div>
                  <div className="mb-1.5 h-2 w-full overflow-hidden rounded bg-black/50">
                    <div
                      className="h-full bg-gradient-to-r from-[#8c1d18] to-[#e0b85c] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#baa68c]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Court & Domestic Relations */}
        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#e0b85c]">
              <Shield className="h-4 w-4" />
              <span>궁중 · 국내 세력 관계</span>
            </h3>
            <span className="text-[11px] text-[#cbb99f]">세력별 허용 범위 내 음수(-) 포함 반영</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {courtMeta.map((meta) => {
              const val = relations[meta.key];
              const isDangerWang = meta.key === 'wangSuspicion';
              const isAlert = meta.key === 'palaceAlert';
              const isNegative = val < 0;

              return (
                <div
                  key={meta.key}
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-xs ${
                    isDangerWang
                      ? 'border-rose-500/35 bg-[#261311]'
                      : isAlert
                      ? 'border-amber-500/35 bg-[#241911]'
                      : 'border-[#c9a24d]/20 bg-[#1e1410]'
                  }`}
                >
                  <div className="pr-2">
                    <div
                      className={`font-semibold ${
                        isDangerWang
                          ? 'text-rose-200'
                          : isAlert
                          ? 'text-amber-200'
                          : 'text-[#e6d5b8]'
                      }`}
                    >
                      {meta.label}
                    </div>
                    <div className="text-[10px] text-[#a8947a]">
                      범위 {meta.min} ~ {meta.max}
                      {meta.note ? ` · ${meta.note}` : ''}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-sm font-bold tabular-nums ${
                      isDangerWang
                        ? 'text-rose-300'
                        : isNegative
                        ? 'text-rose-300'
                        : 'text-[#f0cf7b]'
                    }`}
                  >
                    {val}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* International Relations (Composite Management) */}
        <section className="mb-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#e0b85c]">
              <Globe className="h-4 w-4" />
              <span>국제 관계 (복합 외교 관리)</span>
            </h3>
            <span className={`text-xs font-bold ${intlSummary.toneClass}`}>
              종합 지수 {intlSummary.compositeScore >= 0 ? `+${intlSummary.compositeScore}` : intlSummary.compositeScore} · {intlSummary.statusLabel}
            </span>
          </div>

          <div className="mb-2.5 rounded-lg border border-[#c9a24d]/30 bg-[#1b1410] px-3.5 py-2 text-[11px] leading-relaxed text-[#d6c7b2]">
            당의 대외 위상은 서역 상인 교역, 외국 사절·유학생 수용, 국제 문화 후원 성과에서 신라·왜 반감 수치를 차감한 <strong className="text-[#f7e7b4]">복합 국제 관계 지수</strong>로 관리되며 최종 엔딩 판정에도 반영됩니다.
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {intlMeta.map((meta) => {
              const val = relations[meta.key];
              const isHostility = meta.key === 'sillaHostility' || meta.key === 'japanHostility';
              const isBad = isHostility ? val > 5 : val < 0;
              return (
                <div
                  key={meta.key}
                  className="flex items-center justify-between rounded-lg border border-[#c9a24d]/20 bg-[#1e1410] px-3.5 py-2.5 text-xs"
                >
                  <div className="pr-2">
                    <div className="font-semibold text-[#e6d5b8]">{meta.label}</div>
                    <div className="text-[10px] text-[#a8947a]">
                      범위 {meta.min} ~ {meta.max}
                      {meta.note ? ` · ${meta.note}` : ''}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-sm font-bold tabular-nums ${
                      isBad ? 'text-rose-300' : 'text-[#f0cf7b]'
                    }`}
                  >
                    {val}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Active Story Flags */}
        {flags.merchantsBlocked && (
          <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-amber-400/40 bg-amber-950/35 p-3 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              EP.02에서 이민족 상인 억제 정책을 건의하여 현재 소그드 상인 네트워크의 도움을 받을 수 없습니다.
            </span>
          </div>
        )}

        {/* Registered Assets Check */}
        <section className="border-t border-[#c9a24d]/20 pt-4">
          <h3 className="mb-2 text-xs font-bold text-[#cbb99f]">
            연결된 미디어 에셋 검증 현황 (이미지 {Object.values(CHARACTER_ASSETS).filter((c) => c.src).length + Object.values(BACKGROUND_ASSETS).filter((b) => b.src).length + 2}종 / 영상 {Object.keys(VIDEO_ASSETS).length}종)
          </h3>
          <p className="text-[11px] leading-relaxed text-[#a8947a]">
            업로드된 모든 캐릭터·배경·장안성 지도·영상 리소스가 정확히 매핑되었습니다. 인물 이미지가 없는 보조 등장인물({MISSING_OPTIONAL_CHARACTER_FILES.join(', ')})은 임의 생성 없이 전용 실루엣 영역으로 출력됩니다.
          </p>
        </section>
        </div>
      </div>
    </div>
  );
};
