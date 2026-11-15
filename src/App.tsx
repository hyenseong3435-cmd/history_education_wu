import { useCallback, useEffect, useState } from 'react';
import { BACKGROUND_ASSETS } from './data/assets';
import { ENDINGS, EPISODE_ORDER, EPISODES } from './data/story';
import { ChapterTransitionModal } from './components/ChapterTransitionModal';
import { DialogueBox } from './components/DialogueBox';
import { EndingScreen } from './components/EndingScreen';
import { FactionBattlePanel } from './components/FactionBattlePanel';
import { HistoryArchiveModal } from './components/HistoryArchiveModal';
import { HistoryLessonInline } from './components/HistoryLessonInline';
import { MediaGalleryModal } from './components/MediaGalleryModal';
import { StageDisplay } from './components/StageDisplay';
import { StatusDrawer } from './components/StatusDrawer';
import { VideoTheaterModal } from './components/VideoTheaterModal';
import type {
  ChoiceLogEntry,
  ChoiceOption,
  CoreStats,
  Episode,
  GameFlags,
  GameSnapshot,
  Relations,
} from './types/game';
import { BookOpen, Compass, Film, RotateCcw, Shield, SkipForward, Undo2 } from 'lucide-react';

const INITIAL_STATS: CoreStats = {
  ambition: 20,
  reputation: 20,
  determination: 20,
  endurance: 20,
  strategy: 20,
};

const INITIAL_RELATIONS: Relations = {
  court: 10,
  merchants: 0,
  foreignEnvoys: 0,
  buddhists: 10,
  samiReligions: 4,
  stateControl: 0,
  gaozongLove: 5,
  newOfficials: 0,
  culturalSponsorship: 0,
  wangSuspicion: 0,
  empressTrust: 10,
  palaceAlert: 0,
  sillaHostility: 0,
  japanHostility: 0,
};

const INITIAL_FLAGS: GameFlags = {
  merchantsBlocked: false,
  ep04WaRejected: false,
  supportedSilla: false,
  sillaFinancialOnly: false,
  andingBlamedAll: false,
  ep01Conditional: false,
  ep05CulturalSponsored: false,
  daeyunAccepted: false,
  seoRebellionCrushed: false,
};

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [episodeId, setEpisodeId] = useState<string>('prologue');
  const [stepId, setStepId] = useState<string>(EPISODES.prologue.entryStepId);

  const [stats, setStats] = useState<CoreStats>(INITIAL_STATS);
  const [relations, setRelations] = useState<Relations>(INITIAL_RELATIONS);
  const [flags, setFlags] = useState<GameFlags>(INITIAL_FLAGS);
  const [choiceLog, setChoiceLog] = useState<ChoiceLogEntry[]>([]);
  const [selectedChoiceIds, setSelectedChoiceIds] = useState<string[]>([]);
  const [historyStack, setHistoryStack] = useState<GameSnapshot[]>([]);

  const [endingId, setEndingId] = useState<string | null>(null);
  const [typewriterEnabled, setTypewriterEnabled] = useState(true);
  const [statusOpen, setStatusOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [archiveInitialLesson, setArchiveInitialLesson] = useState<string | undefined>(undefined);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);
  const [chapterTransition, setChapterTransition] = useState<{
    fromEpisode?: Episode;
    toEpisode: Episode;
  } | null>(null);
  const [videoTheaterOpen, setVideoTheaterOpen] = useState(false);

  const episode = EPISODES[episodeId] ?? EPISODES.prologue;
  const step = episode.steps[stepId] ?? episode.steps[episode.entryStepId];

  const isTheaterVideoStep =
    hasStarted &&
    !endingId &&
    step.type === 'video' &&
    (step.videoId === 'huxuan_dance' || step.videoId === 'empress_coronation');

  useEffect(() => {
    if (isTheaterVideoStep && !chapterTransition) {
      setVideoTheaterOpen(true);
    } else if (!isTheaterVideoStep) {
      setVideoTheaterOpen(false);
    }
  }, [isTheaterVideoStep, chapterTransition, step.id]);

  const showToast = useCallback((msg: string) => {
    setFeedbackToast(msg);
    window.setTimeout(() => {
      setFeedbackToast((prev) => (prev === msg ? null : prev));
    }, 3800);
  }, []);

  const applyEffects = useCallback(
    (
      effects?: {
        stats?: Partial<CoreStats>;
        relations?: Partial<Relations>;
        setFlags?: Partial<GameFlags>;
      },
      curStats = stats,
      curRelations = relations,
      curFlags = flags
    ) => {
      if (!effects) {
        return { nextStats: curStats, nextRelations: curRelations, nextFlags: curFlags };
      }
      const nextStats = { ...curStats };
      if (effects.stats) {
        for (const [k, delta] of Object.entries(effects.stats)) {
          const key = k as keyof CoreStats;
          nextStats[key] = Math.max(0, nextStats[key] + (delta ?? 0));
        }
      }
      const nextRelations = { ...curRelations };
      if (effects.relations) {
        for (const [k, delta] of Object.entries(effects.relations)) {
          const key = k as keyof Relations;
          nextRelations[key] = nextRelations[key] + (delta ?? 0);
        }
      }
      const nextFlags = { ...curFlags, ...(effects.setFlags ?? {}) };
      return { nextStats, nextRelations, nextFlags };
    },
    [stats, relations, flags]
  );

  const saveSnapshot = useCallback(
    (targetEpId = episodeId, targetStepId = stepId) => {
      setHistoryStack((prev) => [
        ...prev.slice(-24),
        {
          episodeId: targetEpId,
          stepId: targetStepId,
          stats: { ...stats },
          relations: { ...relations },
          flags: { ...flags },
          choiceLog: [...choiceLog],
        },
      ]);
    },
    [episodeId, stepId, stats, relations, flags, choiceLog]
  );

  const navigateTo = useCallback(
    (nextEpId: string, nextStId?: string, curRelations = relations, curStats = stats, curFlags = flags) => {
      const targetEp = EPISODES[nextEpId];
      if (!targetEp) return;
      const resolvedStepId = nextStId ?? targetEp.entryStepId;
      const targetStep = targetEp.steps[resolvedStepId];

      let updatedStats = curStats;
      let updatedRelations = curRelations;
      let updatedFlags = curFlags;

      if (targetStep?.onEnterEffects) {
        const res = applyEffects(
          targetStep.onEnterEffects,
          curStats,
          curRelations,
          curFlags
        );
        updatedStats = res.nextStats;
        updatedRelations = res.nextRelations;
        updatedFlags = res.nextFlags;
        setStats(updatedStats);
        setRelations(updatedRelations);
        setFlags(updatedFlags);
      }

      // Check Wang Huanghou suspicion threshold (> 10 or >= 10)
      if (updatedRelations.wangSuspicion >= 10) {
        setEndingId('ep01_wang_suspicion_death');
        return;
      }

      if (nextEpId !== episodeId) {
        setChapterTransition({
          fromEpisode: EPISODES[episodeId],
          toEpisode: targetEp,
        });
      }

      setEpisodeId(nextEpId);
      setStepId(resolvedStepId);
      setEndingId(null);
    },
    [applyEffects, episodeId, relations, stats, flags]
  );

  const computeFinalEnding = useCallback(
    (curStats: CoreStats, curRelations: Relations, _curFlags: GameFlags): string => {
      // 특별 엔딩: 실크로드 문화 대사 (정치적 야망보다 국제 교류·외교에 집중한 경우)
      if (curStats.ambition < 45 && curRelations.foreignEnvoys >= 20 && curRelations.merchants >= 15) {
        return 'final_special_diplomat';
      }
      // 엔딩 1: 천하의 주인, 성세천하를 이룩한 황제 — 무주 건국
      if (curStats.ambition >= 45 && curStats.reputation >= 52 && curStats.strategy >= 50) {
        return 'final_zhou_empress';
      }
      // 엔딩 2: 태평성세의 섭정 — 황태후 시대
      if (curStats.reputation >= 52 && curStats.endurance >= 28 && curStats.determination >= 45) {
        return 'final_regent_dowager';
      }
      // 엔딩 4: 역사의 갈림길 — 당 황실 유지
      return 'final_tang_preserved';
    },
    []
  );

  const handleAdvance = () => {
    if (step.isFinalCalculation) {
      setEndingId(computeFinalEnding(stats, relations, flags));
      return;
    }
    if (step.chapterEndCheck === 'ep05') {
      if (relations.buddhists <= 10) {
        setEndingId('ep05_buddhist_rebellion');
        return;
      }
      if (!flags.ep04WaRejected && relations.samiReligions <= 0) {
        setEndingId('ep05_sami_rebellion');
        return;
      }
      saveSnapshot(episodeId, stepId);
      navigateTo(episodeId, 'e5_history_lesson');
      return;
    }
    if (step.nextStepByFlag) {
      const targetStep = flags[step.nextStepByFlag.flag]
        ? step.nextStepByFlag.trueStepId
        : step.nextStepByFlag.falseStepId;
      navigateTo(episodeId, targetStep);
      return;
    }
    if (step.nextStepId) {
      navigateTo(episodeId, step.nextStepId);
      return;
    }
    if (step.nextEpisodeId) {
      saveSnapshot(episodeId, stepId);
      navigateTo(step.nextEpisodeId);
    }
  };

  const handleSelectChoice = (choice: ChoiceOption) => {
    saveSnapshot(episodeId, stepId);
    setSelectedChoiceIds((prev) => (prev.includes(choice.id) ? prev : [...prev, choice.id]));

    const { nextStats, nextRelations, nextFlags } = applyEffects(choice.effects);
    setStats(nextStats);
    setRelations(nextRelations);
    setFlags(nextFlags);

    setChoiceLog((prev) => [
      ...prev,
      {
        episodeCode: episode.code,
        episodeTitle: episode.title,
        promptSummary: step.speaker || episode.title,
        chosenLabel: choice.label,
        chosenText: choice.text,
      },
    ]);

    if (choice.feedbackNote) {
      showToast(choice.feedbackNote);
    }

    if (choice.conditionalBranch) {
      const { relation, minVal, successStepId, failEndingId } = choice.conditionalBranch;
      if (nextRelations[relation] >= minVal) {
        navigateTo(episodeId, successStepId, nextRelations, nextStats, nextFlags);
      } else {
        setEndingId(failEndingId);
      }
      return;
    }

    if (choice.triggerEndingId) {
      setEndingId(choice.triggerEndingId);
      return;
    }

    if (nextRelations.wangSuspicion >= 10) {
      setEndingId('ep01_wang_suspicion_death');
      return;
    }

    if (choice.nextStepId) {
      navigateTo(episodeId, choice.nextStepId, nextRelations, nextStats, nextFlags);
    } else if (choice.nextEpisodeId) {
      navigateTo(choice.nextEpisodeId, undefined, nextRelations, nextStats, nextFlags);
    }
  };

  const handleFactionBattleComplete = (
    success: boolean,
    finalNoble: number,
    finalNewOfficials: number
  ) => {
    saveSnapshot(episodeId, stepId);
    if (success && step.factionSuccessStepId) {
      showToast(`문벌 세력 ${finalNoble} · 신흥 관료 ${finalNewOfficials} — 관롱집단 와해 성공!`);
      navigateTo(episodeId, step.factionSuccessStepId);
    } else if (step.factionFailEndingId) {
      setEndingId(step.factionFailEndingId);
    }
  };

  const handleUndo = () => {
    if (historyStack.length === 0) return;
    const prev = historyStack[historyStack.length - 1];
    setHistoryStack((s) => s.slice(0, -1));
    setEpisodeId(prev.episodeId);
    setStepId(prev.stepId);
    setStats(prev.stats);
    setRelations(prev.relations);
    setFlags(prev.flags);
    setChoiceLog(prev.choiceLog);
    setEndingId(null);
    setChapterTransition(null);
    setFeedbackToast('이전 선택 시점으로 되돌아갔습니다.');
  };

  const handleRestart = () => {
    setStats(INITIAL_STATS);
    setRelations(INITIAL_RELATIONS);
    setFlags(INITIAL_FLAGS);
    setChoiceLog([]);
    setSelectedChoiceIds([]);
    setHistoryStack([]);
    setEndingId(null);
    setEpisodeId('prologue');
    setStepId(EPISODES.prologue.entryStepId);
    setHasStarted(true);
    setChapterTransition({ toEpisode: EPISODES.prologue });
    showToast('새 게임을 시작했습니다.');
  };

  const handleJumpEpisode = (targetEpId: string, targetStepId?: string) => {
    const targetEp = EPISODES[targetEpId];
    if (!targetEp) return;
    const prevEp = hasStarted ? EPISODES[episodeId] : undefined;
    saveSnapshot(episodeId, stepId);
    setHasStarted(true);
    setEndingId(null);
    setEpisodeId(targetEpId);
    setStepId(targetStepId && targetEp.steps[targetStepId] ? targetStepId : targetEp.entryStepId);
    if (!hasStarted || targetEpId !== episodeId) {
      setChapterTransition({ fromEpisode: prevEp, toEpisode: targetEp });
    }
    showToast(`${targetEp.code} · ${targetEp.title}(으)로 이동했습니다.`);
  };

  const handleSkipPrologue = () => {
    const prevEp = hasStarted ? EPISODES[episodeId] : undefined;
    if (hasStarted && episodeId === 'prologue') {
      saveSnapshot(episodeId, stepId);
      const res = applyEffects({ stats: { ambition: 2 } });
      setStats(res.nextStats);
      setRelations(res.nextRelations);
      setFlags(res.nextFlags);
    } else {
      const res = applyEffects(
        { stats: { ambition: 2 } },
        INITIAL_STATS,
        INITIAL_RELATIONS,
        INITIAL_FLAGS
      );
      setStats(res.nextStats);
      setRelations(res.nextRelations);
      setFlags(res.nextFlags);
      setChoiceLog([]);
      setHistoryStack([]);
    }
    setHasStarted(true);
    setEndingId(null);
    setEpisodeId('ep01');
    setStepId(EPISODES.ep01.entryStepId);
    setChapterTransition({ fromEpisode: prevEp, toEpisode: EPISODES.ep01 });
    showToast('프롤로그를 건너뛰고 EP.01부터 시작합니다. (야망 +2)');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0d0907] text-[#f5efe6]">
      {/* Top Responsive Bar */}
      <header className="border-b border-[#c9a24d]/25 bg-[#140d0a]/95 px-3 py-2.5 sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setHasStarted(false)}
              className="truncate text-left font-display text-sm font-bold tracking-wide text-[#f7e7b4] transition hover:text-white sm:text-lg"
            >
              당신만의 성세천하를 만들어보자
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#c9a24d]/70 bg-[#5e1310] px-2.5 py-1.5 text-[11px] font-semibold text-[#f9ebd2] transition hover:bg-[#7b1c17] sm:hidden"
            >
              <RotateCcw className="h-3 w-3" />
              <span>새 게임</span>
            </button>
          </div>

          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setStatusOpen(true)}
              className="flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#c9a24d]/25 bg-[#1d120e] px-2.5 py-1 text-[11px] font-medium text-[#e6d5b8] transition hover:border-[#c9a24d]/60 hover:text-[#f7e7b4] sm:border-0 sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
            >
              <Shield className="h-3.5 w-3.5 text-[#c9a24d]" />
              <span>능력치 · 세력</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setArchiveInitialLesson(undefined);
                setArchiveOpen(true);
              }}
              className="flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#c9a24d]/25 bg-[#1d120e] px-2.5 py-1 text-[11px] font-medium text-[#e6d5b8] transition hover:border-[#c9a24d]/60 hover:text-[#f7e7b4] sm:border-0 sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#c9a24d]" />
              <span>사료 노트</span>
            </button>
            <button
              type="button"
              onClick={() => setMediaOpen(true)}
              className="flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#c9a24d]/25 bg-[#1d120e] px-2.5 py-1 text-[11px] font-medium text-[#e6d5b8] transition hover:border-[#c9a24d]/60 hover:text-[#f7e7b4] sm:border-0 sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
            >
              <Film className="h-3.5 w-3.5 text-[#c9a24d]" />
              <span>이미지 · 영상</span>
            </button>
            {historyStack.length > 0 && (
              <button
                type="button"
                onClick={handleUndo}
                className="flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#c9a24d]/25 bg-[#1d120e] px-2.5 py-1 text-[11px] font-medium text-[#e6d5b8] transition hover:border-[#c9a24d]/60 hover:text-[#f7e7b4] sm:border-0 sm:bg-transparent sm:px-2.5 sm:py-1.5 sm:text-sm"
              >
                <Undo2 className="h-3.5 w-3.5 text-[#c9a24d]" />
                <span>이전 장면</span>
              </button>
            )}
          </nav>

          <button
            type="button"
            onClick={handleRestart}
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#c9a24d]/70 bg-[#5e1310] px-3.5 py-1.5 text-xs font-semibold text-[#f9ebd2] transition hover:bg-[#7b1c17] sm:flex"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>새 게임</span>
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-2.5 py-2.5 sm:px-6 sm:py-5">
        {/* Feedback Toast */}
        {feedbackToast && (
          <div className="mb-3 rounded-lg border border-[#c9a24d]/60 bg-[#261711] px-4 py-2 text-center text-xs font-medium text-[#f7e7b4] shadow-md sm:text-sm">
            {feedbackToast}
          </div>
        )}

        {/* Title Screen (Responsive Mobile Vertical / Desktop 16:9) */}
        {!hasStarted ? (
          <div className="relative flex min-h-[68dvh] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#c9a24d]/45 bg-[#140d0a] px-4 py-8 text-center shadow-2xl sm:aspect-video sm:min-h-0 sm:px-6 sm:py-10">
            {BACKGROUND_ASSETS.palace_exterior_sunset.src && (
              <img
                src={BACKGROUND_ASSETS.palace_exterior_sunset.src}
                alt="당나라 황궁 외경"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-[#140d0a]/75 to-[#0d0907]" />

            <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
              <p className="text-[11px] font-medium tracking-wider text-[#e0b85c] sm:text-xs sm:tracking-widest">
                당 고종 시기부터 무주 건국까지 · 역사교육용 선택지형 인터렉티브 게임
              </p>
              <h1 className="mt-2 font-display text-2xl font-black tracking-tight text-[#f9ebd2] sm:text-5xl">
                당신만의 성세천하를 만들어보자
              </h1>
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#dfd0ba] sm:mt-4 sm:text-base">
                653년 감업사에서 황궁으로 돌아온 가상의 인물 ‘무원조’가 되어, 궁중의 권력 투쟁에서
                승리해, 끝까지 나아가 나만의 역사를 써내려가세요.
              </p>

              <div className="mt-6 grid w-full max-w-md grid-cols-1 gap-2.5 sm:mt-8 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setHasStarted(true);
                    if (episodeId === 'prologue' && stepId === EPISODES.prologue.entryStepId) {
                      setChapterTransition({ toEpisode: EPISODES.prologue });
                    }
                  }}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-6 py-3 text-sm font-bold text-[#f9ebd2] shadow-lg transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto sm:px-7 sm:text-base"
                >
                  <span>이야기 시작하기 (프롤로그)</span>
                </button>
                <button
                  type="button"
                  onClick={handleSkipPrologue}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#c9a24d]/75 bg-[#2a1410]/85 px-5 py-3 text-sm font-semibold text-[#f7e7b4] transition hover:border-[#f0cf7b] hover:bg-[#4b1713] sm:w-auto"
                >
                  <SkipForward className="h-4 w-4" />
                  <span>프롤로그 스킵 (EP.01 시작)</span>
                </button>
                <div className="grid grid-cols-2 gap-2.5 sm:contents">
                  <button
                    type="button"
                    onClick={() => setArchiveOpen(true)}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#c9a24d]/55 bg-black/50 px-3 py-2.5 text-xs font-medium text-[#f0cf7b] transition hover:bg-[#2a1812] sm:min-h-[46px] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" />
                    <span>사료 노트</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaOpen(true)}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#c9a24d]/55 bg-black/50 px-3 py-2.5 text-xs font-medium text-[#f0cf7b] transition hover:bg-[#2a1812] sm:min-h-[46px] sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    <Film className="h-4 w-4 shrink-0" />
                    <span>이미지 · 영상</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : endingId && ENDINGS[endingId] ? (
          <EndingScreen
            ending={ENDINGS[endingId]}
            stats={stats}
            relations={relations}
            choiceLog={choiceLog}
            canUndo={historyStack.length > 0}
            onUndoLastChoice={handleUndo}
            onRestartGame={handleRestart}
            onOpenArchive={() => setArchiveOpen(true)}
            onRevisitEp06Love={() => {
              setRelations((prev) => ({ ...prev, gaozongLove: INITIAL_RELATIONS.gaozongLove }));
              handleJumpEpisode('ep06', 'e6_4');
            }}
          />
        ) : (
          /* Active Game View */
          <div className="flex flex-col overflow-hidden rounded-xl border border-[#c9a24d]/40 bg-[#140d0a] shadow-2xl">
            {/* Compact Episode Bar ABOVE stage (mobile-friendly 2-row summary & 5-col stats) */}
            <div className="flex flex-col gap-2 border-b border-[#c9a24d]/25 bg-[#1a100c] px-3 py-2 text-xs sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
              <div className="flex items-center justify-between gap-2 text-[#e6d5b8]">
                <div className="flex min-w-0 items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
                  <span className="shrink-0 font-bold text-[#f7e7b4]">{episode.code}</span>
                  <span>·</span>
                  <span className="truncate font-medium">{episode.title}</span>
                  <span className="hidden text-[#a8947a] md:inline">({episode.era})</span>
                </div>
                <span className="shrink-0 rounded border border-[#c9a24d]/30 bg-black/35 px-2 py-0.5 text-[10px] font-semibold text-[#f0cf7b] sm:hidden">
                  {episode.phase}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1 font-mono text-[10px] tabular-nums text-[#dfd0ba] sm:flex sm:flex-wrap sm:items-center sm:gap-3 sm:text-[11px]">
                <span className="hidden sm:inline">신분: {episode.phase}</span>
                <span className="hidden sm:inline">·</span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 text-center sm:bg-transparent sm:p-0">
                  야망 {stats.ambition}
                </span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 text-center sm:bg-transparent sm:p-0">
                  명성 {stats.reputation}
                </span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 text-center sm:bg-transparent sm:p-0">
                  결단 {stats.determination}
                </span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 text-center sm:bg-transparent sm:p-0">
                  인내 {stats.endurance}
                </span>
                <span className="rounded bg-black/30 px-1.5 py-0.5 text-center sm:bg-transparent sm:p-0">
                  책략 {stats.strategy}
                </span>
                {episodeId === 'prologue' && (
                  <button
                    type="button"
                    onClick={handleSkipPrologue}
                    className="col-span-5 mt-1 flex items-center justify-center gap-1 rounded border border-[#c9a24d]/60 bg-[#5e1310] px-2.5 py-1 font-sans text-[11px] font-semibold text-[#f9ebd2] transition hover:bg-[#7b1c17] sm:col-span-1 sm:ml-1 sm:mt-0 sm:py-0.5"
                  >
                    <SkipForward className="h-3 w-3" />
                    <span>프롤로그 스킵</span>
                  </button>
                )}
              </div>
            </div>

            {/* Drama Stage (on xl+ docks interactive panel inside bottom of 16:9 frame; on mobile & tablet stacks cleanly below stage) */}
            <StageDisplay
              step={step}
              phase={episode.phase}
              suppressVideoPlayback={videoTheaterOpen || Boolean(chapterTransition)}
              onOpenVideoTheater={
                step.type === 'video' ? () => setVideoTheaterOpen(true) : undefined
              }
            >
              <div
                className={
                  step.type === 'history_lesson'
                    ? 'hidden xl:absolute xl:inset-x-0 xl:bottom-0 xl:z-30 xl:flex xl:h-[78%] xl:flex-col'
                    : 'hidden xl:absolute xl:inset-x-0 xl:bottom-0 xl:z-30 xl:block xl:max-h-[85%] xl:overflow-y-auto'
                }
              >
                {step.type === 'faction_battle' && step.factionRounds ? (
                  <FactionBattlePanel
                    rounds={step.factionRounds}
                    onComplete={handleFactionBattleComplete}
                  />
                ) : step.type === 'history_lesson' && step.lessonId ? (
                  <HistoryLessonInline
                    lessonId={step.lessonId}
                    isFinalCalculation={step.isFinalCalculation}
                    onContinue={handleAdvance}
                    onOpenFullArchive={(id) => {
                      setArchiveInitialLesson(id);
                      setArchiveOpen(true);
                    }}
                  />
                ) : (
                  <DialogueBox
                    step={step}
                    stats={stats}
                    relations={relations}
                    flags={flags}
                    selectedChoiceIds={selectedChoiceIds}
                    typewriterEnabled={typewriterEnabled}
                    onToggleTypewriter={() => setTypewriterEnabled((t) => !t)}
                    onAdvance={handleAdvance}
                    onSelectChoice={handleSelectChoice}
                    onJumpToEpisode={handleJumpEpisode}
                    onSkipPrologue={episodeId === 'prologue' ? handleSkipPrologue : undefined}
                  />
                )}
              </div>
            </StageDisplay>

            {/* Mobile & Tablet Lower Panel (< xl) */}
            <div className="xl:hidden">
              {step.type === 'faction_battle' && step.factionRounds ? (
                <FactionBattlePanel
                  rounds={step.factionRounds}
                  onComplete={handleFactionBattleComplete}
                />
              ) : step.type === 'history_lesson' && step.lessonId ? (
                <HistoryLessonInline
                  lessonId={step.lessonId}
                  isFinalCalculation={step.isFinalCalculation}
                  onContinue={handleAdvance}
                  onOpenFullArchive={(id) => {
                    setArchiveInitialLesson(id);
                    setArchiveOpen(true);
                  }}
                />
              ) : (
                <DialogueBox
                  step={step}
                  stats={stats}
                  relations={relations}
                  flags={flags}
                  selectedChoiceIds={selectedChoiceIds}
                  typewriterEnabled={typewriterEnabled}
                  onToggleTypewriter={() => setTypewriterEnabled((t) => !t)}
                  onAdvance={handleAdvance}
                  onSelectChoice={handleSelectChoice}
                  onJumpToEpisode={handleJumpEpisode}
                  onSkipPrologue={episodeId === 'prologue' ? handleSkipPrologue : undefined}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Bottom Episode Selector Bar & Required Non-Profit Educational Disclaimer */}
      <footer className="border-t border-[#c9a24d]/25 bg-[#120b08] px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-3">
          {/* Episode Selector */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-semibold text-[#e0b85c]">에피소드 바로 이동</span>
            <div className="flex flex-wrap gap-1.5">
              {EPISODE_ORDER.map((epKey) => {
                const ep = EPISODES[epKey];
                const isCurrent = hasStarted && !endingId && episodeId === epKey;
                return (
                  <button
                    key={epKey}
                    type="button"
                    onClick={() => handleJumpEpisode(epKey)}
                    className={`rounded border px-2.5 py-1 text-xs font-medium transition ${
                      isCurrent
                        ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                        : 'border-[#c9a24d]/25 bg-[#1d130f] text-[#cbb99f] hover:border-[#c9a24d]/70 hover:text-white'
                    }`}
                  >
                    {ep.code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Required Non-Profit Educational Disclaimer */}
          <p className="border-t border-white/10 pt-2.5 text-center text-[11px] leading-relaxed text-[#a8947a]">
            비영리 목적으로 제작된 역사 수업용 수업 교구입니다. 실제 성세천하:여제의 탄생을 모티브로,
            인물, 특정 영상이 이용되었으니 무단으로 영리를 취하지 않길 바랍니다.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <StatusDrawer
        isOpen={statusOpen}
        onClose={() => setStatusOpen(false)}
        stats={stats}
        relations={relations}
        flags={flags}
        currentPhase={episode.phase}
      />
      <HistoryArchiveModal
        isOpen={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        initialLessonId={archiveInitialLesson}
      />
      <MediaGalleryModal isOpen={mediaOpen} onClose={() => setMediaOpen(false)} />
      <ChapterTransitionModal
        transition={chapterTransition}
        onClose={() => setChapterTransition(null)}
      />
      <VideoTheaterModal
        isOpen={videoTheaterOpen}
        step={step}
        onClose={() => setVideoTheaterOpen(false)}
        onNext={() => {
          setVideoTheaterOpen(false);
          handleAdvance();
        }}
      />
    </div>
  );
}
