export type EraPhase = '프롤로그' | '소의편' | '황후편' | '태후편' | '황제편';

export interface CoreStats {
  ambition: number;       // 야망
  reputation: number;     // 명성
  determination: number;  // 결단
  endurance: number;      // 인내력
  strategy: number;       // 책략
}

export interface Relations {
  court: number;               // 황실 및 조정과의 관계 / 조정 관료의 지지
  merchants: number;           // 소그드 상인 및 교역 네트워크와의 관계
  foreignEnvoys: number;       // 외국 사절 및 유학생과의 관계
  buddhists: number;           // 불교계와의 관계
  samiReligions: number;       // 삼이교(조로아스터교·경교·마니교)와의 관계
  stateControl: number;        // 국가 통제력
  gaozongLove: number;         // 이치가 원조에 대한 마음(총애)
  newOfficials: number;        // 신흥 관료 집단과의 관계
  culturalSponsorship: number; // 문화·교육 사업 후원 성향
  wangSuspicion: number;       // 왕황후 의심 (10 이상 초과 시 즉각 사망 엔딩)
  empressTrust: number;        // 황후 측근의 신뢰
  palaceAlert: number;         // 궁중 세력의 경계 (지나치게 높으면 공개적 정치 행동 제약)
  sillaHostility: number;      // 신라 반감 수치
  japanHostility: number;      // 왜(일본) 관계 악화 수치
}

export interface GameFlags {
  merchantsBlocked: boolean;      // EP.02 D 선택 시 true -> EP.04 C 비활성화
  ep04WaRejected: boolean;        // EP.04 왜국 수용 거절 선택 시 true -> EP.05 엔닌과 장보고 이벤트
  supportedSilla: boolean;        // EP.04 신라 적극 지원
  sillaFinancialOnly: boolean;    // EP.04 재정 지원만
  andingBlamedAll: boolean;       // EP.03 안정공주 사건 모두 밀고
  ep01Conditional: boolean;       // EP.01 B 조건부 협력
  ep05CulturalSponsored: boolean; // EP.05 문화/민생 사업 후원
  daeyunAccepted: boolean;        // EP.06 대운경 정당화 활용
  seoRebellionCrushed: boolean;   // EP.07 서경업 반란 진압
}

export type CharacterAssetId =
  | 'wu_soyi_red'
  | 'wu_soyi_teal'
  | 'wu_black'
  | 'wu_empress'
  | 'wu_reading'
  | 'wu_soyi_beige'
  | 'gaozong_young'
  | 'zhongzong_ihyeon'
  | 'wang_yellow'
  | 'wang_ceremonial'
  | 'xiao_pink'
  | 'xiao_smile'
  | 'jangson_mugi'
  | 'jeo_suryang'
  | 'yi_uibu'
  | 'gye_huichung'
  | 'sogdian_merchant'
  | 'sogdian_merchant_2'
  | 'wei_huanghou'
  | 'sangguan_yi'
  | 'seo_gyeongyeop'
  | 'ruizong_idan'
  | 'prince_ihong_ihyeon'
  | 'silhouette_male'
  | 'silhouette_envoy'
  | 'silhouette_general'
  | 'silhouette_monk';

export type BackgroundAssetId =
  | 'gamyeopsa_chamber'
  | 'soyi_warm_chamber'
  | 'wang_palace_crimson'
  | 'taegeuk_hall_court'
  | 'palace_throne_inner'
  | 'palace_exterior_sunset'
  | 'changan_panorama'
  | 'western_market_1'
  | 'western_market_2'
  | 'black_screen';

export type VideoAssetId =
  | 'huxuan_dance'
  | 'anding_scream'
  | 'empress_coronation'
  | 'butterfly_intro'
  | 'seal_crack';

export interface StageCharacter {
  assetId: CharacterAssetId;
  name: string;
  title?: string;
  position: 'left' | 'center' | 'right';
  isSpeaking?: boolean;
}

export interface GlossaryTerm {
  term: string;
  explanation: string;
}

export interface PrimarySourceQuote {
  sourceTitle: string;
  eraNote?: string;
  originalText: string;
  translation: string;
}

export interface ChoiceRequirement {
  minStat?: Partial<CoreStats>;
  minRelation?: Partial<Relations>;
  maxPalaceAlert?: number;
  forbidFlag?: keyof GameFlags;
  requireFlag?: keyof GameFlags;
  lockReason: string;
}

export interface ChoiceOption {
  id: string;
  label: string;       // e.g. 'A', 'B', 'C', 'D'
  text: string;
  isImportant?: boolean; // '중요한 선택입니다' 문구 표시
  requirement?: ChoiceRequirement;
  effects?: {
    stats?: Partial<CoreStats>;
    relations?: Partial<Relations>;
    setFlags?: Partial<GameFlags>;
  };
  nextStepId?: string;     // Jump within current episode
  nextEpisodeId?: string;  // Jump to another episode
  triggerEndingId?: string; // Trigger immediate ending
  conditionalBranch?: {
    relation: keyof Relations;
    minVal: number;
    successStepId: string;
    failEndingId: string;
  };
  feedbackNote?: string;
}

export interface FactionRound {
  round: number;
  proposer: string;
  proposerAsset: CharacterAssetId;
  proposal: string;
  options: {
    label: 'A' | 'B' | 'C';
    text: string;
    nobleDelta: number;
    newOfficialDelta: number;
    setNeutralPenaltyNext?: boolean;
    outcomeText: string;
  }[];
}

export type ChanganLocationId = 'jingjiao' | 'zoroastrian' | 'tavern' | 'west_market';

export type StepType =
  | 'dialogue'
  | 'narration'
  | 'black_sequence'
  | 'video'
  | 'document'
  | 'choice'
  | 'faction_battle'
  | 'history_lesson'
  | 'changan_map'
  | 'zoroastrian_explore'
  | 'chapter_end';

export interface HistoricalRecordCard {
  title: string;
  bullets: string[];
  keywords: string;
}

export interface InspectItemMeta {
  id: string;
  label: string;
  badge?: string;
  description: string;
}

export interface InspectPanelConfig {
  title: string;
  instruction?: string;
  disclaimer?: string;
  items: InspectItemMeta[];
}

export interface StoryStep {
  id: string;
  type: StepType;
  background: BackgroundAssetId;
  characters?: StageCharacter[];
  speaker?: string;
  speakerTitle?: string;
  text: string;
  glossary?: GlossaryTerm[];
  videoId?: VideoAssetId;
  videoCaption?: string;
  documentTitle?: string;
  documentBody?: string;
  documentHighlight?: string;
  documentSource?: string;
  choices?: ChoiceOption[];
  factionRounds?: FactionRound[];
  factionSuccessStepId?: string;
  factionFailEndingId?: string;
  lessonId?: string;
  historicalDistinctionNote?: string;
  historicalRecordCard?: HistoricalRecordCard;
  inspectPanel?: InspectPanelConfig;
  artifactShowcase?: 'huxuan' | 'silkroad_goods';
  markExploredLocation?: ChanganLocationId;
  returnToStepId?: string;
  nextStepId?: string;
  nextStepByFlag?: {
    flag: keyof GameFlags;
    trueStepId: string;
    falseStepId: string;
  };
  chapterEndCheck?: 'ep05';
  nextEpisodeId?: string;
  isFinalCalculation?: boolean;
  onEnterEffects?: {
    stats?: Partial<CoreStats>;
    relations?: Partial<Relations>;
    setFlags?: Partial<GameFlags>;
  };
  checkWangSuspicion?: boolean; // If wangSuspicion >= 10 -> triggers Wang immediate death ending
}

export interface Episode {
  id: string;
  code: string;
  title: string;
  era: string;
  phase: EraPhase;
  summary: string;
  entryStepId: string;
  steps: Record<string, StoryStep>;
}

export type EndingSymbol = 'peony_flame' | 'seal_crack' | 'yellow_butterfly';

export interface EndingData {
  id: string;
  category:
    | '주 건국 엔딩'
    | '황태후 섭정 엔딩'
    | '역사 분기 엔딩'
    | '정치적 기반 부족 실패'
    | '궁중 세력 반발 실패'
    | '특별 배드 엔딩'
    | '프롤로그 중단';
  tone: 'victory' | 'serious' | 'comedy' | 'retry';
  title: string;
  subtitle: string;
  quote?: string;
  speaker?: string;
  endingSymbol?: EndingSymbol;
  characterAsset?: CharacterAssetId;
  background?: BackgroundAssetId;
  description: string;
  historicalComparison: string;
}

export interface ChoiceLogEntry {
  episodeCode: string;
  episodeTitle: string;
  promptSummary: string;
  chosenLabel: string;
  chosenText: string;
}

export interface GameSnapshot {
  episodeId: string;
  stepId: string;
  stats: CoreStats;
  relations: Relations;
  flags: GameFlags;
  choiceLog: ChoiceLogEntry[];
  selectedChoiceIds?: string[];
  exploredChanganLocations?: ChanganLocationId[];
}
