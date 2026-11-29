import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BACKGROUND_ASSETS, CHARACTER_ASSETS, VIDEO_ASSETS } from '../data/assets';
import type { CharacterAssetId, EraPhase, StoryStep } from '../types/game';
import { Image as ImageIcon, Maximize2, Pause, Play, RotateCcw, ScrollText, Volume2, VolumeX } from 'lucide-react';
import { TransparentPortrait } from './TransparentPortrait';

const EMPRESS_OUTFIT_POOL: CharacterAssetId[] = ['wu_empress', 'wu_reading', 'wu_soyi_beige'];

interface StageDisplayProps {
  step: StoryStep;
  phase?: EraPhase;
  suppressVideoPlayback?: boolean;
  onOpenVideoTheater?: () => void;
  onOpenArtifactModal?: () => void;
  onVideoEnded?: () => void;
  children?: React.ReactNode;
}

function SilhouetteFigure({ label }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-end bg-gradient-to-b from-[#231915] via-[#1a120e] to-[#120c09] px-3 pt-4">
      <svg
        viewBox="0 0 160 220"
        className="h-[85%] w-auto text-[#0b0705] drop-shadow-[0_0_12px_rgba(201,162,77,0.22)]"
        aria-label={label || '인물 실루엣'}
      >
        {/* Tang Official / Envoy Hat */}
        <path
          d="M66 28 C66 18, 94 18, 94 28 L96 42 L64 42 Z"
          fill="currentColor"
          stroke="#c9a24d"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M58 42 C58 32, 102 32, 102 42 L102 52 L58 52 Z"
          fill="currentColor"
          stroke="#c9a24d"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        {/* Hat ribbons */}
        <path d="M58 46 Q42 54 36 74" fill="none" stroke="#c9a24d" strokeOpacity="0.35" strokeWidth="2.5" />
        <path d="M102 46 Q118 54 124 74" fill="none" stroke="#c9a24d" strokeOpacity="0.35" strokeWidth="2.5" />
        {/* Head & Neck */}
        <ellipse cx="80" cy="68" rx="18" ry="21" fill="currentColor" stroke="#c9a24d" strokeOpacity="0.35" strokeWidth="1.2" />
        <rect x="72" y="86" width="16" height="14" fill="currentColor" />
        {/* Tang Robe & Folded Sleeves */}
        <path
          d="M34 114 C46 98, 66 96, 80 96 C94 96, 114 98, 126 114 L142 220 L18 220 Z"
          fill="currentColor"
          stroke="#c9a24d"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        {/* Collar */}
        <path d="M64 98 L80 120 L96 98" fill="none" stroke="#c9a24d" strokeOpacity="0.55" strokeWidth="1.8" />
        {/* Folded hands sleeve line */}
        <path d="M46 158 Q80 172 114 158" fill="none" stroke="#c9a24d" strokeOpacity="0.35" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export const StageDisplay: React.FC<StageDisplayProps> = ({
  step,
  phase,
  suppressVideoPlayback,
  onOpenVideoTheater,
  onOpenArtifactModal,
  onVideoEnded,
  children,
}) => {
  const bg = BACKGROUND_ASSETS[step.background] ?? BACKGROUND_ASSETS.black_screen;
  const video = step.videoId ? VIDEO_ASSETS[step.videoId] : null;
  const [imgError, setImgError] = useState<Record<string, boolean>>({});
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [needsUserPlay, setNeedsUserPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoKey, setVideoKey] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (step.type !== 'video' || !video || suppressVideoPlayback) return;
    const el = videoRef.current;
    if (!el) return;

    setVideoError(false);
    setNeedsUserPlay(false);
    el.muted = isMuted;

    const tryPlay = async () => {
      try {
        await el.play();
        setIsPlaying(true);
      } catch {
        // Browser blocked unmuted autoplay: retry muted automatically
        try {
          el.muted = true;
          setIsMuted(true);
          await el.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
          setNeedsUserPlay(true);
        }
      }
    };

    void tryPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step.type, video?.id, videoKey, suppressVideoPlayback]);

  const handleTogglePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      try {
        await el.play();
        setIsPlaying(true);
        setNeedsUserPlay(false);
      } catch {
        setNeedsUserPlay(true);
      }
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const el = videoRef.current;
    const next = !isMuted;
    setIsMuted(next);
    if (el) {
      el.muted = next;
    }
  };

  const characters = step.characters ?? [];
  const isTwoOrMore = characters.length >= 2;

  const randomEmpressOutfit = useMemo(() => {
    if (phase !== '황후편') return 'wu_empress';
    return EMPRESS_OUTFIT_POOL[Math.floor(Math.random() * EMPRESS_OUTFIT_POOL.length)];
  }, [step.id, phase]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-t-xl border border-[#c9a24d]/30 bg-[#0d0907] shadow-2xl xl:aspect-video xl:min-h-0 xl:max-h-none xl:rounded-b-xl ${
        step.type === 'video'
          ? 'aspect-video min-h-[200px]'
          : step.type === 'document'
          ? 'aspect-[4/3] min-h-[265px] max-h-[50dvh] md:aspect-video md:max-h-[48dvh]'
          : 'aspect-[16/10] min-h-[210px] max-h-[38dvh] sm:aspect-[4/3] sm:min-h-[250px] sm:max-h-[44dvh] md:aspect-video md:max-h-[48dvh]'
      }`}
      style={{
        background: bg.fallbackGradient,
      }}
    >
      {/* Background Layer */}
      {bg.src && !imgError[bg.id] && (
        <img
          key={bg.id}
          src={bg.src}
          alt={bg.label}
          referrerPolicy="no-referrer"
          onError={() => setImgError((prev) => ({ ...prev, [bg.id]: true }))}
          className="animate-stage-enter absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
        />
      )}

      {/* Atmospheric Vignette Scrim (keeps top-left clean per requirement) */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          step.background === 'black_screen'
            ? 'bg-black/95'
            : 'bg-gradient-to-t from-[#0d0907]/95 via-[#0d0907]/25 to-[#0d0907]/35'
        }`}
      />

      {/* Video Layer (when step.type === 'video') */}
      {step.type === 'video' && video && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/95 xl:pb-[23%]">
          {suppressVideoPlayback ? (
            <div className="flex flex-col items-center justify-center px-4 text-center">
              <p className="mb-3 text-sm text-[#e6d5b8]">
                별도 감상 창에서 영상이 재생 중입니다.
              </p>
              {onOpenVideoTheater && (
                <button
                  type="button"
                  onClick={onOpenVideoTheater}
                  className="flex items-center gap-2 rounded-lg border border-[#f0cf7b] bg-[#6e1410] px-5 py-2.5 text-sm font-bold text-[#f9ebd2] shadow-lg transition hover:bg-[#8c1d18]"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>별도 영상 창 열기</span>
                </button>
              )}
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                key={`${video.id}-${videoKey}`}
                src={video.src}
                autoPlay
                playsInline
                preload="auto"
                muted={isMuted}
                controls={false}
                onClick={handleTogglePlay}
                onPlay={() => {
                  setIsPlaying(true);
                  setNeedsUserPlay(false);
                }}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoError(true)}
                onEnded={onVideoEnded}
                className="h-full w-full cursor-pointer object-contain"
              />

              {(needsUserPlay || videoError) && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/70 px-4 text-center">
                  {videoError ? (
                    <p className="mb-3 text-sm text-rose-200">
                      영상을 불러오는 데 문제가 발생했습니다. 다시 재생을 눌러주세요.
                    </p>
                  ) : (
                    <p className="mb-3 text-sm text-[#f7e7b4]">
                      브라우저 자동 재생 제한으로 일시 정지되었습니다. 아래 버튼을 눌러 재생하세요.
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (videoError) {
                        setVideoKey((k) => k + 1);
                      } else {
                        void handleTogglePlay();
                      }
                    }}
                    className="flex items-center gap-2 rounded-lg border border-[#f0cf7b] bg-[#6e1410] px-5 py-2.5 text-sm font-bold text-[#f9ebd2] shadow-lg transition hover:bg-[#8c1d18]"
                  >
                    <Play className="h-4 w-4" />
                    <span>영상 재생하기</span>
                  </button>
                </div>
              )}

              {/* Top-right video controls so top-left remains clear */}
              <div className="absolute right-2 top-2 z-20 flex flex-wrap items-center justify-end gap-1.5 sm:right-4 sm:top-4 sm:gap-2">
                {onOpenVideoTheater && (
                  <button
                    type="button"
                    onClick={onOpenVideoTheater}
                    className="flex h-8 items-center gap-1 rounded border border-[#f0cf7b]/70 bg-[#5e1310]/90 px-2.5 text-[11px] font-semibold text-[#f9ebd2] transition hover:bg-[#7b1c17] sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="sm:hidden">크게 보기</span>
                    <span className="hidden sm:inline">별도 창으로 보기</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? '일시정지' : '재생'}
                  className="flex h-8 items-center gap-1.5 rounded border border-[#c9a24d]/40 bg-black/75 px-2 text-xs text-[#f5efe6] transition hover:bg-[#3a1612] sm:h-9 sm:px-3"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{isPlaying ? '일시정지' : '재생'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? '소리 켜기' : '소리 끄기'}
                  className="flex h-8 items-center gap-1.5 rounded border border-[#c9a24d]/40 bg-black/75 px-2 text-xs text-[#f5efe6] transition hover:bg-[#3a1612] sm:h-9 sm:px-3"
                  title={isMuted ? '소리 켜기' : '음소거'}
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  <span className="hidden sm:inline">{isMuted ? '소리 켜기' : '소리 끄기'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVideoKey((k) => k + 1)}
                  aria-label="다시 재생"
                  className="flex h-8 items-center gap-1.5 rounded border border-[#c9a24d]/40 bg-black/75 px-2 text-xs text-[#f5efe6] transition hover:bg-[#3a1612] sm:h-9 sm:px-3"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">다시 재생</span>
                </button>
              </div>
              {step.videoCaption && (
                <div className="pointer-events-none absolute bottom-2 left-2 right-2 truncate rounded border border-[#c9a24d]/40 bg-black/70 px-3 py-1 text-center text-[11px] tracking-wide text-[#f7e7b4] sm:bottom-auto sm:left-1/2 sm:right-auto sm:top-4 sm:-translate-x-1/2 sm:px-4 sm:text-xs">
                  <Play className="mr-1.5 inline h-3 w-3" />
                  {step.videoCaption}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Character Portraits Layer (Background-free transparent character sprites) */}
      {step.type !== 'video' && step.type !== 'black_sequence' && characters.length > 0 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[4%] top-[4%] z-10 flex items-end justify-center px-3 sm:px-10 xl:bottom-[23%]">
          <div
            className={`flex h-full w-full max-w-4xl items-end ${
              isTwoOrMore ? 'justify-between gap-2 sm:gap-10' : 'justify-center'
            }`}
          >
            {characters.map((char, idx) => {
              const resolvedAssetId =
                phase === '황후편' && char.assetId === 'wu_empress'
                  ? randomEmpressOutfit
                  : char.assetId;
              const meta = CHARACTER_ASSETS[resolvedAssetId];
              const isActive = char.isSpeaking ?? characters.length === 1;
              const alignClass =
                char.position === 'left'
                  ? 'mr-auto'
                  : char.position === 'right'
                  ? 'ml-auto'
                  : 'mx-auto';

              return (
                <div
                  key={`${char.assetId}-${idx}`}
                  className={`animate-stage-enter relative flex h-[92%] max-h-[430px] w-[46%] max-w-[260px] flex-col items-center justify-end transition-all duration-200 md:w-[40%] md:max-w-[300px] ${alignClass} ${
                    isActive
                      ? 'z-20 scale-[1.03] opacity-100 drop-shadow-[0_14px_26px_rgba(0,0,0,0.75)]'
                      : 'z-10 scale-95 opacity-80 brightness-75 drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]'
                  }`}
                >
                  {meta?.src && !imgError[meta.id] ? (
                    <TransparentPortrait
                      src={meta.src}
                      alt={char.name}
                      onError={() => setImgError((prev) => ({ ...prev, [meta.id]: true }))}
                      className="h-full w-auto max-w-full object-contain object-bottom"
                    />
                  ) : (
                    <div className="h-[85%] w-[84%] max-w-[155px] overflow-hidden rounded-t-full border border-[#c9a24d]/30 bg-[#17100c]/85">
                      <SilhouetteFigure label={meta?.silhouetteLabel || char.name} />
                    </div>
                  )}

                  {/* Subtle floating character nameplate below sprite */}
                  <div className="mt-1 max-w-full rounded bg-black/65 px-2 py-0.5 text-center backdrop-blur-sm sm:px-2.5">
                    <span className="block truncate text-[10.5px] font-semibold tracking-wide text-[#f7e7b4] sm:text-xs">
                      {char.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Document / Imperial Edict Modal Overlay on Stage */}
      {step.type === 'document' && step.documentBody && (
        <div className="pointer-events-auto absolute inset-x-0 inset-y-2 z-20 flex items-start justify-center overflow-y-auto px-3 xl:pointer-events-none xl:inset-y-auto xl:top-4 xl:overflow-visible xl:px-4">
          <div className="w-full max-w-2xl rounded-lg border border-[#c9a24d]/70 bg-[#f6ecd6]/95 p-3.5 text-[#231710] shadow-[0_18px_45px_rgba(0,0,0,0.75)] sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-1 border-b border-[#8c1d18]/25 pb-1.5">
              <div className="flex items-center gap-2">
                <ScrollText className="h-4 w-4 shrink-0 text-[#8c1d18]" />
                <span className="font-display text-xs font-bold text-[#6e1410] sm:text-base">
                  {step.documentTitle}
                </span>
              </div>
              {step.documentSource && (
                <span className="text-[10px] font-medium text-[#6b5340] sm:text-[11px]">
                  {step.documentSource}
                </span>
              )}
            </div>
            <p className="whitespace-pre-line font-display text-xs leading-relaxed text-[#1d140e] sm:text-sm">
              {step.documentBody}
            </p>
            {step.documentHighlight && (
              <div className="mt-2 rounded border border-[#8c1d18]/45 bg-[#8c1d18]/10 px-3 py-1.5 font-display text-xs font-bold leading-relaxed text-[#7b1510] sm:mt-2.5 sm:py-2 sm:text-base">
                <p className="whitespace-pre-line">{step.documentHighlight}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Artifact Showcase Overlay (Chang'an Exploration: Huxuan Dance / Silk Road Treasures) */}
      {step.artifactShowcase === 'huxuan' && (
        <div className="pointer-events-auto absolute right-2 top-2 z-20 w-32 overflow-hidden rounded-lg border border-[#c9a24d]/70 bg-[#140d0a]/92 shadow-[0_14px_34px_rgba(0,0,0,0.8)] sm:right-5 sm:top-4 sm:w-64">
          <div className="border-b border-[#c9a24d]/30 bg-[#4e100d]/90 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#f7e7b4] sm:px-2.5 sm:py-1 sm:text-xs">
            호선무(胡旋舞)
          </div>
          <div className="aspect-video w-full bg-black">
            <video
              src={VIDEO_ASSETS.huxuan_dance.src}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hidden px-2.5 py-1.5 text-[11px] leading-snug text-[#dfd0ba] sm:block">
            둥근 카펫 위에서 현란하게 회전하는 서역 소그드계 무희의 춤
          </div>
        </div>
      )}

      {step.artifactShowcase === 'silkroad_goods' && onOpenArtifactModal && (
        <div className="pointer-events-auto absolute right-2 top-2 z-20 sm:right-5 sm:top-4">
          <button
            type="button"
            onClick={onOpenArtifactModal}
            className="flex items-center gap-1.5 rounded-lg border border-[#f0cf7b]/80 bg-[#5e1310]/92 px-2.5 py-1.5 text-[11px] font-bold text-[#f9ebd2] shadow-[0_10px_28px_rgba(0,0,0,0.75)] transition hover:border-white hover:bg-[#7b1c17] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <ImageIcon className="h-3.5 w-3.5 text-[#f3cf75] sm:h-4 sm:w-4" />
            <span className="sm:hidden">유물 사진 보기</span>
            <span className="hidden sm:inline">서시 교역 유물 사진 보기 (별도 창)</span>
          </button>
        </div>
      )}

      {/* Black screen dramatic center text when in black_sequence */}
      {step.type === 'black_sequence' && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black px-5 py-6 text-center xl:px-8 xl:pb-24">
          <p className="animate-stage-enter max-w-2xl font-display text-sm leading-relaxed text-[#f5efe6] sm:text-xl sm:leading-loose">
            {step.text}
          </p>
        </div>
      )}

      {/* Overlay Slot (Dialogue / Faction Battle / History Lesson) */}
      {children}
    </div>
  );
};
