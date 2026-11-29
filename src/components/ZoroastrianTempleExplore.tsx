import React, { useState } from 'react';
import { BACKGROUND_ASSETS } from '../data/assets';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  DoorOpen,
  Flame,
  MapPin,
  Search,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

type TempleZoneId = 'entrance' | 'altar' | 'banquet' | 'courtyard';

interface TempleDetailItem {
  id: string;
  label: string;
  badge: string;
  description: string;
  sourceNote?: string;
}

interface TempleZone {
  id: TempleZoneId;
  order: string;
  name: string;
  subtitle: string;
  backgroundKey: 'changan_panorama' | 'western_market_2';
  sceneIntro: string;
  dialogueExcerpt: string;
  zoneNote?: string;
  details: TempleDetailItem[];
}

const TEMPLE_ZONES: TempleZone[] = [
  {
    id: 'entrance',
    order: '1',
    name: '사원 입구',
    subtitle: '낯선 향기와 문양',
    backgroundKey: 'changan_panorama',
    sceneIntro:
      '독특한 건축 양식의 배화교 사원(천사·祆祠) 입구에는 낯선 문양이 새겨져 있고, 안쪽에서 은은한 향료 내음이 풍겨 나옵니다. 페르시아와 소그디아나 등 중앙아시아에서 온 사람들이 낯선 말로 인사를 나누며 사원 안팎을 오갑니다.',
    dialogueExcerpt:
      '페르시아계 사원 안내인: “마마, 이곳은 배화교(조로아스터교)를 믿는 이들이 모이는 사원입니다. 불은 단순한 숭배 대상이 아니라 순수함과 진실함의 상징이며, 선한 생각·선한 말·선한 행동을 실천하는 것이 저희 가르침입니다.”',
    details: [
      {
        id: 'entrance_emblem',
        label: '입구 문양과 건축',
        badge: '문양 · 상징',
        description:
          '사원 입구에는 날개를 펼친 원반 문양과 사산조 페르시아 계통의 연주문(둥근 구슬을 잇댄 테두리 장식)이 새겨져 있어, 장안 도성 안에서도 먼 서쪽 지역의 미감을 엿볼 수 있습니다.',
      },
      {
        id: 'entrance_scent',
        label: '은은한 향료 내음',
        badge: '향료 · 정화',
        description:
          '입구 너머에서 퍼져 나오는 유향·몰약 같은 향료는 소그드·페르시아 상인들이 교역로로 들여온 것으로, 사원 공간을 정결하게 가꾸는 의례에 사용되었습니다.',
      },
      {
        id: 'entrance_etiquette',
        label: '사원 출입 예법',
        badge: '신앙 의례',
        description:
          '안내인은 사원 내부의 의식이 신성하게 지켜지는 만큼 조용히 둘러봐 줄 것을 청합니다. 당대 장안에서는 서로 다른 신앙의 예법을 존중하며 공존하는 모습이 나타났습니다.',
      },
    ],
  },
  {
    id: 'altar',
    order: '2',
    name: '불의 제단',
    subtitle: '신성한 불꽃과 종교의식',
    backgroundKey: 'changan_panorama',
    sceneIntro:
      '사원 중앙 제단 위에는 불꽃이 고요히 타오르고 있으며, 사원 관리인이 정결하게 주변을 정돈하며 의식을 준비합니다. 무원조는 불꽃 앞에서 경건함을 지키는 이들의 태도를 살핍니다.',
    dialogueExcerpt:
      '사원 관리인: “불은 순수함과 아후라 마즈다의 지혜를 상징하기에 꺼뜨리지 않고 정결히 보존합니다. 선과 악의 대립 속에서 매 순간 올바른 생각과 말, 행동을 선택하는 삶의 태도가 곧 신앙이지요.”',
    details: [
      {
        id: 'altar_fire',
        label: '불을 지키는 제단(아타쉬단)',
        badge: '신앙의 상징',
        description:
          '석제·금속 제단 위에서 사제들은 불씨가 더럽혀지지 않도록 마른 향목만 올립니다. 조로아스터교는 불 자체를 신으로 숭배하는 것이 아니라 빛·진실·순수함의 상징으로 모십니다.',
      },
      {
        id: 'altar_pattern',
        label: '페르시아계 문양 장식',
        badge: '조형 예술',
        description:
          '제단 주변 기둥과 벽면 장식에는 페르시아·중앙아시아 특유의 기하학·연주문 문양이 결합되어 있으며, 이러한 서역풍 문양은 당나라 공예품 디자인에도 영향을 주었습니다.',
      },
      {
        id: 'altar_tools',
        label: '향료와 의식 도구',
        badge: '의례 기구',
        description:
          '금속 향로와 정결 의식에 쓰이는 물병·집게가 정갈하게 놓여 있습니다. 의례 도구를 정성껏 다루는 모습에서 일상과 신앙을 잇는 규범을 엿볼 수 있습니다.',
      },
    ],
  },
  {
    id: 'banquet',
    order: '3',
    name: '연회 공간',
    subtitle: '서역의 향료와 식문화',
    backgroundKey: 'western_market_2',
    sceneIntro:
      '사원 옆 작은 연회 공간의 식탁에는 말린 과일과 견과류, 서역 향료, 굽 높은 잔과 주전자가 차려져 있습니다. 장안에 정착한 이들이 모여 고향 음식을 나누며 소식을 전하는 자리입니다.',
    dialogueExcerpt:
      '페르시아계 주민: “장안에 정착한 뒤에도 고향 조리법을 간직하고 있지요. 서역에서 가져온 향료뿐 아니라 당의 시장에서 구한 식재료도 함께 어우러져 새로운 밥상이 만들어집니다.”',
    zoneNote:
      '※ 문화적 상상 안내: 당대 장안의 페르시아계·소그드계 공동체가 일상에서 먹었던 구체적인 메뉴 기록은 제한적이므로, 이 연회 공간의 음식 구성은 당시 교역품과 생활 문화 자료를 바탕으로 재구성한 상상적 재현입니다.',
    details: [
      {
        id: 'banquet_fruits',
        label: '말린 과일과 견과류',
        badge: '식재료 교류',
        description:
          '건포도·대추·무화과·호두·아몬드처럼 먼 이동길에도 상하지 않는 식재료는 서역에서 장안으로 널리 유입되어 귀족과 백성의 식생활에도 변화를 주었습니다.',
      },
      {
        id: 'banquet_spices',
        label: '향료와 향유',
        badge: '향신 문화',
        description:
          '정향·후추·사프란·회향 같은 서역 향신료와 향유가 작은 항아리에 담겨 있습니다. 당대 음식의 풍미를 돋우고 약재로 쓰이며 장안의 생활 문화에 스며들었습니다.',
      },
      {
        id: 'banquet_tableware',
        label: '페르시아계 식기와 식탁',
        badge: '생활 기물',
        description:
          '다각면 문양의 굽 높은 잔과 뾰족한 주둥이의 금속·유리 주전자 등 서역풍 식기가 놓여 있으며, 이는 당나라 금은기와 도자 공예에도 자극을 주었습니다.',
      },
    ],
  },
  {
    id: 'courtyard',
    order: '4',
    name: '사원 앞뜰',
    subtitle: '고향을 떠나 장안에 정착한 사람들',
    backgroundKey: 'changan_panorama',
    sceneIntro:
      '사원 앞뜰에서는 다양한 복식을 입은 사람들이 장사를 준비하거나 고향에서 온 편지를 읽으며 대화를 나눕니다. 무원조는 이들이 장안을 잠시 스쳐 가는 나그네가 아니라 삶의 터전으로 일구고 있음을 깨닫습니다.',
    dialogueExcerpt:
      '소그드계 상인: “이곳 사람들은 모두 페르시아 출신만은 아닙니다. 소그디아나와 중앙아시아 여러 고장에서 왔지요. 고향의 말과 풍습을 지키면서도 한어를 익혀 장안 시장에서 거래하고 가정을 꾸려 살아갑니다.”',
    details: [
      {
        id: 'courtyard_distinction',
        label: '소그드인과 페르시아인의 구분',
        badge: '역사적 고증',
        description:
          '소그드인과 페르시아인은 서로 다른 기원과 언어를 지닌 집단이며, 모든 소그드인이 배화교 신자였던 것은 아닙니다. 불교나 경교 등을 믿는 소그드인도 함께 공존했습니다.',
      },
      {
        id: 'courtyard_life',
        label: '이중 언어와 생활 터전',
        badge: '정착 공동체',
        description:
          '교역과 정착 과정에서 이들은 고향의 언어와 풍습을 유지하는 한편, 당의 관청과 시장에서는 한어·한문을 익혀 사용하며 장안 사회의 일원으로 뿌리내렸습니다.',
      },
      {
        id: 'courtyard_sabao',
        label: '사보(薩寶) 관리 제도',
        badge: '당 조정의 제도',
        description:
          '당 조정은 ‘사보(薩寶)’ 관직과 사보부 체계를 두어 경교·배화교·마니교(삼이교) 등 외래 공동체의 신앙 활동과 상업 질서를 도성 안에서 관리·포용했습니다(《당육전》·《구당서》).',
      },
    ],
  },
];

const TOTAL_DETAILS = TEMPLE_ZONES.reduce((sum, z) => sum + z.details.length, 0);

interface ZoroastrianTempleExploreProps {
  onReturnToMap: () => void;
}

function getZoneIcon(id: TempleZoneId) {
  switch (id) {
    case 'entrance':
      return <DoorOpen className="h-4 w-4 text-amber-300" />;
    case 'altar':
      return <Flame className="h-4 w-4 text-orange-300" />;
    case 'banquet':
      return <UtensilsCrossed className="h-4 w-4 text-rose-300" />;
    case 'courtyard':
      return <Users className="h-4 w-4 text-emerald-300" />;
  }
}

export const ZoroastrianTempleExplore: React.FC<ZoroastrianTempleExploreProps> = ({
  onReturnToMap,
}) => {
  const [activeZoneId, setActiveZoneId] = useState<TempleZoneId>('entrance');
  const [visitedZones, setVisitedZones] = useState<TempleZoneId[]>(['entrance']);
  const [activeDetailId, setActiveDetailId] = useState<string>(TEMPLE_ZONES[0].details[0].id);
  const [inspectedDetailIds, setInspectedDetailIds] = useState<string[]>([
    TEMPLE_ZONES[0].details[0].id,
  ]);

  const activeZone = TEMPLE_ZONES.find((z) => z.id === activeZoneId) ?? TEMPLE_ZONES[0];
  const activeDetail =
    activeZone.details.find((d) => d.id === activeDetailId) ?? activeZone.details[0];

  const handleSelectZone = (zone: TempleZone) => {
    setActiveZoneId(zone.id);
    setVisitedZones((prev) => (prev.includes(zone.id) ? prev : [...prev, zone.id]));
    const firstDetail = zone.details[0];
    setActiveDetailId(firstDetail.id);
    setInspectedDetailIds((prev) =>
      prev.includes(firstDetail.id) ? prev : [...prev, firstDetail.id]
    );
  };

  const handleSelectDetail = (detail: TempleDetailItem) => {
    setActiveDetailId(detail.id);
    setInspectedDetailIds((prev) => (prev.includes(detail.id) ? prev : [...prev, detail.id]));
  };

  const bgAsset = BACKGROUND_ASSETS[activeZone.backgroundKey];

  return (
    <div className="bg-[#140d0a] p-3.5 text-[#f5efe6] sm:p-6">
      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#c9a24d]/30 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#e0b85c]">
            <Flame className="h-4 w-4 text-amber-300" />
            <span>EP.02 장안 탐방 · 배화교 사원(천사 · 祆祠) 문화 체험</span>
          </div>
          <h3 className="mt-1 font-display text-base font-bold text-[#f9ebd2] sm:text-xl">
            타오르는 불꽃, 먼 서쪽의 신앙 — 4개 구역 둘러보기
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="rounded-full border border-[#c9a24d]/50 bg-[#241610] px-3 py-1 text-[#f7e7b4]">
            장소 탐방 {visitedZones.length} / {TEMPLE_ZONES.length}
          </span>
          <span className="rounded-full border border-emerald-400/50 bg-emerald-950/40 px-3 py-1 text-emerald-200">
            상세 관찰 {inspectedDetailIds.length} / {TOTAL_DETAILS}
          </span>
        </div>
      </div>

      {/* 4 Clickable Temple Zones */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
        {TEMPLE_ZONES.map((zone) => {
          const isActive = zone.id === activeZoneId;
          const isVisited = visitedZones.includes(zone.id);
          const zoneInspectedCount = zone.details.filter((d) =>
            inspectedDetailIds.includes(d.id)
          ).length;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => handleSelectZone(zone)}
              className={`flex flex-col items-start gap-1 rounded-lg border px-3 py-2.5 text-left transition ${
                isActive
                  ? 'border-[#f0cf7b] bg-gradient-to-br from-[#6e1410] to-[#3f0e0c] text-[#f9ebd2] shadow-lg'
                  : isVisited
                  ? 'border-emerald-400/50 bg-emerald-950/20 text-[#e6f5ec] hover:border-[#f0cf7b]'
                  : 'border-[#c9a24d]/35 bg-[#1e1410] text-[#e6d5b8] hover:border-[#f0cf7b] hover:bg-[#2a1912]'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span className="flex items-center gap-1.5 text-xs font-bold sm:text-sm">
                  {getZoneIcon(zone.id)}
                  <span>
                    {zone.order}. {zone.name}
                  </span>
                </span>
                {zoneInspectedCount === zone.details.length && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                )}
              </div>
              <span className="text-[11px] leading-snug opacity-85">{zone.subtitle}</span>
              <span className="mt-0.5 text-[10px] font-mono text-[#f3cf75]">
                관찰 {zoneInspectedCount}/{zone.details.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Zone Stage + Interactive Details */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Scene Narrative & Dialogue */}
        <div className="flex flex-col gap-3 lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl border border-[#c9a24d]/45 bg-[#1a110d]">
            <div className="relative h-36 sm:h-44">
              {bgAsset?.src && (
                <img
                  src={bgAsset.src}
                  alt={activeZone.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-55"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a110d] via-[#1a110d]/40 to-transparent" />
              <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                <div>
                  <span className="rounded bg-[#6e1410]/90 px-2 py-0.5 text-[10px] font-bold text-[#f7e7b4]">
                    구역 {activeZone.order}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-[#f9ebd2]">
                    {activeZone.name} · {activeZone.subtitle}
                  </h4>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 p-3.5 text-xs leading-relaxed sm:text-sm">
              <p className="text-[#f5efe6]">{activeZone.sceneIntro}</p>
              <div className="rounded-lg border border-[#c9a24d]/30 bg-black/35 px-3 py-2.5 text-[#ecdcc1]">
                {activeZone.dialogueExcerpt}
              </div>
              {activeZone.zoneNote && (
                <div className="flex items-start gap-2 rounded-lg border border-amber-400/40 bg-amber-950/35 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                  <span>{activeZone.zoneNote}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Clickable Details (문양, 향료, 제단, 음식 등) */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-6">
          <div className="rounded-xl border border-[#c9a24d]/45 bg-[#1c120e] p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#f7e7b4]">
                <Search className="h-4 w-4 shrink-0 text-[#e0b85c]" />
                <span>{activeZone.name} 상세 살펴보기 (클릭하여 확인)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeZone.details.map((item) => {
                const isSelected = activeDetail.id === item.id;
                const isSeen = inspectedDetailIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectDetail(item)}
                    className={`flex items-center justify-between gap-1.5 rounded-lg border px-2.5 py-2.5 text-left text-xs transition ${
                      isSelected
                        ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2] shadow-md'
                        : isSeen
                        ? 'border-emerald-400/50 bg-emerald-950/25 text-[#e6f5ec] hover:border-[#f0cf7b]'
                        : 'border-[#c9a24d]/35 bg-[#261812] text-[#f5efe6] hover:border-[#f0cf7b] hover:bg-[#351e16]'
                    }`}
                  >
                    <span className="font-semibold leading-snug">{item.label}</span>
                    {isSeen && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />}
                  </button>
                );
              })}
            </div>

            {/* Selected Detail Box */}
            <div className="mt-3 rounded-lg border border-[#c9a24d]/40 bg-black/45 p-3.5">
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#f7e7b4]">
                  {activeDetail.label}
                </span>
                <span className="rounded bg-[#5e1310] px-2 py-0.5 text-[10px] font-semibold text-[#f9ebd2]">
                  {activeDetail.badge}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#ecdcc1] sm:text-sm">
                {activeDetail.description}
              </p>
            </div>
          </div>

          {/* Historical Fact vs Cultural Imagination Distinction Box */}
          <div className="rounded-xl border border-amber-500/45 bg-gradient-to-br from-[#281b10] to-[#1a110b] p-3.5 text-xs">
            <div className="mb-1.5 flex items-center gap-1.5 font-display text-sm font-bold text-amber-200">
              <BookOpen className="h-4 w-4 shrink-0 text-amber-300" />
              <span>역사적 사실과 문화적 상상의 구분</span>
            </div>
            <ul className="space-y-1.5 leading-relaxed text-[#ecdcc1]">
              <li>
                <span className="font-bold text-[#f7e7b4]">• 역사적 사실:</span> 당대 장안성에는
                배화교 사원(천사)이 실존했고 조정은 ‘사보(薩寶)’ 관청으로 삼이교 공동체를
                관리했습니다(《구당서》·《당육전》). 조로아스터교는 불을 우상이 아니라 순수함과
                진실함의 상징으로 여기며, 소그드인과 페르시아인은 서로 다른 기원을 지닌 집단입니다.
              </li>
              <li>
                <span className="font-bold text-amber-200">• 문화적 상상(교육적 재구성):</span>{' '}
                무원조가 사원 안내인·주민과 나눈 대화와 연회 공간의 구체적인 음식 구성은 사료가
                제한적이므로, 당시 교역품과 생활 문화 연구를 토대로 재구성한 장면입니다.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Return to Chang'an Map */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#c9a24d]/25 pt-3.5">
        <p className="text-xs text-[#cbb99f]">
          {visitedZones.length === TEMPLE_ZONES.length
            ? '배화교 사원의 4개 구역을 모두 둘러보았습니다! 장안성 지도로 돌아가 다른 장소나 서시 계약으로 이동할 수 있습니다.'
            : '위의 4개 장소(사원 입구 · 불의 제단 · 연회 공간 · 사원 앞뜰)를 자유롭게 클릭해 살펴본 뒤 장안성 지도로 돌아가세요.'}
        </p>
        <button
          type="button"
          onClick={onReturnToMap}
          className="ml-auto flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-5 py-2.5 text-xs font-bold text-[#f9ebd2] shadow-lg transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto sm:text-sm"
        >
          <MapPin className="h-4 w-4 shrink-0" />
          <span>배화교 사원 탐방 마치고 장안성 지도로 돌아가기</span>
        </button>
      </div>
    </div>
  );
};
