import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Gamepad2,
  GraduationCap,
  Landmark,
  ScrollText,
  Sparkles,
  X,
} from 'lucide-react';

type PillarId = 'confucianism' | 'ritsuryo' | 'buddhism' | 'hanja';

interface GameConnection {
  episodeLabel: string;
  sceneTitle: string;
  detail: string;
}

interface CulturalPillar {
  id: PillarId;
  title: string;
  hanjaTitle: string;
  episodeTag: string;
  primaryEpisodeId: string;
  lessonId: string;
  summary: string;
  coreRole: string;
  gameConnections: GameConnection[];
  countryAdaptations: { country: string; detail: string }[];
  sources: string;
}

const EAST_ASIA_PILLARS: CulturalPillar[] = [
  {
    id: 'confucianism',
    title: '유교',
    hanjaTitle: '儒敎',
    episodeTag: 'EP.03 · EP.08 연계',
    primaryEpisodeId: 'ep03',
    lessonId: 'lesson_ep03_anding_guanlong',
    summary: '관료 교육과 국가 통치 이념의 공통 기반',
    coreRole:
      '당은 《오경정의》 반포와 과거제를 통해 유교 경전을 관료 선발과 통치 이념의 표준으로 정비했습니다. 신라·발해·일본 역시 유교 교육 기관을 세워 자국의 정치·사회적 실정에 맞게 수용했습니다.',
    gameConnections: [
      {
        episodeLabel: 'EP.03',
        sceneTitle: '관롱집단 vs 신흥 과거 관료 대립',
        detail:
          '장손무기·저수량 등 기존 문벌 귀족에 맞서 과거제 출신 신흥 관료(이의부 등)와 연대하는 정치 세력전에서 유교 관료제의 부상을 체험합니다.',
      },
      {
        episodeLabel: 'EP.03',
        sceneTitle: '《오경정의》와 과거 시험 표준화',
        detail:
          '고종 영휘 4년(653년) 반포된 《오경정의》가 유교 경전 해석의 공식 기준이 되어 당의 관료 교육과 인재 등용을 뒷받침한 배경을 살펴봅니다.',
      },
      {
        episodeLabel: 'EP.08',
        sceneTitle: '건언 12사와 민생·관료 정치',
        detail:
          '농업 장려, 부역 경감, 관료 처우 개선 등 유교적 덕치와 제도 정비를 통해 통치 기반을 확장하는 흐름과 이어집니다.',
      },
    ],
    countryAdaptations: [
      { country: '당(唐)', detail: '국자감 운영, 《오경정의》 편찬 및 과거제 기반 관료 선발' },
      { country: '신라', detail: '신문왕 대 국학 설치(682년) 및 독서삼품과로 유교 관료 양성' },
      { country: '발해', detail: '최고 유학 교육 기관 주자감(冑子監) 설치·당 유학생 파견' },
      { country: '일본', detail: '율령에 따라 대학료(大學寮)를 두어 유교 경전과 관료학 교육' },
    ],
    sources: '《구당서》 유학전·선거지, 《삼국사기》 신문왕조, 《신당서》 발해전, 《다이호 율령》',
  },
  {
    id: 'ritsuryo',
    title: '율령',
    hanjaTitle: '律令',
    episodeTag: 'EP.04 · EP.02 연계',
    primaryEpisodeId: 'ep04',
    lessonId: 'lesson_ep04_east_asia',
    summary: '단순 복제가 아닌 각국 실정에 맞춘 행정·법률 변용',
    coreRole:
      '당의 3성 6부제와 율령 격식은 동아시아 중앙집권 체제의 표준이 되었으나, 주변 국가는 이를 그대로 복제하지 않고 자국의 전통과 결합해 독자적으로 변용·수용했습니다.',
    gameConnections: [
      {
        episodeLabel: 'EP.04',
        sceneTitle: '신라 김춘추 · 왜국 사절단 접견',
        detail:
          '당의 선진 문물과 율령 제도를 배우기 위해 장안에 파견된 신라 사신·왜국 사절단 및 유학생들과의 외교 분기를 직접 결정합니다.',
      },
      {
        episodeLabel: 'EP.04',
        sceneTitle: '막간 역사 수업(2) · 3성 6부제 비교 도표',
        detail:
          '당의 3성 6부제가 발해의 유교 덕목 6부, 일본의 2관 8성제, 신라의 집사부 중심 중앙 관제로 각각 변용된 구조를 도표로 비교합니다.',
      },
      {
        episodeLabel: 'EP.02',
        sceneTitle: '장안성 구조도와 방시제·사보(薩寶)',
        detail:
          '주작대로를 축으로 동시·서시를 구획한 도성 제도와 외래 종교·상인 공동체를 관리한 ‘사보’ 제도를 통해 당 율령 행정의 실제 운영을 엿봅니다.',
      },
    ],
    countryAdaptations: [
      { country: '당(唐)', detail: '중서성·문하성·상서성의 3성 6부제로 입법·심의·집행 분담' },
      { country: '발해', detail: '정당성 중심 3성 6부 운영, 6부 명칭에 충·인·의·지·예·신 유교 덕목 반영' },
      { country: '일본', detail: '신토 제사의 신기관과 행정의 태정관을 나란히 둔 독자적 2관 8성제 구축' },
      { country: '신라', detail: '당의 제도를 참고하되 집사부 중심의 기존 독자 중앙 관제와 골품제 유지' },
    ],
    sources: '《당육전》, 《신당서》 발해전, 《일본서기》·《다이호 율령》, 《삼국사기》 직관지',
  },
  {
    id: 'buddhism',
    title: '불교',
    hanjaTitle: '佛敎',
    episodeTag: 'EP.05 · EP.08 연계',
    primaryEpisodeId: 'ep05',
    lessonId: 'lesson_ep05_buddhism',
    summary: '신앙을 넘어 국가 통합·왕권 강화와 국제 교류의 축',
    coreRole:
      '불교는 보편적 신앙인 동시에 고대 국가의 통합과 왕권 강화를 뒷받침하는 통치 이념으로 활용되었습니다. 구법승의 순례와 한역 경전 번역을 통해 국경을 넘는 활발한 국제 교류가 이어졌습니다.',
    gameConnections: [
      {
        episodeLabel: 'EP.05',
        sceneTitle: '구법승 의정(義淨)의 보고와 경전 번역 후원',
        detail:
          '바닷길로 인도를 순례하고 돌아온 의정의 경전 번역·계율 정비 요청을 두고 국가 후원·관리·억제 중 종교 정책 방향을 선택합니다.',
      },
      {
        episodeLabel: 'EP.05',
        sceneTitle: '엔닌과 장보고(적산법화원) · 삼이교 공존',
        detail:
          '외교 갈등 속에서도 이어진 동아시아 승려들의 구법 네트워크와, 장안성 안에서 불교·삼이교(배화교·경교·마니교)가 공존한 종교 문화를 탐구합니다.',
      },
      {
        episodeLabel: 'EP.08',
        sceneTitle: '『대운경』과 전륜성왕 통치 정당성',
        detail:
          '유교 질서에서 전례 없던 여성 황제 즉위의 정당성을 불교 경전 『대운경』 주석으로 뒷받침하며 불교가 왕권 강화에 쓰인 사례를 확인합니다.',
      },
    ],
    countryAdaptations: [
      { country: '당(唐)', detail: '현장·의정의 구법과 대규모 역경 사업, 장안 내 삼이교 공존' },
      { country: '신라', detail: '왕실 중심의 호국 불교로 중앙집권 강화, 혜초 등 구법승 활동' },
      { country: '일본', detail: '고쿠분지(국분사) 건립 등 진호국가(鎭護國家) 불교로 율령 국가 결속' },
    ],
    sources: '의정 《대당서역구법고승전》·《남해기귀내법전》, 《삼국사기》, 《속일본기》',
  },
  {
    id: 'hanja',
    title: '한자',
    hanjaTitle: '漢字',
    episodeTag: 'EP.04 · EP.02 · EP.05 연계',
    primaryEpisodeId: 'ep04',
    lessonId: 'lesson_ep04_east_asia',
    summary: '외교 문서와 경전·율령을 전파한 공통 문어 체계',
    coreRole:
      '한자는 동아시아에서 외교 문서, 유교 경전, 율령, 한역 불경을 유통시킨 공통 문어(文語) 체계였습니다. 각국의 구어와 발음은 달랐기에, 한문을 읽고 쓸 수 있는 관료·승려·지식인 계층을 중심으로 교류가 이루어졌습니다.',
    gameConnections: [
      {
        episodeLabel: 'EP.04',
        sceneTitle: '왜국 사절단의 한문 친서(607년 『수서』 왜국조)',
        detail:
          '“해 뜨는 곳의 천자가 해 지는 곳의 천자에게 글을 보낸다”는 한문 국서를 통해, 말은 달라도 한문으로 외교적 입장을 주고받은 실상을 확인합니다.',
      },
      {
        episodeLabel: 'EP.02',
        sceneTitle: '장안 주점의 신라·일본 유학생 교류',
        detail:
          '장안성 탐방 중 번화가 주점에서 신라와 왜(일본) 유학생들이 한시와 율령을 함께 토론하는 장면을 통해 동아시아 지식인 네트워크를 체감합니다.',
      },
      {
        episodeLabel: 'EP.05',
        sceneTitle: '한역 불경 공유와 필담(筆談) 소통',
        detail:
          '엔닌이 당 관리·신라방 승려들과 한문 필담으로 소통한 《입당구법순례행기》 사례처럼, 구어가 달라도 문어로 통했던 동아시아 문어 공동체를 이해합니다.',
      },
    ],
    countryAdaptations: [
      { country: '외교 문서', detail: '왜국 국서 등 국경을 넘는 공식 외교 서한에 한문 활용' },
      { country: '지식 공유', detail: '당에서 편찬·번역된 경전과 율령을 별도 재번역 없이 동시 학습' },
      { country: '필담 소통', detail: '발음과 구어가 달라도 관료·승려·지식인이 붓과 글로 소통' },
    ],
    sources: '《수서》 동이열전 왜국조(607년), 《구당서》 동이전, 엔닌 《입당구법순례행기》',
  },
];

const GAME_FLOW_LINKS = [
  { ep: 'EP.02', label: '장안 탐방 · 서시 · 배화교 사원' },
  { ep: 'EP.03', label: '유교 · 《오경정의》 · 과거제' },
  { ep: 'EP.04', label: '율령 변용 · 한자 국서 외교' },
  { ep: 'EP.05', label: '불교 · 구법승 · 필담 · 삼이교' },
  { ep: 'EP.08', label: '유교·불교 통치 통합과 무주' },
];

interface TodayStudySummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLesson: (lessonId: string) => void;
  onJumpToEpisode: (epId: string) => void;
}

function getPillarIcon(id: PillarId) {
  switch (id) {
    case 'confucianism':
      return <BookMarked className="h-4 w-4 text-amber-300" />;
    case 'ritsuryo':
      return <Landmark className="h-4 w-4 text-sky-300" />;
    case 'buddhism':
      return <Sparkles className="h-4 w-4 text-emerald-300" />;
    case 'hanja':
      return <ScrollText className="h-4 w-4 text-rose-300" />;
  }
}

export const TodayStudySummaryModal: React.FC<TodayStudySummaryModalProps> = ({
  isOpen,
  onClose,
  onOpenLesson,
  onJumpToEpisode,
}) => {
  const [selectedId, setSelectedId] = useState<PillarId>('confucianism');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePillar =
    EAST_ASIA_PILLARS.find((p) => p.id === selectedId) ?? EAST_ASIA_PILLARS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/60 bg-[#18100c] text-[#f5efe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#c9a24d]/35 bg-gradient-to-r from-[#5e1310] via-[#45100d] to-[#24140e] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 shrink-0 text-[#f3cf75]" />
            <div>
              <div className="font-display text-base font-bold text-[#f9ebd2] sm:text-lg">
                오늘의 학습 내용 정리 · 동아시아 문화권
              </div>
              <div className="text-[11px] text-[#e6cfa0]">
                유교 · 율령 · 불교 · 한자의 형성과 수용·변용 및 게임 속 연계 장면 정리
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/40 text-[#f5efe6] transition hover:bg-[#7b1c17]"
            aria-label="오늘의 학습 내용 정리 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 4 Pillar Selector Tabs */}
        <div className="grid shrink-0 grid-cols-2 gap-2 border-b border-[#c9a24d]/20 bg-[#120b08] p-3 sm:grid-cols-4 sm:px-5">
          {EAST_ASIA_PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedId(pillar.id)}
                className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition ${
                  isSelected
                    ? 'border-[#f0cf7b] bg-gradient-to-br from-[#6e1410] to-[#3f0e0c] text-[#f9ebd2] shadow-md'
                    : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#e6d5b8] hover:border-[#c9a24d]/70 hover:bg-[#281a14]'
                }`}
              >
                <div className="flex items-center gap-1.5 font-display text-sm font-bold">
                  {getPillarIcon(pillar.id)}
                  <span>{pillar.title}</span>
                  <span className="text-xs font-normal opacity-80">({pillar.hanjaTitle})</span>
                </div>
                <span className="mt-0.5 text-[10px] font-semibold text-[#f3cf75]">
                  {pillar.episodeTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
          {/* Core Summary Box */}
          <div className="rounded-lg border border-[#c9a24d]/40 bg-[#201510] p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#f9ebd2] sm:text-lg">
                {getPillarIcon(activePillar.id)}
                <span>
                  {activePillar.title} ({activePillar.hanjaTitle}) — {activePillar.summary}
                </span>
              </h3>
              <span className="rounded border border-[#c9a24d]/40 bg-black/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#e0b85c]">
                {activePillar.episodeTag}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#ece1d2] sm:text-sm">
              {activePillar.coreRole}
            </p>
          </div>

          {/* In-Game Scene Connections */}
          <div className="rounded-lg border border-[#c9a24d]/35 bg-[#1a110d] p-4">
            <div className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold text-[#f7e7b4] sm:text-base">
              <Gamepad2 className="h-4 w-4 shrink-0 text-[#e0b85c]" />
              <span>게임 속에서 만나는 「{activePillar.title}」 연계 장면</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {activePillar.gameConnections.map((conn) => (
                <div
                  key={`${conn.episodeLabel}-${conn.sceneTitle}`}
                  className="rounded-lg border border-[#c9a24d]/25 bg-black/35 p-3 text-xs"
                >
                  <span className="inline-block rounded bg-[#5e1310] px-2 py-0.5 font-mono text-[10px] font-bold text-[#f7e7b4]">
                    {conn.episodeLabel}
                  </span>
                  <div className="mt-1.5 font-display text-sm font-bold text-[#f9ebd2]">
                    {conn.sceneTitle}
                  </div>
                  <p className="mt-1 leading-relaxed text-[#dfd0ba]">{conn.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Localized Reception & Adaptation across East Asia */}
          <div className="rounded-lg border border-[#c9a24d]/30 bg-[#1c120e] p-4">
            <div className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold text-[#f7e7b4] sm:text-base">
              <Compass className="h-4 w-4 shrink-0 text-[#e0b85c]" />
              <span>동아시아 각국의 수용과 변용 핵심 비교</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {activePillar.countryAdaptations.map((item) => (
                <div
                  key={item.country}
                  className="rounded border border-[#c9a24d]/25 bg-[#241712] px-3 py-2.5 text-xs"
                >
                  <div className="font-bold text-[#f3cf75]">{item.country}</div>
                  <p className="mt-1 leading-relaxed text-[#e6d5b8]">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-[#c9a24d]/20 pt-2.5 text-[11px] leading-relaxed text-[#cbb99f]">
              <strong className="text-[#e0b85c]">주요 사료 출처:</strong> {activePillar.sources}
            </div>
          </div>

          {/* Overall Game Flow Linkage Strip */}
          <div className="rounded-lg border border-[#c9a24d]/25 bg-[#130c09] p-3.5">
            <div className="mb-2 text-[11px] font-bold text-[#e0b85c]">
              게임 전체 에피소드 속 동아시아 문화권 흐름 한눈에 보기
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              {GAME_FLOW_LINKS.map((item, idx) => (
                <React.Fragment key={item.ep}>
                  <span className="rounded border border-[#c9a24d]/30 bg-[#211510] px-2 py-1 text-[#ecdcc1]">
                    <strong className="text-[#f7e7b4]">{item.ep}</strong> {item.label}
                  </span>
                  {idx < GAME_FLOW_LINKS.length - 1 && (
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#c9a24d]/70" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex shrink-0 flex-col gap-2 border-t border-[#c9a24d]/25 bg-[#130c09] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLesson(activePillar.lessonId);
            }}
            className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#c9a24d]/60 bg-[#261711] px-3.5 py-2 text-xs font-semibold text-[#f7e7b4] transition hover:border-[#f0cf7b] hover:bg-[#3b1c15] sm:w-auto"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>{activePillar.title} 사료 노트 열기</span>
          </button>

          <div className="flex w-full items-center sm:w-auto">
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToEpisode(activePillar.primaryEpisodeId);
              }}
              className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-4 py-2 text-xs font-bold text-[#f9ebd2] transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto"
            >
              <span>연계 에피소드({activePillar.primaryEpisodeId.toUpperCase()}) 바로 체험하기</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
