import type { BackgroundAssetId, CharacterAssetId, VideoAssetId } from '../types/game';

export interface CharacterAssetMeta {
  id: CharacterAssetId;
  name: string;
  roleLabel: string;
  src: string | null; // null means intentional silhouette (no uploaded portrait)
  originalFile: string;
  isSilhouette?: boolean;
  silhouetteLabel?: string;
}

export interface BackgroundAssetMeta {
  id: BackgroundAssetId;
  label: string;
  src: string | null;
  originalFile: string;
  fallbackGradient: string;
}

export interface VideoAssetMeta {
  id: VideoAssetId;
  label: string;
  src: string;
  originalFile: string;
}

/**
 * 29 Uploaded Images & 5 Uploaded Videos under /public/assets/aistudio/
 * Vite serves /public/assets/aistudio/* at /assets/aistudio/*.
 */
export const TITLE_CREST_IMAGE = '/assets/aistudio/______-______31fcfebf.webp';
export const CHANGAN_MAP_IMAGE = '/assets/aistudio/________8218527c.png';

export interface SilkRoadArtifactMeta {
  id: string;
  title: string;
  category: string;
  src: string;
  originalFile: string;
  description: string;
  cautionNote?: string;
}

export const SILKROAD_ARTIFACTS: SilkRoadArtifactMeta[] = [
  {
    id: 'tang_sancai_camel',
    title: '당삼채 낙타 (唐三彩 駱駝)',
    category: '당삼채',
    src: '/assets/aistudio/____708b6da3.jpg',
    originalFile: '____708b6da3.jpg',
    description:
      '갈색·녹색·백색의 삼색 유약으로 구워낸 당대 낙타상입니다. 안장 양옆에 서역인의 얼굴 문양과 가죽 부대, 물병 등이 얹혀 있어 실크로드를 오가며 서시에서 교역하던 대상단의 모습을 생생하게 보여줍니다.',
  },
  {
    id: 'roman_glass',
    title: '로만글라스 (유리병 · 유리잔)',
    category: '서역 유리 공예',
    src: '/assets/aistudio/______6b28d4b3.jpg',
    originalFile: '______6b28d4b3.jpg',
    description:
      '서역과 지중해 방면에서 실크로드와 해상 교역로를 따라 동아시아로 전해진 투명하고 영롱한 유리 제품입니다. 당시 당나라 상류층과 서시 시장에서 매우 진귀한 이국 문물로 거래되었습니다.',
    cautionNote:
      "*해당 사진은 경주 황남대총 출토 유물입니다. '로만글라스'라는 점에서 해당 사진을 첨부하였으니, 실제 당에서 발견된 유리 제품과는 다르다는 것을 알립니다.",
  },
  {
    id: 'tang_pottery_lady',
    title: '당 도기 · 채회여용 (唐代 彩繪女俑)',
    category: '당 도기',
    src: '/assets/aistudio/_______bd5f37e9.jpg',
    originalFile: '_______bd5f37e9.jpg',
    description:
      '당나라 시기의 풍성한 복식과 머리 모양, 채색이 남아 있는 도기 여인상입니다. 당의 고온 소성 도기·도자기 기술은 국내 소비는 물론 서역을 향한 주요 교역 품목으로도 큰 명성을 얻었습니다.',
  },
  {
    id: 'tang_sancai_jar',
    title: '당삼채 삼족 항아리 (唐三彩 三足蓋罐)',
    category: '당삼채',
    src: '/assets/aistudio/_______3b2aa271.jpg',
    originalFile: '_______3b2aa271.jpg',
    description:
      '녹색·황갈색·유백색 유약이 어우러져 화려한 색감을 내는 당삼채 뚜껑 달린 삼족 항아리입니다. 세 다리 장식과 유려한 발색은 당대 도공들의 뛰어난 기량을 잘 드러냅니다.',
  },
];

export const CHARACTER_ASSETS: Record<CharacterAssetId, CharacterAssetMeta> = {
  wu_soyi_red: {
    id: 'wu_soyi_red',
    name: '무원조',
    roleLabel: '소의 (홍의)',
    src: '/assets/aistudio/____1__ac141d48.png',
    originalFile: '____1__ac141d48.png',
  },
  wu_soyi_teal: {
    id: 'wu_soyi_teal',
    name: '무원조',
    roleLabel: '소의 (청록의)',
    src: '/assets/aistudio/____3__8f006f8a_415545f5.jpg',
    originalFile: '____3__8f006f8a_415545f5.jpg',
  },
  wu_black: {
    id: 'wu_black',
    name: '무원조',
    roleLabel: '소의 (검은 상복 · 결의)',
    src: '/assets/aistudio/____2__9e298b31.webp',
    originalFile: '____2__9e298b31.webp',
  },
  wu_empress: {
    id: 'wu_empress',
    name: '무측천',
    roleLabel: '황후 의복(1) · 대당 황후 · 성신황제',
    src: '/assets/aistudio/___-___3__090f3969.webp',
    originalFile: '___-___3__090f3969.webp',
  },
  wu_reading: {
    id: 'wu_reading',
    name: '무원조',
    roleLabel: '황후 의복(2)',
    src: '/assets/aistudio/___-___1__c0b8992c.webp',
    originalFile: '___-___1__c0b8992c.webp',
  },
  wu_soyi_beige: {
    id: 'wu_soyi_beige',
    name: '무원조',
    roleLabel: '황후 의복(3)',
    src: '/assets/aistudio/___-___2__6ff218da.webp',
    originalFile: '___-___2__6ff218da.webp',
  },
  gaozong_young: {
    id: 'gaozong_young',
    name: '당 고종 (이치)',
    roleLabel: '고종 · 황제',
    src: '/assets/aistudio/________1bcfb0b3_e0ab23aa.jpg',
    originalFile: '________1bcfb0b3_e0ab23aa.jpg',
  },
  zhongzong_ihyeon: {
    id: 'zhongzong_ihyeon',
    name: '당 중종 이헌',
    roleLabel: '중종 · 황제',
    src: '/assets/aistudio/___2b3cbf25.webp',
    originalFile: '___2b3cbf25.webp',
  },
  wang_yellow: {
    id: 'wang_yellow',
    name: '왕황후',
    roleLabel: '태원 왕씨 · 중궁',
    src: '/assets/aistudio/____1__abe35c85_717cf7fd.jpg',
    originalFile: '____1__abe35c85_717cf7fd.jpg',
  },
  wang_ceremonial: {
    id: 'wang_ceremonial',
    name: '왕황후',
    roleLabel: '황후 정복',
    src: '/assets/aistudio/____2__06165642_7c4f2490.png',
    originalFile: '____2__06165642_7c4f2490.png',
  },
  xiao_pink: {
    id: 'xiao_pink',
    name: '소숙비',
    roleLabel: '난릉 소씨 · 숙비',
    src: '/assets/aistudio/____1__166e9d15_44a077ec.jpg',
    originalFile: '____1__166e9d15_44a077ec.jpg',
  },
  xiao_smile: {
    id: 'xiao_smile',
    name: '소숙비',
    roleLabel: '숙비 (견제)',
    src: '/assets/aistudio/____2__ba712963_ec62b40c.jpg',
    originalFile: '____2__ba712963_ec62b40c.jpg',
  },
  jangson_mugi: {
    id: 'jangson_mugi',
    name: '장손무기',
    roleLabel: '태위 · 관롱집단 영수',
    src: '/assets/aistudio/_____90a1b7f8.jpg',
    originalFile: '_____90a1b7f8.jpg',
  },
  jeo_suryang: {
    id: 'jeo_suryang',
    name: '저수량',
    roleLabel: '상서우복야 · 고명대신',
    src: '/assets/aistudio/____3b39326e.webp',
    originalFile: '____3b39326e.webp',
  },
  yi_uibu: {
    id: 'yi_uibu',
    name: '이의부',
    roleLabel: '신흥 과거 관료',
    src: '/assets/aistudio/____02d9daa6_92c9044f.jpg',
    originalFile: '____02d9daa6_92c9044f.jpg',
  },
  gye_huichung: {
    id: 'gye_huichung',
    name: '계희충',
    roleLabel: '신흥 관료 · 개혁파',
    src: '/assets/aistudio/____76ac9615_78f55740.jpg',
    originalFile: '____76ac9615_78f55740.jpg',
  },
  sogdian_merchant: {
    id: 'sogdian_merchant',
    name: '소그드 상인',
    roleLabel: '서역 대상단 주인',
    src: '/assets/aistudio/______1__45c83404.jpg',
    originalFile: '______1__45c83404.jpg',
  },
  sogdian_merchant_2: {
    id: 'sogdian_merchant_2',
    name: '소그드 상인(2)',
    roleLabel: '서역 대상단 · 진상품 헌상',
    src: '/assets/aistudio/_______2__57ca9e99.jpg',
    originalFile: '_______2__57ca9e99.jpg',
  },
  wei_huanghou: {
    id: 'wei_huanghou',
    name: '위황후',
    roleLabel: '당 중종 부인',
    src: '/assets/aistudio/____deaab670_7197edce.jpg',
    originalFile: '____deaab670_7197edce.jpg',
  },
  sangguan_yi: {
    id: 'sangguan_yi',
    name: '상관의 · 궁중 대신',
    roleLabel: '당나라 관료 · 문벌 세력',
    src: '/assets/aistudio/____c5ced74d.webp',
    originalFile: '____c5ced74d.webp',
  },
  seo_gyeongyeop: {
    id: 'seo_gyeongyeop',
    name: '서경업',
    roleLabel: '양주 반란군 수장 · 무장',
    src: '/assets/aistudio/____cd92c302.png',
    originalFile: '____cd92c302.png',
  },
  ruizong_idan: {
    id: 'ruizong_idan',
    name: '당 예종 (이단)',
    roleLabel: '예종 · 황제',
    src: '/assets/aistudio/___7e060cd3.png',
    originalFile: '___7e060cd3.png',
  },
  prince_ihong_ihyeon: {
    id: 'prince_ihong_ihyeon',
    name: '황태자 (이홍 · 이현)',
    roleLabel: '당 황실 태자',
    src: '/assets/aistudio/___9e184ca7.png',
    originalFile: '___9e184ca7.png',
  },
  silhouette_male: {
    id: 'silhouette_male',
    name: '목내관',
    roleLabel: '황제 근시 내관 (실루엣 대체)',
    src: null,
    originalFile: '미등록(실루엣 대체)',
    isSilhouette: true,
    silhouetteLabel: '궁중 내관 실루엣',
  },
  silhouette_envoy: {
    id: 'silhouette_envoy',
    name: '외국 사절',
    roleLabel: '동아시아 사신단 (지정 실루엣)',
    src: null,
    originalFile: '사절단 지정 남성 실루엣 모형',
    isSilhouette: true,
    silhouetteLabel: '사절단 실루엣',
  },
  silhouette_general: {
    id: 'silhouette_general',
    name: '서경업',
    roleLabel: '반란군 수장 (실루엣 대체)',
    src: null,
    originalFile: '미등록(실루엣 대체)',
    isSilhouette: true,
    silhouetteLabel: '무장 실루엣',
  },
  silhouette_monk: {
    id: 'silhouette_monk',
    name: '불교 승려',
    roleLabel: '대운경 역경 승단 (실루엣 대체)',
    src: null,
    originalFile: '미등록(실루엣 대체)',
    isSilhouette: true,
    silhouetteLabel: '승려 실루엣',
  },
};

export const BACKGROUND_ASSETS: Record<BackgroundAssetId, BackgroundAssetMeta> = {
  gamyeopsa_chamber: {
    id: 'gamyeopsa_chamber',
    label: '감업사 · 청아한 소의 처소',
    src: '/assets/aistudio/____-____a71c6c68_f983b470.jpg',
    originalFile: '____-____a71c6c68_f983b470.jpg',
    fallbackGradient: 'linear-gradient(135deg, #1b2a24 0%, #0f1613 100%)',
  },
  soyi_warm_chamber: {
    id: 'soyi_warm_chamber',
    label: '소의궁 내실',
    src: '/assets/aistudio/_______7adc03d8_a008e2de.jpg',
    originalFile: '_______7adc03d8_a008e2de.jpg',
    fallbackGradient: 'linear-gradient(135deg, #2b1812 0%, #140b08 100%)',
  },
  wang_palace_crimson: {
    id: 'wang_palace_crimson',
    label: '중궁전 (왕황후 처소)',
    src: '/assets/aistudio/____fb058a63_4885afd9.jpg',
    originalFile: '____fb058a63_4885afd9.jpg',
    fallbackGradient: 'linear-gradient(135deg, #3a1216 0%, #160809 100%)',
  },
  taegeuk_hall_court: {
    id: 'taegeuk_hall_court',
    label: '조정 회의장 (태극전 어전)',
    src: '/assets/aistudio/___70499e57_2a2d8e91.jpg',
    originalFile: '___70499e57_2a2d8e91.jpg',
    fallbackGradient: 'linear-gradient(135deg, #2d1e10 0%, #110b06 100%)',
  },
  palace_throne_inner: {
    id: 'palace_throne_inner',
    label: '황궁 연회장 · 내전',
    src: '/assets/aistudio/___-______381dcd6d_a34e7d97.jpg',
    originalFile: '___-______381dcd6d_a34e7d97.jpg',
    fallbackGradient: 'linear-gradient(135deg, #35160e 0%, #140805 100%)',
  },
  palace_exterior_sunset: {
    id: 'palace_exterior_sunset',
    label: '당나라 황궁 외경 (태극궁)',
    src: '/assets/aistudio/____77e4756a_dffccdf1.jpg',
    originalFile: '____77e4756a_dffccdf1.jpg',
    fallbackGradient: 'linear-gradient(135deg, #432312 0%, #160d0a 100%)',
  },
  changan_panorama: {
    id: 'changan_panorama',
    label: '장안성 주작대로 전경',
    src: '/assets/aistudio/_____c8856d0b_d102d71c.jpg',
    originalFile: '_____c8856d0b_d102d71c.jpg',
    fallbackGradient: 'linear-gradient(135deg, #2b2720 0%, #13110e 100%)',
  },
  western_market_1: {
    id: 'western_market_1',
    label: '장안 서시(西市) 광장',
    src: '/assets/aistudio/____1__f28b4262_79fc8f32.jpg',
    originalFile: '____1__f28b4262_79fc8f32.jpg',
    fallbackGradient: 'linear-gradient(135deg, #382818 0%, #161009 100%)',
  },
  western_market_2: {
    id: 'western_market_2',
    label: '장안 서시 교역 거리',
    src: '/assets/aistudio/____2__937b27a5_64415a9b.jpg',
    originalFile: '____2__937b27a5_64415a9b.jpg',
    fallbackGradient: 'linear-gradient(135deg, #352415 0%, #140e08 100%)',
  },
  black_screen: {
    id: 'black_screen',
    label: '암전',
    src: null,
    originalFile: '검은 화면 연출',
    fallbackGradient: 'linear-gradient(180deg, #050404 0%, #0a0606 100%)',
  },
};

export const VIDEO_ASSETS: Record<VideoAssetId, VideoAssetMeta> = {
  huxuan_dance: {
    id: 'huxuan_dance',
    label: '호선무 연회 영상',
    src: '/assets/aistudio/_______b588fb25.mp4',
    originalFile: '_______b588fb25.mp4',
  },
  anding_scream: {
    id: 'anding_scream',
    label: '절규 (안정공주 사건)',
    src: '/assets/aistudio/___65900ec9.mp4',
    originalFile: '___65900ec9.mp4',
  },
  empress_coronation: {
    id: 'empress_coronation',
    label: '황후 등극 대례 영상',
    src: '/assets/aistudio/__________7ac2995a.mp4',
    originalFile: '__________7ac2995a.mp4',
  },
  butterfly_intro: {
    id: 'butterfly_intro',
    label: '감업사 나비 전환',
    src: '/assets/aistudio/______-_______41702865.mp4',
    originalFile: '______-_______41702865.mp4',
  },
  seal_crack: {
    id: 'seal_crack',
    label: '관롱집단 균열 인장',
    src: '/assets/aistudio/______-_______9c9a4a2c.mp4',
    originalFile: '______-_______9c9a4a2c.mp4',
  },
};

export const MISSING_OPTIONAL_CHARACTER_FILES = [
  '목내관 (실루엣 대체 사용 중)',
  '김춘추 (지정 남성 실루엣 모형 사용)',
  '왜국 사신 (지정 남성 실루엣 모형 사용)',
  '불교 승려 (실루엣 대체 사용 중)',
];
