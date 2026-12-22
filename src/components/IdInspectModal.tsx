import React from 'react';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AppLanguage, PresentedDocument } from '../types/game';
import { FuriganaText } from './FuriganaText';
import {
  cleanEmbeddedJapaneseTerms,
  formatNationalityDisplay,
  pickLocalizedPrimary,
  t3,
} from '../utils/i18n';

interface IdInspectModalProps {
  language?: AppLanguage;
  document: PresentedDocument;
  showFurigana: boolean;
  showTranslation?: boolean;
  onClose: () => void;
}

export const IdInspectModal: React.FC<IdInspectModalProps> = ({
  language = 'id',
  document,
  showFurigana,
  showTranslation = false,
  onClose,
}) => {
  const isId = language === 'id';
  const isJa = language === 'ja';
  const effectiveShowTranslation = !isId && showTranslation;

  const missingPrimary = pickLocalizedPrimary(
    language,
    document.missingReasonJa ||
      'お客様は身分証明書をお持ちではありません。PMS「本人確認」タブでNO_IDを報告してください。',
    document.missingReasonEn ||
      cleanEmbeddedJapaneseTerms(document.missingReasonId, 'en') ||
      'Guest did not bring a photo ID. Flag NO_ID in PMS ID Verification.',
    document.missingReasonId ||
      'Tamu tidak membawa kartu identitas. Laporkan NO_ID pada tab Verifikasi ID di PMS.',
    'Tamu tidak membawa kartu identitas. Laporkan NO_ID pada tab Verifikasi ID di PMS.',
    document.missingReasonPlayId
  );

  const notesPrimary = pickLocalizedPrimary(
    language,
    document.notesJa || '',
    document.notesEn || '',
    document.notes || '',
    '',
    document.notesPlayId
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(
        language,
        'Pemeriksaan Dokumen Tamu',
        'Guest Document Inspection',
        '本人確認書類の確認'
      )}
      data-testid="id-inspect-modal"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="pixel-panel bg-[#f4ead5] text-[#1f1610] max-w-md w-full p-5">
        <div className="flex items-center justify-between border-b-2 border-[#bfa984] pb-3 mb-4">
          <div>
            <h2 className="font-pixel-header text-xs text-[#7c2d12]">
              {t3(
                language,
                'PEMERIKSAAN DOKUMEN',
                'DOCUMENT INSPECTION',
                '本人確認書類'
              )}
            </h2>
            <p className="text-xs text-[#5c4330] mt-0.5">
              {t3(
                language,
                'Dokumen Identitas Fisik Tamu',
                'Presented Physical Guest Document',
                'お客様ご提示書類'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t3(
              language,
              'Tutup pemeriksaan dokumen',
              'Close document inspection',
              '書類を閉じる'
            )}
            className="pixel-btn bg-[#d6c29f] text-[#1f1610] p-1.5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {document.docType === 'None' ? (
          <div className="bg-amber-100 border-2 border-amber-700 p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <span>
                {t3(
                  language,
                  'Tidak Ada Identitas Foto',
                  'No Photo ID Presented',
                  '本人確認書類のご提示なし'
                )}
              </span>
            </div>
            <p className="text-xs text-amber-950 leading-relaxed">
              {missingPrimary}
            </p>
            {effectiveShowTranslation && document.missingReasonId && (
              <p className="text-xs text-amber-900/80 pt-1.5 border-t border-amber-300 leading-relaxed">
                {cleanEmbeddedJapaneseTerms(document.missingReasonId, language)}
              </p>
            )}
          </div>
        ) : (
          <div className="bg-[#fffaf0] border-2 border-[#8c704c] p-4 space-y-2.5 text-sm">
            <div className="flex items-center justify-between border-b border-[#dfd0b8] pb-2">
              <span className="text-xs uppercase font-bold text-[#7c2d12]">
                {document.docType === 'Passport'
                  ? t3(language, 'PASPOR', 'PASSPORT', 'パスポート')
                  : document.docType === 'DriverLicense'
                    ? t3(language, 'SIM', 'DRIVER LICENSE', '運転免許証・身分証')
                    : t3(
                        language,
                        'SLIP RESERVASI',
                        'RESERVATION SLIP',
                        '予約確認書'
                      )}
              </span>
              {document.isExpired ? (
                <span className="text-xs font-bold text-red-700 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />{' '}
                  {t3(language, 'KEDALUWARSA', 'EXPIRED', '有効期限切れ')}
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />{' '}
                  {t3(language, 'BERLAKU', 'VALID', '有効')}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <span className="text-[#6d5540]">
                {t3(language, 'Nama Lengkap', 'Full Name', '氏名')}
              </span>
              <span className="col-span-2 font-bold text-[#1f1610]">
                {document.holderName}
                {isJa && document.holderNameRuby && (
                  <span className="block text-xs font-normal text-[#5c4330] rt-dark">
                    <FuriganaText
                      text={document.holderNameRuby}
                      showFurigana={showFurigana}
                    />
                  </span>
                )}
              </span>

              <span className="text-[#6d5540]">
                {t3(language, 'No. Dokumen', 'Document No.', '書類番号')}
              </span>
              <span className="col-span-2 font-mono font-bold tabular-nums">
                {document.documentNumber}
              </span>

              <span className="text-[#6d5540]">
                {t3(language, 'Kewarganegaraan', 'Nationality', '国籍')}
              </span>
              <span className="col-span-2">
                {formatNationalityDisplay(document.nationality, language)}
              </span>

              <span className="text-[#6d5540]">
                {t3(language, 'Berlaku Hingga', 'Expiry Date', '有効期限')}
              </span>
              <span className="col-span-2 font-mono tabular-nums">
                {document.expiryDate}
              </span>
            </div>

            {notesPrimary && (
              <div className="pt-2 border-t border-[#dfd0b8] text-xs text-[#5c4330]">
                {t3(language, 'Catatan: ', 'Remarks: ', '備考：')}
                {notesPrimary}
              </div>
            )}
            {effectiveShowTranslation && document.notes && (
              <div className="pt-1 text-[11px] text-[#6d5540]">
                {cleanEmbeddedJapaneseTerms(document.notes, language)}
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn bg-[#2b1d14] text-amber-100 px-4 py-2 text-xs"
          >
            {t3(language, 'Tutup Dokumen', 'Close Document', '閉じる')}
          </button>
        </div>
      </div>
    </div>
  );
};
