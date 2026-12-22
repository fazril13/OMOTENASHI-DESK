import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  Languages,
  Lock,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AppLanguage,
  DailyProgressState,
  ShiftRank,
  TOTAL_DAILY_SHIFTS,
} from '../types/game';
import { isShiftUnlocked } from '../game/progress';
import { ReceptionistPixelSprite } from './PixelSprites';
import { t3 } from '../utils/i18n';

interface StartScreenProps {
  language: AppLanguage;
  onChangeLanguage: (language: AppLanguage) => void;
  dailyProgress: DailyProgressState;
  openDailyPathSignal?: number;
  onStartShift: (shiftDay: number) => void;
  onResetProgress: () => void;
  onToggleDebugUnlockAll: () => void;
  onOpenKamus: () => void;
  isLoadingAi: boolean;
  loadingShiftDay?: number | null;
  aiNotice?: string | null;
  showTranslation: boolean;
  onToggleTranslation: () => void;
  showFurigana: boolean;
  onToggleFurigana: () => void;
  ttsEnabled: boolean;
  onToggleTts: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onRingBell: () => void;
}

const RANK_EDGE_STYLES: Record<ShiftRank, string> = {
  S: 'bg-amber-500 text-[#1a1108] border-amber-200',
  A: 'bg-emerald-500 text-[#071f17] border-emerald-200',
  B: 'bg-sky-500 text-[#081a26] border-sky-200',
  C: 'bg-orange-500 text-[#1f1005] border-orange-200',
  D: 'bg-red-500 text-[#fef2f2] border-red-200',
};

export const StartScreen: React.FC<StartScreenProps> = ({
  language,
  onChangeLanguage,
  dailyProgress,
  openDailyPathSignal = 0,
  onStartShift,
  onResetProgress,
  onToggleDebugUnlockAll,
  onOpenKamus,
  isLoadingAi,
  loadingShiftDay,
  aiNotice,
  showTranslation,
  onToggleTranslation,
  showFurigana,
  onToggleFurigana,
  ttsEnabled,
  onToggleTts,
  sfxEnabled,
  onToggleSfx,
  onRingBell,
}) => {
  const isId = language === 'id';
  const isEn = language === 'en';
  const isJa = language === 'ja';
  const [isDailyPathOpen, setIsDailyPathOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTitleTaps, setSettingsTitleTaps] = useState(0);
  const [isDebugRevealed, setIsDebugRevealed] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);

  useEffect(() => {
    if (openDailyPathSignal > 0) {
      setIsDailyPathOpen(true);
    }
  }, [openDailyPathSignal]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isDailyPathOpen && !isLoadingAi) setIsDailyPathOpen(false);
        if (isSettingsOpen) {
          setIsSettingsOpen(false);
          setIsResetConfirmOpen(false);
          setSettingsTitleTaps(0);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDailyPathOpen, isLoadingAi, isSettingsOpen]);

  const handleOpenSettings = () => {
    setIsResetConfirmOpen(false);
    setResetNotice(null);
    setSettingsTitleTaps(0);
    setIsSettingsOpen(true);
  };

  const handleCloseSettings = () => {
    setIsSettingsOpen(false);
    setIsResetConfirmOpen(false);
    setSettingsTitleTaps(0);
  };

  const handleTitleTap = () => {
    const next = settingsTitleTaps + 1;
    setSettingsTitleTaps(next);
    if (next >= 5) {
      setIsDebugRevealed(true);
    }
  };

  const frontierShift = dailyProgress.unlockedShift;
  const completedCount = dailyProgress.completedShifts.length;
  const shiftNumbers = Array.from(
    { length: TOTAL_DAILY_SHIFTS },
    (_, i) => i + 1
  );

  const lobbyBgUrl = '/assets/aistudio/Background_f1321810.png';
  const lobbyUiUrl = '/assets/aistudio/Lobby_UI_c6872ee9.png';
  const stageHostRef = useRef<HTMLDivElement | null>(null);
  const [stageLayout, setStageLayout] = useState<{
    isPortraitMobile: boolean;
    coverLeft: number;
    coverTop: number;
    coverWidth: number;
    coverHeight: number;
  }>({
    isPortraitMobile: false,
    coverLeft: 0,
    coverTop: 0,
    coverWidth: 1672,
    coverHeight: 941,
  });

  useEffect(() => {
    const IMG_AR = 1672 / 941;
    const update = () => {
      const el = stageHostRef.current;
      const cw = el ? el.clientWidth : window.innerWidth;
      const ch = el ? el.clientHeight : window.innerHeight;
      if (cw <= 0 || ch <= 0) return;

      const isPortraitMobile = cw < 640 && ch > cw;
      let coverWidth: number;
      let coverHeight: number;
      let coverLeft: number;
      let coverTop: number;

      if (cw / ch > IMG_AR) {
        coverWidth = cw;
        coverHeight = cw / IMG_AR;
        coverLeft = 0;
        coverTop = (ch - coverHeight) / 2;
      } else {
        coverHeight = ch;
        coverWidth = ch * IMG_AR;
        coverTop = 0;
        coverLeft = (cw - coverWidth) / 2;
      }

      setStageLayout({
        isPortraitMobile,
        coverLeft,
        coverTop,
        coverWidth,
        coverHeight,
      });
    };

    update();
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageHostRef.current) {
      observer = new ResizeObserver(update);
      observer.observe(stageHostRef.current);
    }
    window.addEventListener('resize', update);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const renderMenuCard = (className: string) => (
    <section
      aria-label={t3(language, 'Menu Utama Lobi', 'Lobby Main Menu', 'ロビーメインメニュー')}
      className={`@container relative aspect-[1376/1664] shrink-0 select-none ${className}`}
    >
      <img
        src={lobbyUiUrl}
        alt={t3(
          language,
          'Menu ALPS HOTEL HAKUBA OMOTENASHI DESK',
          'ALPS HOTEL HAKUBA OMOTENASHI DESK Menu',
          'アルプスホテル白馬 おもてなしデスク メニュー'
        )}
        draggable={false}
        className="block w-full h-full object-fill [image-rendering:pixelated] pointer-events-none drop-shadow-[0_14px_30px_rgba(0,0,0,0.68)]"
      />

      {/* Screen-reader accessible heading matching the artwork header */}
      <h1 className="sr-only">
        {t3(
          language,
          'ALPS HOTEL HAKUBA - OMOTENASHI DESK',
          'ALPS HOTEL HAKUBA - OMOTENASHI DESK',
          'アルプスホテル白馬 - おもてなしデスク'
        )}
      </h1>

      {/* Overlaid Interactive Buttons aligned exactly to Lobby_UI.png button frames */}
      <nav
        aria-label={t3(language, 'Navigasi Utama Lobi', 'Main Lobby Navigation', 'メインロビー操作')}
        className="contents"
      >
        {/* 1. Play / Mulai Button */}
        <button
          type="button"
          data-testid="lobby-btn-play"
          onClick={() => setIsDailyPathOpen(true)}
          className="group absolute left-[7.6%] right-[8.5%] top-[29.4%] h-[15.6%] cursor-pointer hover:bg-amber-200/10 active:bg-black/15 focus-visible:outline-2 focus-visible:outline-amber-200 transition-colors rounded-[2px]"
        >
          <div className="absolute inset-y-0 left-[22%] right-[14%] flex items-center justify-between gap-1 px-[1.5cqw] min-w-0">
            <span
              className={`truncate text-[#fff8e7] leading-none drop-shadow-[0_2px_0_rgba(124,45,18,0.95)] ${
                isJa
                  ? 'font-pixel-jp font-bold text-[clamp(13px,6.2cqw,30px)] tracking-wider'
                  : 'font-pixel-header text-[clamp(9px,4.5cqw,22px)] tracking-wide'
              }`}
            >
              {t3(language, 'Mulai', 'Play', 'スタート')}
            </span>
            <span className="shrink-0 bg-[#7c2d12]/85 border border-amber-200/75 text-amber-100 px-[1.8cqw] py-[0.9cqw] rounded-[2px] text-[clamp(7px,2.4cqw,12px)] font-bold leading-none tabular-nums whitespace-nowrap shadow-[1px_1px_0_rgba(20,10,4,0.8)]">
              {t3(
                language,
                `Shift ${frontierShift}`,
                `Shift ${frontierShift}`,
                `第${frontierShift}日`
              )}
            </span>
          </div>
        </button>

        {/* 2. Phrasebook / Kamus Perhotelan Button */}
        <button
          type="button"
          data-testid="lobby-btn-kamus"
          onClick={onOpenKamus}
          className="group absolute left-[7.6%] right-[8.5%] top-[48.3%] h-[14.2%] cursor-pointer hover:bg-amber-200/10 active:bg-black/20 focus-visible:outline-2 focus-visible:outline-amber-300 transition-colors rounded-[2px]"
        >
          <div className="absolute inset-y-0 left-[24%] right-[4%] flex items-center px-[1.5cqw] min-w-0">
            <span
              className={`truncate text-[#fde8c8] group-hover:text-amber-200 leading-none drop-shadow-[0_2px_0_rgba(20,11,6,0.95)] ${
                isJa
                  ? 'font-pixel-jp font-bold text-[clamp(12px,5.8cqw,28px)] tracking-wider'
                  : isId
                    ? 'font-pixel-header text-[clamp(7px,3.1cqw,16px)] tracking-tight'
                    : 'font-pixel-header text-[clamp(8px,4.1cqw,20px)] tracking-wide'
              }`}
            >
              {t3(language, 'Kamus Perhotelan', 'Phrasebook', '辞典')}
            </span>
          </div>
        </button>

        {/* 3. Settings / Pengaturan Button */}
        <button
          type="button"
          data-testid="lobby-btn-setting"
          onClick={handleOpenSettings}
          className="group absolute left-[7.6%] right-[8.5%] top-[65.6%] h-[14.6%] cursor-pointer hover:bg-amber-200/10 active:bg-black/20 focus-visible:outline-2 focus-visible:outline-amber-300 transition-colors rounded-[2px]"
        >
          <div className="absolute inset-y-0 left-[24%] right-[4%] flex items-center px-[1.5cqw] min-w-0">
            <span
              className={`truncate text-[#fde8c8] group-hover:text-amber-200 leading-none drop-shadow-[0_2px_0_rgba(20,11,6,0.95)] ${
                isJa
                  ? 'font-pixel-jp font-bold text-[clamp(12px,5.8cqw,28px)] tracking-wider'
                  : isId
                    ? 'font-pixel-header text-[clamp(8px,3.7cqw,18px)] tracking-wide'
                    : 'font-pixel-header text-[clamp(8px,4.1cqw,20px)] tracking-wide'
              }`}
            >
              {t3(language, 'Pengaturan', 'Settings', '設定')}
            </span>
          </div>
        </button>
      </nav>

      {/* Bottom Footer Bar inside Lobby_UI.png (ID | EN | JA + Shift progress) */}
      <div className="absolute left-[6.5%] right-[6.5%] top-[88.2%] bottom-[2.5%] flex items-center justify-between gap-1.5 min-w-0">
        <div
          role="group"
          aria-label={t3(language, 'Pengalih Bahasa Lobi', 'Lobby Language Switcher', 'ロビー言語切替')}
          className="flex items-center bg-[#18100c] border border-[#7c563a] rounded-[2px] overflow-hidden shrink-0"
        >
          <button
            type="button"
            data-testid="lobby-lang-toggle-id"
            aria-pressed={language === 'id'}
            onClick={() => onChangeLanguage('id')}
            className={`px-[1.4cqw] py-[0.8cqw] text-[clamp(6.5px,2.1cqw,11px)] font-bold leading-none transition-colors ${
              language === 'id'
                ? 'bg-amber-600 text-amber-50'
                : 'text-amber-200/70 hover:text-amber-100'
            }`}
          >
            ID
          </button>
          <button
            type="button"
            data-testid="lobby-lang-toggle-en"
            aria-pressed={language === 'en'}
            onClick={() => onChangeLanguage('en')}
            className={`px-[1.4cqw] py-[0.8cqw] text-[clamp(6.5px,2.1cqw,11px)] font-bold leading-none transition-colors ${
              language === 'en'
                ? 'bg-amber-600 text-amber-50'
                : 'text-amber-200/70 hover:text-amber-100'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            data-testid="lobby-lang-toggle-ja"
            aria-pressed={language === 'ja'}
            onClick={() => onChangeLanguage('ja')}
            className={`px-[1.4cqw] py-[0.8cqw] text-[clamp(6.5px,2.1cqw,11px)] font-bold leading-none transition-colors ${
              language === 'ja'
                ? 'bg-amber-600 text-amber-50'
                : 'text-amber-200/70 hover:text-amber-100'
            }`}
          >
            JA
          </button>
        </div>

        <div className="flex flex-col items-end justify-center min-w-0 leading-tight">
          <span className="text-[clamp(7px,2.5cqw,13px)] font-bold text-amber-200/90 tabular-nums truncate">
            {t3(
              language,
              `Shift: ${completedCount}/${TOTAL_DAILY_SHIFTS}`,
              `Shifts: ${completedCount}/${TOTAL_DAILY_SHIFTS}`,
              `完了シフト：${completedCount}/${TOTAL_DAILY_SHIFTS}`
            )}
          </span>
          {!isId && showTranslation && (
            <span className="text-[clamp(6px,1.9cqw,10px)] text-amber-300/75 leading-none truncate">
              {isEn ? 'ID Trans ON' : '翻訳表示オン'}
            </span>
          )}
        </div>
      </div>
    </section>
  );

  const renderSceneLayers = () => (
    <>
      {/* Layer 1: Background.png exact frame (zero extra crop distortion) */}
      <img
        src={lobbyBgUrl}
        alt={t3(
          language,
          'Lobi resepsionis kayu Alps Hotel Hakuba yang hangat dengan pemandangan pegunungan bersalju',
          'Alps Hotel Hakuba cozy wooden reception lobby with snowy mountain window view',
          '雪山を望むアルプスホテル白馬のフロントロビー'
        )}
        draggable={false}
        className="absolute inset-0 w-full h-full object-fill [image-rendering:pixelated] pointer-events-none"
      />

      {/* Layer 2: Johan Front Office Avatar (strictly Front Office staff) */}
      <div className="absolute inset-x-0 top-0 bottom-[32.0%] overflow-hidden pointer-events-none z-10">
        <div className="absolute bottom-[-3px] left-[69.0%] -translate-x-1/2 h-[53.4%] aspect-[1296/1616] animate-pixel-bob flex items-end justify-center">
          <ReceptionistPixelSprite className="w-full h-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]" />
        </div>
      </div>

      {/* Layer 2.5: Exact Counter Monitor Cutout so Johan stands authentically behind the desk monitor */}
      <img
        src={lobbyBgUrl}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{
          clipPath: 'polygon(59.7% 60.2%, 67.1% 60.2%, 68.1% 67.9%, 60.8% 67.9%)',
        }}
        className="absolute inset-0 w-full h-full object-fill [image-rendering:pixelated] pointer-events-none z-[15]"
      />

      {/* Layer 3: Localized Pixel Speech Bubble to the RIGHT of Johan */}
      <div className="absolute left-[74.6%] top-[44.8%] w-[18.2%] z-20 pointer-events-none">
        <div className="relative bg-[#fef6e4] border-2 border-[#4a2e19] shadow-[2px_3px_0_rgba(13,9,7,0.85)] px-[0.7cqw] py-[0.55cqw] rounded-[4px]">
          <p
            data-testid="lobby-welcome-bubble"
            className={`text-[#26160c] font-bold leading-snug text-center break-words ${
              isJa
                ? 'text-[clamp(8px,1.08cqw,19px)]'
                : 'text-[clamp(6.5px,0.96cqw,17px)]'
            }`}
          >
            {t3(
              language,
              'Selamat datang di Alps Hotel Hakuba!',
              'Welcome to Alps Hotel Hakuba!',
              'アルプスホテル白馬へようこそ！'
            )}
          </p>
          {/* Crisp pixel speech tail pointing LEFT toward Front Office staff */}
          <span
            aria-hidden="true"
            className="absolute -left-[6px] top-[42%] -translate-y-1/2 w-[clamp(7px,0.75cqw,12px)] h-[clamp(7px,0.75cqw,12px)] bg-[#fef6e4] border-l-2 border-b-2 border-[#4a2e19] rotate-45"
          />
        </div>
      </div>

      {/* Interactive Desk Bell Hotspot aligned with the brass bell on the counter */}
      <button
        type="button"
        onClick={onRingBell}
        aria-label={t3(language, 'Bunyikan Bel Resepsionis', 'Ring Front Desk Bell', '呼び鈴を鳴らす')}
        title={t3(language, 'Bunyikan Bel', 'Ring Bell', 'ベルを鳴らす')}
        className="absolute left-[54.8%] top-[60.5%] w-[5.2%] h-[8.5%] z-20 cursor-pointer rounded-full hover:bg-amber-300/20 focus-visible:outline-2 focus-visible:outline-amber-300 transition-colors"
      />
    </>
  );

  return (
    <main
      ref={stageHostRef}
      className="relative h-dvh w-screen bg-[#150f0c] text-[#fef6e4] overflow-hidden select-none"
    >
      {stageLayout.isPortraitMobile ? (
        /* Mobile Portrait: Full-bleed blurred/warm backdrop + crisp top reception stage + tappable Lobby_UI card below */
        <div className="relative h-full w-full flex flex-col min-h-0 overflow-y-auto no-scrollbar">
          <img
            src={lobbyBgUrl}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="fixed inset-0 w-full h-full object-cover object-center [image-rendering:pixelated] brightness-50 blur-[1px] pointer-events-none"
          />

          <div className="relative z-10 flex-1 min-h-0 flex flex-col items-center justify-center gap-3 p-2.5 pb-4">
            {aiNotice && (
              <div className="w-full max-w-[340px] bg-amber-950/95 border-2 border-amber-500 px-3 py-1.5 text-[10px] text-amber-200 text-center shadow-lg shrink-0">
                {aiNotice}
              </div>
            )}

            <section
              aria-label={t3(
                language,
                'Area Resepsionis ALPS HOTEL HAKUBA',
                'ALPS HOTEL HAKUBA Front Desk Scene',
                'アルプスホテル白馬 フロントロビー'
              )}
              className="@container relative w-full max-w-[440px] aspect-[1672/941] shrink-0 overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.65)] border-2 border-[#4a2e19] bg-[#160f0c]"
            >
              {renderSceneLayers()}
            </section>

            {renderMenuCard('w-full max-w-[320px]')}
          </div>
        </div>
      ) : (
        /* Desktop / Tablet / Mobile Landscape: Full-bleed 100% Background + Overlapping Left Menu Card (Reference framing) */
        <div className="relative h-full w-full overflow-hidden">
          {/* Exact cover-computed full-bleed stage (zero outer black bars, pixel-locked Johan/monitor/bubble!) */}
          <section
            aria-label={t3(
              language,
              'Area Resepsionis ALPS HOTEL HAKUBA',
              'ALPS HOTEL HAKUBA Front Desk Scene',
              'アルプスホテル白馬 フロントロビー'
            )}
            style={{
              left: `${stageLayout.coverLeft}px`,
              top: `${stageLayout.coverTop}px`,
              width: `${stageLayout.coverWidth}px`,
              height: `${stageLayout.coverHeight}px`,
            }}
            className="@container absolute overflow-hidden bg-[#160f0c]"
          >
            {renderSceneLayers()}
          </section>

          {/* Overlapping Left Navigation Panel (flush/cleanly inset on left, deep shadow, Reference proportions) */}
          <div className="absolute left-[clamp(14px,3.2vw,60px)] top-1/2 -translate-y-1/2 z-30 flex flex-col items-start gap-2 pointer-events-none">
            {aiNotice && (
              <div className="pointer-events-auto w-[min(32.3vw,560px,calc(82dvh*1376/1664))] bg-amber-950/95 border-2 border-amber-500 px-2.5 py-1 text-[10px] sm:text-xs text-amber-200 text-center shadow-lg">
                {aiNotice}
              </div>
            )}
            {renderMenuCard(
              'pointer-events-auto w-[min(32.3vw,560px,calc(82dvh*1376/1664))]'
            )}
          </div>
        </div>
      )}

      {/* Unified 12-Shift Daily Path Modal (4x3 Grid) */}
      {isDailyPathOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t3(
            language,
            'Daftar Shift Harian (1–12)',
            '12-Shift Daily Path',
            '12日間フロント研修パス'
          )}
          data-testid="daily-path-modal"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4 overflow-hidden"
        >
          <div className="pixel-panel bg-[#241913] max-w-[96vw] md:max-w-2xl w-full p-2.5 sm:p-4 md:p-7 space-y-2 sm:space-y-3 md:space-y-5 max-h-[94dvh] md:max-h-none flex flex-col overflow-y-auto no-scrollbar md:overflow-visible">
            <div className="shrink-0 flex items-start justify-between gap-2 md:gap-3 pb-1.5 sm:pb-2 md:pb-3 border-b border-[#4a3525]">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10px] md:text-[11px] text-amber-300 font-bold uppercase tracking-wide md:tracking-wider leading-none">
                  {t3(
                    language,
                    'ALPS HOTEL HAKUBA · SHIFT HARIAN',
                    'ALPS HOTEL HAKUBA · DAILY SHIFTS',
                    'アルプスホテル白馬 · 日別シフト'
                  )}
                </div>
                <h2 className="font-pixel-header text-[10px] sm:text-xs md:text-base text-[#fef6e4] leading-tight mt-0.5 md:mt-1 break-words">
                  {t3(
                    language,
                    'Pilih Shift (1–12)',
                    'Select Shift (1–12)',
                    'シフトを選択（1〜12）'
                  )}
                </h2>
                {!isId && showTranslation && (
                  <p className="text-[9px] md:text-[11px] text-amber-200/80 mt-0.5 md:mt-1 leading-snug">
                    Pilih shift harian (1–12). Selesaikan shift untuk membuka hari berikutnya.
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
                <span className="text-[9px] sm:text-[10px] md:text-xs text-amber-200/80 tabular-nums whitespace-nowrap">
                  {t3(
                    language,
                    `${completedCount}/${TOTAL_DAILY_SHIFTS} Selesai`,
                    `${completedCount}/${TOTAL_DAILY_SHIFTS} Cleared`,
                    `${completedCount}/${TOTAL_DAILY_SHIFTS} 完了`
                  )}
                </span>
                <button
                  type="button"
                  disabled={isLoadingAi}
                  onClick={() => setIsDailyPathOpen(false)}
                  aria-label={t3(
                    language,
                    'Tutup Pilihan Shift',
                    'Close Daily Path',
                    'シフト選択を閉じる'
                  )}
                  className="pixel-btn bg-[#33241c] disabled:opacity-50 text-amber-200 p-1 md:p-1.5 shrink-0"
                >
                  <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              </div>
            </div>

            {/* 4x3 Grid of Numeric Shift Cards */}
            <div
              role="grid"
              aria-label={t3(language, 'Shift 1 sampai 12', 'Shifts 1 to 12', 'シフト1〜12')}
              className="grid grid-cols-4 gap-1.5 sm:gap-2 md:gap-3 p-0.5 overflow-y-auto no-scrollbar md:overflow-visible min-h-0"
            >
              {shiftNumbers.map((num) => {
                const unlocked = isShiftUnlocked(dailyProgress, num);
                const completed = dailyProgress.completedShifts.includes(num);
                const grade = dailyProgress.shiftGrades[num];
                const isFrontier = num === frontierShift && !completed;
                const isLaunchingThis = isLoadingAi && loadingShiftDay === num;

                return (
                  <button
                    key={num}
                    type="button"
                    disabled={!unlocked || isLoadingAi}
                    data-testid={`daily-shift-card-${num}`}
                    data-locked={unlocked ? 'false' : 'true'}
                    data-completed={completed ? 'true' : 'false'}
                    data-start={num === frontierShift ? 'true' : undefined}
                    aria-label={
                      unlocked
                        ? grade
                          ? t3(
                              language,
                              `Shift ${num}, Peringkat ${grade}`,
                              `Shift ${num}, Grade ${grade}`,
                              `シフト${num}、評価${grade}`
                            )
                          : t3(
                              language,
                              `Mulai Shift ${num}`,
                              `Start Shift ${num}`,
                              `シフト${num}を開始`
                            )
                        : t3(
                            language,
                            `Shift ${num} Terkunci`,
                            `Shift ${num} Locked`,
                            `シフト${num}（ロック中）`
                          )
                    }
                    onClick={() => {
                      if (!unlocked || isLoadingAi) return;
                      onStartShift(num);
                    }}
                    className={`relative min-h-[46px] sm:min-h-[60px] md:min-h-[88px] py-1 md:py-0 pixel-btn flex items-center justify-center transition-colors ${
                      !unlocked
                        ? 'bg-[#16100d] border-[#35251b] text-amber-200/30 cursor-not-allowed'
                        : isFrontier
                          ? 'bg-[#3b291e] hover:bg-[#4a3325] border-amber-400 ring-2 ring-amber-400/60 text-amber-100'
                          : completed
                            ? 'bg-[#182921] hover:bg-[#20382d] border-emerald-500/80 text-emerald-50'
                            : 'bg-[#2a1d16] hover:bg-[#3a281f] border-[#6b4b35] text-amber-100'
                    }`}
                  >
                    {unlocked ? (
                      <span
                        className={`font-pixel-header text-sm sm:text-lg md:text-2xl tabular-nums ${
                          isLaunchingThis ? 'animate-pulse text-amber-300' : ''
                        }`}
                      >
                        {num}
                      </span>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-0.5 md:gap-1.5">
                        <span className="font-pixel-header text-xs sm:text-base md:text-lg tabular-nums opacity-45 leading-none">
                          {num}
                        </span>
                        <Lock
                          aria-hidden="true"
                          className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-amber-200/45"
                        />
                      </div>
                    )}

                    {/* Grade Edge Badge on Completed/Graded Cards */}
                    {unlocked && grade && (
                      <span
                        data-testid={`daily-shift-grade-${num}`}
                        className={`absolute top-0.5 right-0.5 md:top-1.5 md:right-1.5 px-0.5 py-px md:px-1.5 md:py-0.5 border font-pixel-header text-[7px] sm:text-[8px] md:text-[10px] leading-none tabular-nums shadow-sm ${RANK_EDGE_STYLES[grade]}`}
                      >
                        {grade}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {isLoadingAi && (
              <div className="shrink-0 bg-[#1a130f] border border-amber-500/60 px-2.5 py-1.5 md:px-3 md:py-2 text-[10px] md:text-xs text-amber-200 text-center">
                {t3(
                  language,
                  `Mempersiapkan Shift ${loadingShiftDay ?? frontierShift}...`,
                  `Preparing Shift ${loadingShiftDay ?? frontierShift}...`,
                  `第${loadingShiftDay ?? frontierShift}日シフトを準備中...`
                )}
              </div>
            )}

            {aiNotice && (
              <div className="shrink-0 bg-amber-950/90 border-2 border-amber-500 px-2.5 py-1.5 md:px-3 md:py-2 text-[10px] md:text-xs text-amber-200">
                {aiNotice}
              </div>
            )}

            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 md:gap-3 pt-0.5 md:pt-1">
              <button
                type="button"
                data-testid="daily-path-back"
                disabled={isLoadingAi}
                onClick={() => setIsDailyPathOpen(false)}
                className="pixel-btn bg-[#2d211a] disabled:opacity-50 text-amber-200 px-2.5 py-1.5 md:px-4 md:py-2.5 text-[10px] md:text-xs flex items-center gap-1 md:gap-2"
              >
                <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" />
                <span>{t3(language, 'Kembali', 'Back', '戻る')}</span>
              </button>

              {dailyProgress.debugUnlockAll && (
                <span className="text-[9px] md:text-[11px] text-sky-300 tabular-nums">
                  {t3(language, 'Semua Shift Terbuka', 'All Shifts Unlocked', '全シフト解放中')}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lobby Settings Modal */}
      {isSettingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t3(language, 'Pengaturan', 'Game Settings', '設定')}
          data-testid="settings-modal"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4 overflow-hidden"
        >
          <div className="pixel-panel bg-[#241913] max-w-[96vw] sm:max-w-lg w-full p-3 sm:p-4 md:p-5 space-y-2 sm:space-y-2.5 max-h-[94dvh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between gap-2 sm:gap-3 pb-1.5 sm:pb-2.5 border-b border-[#4a3525]">
              <h2
                data-testid="settings-modal-title"
                onClick={handleTitleTap}
                className="font-pixel-header text-xs sm:text-sm text-amber-300 select-none cursor-default"
              >
                {t3(language, 'Pengaturan', 'Settings', '設定')}
              </h2>
              <button
                type="button"
                onClick={handleCloseSettings}
                aria-label={t3(language, 'Tutup Pengaturan', 'Close Settings', '設定を閉じる')}
                className="pixel-btn bg-[#33241c] text-amber-200 p-1 sm:p-1.5 shrink-0"
              >
                <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs">
              <div className="bg-[#1a130f] border-2 border-[#4a3525] p-2 sm:p-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-amber-200 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
                    <span>{t3(language, 'Bahasa Pelatihan', 'Training Language', '研修言語')}</span>
                  </span>
                  <span className="text-[10px] font-normal text-amber-200/70">
                    {t3(language, 'Bahasa Indonesia', 'English', '日本語')}
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={t3(language, 'Pemilih Bahasa', 'Language Selector', '言語切替')}
                  className="grid grid-cols-3 gap-1.5 sm:gap-2"
                >
                  <button
                    type="button"
                    data-testid="lang-toggle-id"
                    aria-pressed={language === 'id'}
                    onClick={() => onChangeLanguage('id')}
                    className={`pixel-btn px-2 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-bold ${
                      language === 'id'
                        ? 'bg-emerald-700 text-emerald-50 border-emerald-400'
                        : 'bg-[#2a1f18] text-amber-200/75'
                    }`}
                  >
                    {t3(language, 'Indonesia', 'Indonesian', 'インドネシア語')}
                  </button>
                  <button
                    type="button"
                    data-testid="lang-toggle-en"
                    aria-pressed={language === 'en'}
                    onClick={() => onChangeLanguage('en')}
                    className={`pixel-btn px-2 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-bold ${
                      language === 'en'
                        ? 'bg-sky-700 text-sky-50 border-sky-400'
                        : 'bg-[#2a1f18] text-amber-200/75'
                    }`}
                  >
                    {t3(language, 'Inggris', 'English', '英語')}
                  </button>
                  <button
                    type="button"
                    data-testid="lang-toggle-ja"
                    aria-pressed={language === 'ja'}
                    onClick={() => onChangeLanguage('ja')}
                    className={`pixel-btn px-2 py-1.5 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-bold ${
                      language === 'ja'
                        ? 'bg-amber-700 text-amber-50 border-amber-400'
                        : 'bg-[#2a1f18] text-amber-200/75'
                    }`}
                  >
                    {t3(language, 'Jepang', 'Japanese', '日本語')}
                  </button>
                </div>
              </div>

              {/* Symmetric Toggle Grid Across All Devices */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {!isId && (
                  <button
                    type="button"
                    data-testid="settings-toggle-translation"
                    onClick={onToggleTranslation}
                    aria-pressed={showTranslation}
                    className={`w-full pixel-btn px-2 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-1.5 min-w-0 ${
                      showTranslation
                        ? 'bg-amber-700 text-amber-50'
                        : 'bg-[#1a130f] text-amber-200/75'
                    }`}
                  >
                    <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                      <Languages className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {isEn ? 'ID Trans' : 'インドネシア語訳'}
                      </span>
                    </span>
                    <span className="font-bold shrink-0">
                      {isEn ? (showTranslation ? 'ON' : 'OFF') : showTranslation ? 'オン' : 'オフ'}
                    </span>
                  </button>
                )}

                {isJa && (
                  <button
                    type="button"
                    onClick={onToggleFurigana}
                    aria-pressed={showFurigana}
                    className={`w-full pixel-btn px-2 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-1.5 min-w-0 ${
                      showFurigana
                        ? 'bg-sky-800 text-sky-50'
                        : 'bg-[#1a130f] text-amber-200/75'
                    }`}
                  >
                    <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                      <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">ふりがな</span>
                    </span>
                    <span className="font-bold shrink-0">{showFurigana ? 'オン' : 'オフ'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onToggleTts}
                  aria-pressed={ttsEnabled}
                  className={`w-full pixel-btn px-2 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-1.5 min-w-0 ${
                    ttsEnabled
                      ? 'bg-emerald-800 text-emerald-50'
                      : 'bg-[#1a130f] text-amber-200/75'
                  }`}
                >
                  <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {t3(language, 'Narasi Suara', 'Voice Narration', '音声')}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">
                    {t3(
                      language,
                      ttsEnabled ? 'NYALA' : 'MATI',
                      ttsEnabled ? 'ON' : 'OFF',
                      ttsEnabled ? 'オン' : 'オフ'
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleSfx}
                  aria-pressed={sfxEnabled}
                  className={`w-full pixel-btn px-2 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-1.5 min-w-0 ${
                    sfxEnabled
                      ? 'bg-teal-800 text-teal-50'
                      : 'bg-[#1a130f] text-amber-200/75'
                  }`}
                >
                  <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                    {sfxEnabled ? (
                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate">
                      {t3(language, 'Efek Suara', 'Sound Effects', '効果音')}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">
                    {t3(
                      language,
                      sfxEnabled ? 'NYALA' : 'MATI',
                      sfxEnabled ? 'ON' : 'OFF',
                      sfxEnabled ? 'オン' : 'オフ'
                    )}
                  </span>
                </button>

                {isEn && (
                  <div aria-hidden="true" className="invisible pointer-events-none" />
                )}
              </div>

              {/* Reset Progress with Confirmation */}
              <div className="pt-1.5 border-t border-[#4a3525] space-y-1.5">
                {!isResetConfirmOpen ? (
                  <button
                    type="button"
                    data-testid="settings-btn-reset-progress"
                    onClick={() => {
                      setResetNotice(null);
                      setIsResetConfirmOpen(true);
                    }}
                    className="w-full pixel-btn bg-[#2b1717] hover:bg-[#3a1f1f] border-red-800/80 text-red-200 px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-2"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {t3(language, 'Reset Progres', 'Reset Progress', '進捗をリセット')}
                      </span>
                    </span>
                    <span className="text-[10px] opacity-80 tabular-nums shrink-0">
                      {`${completedCount}/${TOTAL_DAILY_SHIFTS}`}
                    </span>
                  </button>
                ) : (
                  <div
                    data-testid="settings-reset-confirm-box"
                    className="bg-[#291414] border-2 border-red-600 p-2 space-y-1.5"
                  >
                    <p className="text-[10px] sm:text-xs text-red-100 leading-snug">
                      {t3(
                        language,
                        'Reset seluruh shift yang terbuka dan peringkat tersimpan kembali ke Shift 1?',
                        'Reset all unlocked shifts and saved ranks back to Shift 1?',
                        '解放済みシフトと保存された評価ランクを第1日シフトに初期化しますか？'
                      )}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        data-testid="settings-cancel-reset"
                        onClick={() => setIsResetConfirmOpen(false)}
                        className="pixel-btn bg-[#2a1f18] text-amber-100 py-1.5 text-[10px] sm:text-xs"
                      >
                        {t3(language, 'Batal', 'Cancel', 'キャンセル')}
                      </button>
                      <button
                        type="button"
                        data-testid="settings-confirm-reset"
                        onClick={() => {
                          onResetProgress();
                          setIsResetConfirmOpen(false);
                          setIsDebugRevealed(false);
                          setResetNotice(
                            t3(
                              language,
                              'Progres direset ke Shift 1.',
                              'Progress reset to Shift 1.',
                              '進捗を第1日シフトにリセットしました。'
                            )
                          );
                        }}
                        className="pixel-btn bg-red-700 hover:bg-red-600 text-red-50 py-1.5 text-[10px] sm:text-xs font-bold"
                      >
                        {t3(language, 'Konfirmasi Reset', 'Confirm Reset', 'リセット確定')}
                      </button>
                    </div>
                  </div>
                )}

                {resetNotice && (
                  <div className="text-[10px] text-emerald-300 text-center">
                    {resetNotice}
                  </div>
                )}
              </div>

              {/* Hidden Debug Unlock All (1-12) revealed by tapping Settings title 5 times */}
              {(isDebugRevealed || dailyProgress.debugUnlockAll) && (
                <button
                  type="button"
                  data-testid="settings-debug-unlock-all"
                  onClick={onToggleDebugUnlockAll}
                  aria-pressed={dailyProgress.debugUnlockAll}
                  className={`w-full pixel-btn px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center justify-between gap-2 ${
                    dailyProgress.debugUnlockAll
                      ? 'bg-sky-800 text-sky-50 border-sky-400'
                      : 'bg-[#17212b] text-sky-200 border-sky-700'
                  }`}
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {t3(
                        language,
                        'Debug: Buka Semua (1–12)',
                        'Debug: Unlock All (1–12)',
                        'デバッグ：全シフト解放（1〜12）'
                      )}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">
                    {t3(
                      language,
                      dailyProgress.debugUnlockAll ? 'NYALA' : 'MATI',
                      dailyProgress.debugUnlockAll ? 'ON' : 'OFF',
                      dailyProgress.debugUnlockAll ? 'オン' : 'オフ'
                    )}
                  </span>
                </button>
              )}
            </div>

            <div className="pt-0.5 flex justify-end">
              <button
                type="button"
                onClick={handleCloseSettings}
                className="pixel-btn bg-amber-600 text-amber-50 px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-bold"
              >
                {t3(language, 'Simpan & Tutup', 'Save & Close', '保存して閉じる')}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
