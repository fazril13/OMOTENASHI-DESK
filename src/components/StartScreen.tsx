import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpenCheck,
  Languages,
  Lock,
  Play,
  RotateCcw,
  Settings,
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
import {
  PmsMonitorPixelIcon,
  ReceptionBellPixelIcon,
  ReceptionistPixelSprite,
} from './PixelSprites';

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
  const isEn = language === 'en';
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

  return (
    <main className="min-h-screen w-full bg-[#150f0c] text-[#fef6e4] flex flex-col justify-between p-1.5 sm:p-3 md:p-6 lg:p-8 relative overflow-x-hidden">
      {/* Warm Hakuba Mountain Lodge Ambient Frame */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(#d97706 1px, transparent 1px), radial-gradient(#5c3e2c 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          backgroundPosition: '0 0, 14px 14px',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-[40%_minmax(0,1fr)] sm:grid-cols-[36%_minmax(0,1fr)] md:grid-cols-12 gap-2 sm:gap-3 md:gap-4 lg:gap-5 items-stretch">
          {/* Left Column: Title Lockup + Vertical Menu Buttons */}
          <section
            aria-label={isEn ? 'Lobby Main Menu' : 'ロビーメインメニュー'}
            className="md:col-span-4 min-w-0 pixel-panel bg-[#231914] p-2 sm:p-3.5 md:p-6 flex flex-col justify-between gap-2.5 sm:gap-4 md:gap-6"
          >
            <div className="min-w-0">
              <div className="text-[7px] sm:text-[9px] md:text-[11px] font-bold tracking-wide md:tracking-widest text-amber-300/90 uppercase leading-tight break-words">
                {isEn ? 'ALPS HOTEL HAKUBA' : 'アルプスホテル白馬'}
              </div>
              <h1 className="font-pixel-header text-[9px] sm:text-xs md:text-xl text-amber-300 tracking-tight sm:tracking-wide leading-snug md:leading-relaxed mt-1 md:mt-2 break-words">
                {isEn ? 'OMOTENASHI DESK' : 'おもてなしデスク'}
              </h1>
              {showTranslation && (
                <p className="mt-1 md:mt-2 pt-1 md:pt-2 border-t border-[#422f22] text-[8px] sm:text-[10px] md:text-xs text-amber-300/80 leading-snug md:leading-relaxed break-words">
                  {isEn
                    ? 'Simulasi resepsionis hotel di Hakuba: latih komunikasi perhotelan Bahasa Inggris yang sopan, verifikasi tamu, dan sistem komputer PMS.'
                    : 'Simulasi resepsionis hotel di Hakuba: latih Keigo perhotelan Jepang, bacaan Furigana, dan sistem komputer PMS.'}
                </p>
              )}
            </div>

            {/* Vertical Action Stack */}
            <nav
              aria-label={isEn ? 'Main Lobby Navigation' : 'メインロビー操作'}
              className="flex flex-col gap-1.5 sm:gap-2.5 md:gap-3 min-w-0"
            >
              <button
                type="button"
                data-testid="lobby-btn-play"
                onClick={() => setIsDailyPathOpen(true)}
                className="pixel-btn bg-amber-600 hover:bg-amber-500 text-amber-50 px-1.5 py-2 sm:px-3 sm:py-2.5 md:px-5 md:py-3.5 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 md:gap-3 text-left min-w-0"
              >
                <span className="flex items-center gap-1 sm:gap-2 md:gap-3 font-pixel-header text-[7.5px] sm:text-[11px] md:text-[16px] leading-none whitespace-nowrap shrink-0">
                  <Play className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 fill-current shrink-0" />
                  <span>{isEn ? 'Play' : 'スタート'}</span>
                </span>
                <span className="text-[7px] sm:text-[9px] md:text-[11px] leading-none pl-3.5 sm:pl-0 text-amber-100/85 whitespace-nowrap tabular-nums">
                  {isEn ? `Shift ${frontierShift}` : `第${frontierShift}日シフト`}
                </span>
              </button>

              <button
                type="button"
                data-testid="lobby-btn-kamus"
                onClick={onOpenKamus}
                className="pixel-btn bg-[#2d211a] hover:bg-[#3d2d23] text-amber-100 px-1.5 py-2 sm:px-3 sm:py-2.5 md:px-5 md:py-3.5 flex items-center justify-between gap-1 sm:gap-2 md:gap-3 text-left border-2 border-[#6b4b35] min-w-0"
              >
                <span className="flex items-center gap-1 sm:gap-2 md:gap-3 font-pixel-header text-[7.5px] sm:text-[11px] md:text-[16px] leading-none whitespace-nowrap shrink-0">
                  <BookMarked className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-emerald-300 shrink-0" />
                  <span>{isEn ? 'Phrasebook' : '辞典'}</span>
                </span>
              </button>

              <button
                type="button"
                data-testid="lobby-btn-setting"
                onClick={handleOpenSettings}
                className="pixel-btn bg-[#241b16] hover:bg-[#33261f] text-amber-100 px-1.5 py-2 sm:px-3 sm:py-2.5 md:px-5 md:py-3.5 flex items-center justify-between gap-1 sm:gap-2 md:gap-3 text-left border-2 border-[#5a3f2d] min-w-0"
              >
                <span className="flex items-center gap-1 sm:gap-2 md:gap-3 font-pixel-header text-[7.5px] sm:text-[11px] md:text-[16px] leading-none whitespace-nowrap shrink-0">
                  <Settings className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-amber-300 shrink-0" />
                  <span>{isEn ? 'Settings' : '設定'}</span>
                </span>
              </button>
            </nav>

            {aiNotice && (
              <div className="bg-amber-950/90 border-2 border-amber-500 px-2 py-1.5 md:px-3 md:py-2 text-[9px] md:text-xs text-amber-200 break-words">
                {aiNotice}
              </div>
            )}

            <div className="pt-1.5 sm:pt-2.5 md:pt-3 border-t border-[#422f22] text-[7px] sm:text-[9px] md:text-[11px] leading-tight text-amber-200/70 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-0.5 sm:gap-x-2">
              <span className="break-words">
                {isEn
                  ? showTranslation
                    ? 'Language: English · ID Trans ON'
                    : 'Language: English'
                  : showTranslation
                    ? '言語：日本語 · 翻訳表示オン'
                    : '言語：日本語'}
              </span>
              <span className="tabular-nums whitespace-nowrap">
                {isEn
                  ? `Shifts: ${completedCount}/${TOTAL_DAILY_SHIFTS}`
                  : `完了シフト：${completedCount}/${TOTAL_DAILY_SHIFTS}`}
              </span>
            </div>
          </section>

          {/* Right Side: Detailed Pixel-Art Front Desk Scene */}
          <section
            aria-label={isEn ? 'ALPS HOTEL HAKUBA Front Desk Scene' : 'アルプスホテル白馬 フロントロビー'}
            className="md:col-span-8 min-w-0 pixel-panel bg-gradient-to-b from-[#251b18] via-[#342319] to-[#231710] flex flex-col justify-between overflow-hidden min-h-[210px] sm:min-h-[300px] md:min-h-[500px] relative"
          >
            {/* Upper Interior Wall */}
            <div className="relative flex-1 p-2 sm:p-4 md:p-6 flex flex-col justify-between min-w-0">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-x-0 bottom-0 h-[36%] bg-[#2d1d14] border-t-4 border-[#1b110c]" />
                <div className="absolute left-[22%] top-2 w-16 h-16 md:w-28 md:h-28 bg-amber-400/12 blur-xl rounded-full" />
                <div className="absolute right-[22%] top-2 w-16 h-16 md:w-28 md:h-28 bg-amber-400/12 blur-xl rounded-full" />
              </div>

              {/* Top Signboard Banner */}
              <div className="relative z-10 flex items-start justify-between gap-1 sm:gap-2 md:gap-3 flex-nowrap min-w-0">
                <div className="flex items-center gap-1 sm:gap-2 md:gap-3 shrink-0">
                  <div className="grid grid-cols-4 gap-0.5 sm:gap-1 bg-[#1d120d] border md:border-2 border-[#5c3e2c] p-0.5 sm:p-1 md:p-1.5">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div
                        key={i}
                        className="w-1 h-1.5 sm:w-1.5 sm:h-2 md:w-2 md:h-3 bg-amber-500/85 border border-amber-900"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-center w-7 h-5 sm:w-11 sm:h-9 md:w-14 md:h-11 bg-[#f5ebd6] border-2 md:border-4 border-[#5c3e2c] text-[#1c1917] font-pixel-header text-[5px] sm:text-[8px] md:text-[9px] leading-none tabular-nums">
                    21:00
                  </div>
                </div>

                <div className="bg-[#16263a] border md:border-2 border-[#d4a359] px-1 py-0.5 sm:px-2.5 sm:py-1.5 md:px-4 md:py-2 text-center shadow-[2px_2px_0_#0b111b] md:shadow-[3px_3px_0_#0b111b] min-w-0">
                  <div className="font-pixel-header text-[5px] sm:text-[9px] md:text-xs text-amber-200 tracking-normal sm:tracking-wider md:tracking-widest leading-tight sm:whitespace-nowrap">
                    {isEn ? 'ALPS HOTEL HAKUBA' : 'アルプスホテル白馬'}
                  </div>
                  <div className="text-[5px] sm:text-[8px] md:text-[11px] text-amber-100/80 mt-0.5 leading-tight sm:whitespace-nowrap">
                    {isEn ? 'FRONT DESK · RECEPTION' : 'フロント受付 · ロビー'}
                  </div>
                </div>
              </div>

              {/* Center Interior Backdrop */}
              <div className="relative z-10 flex-1 flex items-end justify-center gap-2 sm:gap-5 md:gap-10 pt-1.5 sm:pt-3 md:pt-4 min-w-0">
                <div className="block mb-1 sm:mb-2 md:mb-4 bg-[#0f172a] border-2 md:border-4 border-[#5c3e2c] shadow-[2px_2px_0_#0d0907] md:shadow-[4px_4px_0_#0d0907] p-0.5 md:p-1 shrink-0">
                  <svg
                    viewBox="0 0 96 64"
                    className="w-14 h-10 sm:w-28 sm:h-20 md:w-40 md:h-28"
                    shapeRendering="crispEdges"
                    aria-label={isEn ? 'Hakuba Mountain Window View' : '白馬連峰を望む窓'}
                  >
                    <rect x="0" y="0" width="96" height="64" fill="#0f213d" />
                    <rect x="0" y="24" width="96" height="20" fill="#1b365d" />
                    <rect x="14" y="8" width="2" height="2" fill="#fef3c7" />
                    <rect x="34" y="13" width="1" height="1" fill="#fde68a" />
                    <rect x="78" y="9" width="6" height="6" fill="#fef3c7" />
                    <rect x="64" y="15" width="2" height="2" fill="#fde68a" />
                    <polygon points="4,52 28,18 52,52" fill="#334155" />
                    <polygon points="22,27 28,18 34,27 30,26 28,29 25,26" fill="#f8fafc" />
                    <polygon points="36,52 64,14 92,52" fill="#475569" />
                    <polygon points="56,25 64,14 72,25 68,24 64,28 60,24" fill="#f8fafc" />
                    <rect x="10" y="44" width="4" height="12" fill="#0f3d2e" />
                    <rect x="8" y="48" width="8" height="8" fill="#14532d" />
                    <rect x="82" y="42" width="4" height="14" fill="#0f3d2e" />
                    <rect x="79" y="47" width="10" height="9" fill="#14532d" />
                    <rect x="47" y="0" width="2" height="64" fill="#5c3e2c" />
                    <rect x="0" y="34" width="96" height="2" fill="#5c3e2c" />
                  </svg>
                </div>

                {/* Welcoming Pixel Receptionist behind counter */}
                <div className="flex flex-col items-center shrink-0 -mb-3 sm:-mb-5 md:-mb-7">
                  <div className="relative z-10 -mb-1 sm:-mb-2 md:-mb-3 bg-[#1b130f]/95 border border-[#7c583c] px-1.5 sm:px-2 md:px-2.5 py-0.5 text-[7px] sm:text-[9px] md:text-[11px] text-amber-200 whitespace-nowrap leading-none">
                    {isEn ? 'Welcome!' : 'いらっしゃいませ！'}
                  </div>
                  <div className="animate-pixel-bob">
                    <ReceptionistPixelSprite className="w-[74px] h-[92px] sm:w-[122px] sm:h-[152px] md:w-[186px] md:h-[232px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)] md:drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]" />
                  </div>
                </div>

                {/* Right Interior Pine Plant */}
                <div className="hidden md:flex flex-col items-center mb-3 shrink-0">
                  <svg
                    viewBox="0 0 28 36"
                    className="w-16 h-20"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                  >
                    <rect x="10" y="24" width="8" height="10" fill="#7c2d12" />
                    <rect x="9" y="23" width="10" height="2" fill="#9a3412" />
                    <rect x="13" y="14" width="2" height="10" fill="#451a03" />
                    <rect x="8" y="11" width="12" height="5" fill="#15803d" />
                    <rect x="10" y="6" width="8" height="6" fill="#16a34a" />
                    <rect x="6" y="15" width="7" height="4" fill="#166534" />
                    <rect x="15" y="14" width="7" height="4" fill="#166534" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Foreground Wooden Reception Counter */}
            <div className="relative z-20 w-full bg-[#6d452c] border-t-4 border-[#9c6946] shadow-[inset_0_-6px_0_#462a19] px-1.5 py-1.5 sm:px-3.5 sm:py-2.5 md:px-6 md:py-3 flex items-end justify-between gap-1.5 sm:gap-3 md:gap-4 min-w-0">
              <div className="flex items-end gap-1.5 sm:gap-3 md:gap-4 min-w-0">
                <button
                  type="button"
                  onClick={onRingBell}
                  aria-label={isEn ? 'Ring Front Desk Bell' : '呼び鈴を鳴らす'}
                  className="group flex flex-col items-center gap-0.5 md:gap-1 focus-visible:outline-2 focus-visible:outline-amber-300 shrink-0"
                >
                  <ReceptionBellPixelIcon className="w-6 h-5 sm:w-8 sm:h-7 md:w-10 md:h-8 group-hover:-translate-y-0.5 transition-transform" />
                  <span className="text-[6.5px] sm:text-[9px] md:text-[10px] leading-none bg-[#241610]/90 text-amber-200 px-1 md:px-1.5 py-0.5 border border-[#4a3525]">
                    {isEn ? 'Bell' : 'ベル'}
                  </span>
                </button>

                <div className="bg-[#3b2516] border-2 border-[#7c5338] px-2 py-1 md:px-3 md:py-1.5 text-[9px] md:text-xs text-amber-100 hidden sm:block min-w-0">
                  <div className="text-[8px] md:text-[10px] text-amber-300 font-bold truncate">
                    {isEn ? 'FRONT DESK · RECEPTION' : 'フロント・レセプション'}
                  </div>
                  <div className="text-amber-100/85 truncate">
                    {isEn
                      ? 'Ready to welcome Hakuba leisure & business guests'
                      : '観光・ビジネスのお客様をお迎えしています'}
                  </div>
                </div>
              </div>

              <div className="bg-[#1c2633] border md:border-2 border-[#475569] px-1.5 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 flex items-center gap-1 sm:gap-2 md:gap-2.5 shrink-0">
                <PmsMonitorPixelIcon activeAlert={false} className="w-5 h-4 sm:w-8 sm:h-7 md:w-10 md:h-9 shrink-0" />
                <div className="text-left">
                  <div className="font-pixel-header text-[6px] sm:text-[8px] md:text-[9px] leading-tight text-emerald-300 whitespace-nowrap">
                    {isEn ? 'ALPS PMS' : 'アルプス PMS'}
                  </div>
                  <div className="text-[7px] sm:text-[9px] md:text-[11px] leading-tight text-slate-300 whitespace-nowrap">
                    {isEn ? 'Standby · Ready' : '待機中 · 準備完了'}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Unified 12-Shift Daily Path Modal (4x3 Grid) */}
      {isDailyPathOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isEn ? '12-Shift Daily Path' : '12日間フロント研修パス'}
          data-testid="daily-path-modal"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-2 sm:p-4 overflow-hidden"
        >
          <div className="pixel-panel bg-[#241913] max-w-[96vw] md:max-w-2xl w-full p-2.5 sm:p-4 md:p-7 space-y-2 sm:space-y-3 md:space-y-5 max-h-[94dvh] md:max-h-none flex flex-col overflow-y-auto no-scrollbar md:overflow-visible">
            <div className="shrink-0 flex items-start justify-between gap-2 md:gap-3 pb-1.5 sm:pb-2 md:pb-3 border-b border-[#4a3525]">
              <div className="min-w-0">
                <div className="text-[8px] sm:text-[10px] md:text-[11px] text-amber-300 font-bold uppercase tracking-wide md:tracking-wider leading-none">
                  {isEn
                    ? 'ALPS HOTEL HAKUBA · DAILY SHIFTS'
                    : 'アルプスホテル白馬 · 日別シフト'}
                </div>
                <h2 className="font-pixel-header text-[10px] sm:text-xs md:text-base text-[#fef6e4] leading-tight mt-0.5 md:mt-1 break-words">
                  {isEn ? 'Select Shift (1–12)' : 'シフトを選択（1〜12）'}
                </h2>
                {showTranslation && (
                  <p className="text-[9px] md:text-[11px] text-amber-200/80 mt-0.5 md:mt-1 leading-snug">
                    Pilih shift harian (1–12). Selesaikan shift untuk membuka hari berikutnya.
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3 shrink-0">
                <span className="text-[9px] sm:text-[10px] md:text-xs text-amber-200/80 tabular-nums whitespace-nowrap">
                  {isEn
                    ? `${completedCount}/${TOTAL_DAILY_SHIFTS} Cleared`
                    : `${completedCount}/${TOTAL_DAILY_SHIFTS} 完了`}
                </span>
                <button
                  type="button"
                  disabled={isLoadingAi}
                  onClick={() => setIsDailyPathOpen(false)}
                  aria-label={isEn ? 'Close Daily Path' : 'シフト選択を閉じる'}
                  className="pixel-btn bg-[#33241c] disabled:opacity-50 text-amber-200 p-1 md:p-1.5 shrink-0"
                >
                  <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                </button>
              </div>
            </div>

            {/* 4x3 Grid of Numeric Shift Cards */}
            <div
              role="grid"
              aria-label={isEn ? 'Shifts 1 to 12' : 'シフト1〜12'}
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
                          ? isEn
                            ? `Shift ${num}, Grade ${grade}`
                            : `シフト${num}、評価${grade}`
                          : isEn
                            ? `Start Shift ${num}`
                            : `シフト${num}を開始`
                        : isEn
                          ? `Shift ${num} Locked`
                          : `シフト${num}（ロック中）`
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
                {isEn
                  ? `Preparing Shift ${loadingShiftDay ?? frontierShift}...`
                  : `第${loadingShiftDay ?? frontierShift}日シフトを準備中...`}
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
                <span>{isEn ? 'Back' : '戻る'}</span>
              </button>

              {dailyProgress.debugUnlockAll && (
                <span className="text-[9px] md:text-[11px] text-sky-300 tabular-nums">
                  {isEn ? 'All Shifts Unlocked' : '全シフト解放中'}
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
          aria-label={isEn ? 'Game Settings' : '設定'}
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
                {isEn ? 'Settings' : '設定'}
              </h2>
              <button
                type="button"
                onClick={handleCloseSettings}
                aria-label={isEn ? 'Close Settings' : '設定を閉じる'}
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
                    <span>{isEn ? 'Training Language' : '研修言語'}</span>
                  </span>
                  <span className="text-[10px] font-normal text-amber-200/70">
                    {isEn ? 'English' : '日本語'}
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={isEn ? 'Language Selector' : '言語切替'}
                  className="grid grid-cols-2 gap-1.5 sm:gap-2"
                >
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
                    {isEn ? 'Japanese' : '日本語'}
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
                    {isEn ? 'English' : '英語'}
                  </button>
                </div>
              </div>

              {/* Symmetric 2x2 Toggle Grid Across All Devices */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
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

                {!isEn && (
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
                      {isEn ? 'Voice Narration' : '音声'}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">
                    {isEn ? (ttsEnabled ? 'ON' : 'OFF') : ttsEnabled ? 'オン' : 'オフ'}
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
                    <span className="truncate">{isEn ? 'Sound Effects' : '効果音'}</span>
                  </span>
                  <span className="font-bold shrink-0">
                    {isEn ? (sfxEnabled ? 'ON' : 'OFF') : sfxEnabled ? 'オン' : 'オフ'}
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
                      <span className="truncate">{isEn ? 'Reset Progress' : '進捗をリセット'}</span>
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
                      {isEn
                        ? 'Reset all unlocked shifts and saved ranks back to Shift 1?'
                        : '解放済みシフトと保存された評価ランクを第1日シフトに初期化しますか？'}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        data-testid="settings-cancel-reset"
                        onClick={() => setIsResetConfirmOpen(false)}
                        className="pixel-btn bg-[#2a1f18] text-amber-100 py-1.5 text-[10px] sm:text-xs"
                      >
                        {isEn ? 'Cancel' : 'キャンセル'}
                      </button>
                      <button
                        type="button"
                        data-testid="settings-confirm-reset"
                        onClick={() => {
                          onResetProgress();
                          setIsResetConfirmOpen(false);
                          setIsDebugRevealed(false);
                          setResetNotice(
                            isEn
                              ? 'Progress reset to Shift 1.'
                              : '進捗を第1日シフトにリセットしました。'
                          );
                        }}
                        className="pixel-btn bg-red-700 hover:bg-red-600 text-red-50 py-1.5 text-[10px] sm:text-xs font-bold"
                      >
                        {isEn ? 'Confirm Reset' : 'リセット確定'}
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
                      {isEn
                        ? 'Debug: Unlock All (1–12)'
                        : 'デバッグ：全シフト解放（1〜12）'}
                    </span>
                  </span>
                  <span className="font-bold shrink-0">
                    {isEn
                      ? dailyProgress.debugUnlockAll
                        ? 'ON'
                        : 'OFF'
                      : dailyProgress.debugUnlockAll
                        ? 'オン'
                        : 'オフ'}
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
                {isEn ? 'Save & Close' : '保存して閉じる'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
