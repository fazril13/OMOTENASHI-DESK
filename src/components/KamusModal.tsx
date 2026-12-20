import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, Volume2, X } from 'lucide-react';
import { AppLanguage, KamusCategory, KamusEntry } from '../types/game';
import {
  filterKamusEntries,
  formatKamusCategoryLabel,
  KAMUS_CATEGORIES,
} from '../data/dictionary';
import { FuriganaText } from './FuriganaText';
import { stripFurigana } from '../utils/furigana';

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
  language = 'ja',
  showFurigana,
  showTranslation = false,
  onToggleFurigana,
  onSpeakWord,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | KamusCategory>('Semua');

  const isEn = language === 'en';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const filtered = useMemo(
    () => filterKamusEntries(entries, searchQuery, selectedCategory, language),
    [entries, searchQuery, selectedCategory, language]
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isEn ? 'Hospitality Phrasebook' : '接客表現・用語辞典'
      }
      data-testid="kamus-modal"
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-2 sm:p-5"
    >
      <div className="pixel-panel bg-[#211712] text-[#fef6e4] w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-[#160f0c] border-b-2 border-[#5c3e2c] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BookMarked className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <h2 className="font-pixel-header text-xs sm:text-sm text-amber-300">
                {isEn ? 'HOSPITALITY PHRASEBOOK' : '接客表現・用語辞典'}
              </h2>
              <p className="text-xs text-amber-100/75 mt-0.5 tabular-nums">
                {isEn
                  ? `ALPS HOTEL HAKUBA · ${filtered.length} of ${entries.length} scenario & PMS entries`
                  : `アルプスホテル白馬 · 全${entries.length}件中 ${filtered.length}件を表示`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isEn && (
              <button
                type="button"
                onClick={onToggleFurigana}
                aria-pressed={showFurigana}
                className={`pixel-btn px-3 py-1.5 text-xs whitespace-nowrap shrink-0 ${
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
              onClick={onClose}
              aria-label={isEn ? 'Close Phrasebook' : '辞典を閉じる'}
              className="pixel-btn bg-[#33241c] text-amber-100 p-1.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#1b130f] border-b-2 border-[#422f22] px-4 sm:px-6 py-3 space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 text-amber-300/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search English phrases, definitions, or PMS terms (e.g., receipt, passport, deposit)...'
                  : '日本語・読み・意味・PMS用語を検索（例：領収書、パスポート、お待ちください）...'
              }
              aria-label={isEn ? 'Search phrasebook entries' : '辞典を検索'}
              className="w-full bg-[#120d0a] border-2 border-[#5c3e2c] focus:border-amber-400 outline-none pl-9 pr-3 py-2 text-xs sm:text-sm text-[#fef6e4] placeholder:text-amber-100/40"
            />
          </div>

          <div
            role="tablist"
            aria-label={isEn ? 'Phrasebook Categories' : '辞典カテゴリ'}
            className="flex flex-wrap items-center gap-1.5"
          >
            {KAMUS_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`pixel-btn px-3 py-1.5 text-xs whitespace-nowrap shrink-0 ${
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

        {/* Vocabulary Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-sm text-amber-100/70">
              {isEn
                ? `No phrasebook entries match "${searchQuery}".`
                : `「${searchQuery}」に一致する表現は見つかりませんでした。`}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filtered.map((entry) => {
                const spokenText = isEn
                  ? entry.phraseEn ?? entry.meaningEn ?? ''
                  : stripFurigana(entry.wordJa);
                const sourceLabel = isEn
                  ? entry.source === 'ai'
                    ? 'AI Dynamic'
                    : entry.source === 'pms'
                      ? 'PMS Hotel'
                      : 'Scenario'
                  : entry.source === 'ai'
                    ? 'AI生成'
                    : entry.source === 'pms'
                      ? 'PMS用語'
                      : '接客シナリオ';
                const primaryMeaning = isEn
                  ? entry.meaningEn || entry.phraseEn || ''
                  : entry.meaningJa || entry.readingKana;
                const primaryContext = isEn
                  ? entry.contextEn || ''
                  : entry.contextJa || '';

                return (
                  <article
                    key={entry.id}
                    data-testid="kamus-entry-card"
                    className="bg-[#291d16] border-2 border-[#4e3626] p-3.5 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-amber-300/80 mb-1.5">
                        <span className="truncate">
                          {formatKamusCategoryLabel(entry.category, language)} ·{' '}
                          {sourceLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSpeakWord(spokenText)}
                          aria-label={
                            isEn
                              ? `Listen to ${spokenText}`
                              : `音声を再生：${spokenText}`
                          }
                          className="pixel-btn bg-[#1f352e] hover:bg-[#2a483e] text-emerald-200 px-2 py-1 text-[11px] flex items-center gap-1 shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{isEn ? 'Listen' : '聴く'}</span>
                        </button>
                      </div>

                      {isEn ? (
                        <div className="text-base sm:text-lg text-[#fef6e4] leading-snug font-semibold">
                          {entry.phraseEn}
                        </div>
                      ) : (
                        <div className="text-base sm:text-lg text-[#fef6e4] leading-relaxed font-pixel-jp">
                          <FuriganaText text={entry.wordJa} showFurigana={showFurigana} />
                        </div>
                      )}

                      {primaryMeaning && (
                        <p className="text-xs sm:text-sm text-amber-200 mt-1.5 leading-snug">
                          {primaryMeaning}
                        </p>
                      )}

                      {showTranslation && entry.meaningId && (
                        <p className="text-xs text-amber-300/85 mt-1 leading-snug">
                          {entry.meaningId}
                        </p>
                      )}
                    </div>

                    <div className="pt-1.5 border-t border-[#3d2b1f] text-[11px] text-amber-100/65 leading-snug space-y-0.5">
                      {primaryContext && <div>{primaryContext}</div>}
                      {showTranslation && entry.contextId && (
                        <div className="text-amber-200/70">{entry.contextId}</div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#160f0c] border-t-2 border-[#422f22] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 text-xs text-amber-200/75">
          <span>
            {isEn
              ? 'Entries are compiled automatically from front-desk scenarios, staff lines, and PMS workflows.'
              : 'すべての接客シナリオ・スタッフ表現・PMS業務から自動収録されています。'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#33241c] text-amber-100 px-4 py-1.5 text-xs shrink-0"
          >
            {isEn ? 'Close' : '閉じる'}
          </button>
        </div>
      </div>
    </div>
  );
};
