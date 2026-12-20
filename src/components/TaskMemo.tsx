import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ClipboardList, Minus, Plus } from 'lucide-react';
import {
  AppLanguage,
  GuestScenario,
  PmsActionType,
  ReservationRecord,
  ScenarioStep,
} from '../types/game';
import { formatYen } from '../game/rules';
import {
  cleanEmbeddedJapaneseTerms,
  formatCompanyReceiptName,
  formatPmsActionIdLabel,
  formatPmsActionLabel,
  formatRoomTypeLabel,
  formatSmokingShort,
} from '../utils/i18n';

interface TaskMemoProps {
  language?: AppLanguage;
  scenario: GuestScenario;
  step: ScenarioStep;
  stepIdx: number;
  activeReservation?: ReservationRecord;
  completedPmsActions: PmsActionType[];
  isCollapsed: boolean;
  showTranslation?: boolean;
  onToggleCollapse: () => void;
}

export const TaskMemo: React.FC<TaskMemoProps> = ({
  language = 'ja',
  scenario,
  stepIdx,
  activeReservation,
  completedPmsActions,
  isCollapsed,
  showTranslation = false,
  onToggleCollapse,
}) => {
  const isEn = language === 'en';
  const scenarioPmsStep = scenario.steps.find((s) => s.waitFor === 'pms');
  const scenarioPmsActions = scenarioPmsStep?.requiredPmsActions || [];
  const pastPmsStep =
    stepIdx > scenario.steps.findIndex((s) => s.waitFor === 'pms') &&
    scenarioPmsStep !== undefined;

  const isActionDone = (act: PmsActionType) =>
    pastPmsStep || completedPmsActions.includes(act);

  const doneCount = scenarioPmsActions.filter(isActionDone).length;
  const totalCount = scenarioPmsActions.length;
  const exp = scenario.pmsExpectations;

  const paymentSummary = isEn
    ? !exp.paymentRequired
      ? 'Pre-paid / Settled'
      : exp.isDepositPreAuthOnly
        ? `Card Pre-Auth (${formatYen(exp.depositAmount ?? exp.totalBill)})`
        : exp.totalBill < 0
          ? `Deposit Refund (${formatYen(Math.abs(exp.totalBill))})`
          : scenario.preferredPayment === 'Cash'
            ? `Cash · Tendered ${formatYen(scenario.cashTendered ?? exp.totalBill)} (Bill ${formatYen(exp.totalBill)})`
            : `Credit Card (${formatYen(exp.totalBill)})`
    : !exp.paymentRequired
      ? '事前決済済（精算不要）'
      : exp.isDepositPreAuthOnly
        ? `カード事前承認 (${formatYen(exp.depositAmount ?? exp.totalBill)})`
        : exp.totalBill < 0
          ? `保証金ご返金 (${formatYen(Math.abs(exp.totalBill))})`
          : scenario.preferredPayment === 'Cash'
            ? `現金 · お預かり ${formatYen(scenario.cashTendered ?? exp.totalBill)}（請求 ${formatYen(exp.totalBill)}）`
            : `クレジットカード（${formatYen(exp.totalBill)}）`;

  const roomPlanText = isEn
    ? exp.roomPlanLabelEn ||
      cleanEmbeddedJapaneseTerms(exp.roomPlanLabel, 'en') ||
      exp.roomType
    : exp.roomPlanLabelJa ||
      exp.roomPlanLabel ||
      formatRoomTypeLabel(exp.roomType, 'ja');

  const summaryBase = isEn
    ? scenario.memoSummaryEn ||
      scenarioPmsStep?.pmsPromptHintEn ||
      cleanEmbeddedJapaneseTerms(
        scenario.memoSummaryId || scenarioPmsStep?.pmsPromptHintId,
        'en'
      )
    : scenario.memoSummaryJa || scenarioPmsStep?.pmsPromptHintJa || '';

  const rawSummaryId = scenario.memoSummaryId || scenarioPmsStep?.pmsPromptHintId;
  const summaryId = cleanEmbeddedJapaneseTerms(rawSummaryId, language);

  const firstCalcIdx = scenario.steps.findIndex(
    (s) => s.stepRole === 'calculation'
  );
  let lastCalcIdx = -1;
  scenario.steps.forEach((s, i) => {
    if (s.stepRole === 'calculation') lastCalcIdx = i;
  });
  const pmsStepIndex = scenario.steps.findIndex((s) => s.waitFor === 'pms');
  const firstClosingIdx = scenario.steps.findIndex(
    (s) => s.stepRole === 'closing'
  );
  let lastClosingIdx = -1;
  scenario.steps.forEach((s, i) => {
    if (s.stepRole === 'closing') lastClosingIdx = i;
  });
  const hasCalculationStep = firstCalcIdx !== -1;
  const openingDoneFromIdx = hasCalculationStep
    ? firstCalcIdx
    : pmsStepIndex !== -1
      ? pmsStepIndex
      : scenario.steps.length;
  const openingDone = stepIdx >= openingDoneFromIdx;
  const calcActive =
    hasCalculationStep && stepIdx >= firstCalcIdx && stepIdx <= lastCalcIdx;
  const calcDone = hasCalculationStep && stepIdx > lastCalcIdx;
  const closingActive =
    firstClosingIdx !== -1 &&
    stepIdx >= firstClosingIdx &&
    stepIdx <= lastClosingIdx;
  const closingDone = firstClosingIdx !== -1 && stepIdx > lastClosingIdx;

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const dragThumbRef = useRef<{
    pointerId: number;
    startY: number;
    startScrollTop: number;
  } | null>(null);
  const dragBgRef = useRef<{
    pointerId: number;
    startY: number;
    startScrollTop: number;
  } | null>(null);

  const [thumbMetrics, setThumbMetrics] = useState({
    overflowing: false,
    thumbHeight: 0,
    thumbTop: 0,
  });
  const [isScrolling, setIsScrolling] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollMetrics = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    const maxScroll = scrollHeight - clientHeight;
    if (maxScroll <= 1) {
      setThumbMetrics((prev) =>
        prev.overflowing ? { overflowing: false, thumbHeight: 0, thumbTop: 0 } : prev
      );
      return;
    }
    const trackHeight = trackRef.current?.clientHeight ?? Math.max(0, clientHeight - 8);
    const ratio = clientHeight / scrollHeight;
    const thumbHeight = Math.max(24, Math.round(trackHeight * ratio));
    const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
    const thumbTop = Math.round((scrollTop / maxScroll) * maxThumbTop);
    setThumbMetrics({
      overflowing: true,
      thumbHeight,
      thumbTop,
    });
  }, []);

  useEffect(() => {
    if (isCollapsed) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    updateScrollMetrics();
    const rafId = window.requestAnimationFrame(updateScrollMetrics);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollMetrics);
      observer.observe(el);
      if (el.firstElementChild) {
        observer.observe(el.firstElementChild);
      }
    }
    window.addEventListener('resize', updateScrollMetrics);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', updateScrollMetrics);
    };
  }, [
    isCollapsed,
    scenario.id,
    stepIdx,
    completedPmsActions.length,
    showTranslation,
    language,
    updateScrollMetrics,
  ]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  const handleContentScroll = () => {
    updateScrollMetrics();
    setIsScrolling(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setIsScrolling(false);
    }, 700);
  };

  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = scrollContainerRef.current;
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragThumbRef.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
      startScrollTop: el.scrollTop,
    };
    setIsDragging(true);
  };

  const handleThumbPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragThumbRef.current;
    const el = scrollContainerRef.current;
    const track = trackRef.current;
    if (!state || state.pointerId !== e.pointerId || !el || !track) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    const maxThumbTop = Math.max(1, track.clientHeight - thumbMetrics.thumbHeight);
    const deltaY = e.clientY - state.startY;
    el.scrollTop = state.startScrollTop + (deltaY / maxThumbTop) * maxScroll;
  };

  const handleThumbPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragThumbRef.current?.pointerId === e.pointerId) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragThumbRef.current = null;
      setIsDragging(false);
    }
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || e.target !== e.currentTarget) return;
    const el = scrollContainerRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = track.getBoundingClientRect();
    const clickY = e.clientY - rect.top - thumbMetrics.thumbHeight / 2;
    const maxThumbTop = Math.max(1, rect.height - thumbMetrics.thumbHeight);
    const ratio = Math.max(0, Math.min(1, clickY / maxThumbTop));
    el.scrollTop = ratio * (el.scrollHeight - el.clientHeight);
  };

  const handleBgPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (
      !target ||
      target.closest('button, a, input, select, textarea, label, [data-custom-scrollbar]')
    ) {
      return;
    }
    const isDragZone =
      target === e.currentTarget || target.hasAttribute('data-memo-drag-bg');
    if (!isDragZone) return;
    const el = scrollContainerRef.current;
    if (!el || el.scrollHeight <= el.clientHeight + 1) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragBgRef.current = {
      pointerId: e.pointerId,
      startY: e.clientY,
      startScrollTop: el.scrollTop,
    };
    setIsDragging(true);
  };

  const handleBgPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragBgRef.current;
    const el = scrollContainerRef.current;
    if (!state || state.pointerId !== e.pointerId || !el) return;
    el.scrollTop = state.startScrollTop - (e.clientY - state.startY);
  };

  const handleBgPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragBgRef.current?.pointerId === e.pointerId) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      dragBgRef.current = null;
      setIsDragging(false);
    }
  };

  return (
    <aside
      aria-label={isEn ? 'Task Memo' : '対応メモ'}
      data-testid="floating-task-memo"
      className={
        isCollapsed
          ? 'pointer-events-auto'
          : 'group/memo w-72 sm:w-80 pixel-panel bg-[#211913]/95 border-2 border-amber-400 text-[#fef6e4] shadow-2xl pointer-events-auto max-h-[220px] sm:max-h-[240px] flex flex-col overflow-hidden'
      }
    >
      {/* Memo Header (Minimal toggle-only when collapsed; full header when expanded) */}
      {isCollapsed ? (
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-expanded={false}
          aria-label={isEn ? 'Expand task memo' : '対応メモを開く'}
          className="pixel-btn bg-[#2e2118]/95 hover:bg-[#4e3a2c] border-2 border-amber-400 text-amber-200 px-2 py-1 text-[11px] font-mono flex items-center gap-0.5 shadow-xl shrink-0"
        >
          <span>[</span>
          <Plus className="w-3 h-3" />
          <span>]</span>
        </button>
      ) : (
        <div className="shrink-0 bg-[#2e2118] border-b-2 border-amber-500/60 px-2.5 py-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <ClipboardList className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="font-pixel-jp text-xs font-bold text-amber-200 truncate">
              {isEn ? 'Task Memo' : '対応メモ'}
            </span>
            {totalCount > 0 && (
              <span
                className={`px-1.5 py-0.5 text-[10px] font-bold border tabular-nums ${
                  doneCount === totalCount
                    ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                    : 'bg-[#1a130f] border-amber-600/70 text-amber-300'
                }`}
              >
                {doneCount}/{totalCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-expanded={true}
            aria-label={isEn ? 'Collapse task memo' : '対応メモをたたむ'}
            className="pixel-btn bg-[#3d2d22] hover:bg-[#4e3a2c] text-amber-200 px-1.5 py-0.5 text-[11px] font-mono flex items-center gap-0.5 shrink-0"
          >
            <span>[</span>
            <Minus className="w-3 h-3" />
            <span>]</span>
          </button>
        </div>
      )}

      {/* Collapsible Content with Hidden Native Scrollbar + Custom Translucent Overlay Thumb */}
      {!isCollapsed && (
        <div className="relative flex-1 min-h-0 flex">
          <div
            ref={scrollContainerRef}
            onScroll={handleContentScroll}
            onPointerDown={handleBgPointerDown}
            onPointerMove={handleBgPointerMove}
            onPointerUp={handleBgPointerUp}
            onPointerCancel={handleBgPointerUp}
            data-memo-drag-bg="true"
            className={`flex-1 min-h-0 p-2.5 pr-3.5 space-y-2 text-[11px] leading-snug overflow-y-auto no-scrollbar ${
              isDragging ? 'cursor-grabbing select-none' : ''
            }`}
          >
            {/* Guest Specs */}
            <div
              data-memo-drag-bg="true"
              className="bg-[#16100c] border border-[#4a3525] p-2 space-y-1"
            >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-amber-300 truncate">
                {scenario.guestName}
              </span>
              <span className="font-mono text-[10px] text-emerald-300 shrink-0">
                {activeReservation?.bookingCode ||
                  (scenario.category === 'walkin'
                    ? isEn
                      ? 'Walk-in'
                      : '当日受付'
                    : isEn
                      ? 'No Ref'
                      : '予約番号なし')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-amber-100/90">
              <span className="px-1.5 py-0.5 bg-[#2a1f18] border border-[#5c4030]">
                {roomPlanText} · {formatSmokingShort(exp.smoking, language)}
              </span>
              <span className="px-1.5 py-0.5 bg-[#2a1f18] border border-[#5c4030]">
                {isEn
                  ? `${exp.nights} ${exp.nights === 1 ? 'Night' : 'Nights'}`
                  : `${exp.nights}泊`}
              </span>
              {exp.highFloor && (
                <span className="px-1.5 py-0.5 bg-sky-950 border border-sky-500 text-sky-200">
                  {isEn ? 'High Floor (5F+)' : '高層階 (5F+)'}
                </span>
              )}
              {exp.quiet && (
                <span className="px-1.5 py-0.5 bg-emerald-950 border border-emerald-500 text-emerald-200">
                  {isEn ? 'Quiet Room' : '静かな部屋'}
                </span>
              )}
            </div>

            <div className="text-emerald-200/90">
              <span className="text-amber-300/80 font-bold">
                {isEn ? 'Payment: ' : '精算：'}
              </span>
              {paymentSummary}
            </div>

            {exp.companyReceiptName && (
              <div className="text-amber-200">
                <span className="text-amber-300 font-bold">
                  {isEn ? 'Receipt Payee: ' : '領収書宛名：'}
                </span>
                <span className="font-bold">
                  {formatCompanyReceiptName(exp.companyReceiptName, language)}
                </span>
              </div>
            )}

            {summaryBase && (
              <div className="pt-1 border-t border-[#3b2a1e] text-amber-100/85">
                {summaryBase}
              </div>
            )}
            {showTranslation && summaryId && (
              <div className="text-amber-200/75 text-[10px]">
                {summaryId}
              </div>
            )}
          </div>

            {/* Live Checklist */}
            <div data-memo-drag-bg="true" className="space-y-1">
            <div className="text-[10px] uppercase tracking-wider text-amber-300/80 font-bold">
              {isEn
                ? `Procedure Checklist (${doneCount}/${totalCount} PMS)`
                : `対応手順チェック（${doneCount}/${totalCount} PMS）`}
            </div>

            <div
              className={`px-2 py-1 border flex items-center gap-1.5 ${
                openingDone
                  ? 'bg-emerald-950/60 border-emerald-600/70 text-emerald-200'
                  : 'bg-[#2a1f15] border-amber-400 text-amber-200'
              }`}
            >
              <span className="font-mono text-xs shrink-0">
                {openingDone ? '☑' : '☐'}
              </span>
              <span>
                {isEn
                  ? 'Greet & Assist Guest Request'
                  : 'お客様のお迎え・ご用件確認'}
              </span>
            </div>

            {hasCalculationStep && (
              <div
                className={`px-2 py-1 border flex items-center gap-1.5 ${
                  calcDone
                    ? 'bg-emerald-950/60 border-emerald-600/70 text-emerald-200'
                    : calcActive
                      ? 'bg-[#2a1f15] border-amber-400 text-amber-200'
                      : 'bg-[#1a130f] border-amber-600/60 text-amber-100/80'
                }`}
              >
                <span className="font-mono text-xs shrink-0">
                  {calcDone ? '☑' : '☐'}
                </span>
                <span>
                  {isEn
                    ? 'Calculate & Explain Charges'
                    : '料金計算・ご説明'}
                </span>
              </div>
            )}

            {scenarioPmsActions.map((act) => {
              const done = isActionDone(act);
              return (
                <div
                  key={act}
                  className={`px-2 py-1 border flex items-center gap-1.5 ${
                    done
                      ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 line-through opacity-85'
                      : stepIdx === pmsStepIndex
                        ? 'bg-[#121c2b]/90 border-emerald-400 text-sky-100'
                        : 'bg-[#121c2b]/90 border-[#334e70] text-sky-100/80'
                  }`}
                >
                  <span className="font-mono text-xs shrink-0">
                    {done ? '☑' : '☐'}
                  </span>
                  <span>
                    {formatPmsActionLabel(act, language)}
                    {showTranslation && ` (${formatPmsActionIdLabel(act)})`}
                  </span>
                </div>
              );
            })}

            {firstClosingIdx !== -1 && (
              <div
                className={`px-2 py-1 border flex items-center gap-1.5 ${
                  closingDone
                    ? 'bg-emerald-950/60 border-emerald-600/70 text-emerald-200'
                    : closingActive
                      ? 'bg-[#2a1f15] border-amber-400 text-amber-200'
                      : 'bg-[#1a130f] border-amber-600/60 text-amber-100/80'
                }`}
              >
                <span className="font-mono text-xs shrink-0">
                  {closingDone ? '☑' : '☐'}
                </span>
                <span>
                  {isEn
                    ? 'Hand Over Key/Receipt & Close'
                    : '鍵・領収書のお渡し・お見送り'}
                </span>
              </div>
            )}
            </div>
          </div>

          {/* Custom Translucent Overlay Scrollbar Thumb (Hidden until hover/scroll/drag) */}
          {thumbMetrics.overflowing && (
            <div
              ref={trackRef}
              data-custom-scrollbar="true"
              onPointerDown={handleTrackPointerDown}
              aria-hidden="true"
              className={`absolute top-1 bottom-1 right-0.5 w-2.5 flex justify-center transition-opacity duration-150 ${
                isDragging || isScrolling
                  ? 'opacity-100'
                  : 'opacity-0 group-hover/memo:opacity-100'
              }`}
            >
              <div
                onPointerDown={handleThumbPointerDown}
                onPointerMove={handleThumbPointerMove}
                onPointerUp={handleThumbPointerUp}
                onPointerCancel={handleThumbPointerUp}
                style={{
                  height: `${thumbMetrics.thumbHeight}px`,
                  transform: `translateY(${thumbMetrics.thumbTop}px)`,
                }}
                className={`w-1.5 rounded-sm border border-[#120c08]/80 transition-colors touch-none ${
                  isDragging
                    ? 'bg-amber-300/80 cursor-grabbing'
                    : 'bg-amber-400/40 hover:bg-amber-300/65 cursor-grab'
                }`}
              />
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
