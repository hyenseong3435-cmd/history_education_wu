import type { CoreStats, Relations } from '../types/game';

export const STAT_MIN = 0;
export const STAT_MAX = 100;

export function clampStat(value: number): number {
  return Math.min(STAT_MAX, Math.max(STAT_MIN, value));
}

export interface RelationMeta {
  key: keyof Relations;
  label: string;
  category: 'court' | 'international';
  min: number;
  max: number;
  note?: string;
}

export const RELATION_META: Record<keyof Relations, RelationMeta> = {
  gaozongLove: {
    key: 'gaozongLove',
    label: '총애',
    category: 'court',
    min: -20,
    max: 20,
    note: '2 이하 시 이치가 원조를 정적으로 인식',
  },
  wangSuspicion: {
    key: 'wangSuspicion',
    label: '왕황후 의심',
    category: 'court',
    min: 0,
    max: 20,
    note: '10 이상 초과 시 즉각 사망 엔딩',
  },
  empressTrust: {
    key: 'empressTrust',
    label: '황후 측근의 신뢰',
    category: 'court',
    min: -20,
    max: 30,
  },
  palaceAlert: {
    key: 'palaceAlert',
    label: '궁중 세력의 경계',
    category: 'court',
    min: 0,
    max: 30,
    note: '과다 시 공개적 정치 행동 제약',
  },
  court: {
    key: 'court',
    label: '황실 · 조정 관료 지지',
    category: 'court',
    min: -50,
    max: 50,
  },
  newOfficials: {
    key: 'newOfficials',
    label: '신흥 관료 집단',
    category: 'court',
    min: -50,
    max: 50,
  },
  stateControl: {
    key: 'stateControl',
    label: '국가 통제력',
    category: 'court',
    min: -30,
    max: 50,
  },
  buddhists: {
    key: 'buddhists',
    label: '불교계 관계',
    category: 'court',
    min: -100,
    max: 50,
    note: 'EP.05 종료 시 10 초과 필요',
  },
  samiReligions: {
    key: 'samiReligions',
    label: '삼이교와의 관계',
    category: 'court',
    min: -100,
    max: 30,
    note: '0 이하 시 종교계 반란',
  },
  merchants: {
    key: 'merchants',
    label: '소그드 상인 · 실크로드 교역',
    category: 'international',
    min: -30,
    max: 40,
  },
  foreignEnvoys: {
    key: 'foreignEnvoys',
    label: '외국 사절 · 유학생 교류',
    category: 'international',
    min: -30,
    max: 40,
  },
  culturalSponsorship: {
    key: 'culturalSponsorship',
    label: '국제 문화 · 교육 후원',
    category: 'international',
    min: -20,
    max: 40,
  },
  sillaHostility: {
    key: 'sillaHostility',
    label: '신라 반감 지수',
    category: 'international',
    min: -20,
    max: 40,
    note: '높을수록 나당 외교 긴장 심화',
  },
  japanHostility: {
    key: 'japanHostility',
    label: '왜(일본) 반감 지수',
    category: 'international',
    min: -20,
    max: 40,
    note: '높을수록 동아시아 해상 갈등 심화',
  },
};

export function clampRelation(key: keyof Relations, value: number): number {
  const meta = RELATION_META[key];
  return Math.min(meta.max, Math.max(meta.min, value));
}

export function clampAllStats(stats: CoreStats): CoreStats {
  return {
    ambition: clampStat(stats.ambition),
    reputation: clampStat(stats.reputation),
    determination: clampStat(stats.determination),
    endurance: clampStat(stats.endurance),
    strategy: clampStat(stats.strategy),
  };
}

export function clampAllRelations(relations: Relations): Relations {
  return {
    court: clampRelation('court', relations.court),
    merchants: clampRelation('merchants', relations.merchants),
    foreignEnvoys: clampRelation('foreignEnvoys', relations.foreignEnvoys),
    buddhists: clampRelation('buddhists', relations.buddhists),
    samiReligions: clampRelation('samiReligions', relations.samiReligions),
    stateControl: clampRelation('stateControl', relations.stateControl),
    gaozongLove: clampRelation('gaozongLove', relations.gaozongLove),
    newOfficials: clampRelation('newOfficials', relations.newOfficials),
    culturalSponsorship: clampRelation('culturalSponsorship', relations.culturalSponsorship),
    wangSuspicion: clampRelation('wangSuspicion', relations.wangSuspicion),
    empressTrust: clampRelation('empressTrust', relations.empressTrust),
    palaceAlert: clampRelation('palaceAlert', relations.palaceAlert),
    sillaHostility: clampRelation('sillaHostility', relations.sillaHostility),
    japanHostility: clampRelation('japanHostility', relations.japanHostility),
  };
}

export function computeInternationalSummary(relations: Relations): {
  compositeScore: number;
  statusLabel: string;
  toneClass: string;
} {
  const compositeScore =
    relations.merchants +
    relations.foreignEnvoys +
    relations.culturalSponsorship -
    relations.sillaHostility -
    relations.japanHostility;

  if (compositeScore >= 25) {
    return {
      compositeScore,
      statusLabel: '개방적 국제 제국 · 실크로드 호황',
      toneClass: 'text-emerald-300',
    };
  }
  if (compositeScore >= 5) {
    return {
      compositeScore,
      statusLabel: '우호적 균형 외교',
      toneClass: 'text-[#f0cf7b]',
    };
  }
  if (compositeScore >= -10) {
    return {
      compositeScore,
      statusLabel: '자국 중심 · 신중 교류',
      toneClass: 'text-amber-300',
    };
  }
  return {
    compositeScore,
    statusLabel: '대외 갈등 · 고립 위기',
    toneClass: 'text-rose-300',
  };
}
