import React, { useEffect, useRef, useState } from 'react';
import { VIDEO_ASSETS } from '../data/assets';
import type { StoryStep, VideoAssetId } from '../types/game';
import { BookOpen, ChevronRight, Film, Maximize2, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';

interface VideoTheaterModalProps {
  isOpen: boolean;
  step: StoryStep;
  onClose: () => void;
  onNext: () => void;
}

const NATIVE_ASPECT_CLASSES: Record<VideoAssetId, string> = {
  huxuan_dance: 'aspect-[1174/638]',
  empress_coronation: 'aspect-[1280/586]',
  anding_scream: 'aspect-[2360/1080]',
  butterfly_intro: 'aspect-video',
  seal_crack: 'aspect-[1138/640]',
};

const NATIVE_RATIO_LABELS: Record<VideoAssetId, string> = {
  huxuan_dance: '원본 비율 (1174×638)',
  empress_coronation: '원본 비율 (1280×586)',
  anding_scream: '원본 비율 (2360×1080)',
  butterfly_intro: '원본 비율 (16:9)',
  seal_crack: '원본 비율 (1138×640)',
};

export const VideoTheaterModal: React.FC<VideoTheaterModalProps> = ({
  isOpen,
  step,
  onClose,
  onNext,
}) => {
  const video = step.videoId ? VIDEO_ASSETS[step.videoId] : null;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [aspectMode, setAspectMode] = useState<'native' | '16:9'>('native');
  const [isMuted, setIsMuted] = useState(false);
  const [needsUserPlay, setNeedsUserPlay] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

  useEffect(() => {
    if (!isOpen || !video) return;
    const el = videoRef.current;
    if (!el) return;

    setVideoError(false);
    setNeedsUserPlay(false);
    el.muted = isMuted;

    const tryPlay = async () => {
      try {
        await el.play();
      } catch {
        try {
          el.muted = true;
          setIsMuted(true);
          await el.play();
        } catch {
          setNeedsUserPlay(true);
        }
      }
    };

    void tryPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, video?.id, videoKey]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || !video || !step.videoId) return null;

  const containerAspect =
    aspectMode === 'native' ? NATIVE_ASPECT_CLASSES[step.videoId] : 'aspect-video';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-2.5 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={step.videoCaption || video.label}
      onClick={onClose}
    >
      <div
        className="animate-stage-enter relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/70 bg-[#140d0a] text-[#f5efe6] shadow-[0_24px_80px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#c9a24d]/35 bg-gradient-to-r from-[#5e1310] via-[#45100d] to-[#24140e] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Film className="h-4 w-4 shrink-0 text-[#f3cf75] sm:h-5 sm:w-5" />
            <div className="min-w-0">
              <h2 className="truncate font-display text-sm font-bold text-[#f9ebd2] sm:text-base">
                {step.videoCaption || video.label}
              </h2>
              <p className="hidden text-[11px] text-[#e6cfa0] sm:block">
                영상이 대사창에 가리지 않도록 별도 감상 창으로 출력됩니다.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Aspect Ratio Toggle */}
            <button
              type="button"
              onClick={() => setAspectMode((m) => (m === 'native' ? '16:9' : 'native'))}
              className="flex h-8 items-center gap-1.5 rounded border border-[#c9a24d]/50 bg-black/45 px-2.5 text-[11px] font-medium text-[#f7e7b4] transition hover:border-[#f0cf7b] hover:bg-[#3a1612]"
              title="화면 출력 비율 전환"
            >
              <Maximize2 className="h-3 w-3" />
              <span className="sm:hidden">{aspectMode === 'native' ? '원본 비율' : '16:9'}</span>
              <span className="hidden sm:inline">
                {aspectMode === 'native'
                  ? NATIVE_RATIO_LABELS[step.videoId]
                  : '16:9 와이드 고정'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const el = videoRef.current;
                const next = !isMuted;
                setIsMuted(next);
                if (el) el.muted = next;
              }}
              className="flex h-8 items-center gap-1 rounded border border-[#c9a24d]/40 bg-black/45 px-2.5 text-[11px] text-[#f5efe6] transition hover:bg-[#3a1612]"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isMuted ? '소리 켜기' : '음소거'}</span>
            </button>

            <button
              type="button"
              onClick={() => setVideoKey((k) => k + 1)}
              className="flex h-8 items-center gap-1 rounded border border-[#c9a24d]/40 bg-black/45 px-2.5 text-[11px] text-[#f5efe6] transition hover:bg-[#3a1612]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">처음부터</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded border border-[#c9a24d]/40 bg-black/45 text-[#f5efe6] transition hover:bg-[#7b1c17]"
              aria-label="영상 창 닫기"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dedicated Unobstructed Video Viewport */}
        <div className="overflow-y-auto">
          <div className="flex w-full items-center justify-center bg-black px-2 py-2 sm:px-4 sm:py-3">
            <div className={`relative w-full max-h-[46dvh] overflow-hidden rounded-lg border border-[#c9a24d]/30 bg-black sm:max-h-[58dvh] ${containerAspect}`}>
              <video
                ref={videoRef}
                key={`${video.id}-${videoKey}`}
                src={video.src}
                autoPlay
                playsInline
                preload="auto"
                muted={isMuted}
                controls
                onPlay={() => setNeedsUserPlay(false)}
                onError={() => setVideoError(true)}
                className="h-full w-full object-contain"
              />

              {(needsUserPlay || videoError) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 px-4 text-center">
                  <p className="mb-3 text-sm text-[#f7e7b4]">
                    {videoError
                      ? '영상을 불러오는 데 문제가 발생했습니다.'
                      : '브라우저 자동 재생 제한으로 일시 정지되었습니다.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (videoError) {
                        setVideoKey((k) => k + 1);
                      } else if (videoRef.current) {
                        void videoRef.current.play();
                        setNeedsUserPlay(false);
                      }
                    }}
                    className="flex items-center gap-2 rounded-lg border border-[#f0cf7b] bg-[#6e1410] px-5 py-2.5 text-sm font-bold text-[#f9ebd2] transition hover:bg-[#8c1d18]"
                  >
                    <Play className="h-4 w-4" />
                    <span>영상 재생하기</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Narration & Glossary BELOW video (never overlapping video!) */}
          <div className="space-y-3 border-t border-[#c9a24d]/25 bg-[#18100c] px-4 py-4 sm:px-6">
            <p className="whitespace-pre-line text-sm leading-relaxed text-[#f5efe6] sm:text-[15px]">
              {step.text}
            </p>

            {step.glossary && step.glossary.length > 0 && (
              <div className="rounded border border-[#c9a24d]/35 bg-[#21150f] px-3.5 py-2.5 text-xs text-[#ecdcc1]">
                {step.glossary.map((item) => (
                  <div key={item.term} className="flex items-start gap-2">
                    <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#e0b85c]" />
                    <div>
                      <span className="font-bold text-[#f7e7b4]">{item.term} : </span>
                      <span>{item.explanation}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:items-center sm:justify-end sm:gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-md border border-[#c9a24d]/45 bg-black/45 px-4 py-2 text-xs font-medium text-[#e6d5b8] transition hover:border-[#c9a24d] hover:text-white sm:w-auto sm:text-sm"
              >
                <span>창 닫기</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-md border border-[#f0cf7b] bg-gradient-to-r from-[#7b1c17] to-[#59120e] px-5 py-2 text-xs font-bold text-[#f9ebd2] shadow transition hover:from-[#96221c] hover:to-[#6d1611] sm:w-auto sm:text-sm"
              >
                <span>다음 장면으로</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
