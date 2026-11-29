import React from 'react';
import { CHANGAN_MAP_IMAGE } from '../data/assets';
import type { ChanganLocationId } from '../types/game';
import { CheckCircle2, ChevronRight, Compass, Flame, Landmark, MapPin, Store, Wine } from 'lucide-react';

export interface ChanganHotspotMeta {
  id: ChanganLocationId;
  orderLabel: string;
  title: string;
  subtitle: string;
  wardHint: string;
  stepId: string;
  top: string;
  left: string;
}

export const CHANGAN_HOTSPOTS: ChanganHotspotMeta[] = [
  {
    id: 'jingjiao',
    orderLabel: '1',
    title: '경교 사원 (대진사)',
    subtitle: '네스토리우스파 그리스도교 · 동서 사상 교류',
    wardHint: '서북쪽 외래 종교 사원 구역',
    stepId: 'e2_loc_jingjiao_1',
    top: '27%',
    left: '14%',
  },
  {
    id: 'zoroastrian',
    orderLabel: '2',
    title: '배화교 사원 (천사)',
    subtitle: '조로아스터교 · 삼이교와 소그드인 신앙',
    wardHint: '서부 외래 종교 사원 구역 (서시 북쪽)',
    stepId: 'e2_loc_zoro_1',
    top: '41%',
    left: '20%',
  },
  {
    id: 'tavern',
    orderLabel: '3',
    title: '장안 주점 (호선무 · 유학생)',
    subtitle: '서역 악사 · 신라와 일본 유학생 교류',
    wardHint: '서시 동남쪽 번화가 방(坊)',
    stepId: 'e2_loc_tavern_1',
    top: '65%',
    left: '34%',
  },
  {
    id: 'west_market',
    orderLabel: '4',
    title: '장안 서시 (西市)',
    subtitle: '당삼채 · 서역 유리잔 · 당 도기 진열',
    wardHint: '서시(西市) 비단·보석 교역 거리',
    stepId: 'e2_loc_market_1',
    top: '54%',
    left: '21%',
  },
];

interface ChanganMapExploreProps {
  exploredLocations: ChanganLocationId[];
  onSelectLocation: (loc: ChanganHotspotMeta) => void;
  onFinishExplore: () => void;
}

function getLocationIcon(id: ChanganLocationId) {
  switch (id) {
    case 'jingjiao':
      return <Landmark className="h-4 w-4 text-sky-300" />;
    case 'zoroastrian':
      return <Flame className="h-4 w-4 text-amber-300" />;
    case 'tavern':
      return <Wine className="h-4 w-4 text-rose-300" />;
    case 'west_market':
      return <Store className="h-4 w-4 text-emerald-300" />;
  }
}

export const ChanganMapExplore: React.FC<ChanganMapExploreProps> = ({
  exploredLocations,
  onSelectLocation,
  onFinishExplore,
}) => {
  const visitedCount = exploredLocations.length;
  const allVisited = visitedCount >= CHANGAN_HOTSPOTS.length;

  return (
    <div className="bg-[#140d0a] p-3.5 text-[#f5efe6] sm:p-6">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#c9a24d]/30 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#e0b85c]">
            <Compass className="h-4 w-4" />
            <span>EP.02 특별 스토리 · 장안의 하루 (궁 밖 나들이 길 답사)</span>
          </div>
          <h3 className="mt-1 font-display text-base font-bold text-[#f9ebd2] sm:text-xl">
            장안성 구조도에서 둘러볼 곳을 선택하세요
          </h3>
        </div>
        <div
          className={`rounded-full border px-3 py-1 text-xs font-bold ${
            allVisited
              ? 'border-emerald-400/70 bg-emerald-950/60 text-emerald-200'
              : 'border-[#c9a24d]/50 bg-[#241610] text-[#f7e7b4]'
          }`}
        >
          탐방 진행: {visitedCount} / {CHANGAN_HOTSPOTS.length}곳 완료
        </div>
      </div>

      {/* Map + Ward Cards Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Interactive Map Image */}
        <div className="lg:col-span-7">
          <div className="relative mx-auto aspect-square max-w-[540px] overflow-hidden rounded-xl border border-[#c9a24d]/55 bg-[#efe3cf] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
            <img
              src={CHANGAN_MAP_IMAGE}
              alt="당나라 장안성 구조도"
              className="h-full w-full object-contain"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

            {CHANGAN_HOTSPOTS.map((spot) => {
              const visited = exploredLocations.includes(spot.id);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectLocation(spot)}
                  style={{ top: spot.top, left: spot.left }}
                  aria-label={`${spot.orderLabel}. ${spot.title}`}
                  className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-bold shadow-lg transition-all hover:z-30 hover:scale-105 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                    visited
                      ? 'border-emerald-300 bg-emerald-900/95 text-emerald-100 ring-2 ring-emerald-400/50'
                      : 'border-[#f7e7b4] bg-[#7b1c17]/95 text-[#f9ebd2] ring-2 ring-[#e0b85c]/45 animate-pulse hover:animate-none hover:bg-[#96221c]'
                  }`}
                >
                  {visited ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                  ) : (
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#f3cf75]" />
                  )}
                  <span className="whitespace-nowrap sm:hidden">{spot.orderLabel}</span>
                  <span className="hidden whitespace-nowrap sm:inline">
                    {spot.orderLabel}. {spot.title.split(' (')[0]}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-[11px] text-[#cbb99f]">
            지도 위의 번호 핀 또는 아래 목록 카드를 눌러 각 장소를 직접 둘러볼 수 있습니다.
          </p>
        </div>

        {/* Location Selection List & Proceed Action */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          <div className="space-y-2.5">
            <div className="rounded-lg border border-[#c9a24d]/25 bg-[#1e1410] px-3.5 py-2.5 text-xs leading-relaxed text-[#e6d5b8]">
              황궁 연회의 감흥을 안고 이치와 거닐 만한 궁 밖 명소를 찾으러 나온 무원조. 낯선 종교의 사원과 여러 나라 사람이 어울리는 주점, 서역 문물이 모이는 서시를 차례로 살펴보세요.
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {CHANGAN_HOTSPOTS.map((spot) => {
                const visited = exploredLocations.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => onSelectLocation(spot)}
                    className={`flex items-start justify-between gap-2.5 rounded-lg border px-3.5 py-3 text-left transition ${
                      visited
                        ? 'border-emerald-400/60 bg-emerald-950/25 hover:border-emerald-300'
                        : 'border-[#c9a24d]/45 bg-gradient-to-r from-[#311712] to-[#1e120e] hover:border-[#f0cf7b] hover:from-[#471c15] hover:to-[#291711]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#c9a24d]/40 bg-black/45">
                        {getLocationIcon(spot.id)}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm font-bold text-[#f9ebd2]">
                            {spot.orderLabel}. {spot.title}
                          </span>
                          {visited && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-emerald-900/70 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                              <CheckCircle2 className="h-3 w-3" />
                              탐방 완료
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#d6c7b2]">{spot.subtitle}</p>
                        <p className="mt-0.5 text-[10px] text-[#a8947a]">위치: {spot.wardHint}</p>
                      </div>
                    </div>
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#e0b85c]" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-[#c9a24d]/40 bg-[#1a100c] p-3.5">
            <p className="mb-2.5 text-xs text-[#dfd0ba]">
              {allVisited
                ? '장안의 네 주요 명소를 모두 둘러보았습니다! 이제 서시에서 소그드 상인과 다시 만날 차례입니다.'
                : visitedCount > 0
                ? `${visitedCount}곳을 둘러보았습니다. 다른 명소를 더 살펴보거나, 곧장 서시 소그드 상인 계약으로 이어갈 수 있습니다.`
                : '먼저 지도에서 1곳 이상의 명소를 둘러본 뒤 다음 이야기로 넘어가는 것을 권장합니다.'}
            </p>
            <button
              type="button"
              onClick={onFinishExplore}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-4 py-2.5 text-xs font-bold text-[#f9ebd2] shadow-lg transition hover:from-[#96221c] hover:to-[#6d1611] sm:text-sm"
            >
              <span>
                {visitedCount > 0
                  ? '장안 탐방을 마치고 서시 소그드 상인 계약으로 이동'
                  : '탐방 건너뛰고 서시 소그드 상인 계약으로 이동'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
