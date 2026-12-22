import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  ChevronUp,
  ChevronsDownUp,
  ChevronsUpDown,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { AppLanguage, KamusCategory, KamusEntry } from '../types/game';
import {
  filterKamusEntries,
  formatKamusCategoryLabel,
  KAMUS_CATEGORIES,
} from '../data/dictionary';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';
import { stopSpeech } from '../utils/audio';
import { cleanEmbeddedJapaneseTerms, t3 } from '../utils/i18n';

function stripTrailingPeriod(text: string): string {
  return text.trim().replace(/[。．.]+$/, '');
}

function normalizeContextClauseEn(context: string): string {
  const trimmed = stripTrailingPeriod(context);
  if (!trimmed) return '';
  const withoutLead = trimmed.replace(/^(?:Used|Spoken|Commonly used)\s+/i, '');
  if (/^[A-Z]{2,}\b/.test(withoutLead)) {
    return withoutLead;
  }
  return withoutLead.charAt(0).toLowerCase() + withoutLead.slice(1);
}

function normalizeContextClauseId(context: string): string {
  const trimmed = stripTrailingPeriod(context);
  if (!trimmed) return '';
  const withoutLead = trimmed.replace(
    /^(?:Dipakai|Diucapkan|Digunakan)\s+/i,
    ''
  );
  if (/^[A-Z]{2,}\b/.test(withoutLead)) {
    return withoutLead;
  }
  return withoutLead.charAt(0).toLowerCase() + withoutLead.slice(1);
}

function buildCompactDetailLine(
  meaning: string | undefined,
  context: string | undefined,
  language: AppLanguage
): string {
  const cleanMeaning = meaning?.trim() ?? '';
  const cleanContext = context?.trim() ?? '';
  if (!cleanMeaning && !cleanContext) return '';
  if (!cleanMeaning) return cleanContext;
  if (!cleanContext) return cleanMeaning;

  const baseMeaning = stripTrailingPeriod(cleanMeaning);
  const baseContext = stripTrailingPeriod(cleanContext);
  if (baseMeaning.toLowerCase() === baseContext.toLowerCase()) {
    return cleanMeaning;
  }

  if (language === 'en') {
    const overlapMatch = baseMeaning.match(/^(.*?\bused before)\b.*$/i);
    if (overlapMatch && /^used before\s+/i.test(baseContext)) {
      const rest = baseContext.replace(/^used before\s+/i, '');
      return `${overlapMatch[1]} ${rest}.`;
    }
    const clause = normalizeContextClauseEn(baseContext);
    const keepQuotes = /["”]$/.test(cleanMeaning);
    const head = keepQuotes ? cleanMeaning : baseMeaning;
    return clause ? `${head} — ${clause}.` : cleanMeaning;
  }

  if (language === 'id') {
    const clause = normalizeContextClauseId(baseContext);
    const keepQuotes = /["”]$/.test(cleanMeaning);
    const head = keepQuotes ? cleanMeaning : baseMeaning;
    return clause ? `${head} — ${clause}.` : cleanMeaning;
  }

  return `${baseMeaning}（${baseContext}）`;
}

interface KamusModalProps {
  entries: KamusEntry[];
  language?: AppLanguage;
  showFurigana: boolean;
  showTranslation?: boolean;
  onToggleFurigana: () => void;
  onSpeakWord: (spokenText: string) => void;
  onClose: () => void;
}

export const KamusModal: React.FC<KamusModalProps> = ({
  entries,
  language = 'id',
  showFurigana,
  showTranslation = false,
  onToggleFurigana,
  onSpeakWord,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | KamusCategory>('Semua');
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());
  const [truncatedIds, setTruncatedIds] = useState<Set<string>>(() => new Set());
  const phraseRefs = useRef<Map<string, HTMLSpanElement>>(new Map());
  const prevLanguageRef = useRef<AppLanguage>(language);

  const isId = language === 'id';
  const isEn = language === 'en';
  const isJa = language === 'ja';

  const handleClose = useCallback(() => {
    stopSpeech();
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose]);

  // Cancel any active TTS utterance or pending timers if the modal unmounts
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  // Reset expanded rows and cancel speech when language switches
  useEffect(() => {
    if (prevLanguageRef.current !== language) {
      prevLanguageRef.current = language;
      stopSpeech();
      setExpandedIds(new Set());
    }
  }, [language]);

  const filtered = useMemo(
    () => filterKamusEntries(entries, searchQuery, selectedCategory, language),
    [entries, searchQuery, selectedCategory, language]
  );

  // Check whether any expanded row's header phrase is actually truncated
  useEffect(() => {
    if (expandedIds.size === 0) {
      setTruncatedIds((prev) => (prev.size === 0 ? prev : new Set()));
      return;
    }

    const measure = () => {
      const next = new Set<string>();
      expandedIds.forEach((id) => {
        const el = phraseRefs.current.get(id);
        if (el && el.scrollWidth > el.clientWidth + 1) {
          next.add(id);
        }
      });
      setTruncatedIds((prev) => {
        if (prev.size === next.size && [...prev].every((id) => next.has(id))) {
          return prev;
        }
        return next;
      });
    };

    const rafId = window.requestAnimationFrame(measure);
    window.addEventListener('resize', measure);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
    };
  }, [expandedIds, filtered, language]);

  const allFilteredExpanded =
    filtered.length > 0 && filtered.every((entry) => expandedIds.has(entry.id));

  const handleSearchChange = (value: string) => {
    stopSpeech();
    setSearchQuery(value);
    setExpandedIds(new Set());
  };

  const handleCategoryChange = (cat: 'Semua' | KamusCategory) => {
    stopSpeech();
    setSelectedCategory(cat);
    setExpandedIds(new Set());
  };

  const handleToggleRow = (id: string) => {
    stopSpeech();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    stopSpeech();
    if (allFilteredExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(filtered.map((entry) => entry.id)));
    }
  };

  const handleListen = (spokenText: string) => {
    stopSpeech();
    onSpeakWord(spokenText);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(
        language,
        'Kamus Perhotelan',
        'Hospitality Phrasebook',
        '接客表現・用語辞典'
      )}
      data-testid="kamus-modal"
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-1.5 sm:p-3 md:p-5"
    >
      <div className="pixel-panel bg-[#211712] text-[#fef6e4] w-full max-w-4xl max-h-[92dvh] min-h-0 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="shrink-0 bg-[#160f0c] border-b-2 border-[#5c3e2c] px-3 sm:px-4 py-1.5 sm:py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BookMarked className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h2 className="font-pixel-header text-[11px] sm:text-xs md:text-sm text-amber-300 leading-tight truncate">
                {t3(
                  language,
                  'KAMUS PERHOTELAN',
                  'HOSPITALITY PHRASEBOOK',
                  '接客表現・用語辞典'
                )}
              </h2>
              <p className="text-[10px] sm:text-xs text-amber-100/75 mt-0.5 leading-tight tabular-nums truncate">
                {t3(
                  language,
                  `ALPS HOTEL HAKUBA · ${filtered.length} dari ${entries.length} entri skenario & PMS`,
                  `ALPS HOTEL HAKUBA · ${filtered.length} of ${entries.length} scenario & PMS entries`,
                  `アルプスホテル白馬 · 全${entries.length}件中 ${filtered.length}件を表示`
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isJa && (
              <button
                type="button"
                onClick={onToggleFurigana}
                aria-pressed={showFurigana}
                className={`pixel-btn px-2 sm:px-2.5 py-1 text-[10px] sm:text-xs whitespace-nowrap shrink-0 ${
                  showFurigana
                    ? 'bg-sky-800 text-sky-50'
                    : 'bg-[#2c2019] text-amber-200/80'
                }`}
              >
                ふりがな：{showFurigana ? 'オン' : 'オフ'}
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              aria-label={t3(
                language,
                'Tutup Kamus Perhotelan',
                'Close Phrasebook',
                '辞典を閉じる'
              )}
              className="pixel-btn bg-[#33241c] text-amber-100 p-1 sm:p-1.5"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>

        {/* Search & Single-Row Category Filter Toolbar */}
        <div className="shrink-0 bg-[#1b130f] border-b-2 border-[#422f22] px-3 sm:px-4 py-1.5 sm:py-2 space-y-1.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300/70 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={t3(
                language,
                'Cari frasa hotel, definisi, atau istilah PMS...',
                'Search English phrases, definitions, or PMS terms...',
                '日本語・読み・意味・PMS用語を検索...'
              )}
              aria-label={t3(
                language,
                'Cari entri kamus',
                'Search phrasebook entries',
                '辞典を検索'
              )}
              className="w-full bg-[#120d0a] border-2 border-[#5c3e2c] focus:border-amber-400 outline-none pl-8 pr-2.5 py-1 sm:py-1.5 text-[11px] sm:text-xs text-[#fef6e4] placeholder:text-amber-100/40"
            />
          </div>

          <div
            role="tablist"
            aria-label={t3(
              language,
              'Kategori Kamus',
              'Phrasebook Categories',
              '辞典カテゴリ'
            )}
            className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-1 sm:gap-1.5"
          >
            {KAMUS_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`pixel-btn px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-600 text-amber-50 border-amber-300'
                      : 'bg-[#2a1e17] text-amber-100/80 hover:text-amber-50'
                  }`}
                >
                  {formatKamusCategoryLabel(cat, language)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Accordion Entries List */}
        <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-2 sm:p-3 pb-3">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-xs sm:text-sm text-amber-100/70">
              {t3(
                language,
                `Tidak ada entri kamus yang cocok dengan "${searchQuery}".`,
                `No phrasebook entries match "${searchQuery}".`,
                `「${searchQuery}」に一致する表現は見つかりませんでした。`
              )}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#3d2b1f] border-2 border-[#4e3626] bg-[#291d16]">
              {filtered.map((entry) => {
                const isExpanded = expandedIds.has(entry.id);
                const panelId = `kamus-detail-${entry.id}`;
                const plainPhrase = isId
                  ? entry.phrasePlayId ??
                    cleanEmbeddedJapaneseTerms(entry.meaningId, 'id')
                  : isEn
                    ? entry.phraseEn ?? entry.meaningEn ?? ''
                    : stripFurigana(entry.wordJa);
                const categoryLabel = formatKamusCategoryLabel(
                  entry.category,
                  language
                );
                const sourceLabel = t3(
                  language,
                  entry.source === 'ai'
                    ? 'AI Dinamis'
                    : entry.source === 'pms'
                      ? 'PMS Hotel'
                      : 'Skenario',
                  entry.source === 'ai'
                    ? 'AI Dynamic'
                    : entry.source === 'pms'
                      ? 'PMS Hotel'
                      : 'Scenario',
                  entry.source === 'ai'
                    ? 'AI生成'
                    : entry.source === 'pms'
                      ? 'PMS用語'
                      : '接客シナリオ'
                );
                const pillLabel =
                  entry.source === 'pms'
                    ? 'PMS'
                    : entry.source === 'ai'
                      ? t3(language, 'AI', 'AI', 'AI生成')
                      : categoryLabel;
                const pillClasses =
                  entry.source === 'pms'
                    ? 'bg-emerald-950/80 border-emerald-700/70 text-emerald-300'
                    : entry.source === 'ai'
                      ? 'bg-sky-950/80 border-sky-700/70 text-sky-300'
                      : 'bg-[#1c130e] border-[#5c3e2c] text-amber-300/90';

                const primaryMeaning = isId
                  ? entry.meaningPlayId || entry.phrasePlayId || ''
                  : isEn
                    ? entry.meaningEn || entry.phraseEn || ''
                    : entry.meaningJa || entry.readingKana;
                const primaryContext = isId
                  ? entry.contextPlayId || ''
                  : isEn
                    ? entry.contextEn || ''
                    : entry.contextJa || '';

                return (
                  <article
                    key={entry.id}
                    data-testid="kamus-entry-card"
                    className={isExpanded ? 'bg-[#30221a]' : 'bg-[#291d16]'}
                  >
                    {/* Slim Collapsed / Header Row */}
                    <div
                      onClick={() => handleToggleRow(entry.id)}
                      className="flex items-center px-3 py-2 gap-2 hover:bg-[#36261d] transition-colors cursor-pointer"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleRow(entry.id);
                        }}
                        className="flex-1 min-w-0 flex items-center gap-2 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
                      >
                        <span
                          className={`shrink-0 max-w-[104px] sm:max-w-[150px] truncate border px-1.5 py-0.5 text-[10px] leading-none font-medium ${pillClasses}`}
                          title={`${categoryLabel} · ${sourceLabel}`}
                        >
                          {pillLabel}
                        </span>
                        <span
                          ref={(node) => {
                            if (node) {
                              phraseRefs.current.set(entry.id, node);
                            } else {
                              phraseRefs.current.delete(entry.id);
                            }
                          }}
                          title={plainPhrase}
                          className={`flex-1 min-w-0 truncate text-xs sm:text-sm text-[#fef6e4] leading-snug ${
                            isJa ? 'font-pixel-jp' : 'font-semibold'
                          }`}
                        >
                          {plainPhrase}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleListen(plainPhrase);
                        }}
                        aria-label={t3(
                          language,
                          `Dengarkan: ${plainPhrase}`,
                          `Listen to ${plainPhrase}`,
                          `音声を再生：${plainPhrase}`
                        )}
                        className="pixel-btn bg-[#1f352e] hover:bg-[#2a483e] text-emerald-200 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-[11px] flex items-center gap-1 shrink-0"
                      >
                        <Volume2 className="w-3 h-3 shrink-0" />
                        <span className="hidden min-[380px]:inline">
                          {t3(language, 'Dengar', 'Listen', '聴く')}
                        </span>
                      </button>

                      <span
                        aria-hidden="true"
                        className="shrink-0 text-amber-300/80 flex items-center"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    {/* Expanded Detail Panel */}
                    {isExpanded && (() => {
                      const isHeaderTruncated = truncatedIds.has(entry.id);
                      const needsFuriganaLine =
                        isJa && showFurigana && entry.wordJa.includes('[');
                      const showFullPhrase = isHeaderTruncated || needsFuriganaLine;
                      const mergedDetail = buildCompactDetailLine(
                        primaryMeaning,
                        primaryContext,
                        language
                      );
                      const mergedIdHint =
                        !isId && showTranslation
                          ? buildCompactDetailLine(
                              entry.meaningId,
                              entry.contextId,
                              'en'
                            )
                          : '';
                      const shortSource = t3(
                        language,
                        entry.source === 'ai'
                          ? 'AI'
                          : entry.source === 'pms'
                            ? 'PMS'
                            : 'Skenario',
                        entry.source === 'ai'
                          ? 'AI'
                          : entry.source === 'pms'
                            ? 'PMS'
                            : 'Scenario',
                        sourceLabel
                      );

                      return (
                        <div
                          id={panelId}
                          data-testid="kamus-entry-detail"
                          className="px-3 py-1.5 bg-[#1e1510] border-t border-[#422f22] space-y-1"
                        >
                          {showFullPhrase && (
                            <div
                              className={`text-xs text-[#fef6e4] leading-snug break-words ${
                                isJa ? 'font-pixel-jp leading-relaxed' : 'font-semibold'
                              }`}
                            >
                              {isJa ? (
                                <FuriganaText
                                  text={entry.wordJa}
                                  showFurigana={showFurigana}
                                />
                              ) : (
                                plainPhrase
                              )}
                            </div>
                          )}

                          {mergedDetail && (
                            <p className="text-[11px] sm:text-xs text-amber-100/85 leading-snug">
                              <span className="text-[10px] text-amber-300/70 font-medium mr-1">
                                {shortSource} ·
                              </span>
                              <span>{mergedDetail}</span>
                            </p>
                          )}

                          {mergedIdHint && (
                            <p className="text-[10px] sm:text-[11px] text-amber-300/80 leading-snug border-t border-[#3a291e] pt-1">
                              {mergedIdHint}
                            </p>
                          )}
                        </div>
                      );
                    })()}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 bg-[#160f0c] border-t-2 border-[#422f22] px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 text-[10px] sm:text-xs text-amber-200/75">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={handleToggleAll}
              disabled={filtered.length === 0}
              data-testid="kamus-toggle-all"
              className="pixel-btn bg-[#2a1e17] hover:bg-[#3a2a20] disabled:opacity-40 disabled:cursor-not-allowed text-amber-100 px-2.5 py-1 text-[10px] sm:text-[11px] flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              {allFilteredExpanded ? (
                <>
                  <ChevronsDownUp className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {t3(language, 'Tutup semua', 'Collapse all', 'すべて閉じる')}
                  </span>
                </>
              ) : (
                <>
                  <ChevronsUpDown className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {t3(language, 'Buka semua', 'Expand all', 'すべて開く')}
                  </span>
                </>
              )}
            </button>
            <span className="hidden md:inline truncate text-[11px] text-amber-200/65">
              {t3(
                language,
                'Disusun otomatis dari skenario resepsionis, dialog staf, dan alur PMS.',
                'Compiled from front-desk scenarios, staff lines, and PMS workflows.',
                '接客シナリオ・スタッフ表現・PMS業務から自動収録。'
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="pixel-btn bg-[#33241c] hover:bg-[#422f24] text-amber-100 px-3 sm:px-4 py-1 text-[10px] sm:text-xs shrink-0"
          >
            {t3(language, 'Tutup', 'Close', '閉じる')}
          </button>
        </div>
      </div>
    </div>
  );
};
