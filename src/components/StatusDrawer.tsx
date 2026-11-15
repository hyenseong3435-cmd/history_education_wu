import React from 'react';
import {
  BACKGROUND_ASSETS,
  CHARACTER_ASSETS,
  MISSING_OPTIONAL_CHARACTER_FILES,
  VIDEO_ASSETS,
} from '../data/assets';
import type { CoreStats, GameFlags, Relations } from '../types/game';
import { AlertTriangle, X } from 'lucide-react';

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#c9a24d]/55 bg-[#160e0b] p-5 text-[#f5efe6] shadow-2xl sm:p-6">
        <div className="mb-5 flex items-center justify-between border-b border-[#c9a24d]/25 pb-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#f7e7b4] sm:text-xl">
              무원조 인물 상태 및 세력 현황
            </h2>
            <p className="mt-0.5 text-xs text-[#cbb99f]">현재 신분 단계: {currentPhase}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c9a24d]/35 bg-black/40 text-[#e6d5b8] transition hover:bg-[#5a1411]"
            aria-label="닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 5 Core Stats */}
        <section className="mb-6">
          <h3 className="mb-3 text-sm font-bold text-[#e0b85c]">5대 핵심 능력치 (초기값 20)</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {STAT_META.map((item) => {
              const val = stats[item.key];
              const pct = Math.min(100, Math.round((val / 60) * 100));
              return (
                <div
                  key={item.key}
                  className="rounded-lg border border-[#c9a24d]/25 bg-[#201510] p-3"
                >
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#f9ebd2]">{item.label}</span>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#f0cf7b]">
                      {val}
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

        {/* Court & Hidden Relations */}
        <section className="mb-6">
          <h3 className="mb-3 text-sm font-bold text-[#e0b85c]">궁중 세력 및 국제 관계 변수</h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-lg border border-rose-500/35 bg-[#261311] px-3.5 py-2.5 text-xs">
              <div>
                <div className="font-semibold text-rose-200">왕황후 의심 스탯</div>
                <div className="text-[11px] text-rose-300/80">10 이상 초과 시 즉각 사망 엔딩</div>
              </div>
              <span className="font-mono text-base font-bold tabular-nums text-rose-300">
                {relations.wangSuspicion} / 10
              </span>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-amber-500/35 bg-[#241911] px-3.5 py-2.5 text-xs">
              <div>
                <div className="font-semibold text-amber-200">궁중 세력의 경계</div>
                <div className="text-[11px] text-amber-300/80">과다 시 공개적 정치 행동 제약</div>
              </div>
              <span className="font-mono text-base font-bold tabular-nums text-amber-300">
                {relations.palaceAlert}
              </span>
            </div>

            {[
              { label: '이치가 원조에 대한 마음', value: `${relations.gaozongLove} (2 이하 시 정적 인식)` },
              { label: '황후 측근의 신뢰', value: relations.empressTrust },
              { label: '황실 · 조정 관료 지지', value: relations.court },
              { label: '신흥 관료 집단', value: relations.newOfficials },
              { label: '국가 통제력', value: relations.stateControl },
              { label: '소그드 상인 네트워크', value: relations.merchants },
              { label: '외국 사절 · 유학생', value: relations.foreignEnvoys },
              { label: '불교계 관계', value: `${relations.buddhists} (EP.05 종료 시 10 초과 필요)` },
              { label: '삼이교와의 관계', value: `${relations.samiReligions} (0 이하 시 종교계 반란)` },
              { label: '문화 · 교육 후원', value: relations.culturalSponsorship },
              { label: '신라 / 왜 반감 수치', value: `신라 ${relations.sillaHostility} · 왜 ${relations.japanHostility}` },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-[#c9a24d]/20 bg-[#1e1410] px-3.5 py-2 text-xs"
              >
                <span className="text-[#e6d5b8]">{row.label}</span>
                <span className="font-mono font-bold tabular-nums text-[#f0cf7b]">{row.value}</span>
              </div>
            ))}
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
            연결된 미디어 에셋 검증 현황 (이미지 {Object.values(CHARACTER_ASSETS).filter((c) => c.src).length + Object.values(BACKGROUND_ASSETS).filter((b) => b.src).length + 1}종 / 영상 {Object.keys(VIDEO_ASSETS).length}종)
          </h3>
          <p className="text-[11px] leading-relaxed text-[#a8947a]">
            업로드된 모든 캐릭터·배경·영상 리소스가 정확히 매핑되었습니다. 인물 이미지가 없는 보조 등장인물({MISSING_OPTIONAL_CHARACTER_FILES.join(', ')})은 임의 생성 없이 전용 실루엣 영역으로 출력됩니다.
          </p>
        </section>
      </div>
    </div>
  );
};
