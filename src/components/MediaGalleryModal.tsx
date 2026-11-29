import React, { useMemo, useState } from 'react';
import {
  BACKGROUND_ASSETS,
  CHANGAN_MAP_IMAGE,
  CHARACTER_ASSETS,
  SILKROAD_ARTIFACTS,
  TITLE_CREST_IMAGE,
  VIDEO_ASSETS,
} from '../data/assets';
import type { VideoAssetId } from '../types/game';
import { AlertCircle, Film, Image as ImageIcon, Package, Users, X, ZoomIn } from 'lucide-react';
import { TransparentPortrait } from './TransparentPortrait';

interface MediaGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type GalleryTab = 'videos' | 'characters' | 'backgrounds' | 'artifacts';

interface PreviewItem {
  kind: 'character' | 'background';
  title: string;
  subtitle: string;
  src: string;
  cautionNote?: string;
}

export const MediaGalleryModal: React.FC<MediaGalleryModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<GalleryTab>('videos');
  const [selectedVideoId, setSelectedVideoId] = useState<VideoAssetId>('empress_coronation');
  const [previewItem, setPreviewItem] = useState<PreviewItem | null>(null);

  const videos = useMemo(() => Object.values(VIDEO_ASSETS), []);
  const characters = useMemo(
    () => Object.values(CHARACTER_ASSETS).filter((c) => Boolean(c.src)),
    []
  );
  const backgrounds = useMemo(
    () => Object.values(BACKGROUND_ASSETS).filter((b) => Boolean(b.src)),
    []
  );

  if (!isOpen) return null;

  const activeVideo = VIDEO_ASSETS[selectedVideoId] ?? videos[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2.5 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/60 bg-[#160f0b] text-[#f5efe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#c9a24d]/35 bg-gradient-to-r from-[#5e1310] via-[#45100d] to-[#24140e] px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Film className="h-5 w-5 shrink-0 text-[#f3cf75]" />
            <div className="min-w-0">
              <h2 className="font-display text-sm font-bold text-[#f9ebd2] sm:text-lg">
                미디어 자료실 · 이미지 및 영상 아카이브
              </h2>
              <p className="text-[11px] text-[#e6cfa0]">
                영상({videos.length}편) · 인물({characters.length}종) · 배경 및 지도({backgrounds.length + 2}종) · 서시 유물({SILKROAD_ARTIFACTS.length}종)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/40 text-[#f5efe6] transition hover:bg-[#7b1c17]"
            aria-label="미디어 자료실 닫기"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="no-scrollbar flex shrink-0 flex-nowrap gap-1.5 overflow-x-auto border-b border-[#c9a24d]/20 bg-[#120b08] px-3 py-2 sm:flex-wrap sm:gap-2 sm:px-4 sm:py-2.5">
          <button
            type="button"
            onClick={() => {
              setActiveTab('videos');
              setPreviewItem(null);
            }}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
              activeTab === 'videos'
                ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#cbb99f] hover:border-[#c9a24d]/60 hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>영상 자료 ({videos.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('characters');
              setPreviewItem(null);
            }}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
              activeTab === 'characters'
                ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#cbb99f] hover:border-[#c9a24d]/60 hover:text-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>인물 일러스트 ({characters.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('backgrounds');
              setPreviewItem(null);
            }}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
              activeTab === 'backgrounds'
                ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#cbb99f] hover:border-[#c9a24d]/60 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>배경 · 지도 · 문양 ({backgrounds.length + 2})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('artifacts');
              setPreviewItem(null);
            }}
            className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
              activeTab === 'artifacts'
                ? 'border-[#f0cf7b] bg-[#6e1410] text-[#f9ebd2]'
                : 'border-[#c9a24d]/25 bg-[#1e1410] text-[#cbb99f] hover:border-[#c9a24d]/60 hover:text-white'
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            <span>서시 교역 유물 ({SILKROAD_ARTIFACTS.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeTab === 'videos' && activeVideo && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="overflow-hidden rounded-xl border border-[#c9a24d]/45 bg-black shadow-xl">
                  <video
                    key={activeVideo.id}
                    src={activeVideo.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full object-contain"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#c9a24d]/25 bg-[#1d1410] px-4 py-2.5">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#f7e7b4] sm:text-base">
                      {activeVideo.label}
                    </h3>
                    <p className="text-[11px] text-[#cbb99f]">
                      원본 자산명: {activeVideo.originalFile}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-wide text-[#e0b85c]">
                  수록 영상 목록
                </div>
                {videos.map((vid) => {
                  const selected = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setSelectedVideoId(vid.id)}
                      className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-3 text-left transition ${
                        selected
                          ? 'border-[#f0cf7b] bg-[#5e1310]/85 text-[#f9ebd2]'
                          : 'border-[#c9a24d]/25 bg-[#1d1410] text-[#dfd0ba] hover:border-[#c9a24d]/60 hover:bg-[#271b15]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{vid.label}</div>
                        <div className="mt-0.5 text-[11px] opacity-75">{vid.originalFile}</div>
                      </div>
                      <Film className="h-4 w-4 shrink-0 text-[#c9a24d]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'characters' && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {characters.map((char) => (
                <button
                  key={char.id}
                  type="button"
                  onClick={() =>
                    char.src &&
                    setPreviewItem({
                      kind: 'character',
                      title: char.name,
                      subtitle: char.roleLabel,
                      src: char.src,
                    })
                  }
                  className="group relative flex flex-col items-center rounded-xl border border-[#c9a24d]/25 bg-gradient-to-b from-[#231812] to-[#140d0a] p-3 text-center transition hover:border-[#f0cf7b] hover:bg-[#2a1c15]"
                >
                  <div className="relative flex h-44 w-full items-end justify-center overflow-hidden">
                    {char.src && (
                      <TransparentPortrait
                        src={char.src}
                        alt={char.name}
                        className="h-full w-auto max-w-full object-contain object-bottom transition duration-200 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute right-1 top-1 rounded bg-black/60 p-1 text-[#f0cf7b] opacity-0 transition group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-2.5 w-full border-t border-white/10 pt-2">
                    <div className="text-sm font-bold text-[#f7e7b4]">{char.name}</div>
                    <div className="text-[11px] text-[#cbb99f]">{char.roleLabel}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'backgrounds' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Chang'an City Map */}
              <button
                type="button"
                onClick={() =>
                  setPreviewItem({
                    kind: 'background',
                    title: '당나라 장안성 구조도',
                    subtitle: 'EP.02 장안의 하루 특별 탐방 지도',
                    src: CHANGAN_MAP_IMAGE,
                  })
                }
                className="group overflow-hidden rounded-xl border border-[#c9a24d]/30 bg-[#1d1410] text-left transition hover:border-[#f0cf7b]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#efe3cf]">
                  <img
                    src={CHANGAN_MAP_IMAGE}
                    alt="당나라 장안성 구조도"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 rounded bg-black/65 p-1.5 text-[#f0cf7b] opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-3.5 py-2.5">
                  <div className="text-sm font-bold text-[#f7e7b4]">당나라 장안성 구조도</div>
                  <div className="text-[11px] text-[#cbb99f]">EP.02 장안의 하루 탐방 지도</div>
                </div>
              </button>

              {/* Flaming Peony Crest */}
              <button
                type="button"
                onClick={() =>
                  setPreviewItem({
                    kind: 'background',
                    title: '타오르는 모란 문양',
                    subtitle: '배드 엔딩 상징 문양',
                    src: TITLE_CREST_IMAGE,
                  })
                }
                className="group overflow-hidden rounded-xl border border-[#c9a24d]/30 bg-[#1d1410] text-left transition hover:border-[#f0cf7b]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={TITLE_CREST_IMAGE}
                    alt="타오르는 모란 문양"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-2 top-2 rounded bg-black/65 p-1.5 text-[#f0cf7b] opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-3.5 py-2.5">
                  <div className="text-sm font-bold text-[#f7e7b4]">타오르는 모란 문양</div>
                  <div className="text-[11px] text-[#cbb99f]">배드 엔딩 상징 문양</div>
                </div>
              </button>

              {backgrounds.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() =>
                    bg.src &&
                    setPreviewItem({
                      kind: 'background',
                      title: bg.label,
                      subtitle: bg.originalFile,
                      src: bg.src,
                    })
                  }
                  className="group overflow-hidden rounded-xl border border-[#c9a24d]/30 bg-[#1d1410] text-left transition hover:border-[#f0cf7b]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    {bg.src && (
                      <img
                        src={bg.src}
                        alt={bg.label}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute right-2 top-2 rounded bg-black/65 p-1.5 text-[#f0cf7b] opacity-0 transition group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="px-3.5 py-2.5">
                    <div className="text-sm font-bold text-[#f7e7b4]">{bg.label}</div>
                    <div className="text-[11px] text-[#cbb99f]">{bg.originalFile}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'artifacts' && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SILKROAD_ARTIFACTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setPreviewItem({
                      kind: 'background',
                      title: item.title,
                      subtitle: item.category,
                      src: item.src,
                      cautionNote: item.cautionNote,
                    })
                  }
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#c9a24d]/30 bg-[#1d1410] text-left transition hover:border-[#f0cf7b]"
                >
                  <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#0b0705] p-3">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="max-h-full w-auto max-w-full object-contain transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded bg-black/65 p-1.5 text-[#f0cf7b] opacity-0 transition group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="flex-1 px-4 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#f7e7b4]">{item.title}</span>
                      <span className="text-[11px] text-[#e0b85c]">{item.category}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#d6c7b2]">
                      {item.description}
                    </p>
                    {item.cautionNote && (
                      <div className="mt-2 flex items-start gap-1.5 rounded border border-amber-400/40 bg-amber-950/35 px-2.5 py-2 text-[11px] leading-relaxed text-amber-200">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                        <span>{item.cautionNote}</span>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lightbox Overlay when an image is clicked */}
        {previewItem && (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setPreviewItem(null)}
          >
            <div
              className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#c9a24d]/60 bg-[#18100c] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#c9a24d]/30 px-4 py-3">
                <div>
                  <div className="font-display text-base font-bold text-[#f9ebd2]">
                    {previewItem.title}
                  </div>
                  <div className="text-xs text-[#cbb99f]">{previewItem.subtitle}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#c9a24d]/40 bg-black/40 text-[#f5efe6] hover:bg-[#7b1c17]"
                  aria-label="크게 보기 닫기"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto bg-[#0d0907] p-4">
                {previewItem.kind === 'character' ? (
                  <TransparentPortrait
                    src={previewItem.src}
                    alt={previewItem.title}
                    className="max-h-[60dvh] w-auto max-w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.85)]"
                  />
                ) : (
                  <img
                    src={previewItem.src}
                    alt={previewItem.title}
                    className="max-h-[60dvh] w-auto max-w-full rounded-lg object-contain"
                  />
                )}
                {previewItem.cautionNote && (
                  <div className="mt-3 flex w-full items-start gap-2 rounded-lg border border-amber-400/45 bg-amber-950/35 px-3.5 py-2.5 text-xs leading-relaxed text-amber-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{previewItem.cautionNote}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
