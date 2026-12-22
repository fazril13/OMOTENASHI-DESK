import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  AlertTriangle,
  CreditCard,
  Banknote,
  Receipt,
  Wrench,
  UserPlus,
  BedDouble,
} from 'lucide-react';
import {
  AppLanguage,
  GuestScenario,
  HotelRoom,
  PmsActionType,
  ReservationRecord,
  RoomType,
  SmokingPref,
} from '../types/game';
import {
  calculateExpectedChange,
  calculateRefundAmount,
  calculateReservationBill,
  describeNameMismatch,
  doGuestNamesMatch,
  formatYen,
  validateCashChange,
  validateRefundAmount,
  validateRoomAssignment,
} from '../game/rules';
import { FuriganaText } from './FuriganaText';
import {
  cleanEmbeddedJapaneseTerms,
  doesCompanyReceiptMatch,
  formatCompanyReceiptName,
  formatNationalityDisplay,
  formatOccupantNameDisplay,
  formatRoomTypeLabel,
  formatSmokingLabel,
  formatSmokingShort,
  pickLocalizedPrimary,
  t3,
} from '../utils/i18n';

export type PmsTab = 'reservations' | 'rooms' | 'id_check' | 'cashier';

interface PmsModalProps {
  language?: AppLanguage;
  scenario: GuestScenario;
  rooms: HotelRoom[];
  reservations: ReservationRecord[];
  activeReservationId?: string;
  completedActions: PmsActionType[];
  requiredActions: PmsActionType[];
  showFurigana: boolean;
  showTranslation: boolean;
  onClose: () => void;
  onSelectActiveReservation: (id: string) => void;
  onCreateWalkin: (data: {
    guestName: string;
    roomType: RoomType;
    smoking: SmokingPref;
    nights: number;
    highFloorRequested: boolean;
    quietRequested: boolean;
  }) => void;
  onResolveDuplicate: (dupId: string) => void;
  onVerifyId: () => void;
  onFlagDiscrepancy: (
    reason: 'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID'
  ) => void;
  onAssignOrChangeRoom: (roomNumber: string) => void;
  onMarkMaintenance: (roomNumber: string) => void;
  onReissueKey: (roomNumber: string) => void;
  onExtendStay: (roomNumber?: string) => void;
  onStoreLuggage: (resId: string) => void;
  onResolveLostFound: (resId: string) => void;
  onProcessPayment: (method: 'Cash' | 'Card', enteredChange?: number) => boolean;
  onIssueReceipt: () => void;
  onReportMistake: (info: {
    explanationId: string;
    explanationPlayId?: string;
    explanationJa?: string;
    explanationEn?: string;
    recommendedJa?: string;
    recommendedEn?: string;
    recommendedId: string;
    recommendedPlayId?: string;
    playerAction: string;
    penalty: number;
  }) => void;
  onPlayKeyClick: () => void;
  onFinishPmsAndClose: () => void;
}

export const PmsModal: React.FC<PmsModalProps> = ({
  language = 'id',
  scenario,
  rooms,
  reservations,
  activeReservationId,
  completedActions,
  requiredActions,
  showFurigana,
  showTranslation,
  onClose,
  onSelectActiveReservation,
  onCreateWalkin,
  onResolveDuplicate,
  onVerifyId,
  onFlagDiscrepancy,
  onAssignOrChangeRoom,
  onMarkMaintenance,
  onReissueKey,
  onExtendStay,
  onStoreLuggage,
  onResolveLostFound,
  onProcessPayment,
  onIssueReceipt,
  onReportMistake,
  onPlayKeyClick,
  onFinishPmsAndClose,
}) => {
  const isId = language === 'id';
  const isJa = language === 'ja';
  const effectiveShowTranslation = !isId && showTranslation;
  const defaultTab: PmsTab = useMemo(() => {
    if (
      (requiredActions.includes('CREATE_WALKIN') && !completedActions.includes('CREATE_WALKIN')) ||
      (requiredActions.includes('RESOLVE_DUPLICATE') && !completedActions.includes('RESOLVE_DUPLICATE')) ||
      (requiredActions.includes('STORE_LUGGAGE') && !completedActions.includes('STORE_LUGGAGE')) ||
      (requiredActions.includes('RESOLVE_LOST_FOUND') && !completedActions.includes('RESOLVE_LOST_FOUND')) ||
      (requiredActions.includes('EXTEND_STAY') && !completedActions.includes('EXTEND_STAY'))
    ) {
      return 'reservations';
    }
    if (
      (requiredActions.includes('VERIFY_ID') ||
        requiredActions.includes('FLAG_ID_DISCREPANCY')) &&
      !completedActions.includes('VERIFY_ID') &&
      !completedActions.includes('FLAG_ID_DISCREPANCY')
    ) {
      return 'id_check';
    }
    if (
      requiredActions.includes('CHANGE_ROOM') ||
      requiredActions.includes('ASSIGN_ROOM') ||
      requiredActions.includes('REISSUE_KEY')
    ) {
      return 'rooms';
    }
    return 'cashier';
  }, [requiredActions, completedActions]);

  const [activeTab, setActiveTab] = useState<PmsTab>(defaultTab);
  const [searchQuery, setSearchQuery] = useState('');

  // Walk-in form state
  const [walkinName, setWalkinName] = useState(scenario.document.holderName || '');
  const [walkinType, setWalkinType] = useState<RoomType>('Single');
  const [walkinSmoking, setWalkinSmoking] = useState<SmokingPref>('禁煙');
  const [walkinNights, setWalkinNights] = useState<number>(1);
  const [walkinHighFloor, setWalkinHighFloor] = useState<boolean>(false);
  const [walkinQuiet, setWalkinQuiet] = useState<boolean>(false);

  // Discrepancy selector
  const [discrepancyType, setDiscrepancyType] = useState<
    'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID'
  >(
    scenario.document.docType === 'None'
      ? 'NO_ID'
      : scenario.pmsExpectations.expectedDiscrepancy || 'NAME_TYPO'
  );

  // Cashier state
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'Card'>(
    scenario.preferredPayment
  );
  const [changeInput, setChangeInput] = useState<string>('');
  const [refundInput, setRefundInput] = useState<string>('');
  const [receiptAddressee, setReceiptAddressee] = useState<string>(
    scenario.document.holderName || scenario.guestName
  );
  const [selectedRoomForAction, setSelectedRoomForAction] = useState<string | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const activeReservation = reservations.find(
    (r) => r.id === activeReservationId
  );

  const filteredReservations = reservations.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      r.guestName.toLowerCase().includes(q) ||
      r.bookingCode.toLowerCase().includes(q)
    );
  });

  const billInfo = useMemo(() => {
    if (!activeReservation) {
      return { roomSubtotal: 0, extrasSubtotal: 0, total: 0 };
    }
    const assigned = rooms.find(
      (rm) => rm.roomNumber === activeReservation.assignedRoom
    );
    const rate =
      assigned?.ratePerNight ??
      (activeReservation.roomType === 'Single' ? 9800 : 14800);
    return calculateReservationBill(activeReservation, rate);
  }, [activeReservation, rooms]);

  const cashTendered = scenario.cashTendered ?? billInfo.total;
  const expectedRefund = calculateRefundAmount(billInfo.total);
  const isRefundMode =
    scenario.pmsExpectations.paymentRequired && billInfo.total < 0;
  const isPreAuthMode =
    scenario.pmsExpectations.paymentRequired &&
    Boolean(scenario.pmsExpectations.isDepositPreAuthOnly);
  const allRequiredDone = requiredActions.every((act) =>
    completedActions.includes(act)
  );

  const switchTab = (tab: PmsTab) => {
    onPlayKeyClick();
    setActiveTab(tab);
  };

  const formatCheckInStatus = (
    status: ReservationRecord['checkInStatus']
  ): string => {
    if (language === 'id') {
      if (status === 'CheckedIn') return 'Menginap';
      if (status === 'CheckedOut') return 'Sudah Check-out';
      if (status === 'Cancelled') return 'Dibatalkan';
      if (status === 'Duplicate') return 'Reservasi Ganda';
      return 'Menunggu Check-in';
    }
    if (language === 'en') {
      if (status === 'CheckedIn') return 'Checked In';
      if (status === 'CheckedOut') return 'Checked Out';
      return status;
    }
    if (status === 'Pending') return '未チェックイン';
    if (status === 'CheckedIn') return '滞在中';
    if (status === 'CheckedOut') return 'チェックアウト済';
    if (status === 'Cancelled') return '取消済';
    return '重複予約';
  };

  const formatDocTypeLabel = (
    docType: GuestScenario['document']['docType']
  ): string => {
    if (language === 'id') {
      if (docType === 'DriverLicense') return 'SIM / Kartu ID';
      if (docType === 'ReservationSlip') return 'Slip Reservasi';
      if (docType === 'None') return 'Tanpa Kartu ID';
      return 'Paspor';
    }
    if (language === 'en') {
      if (docType === 'DriverLicense') return 'Driver License';
      if (docType === 'ReservationSlip') return 'Reservation Slip';
      if (docType === 'None') return 'No Photo ID';
      return 'Passport';
    }
    if (docType === 'DriverLicense') return '運転免許証';
    if (docType === 'ReservationSlip') return '予約確認書';
    if (docType === 'None') return '身分証なし';
    return 'パスポート';
  };

  const formatDiscrepancyLabel = (
    type: 'NAME_TYPO' | 'DOUBLE_BOOKING' | 'NO_ID' | 'EXPIRED_ID'
  ): string => {
    if (language === 'id') {
      if (type === 'NAME_TYPO') return 'Salah Eja Nama';
      if (type === 'NO_ID') return 'Tidak Membawa ID';
      if (type === 'EXPIRED_ID') return 'ID Kedaluwarsa';
      return 'Reservasi Ganda';
    }
    if (language === 'en') {
      if (type === 'NAME_TYPO') return 'Name Typo';
      if (type === 'NO_ID') return 'Missing ID';
      if (type === 'EXPIRED_ID') return 'Expired ID';
      return 'Double Booking';
    }
    if (type === 'NAME_TYPO') return '氏名の誤記（スペル相違）';
    if (type === 'NO_ID') return '身分証忘れ（提示なし）';
    if (type === 'EXPIRED_ID') return '有効期限切れ';
    return '重複予約';
  };

  const handleWalkinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlayKeyClick();
    if (!walkinName.trim()) {
      onReportMistake({
        playerAction: t3(
          language,
          'Mengirim formulir Walk-in kosong',
          'Submit empty Walk-in',
          '空のウォークイン登録'
        ),
        explanationJa: 'ウォークイン登録のお名前欄が空欄です。',
        explanationEn: 'Guest name cannot be empty on the Walk-in registration form.',
        explanationId: 'Nama tamu pada form Walk-in tidak boleh kosong.',
        explanationPlayId: 'Nama tamu pada formulir Walk-in tidak boleh kosong.',
        recommendedJa: '本人確認書類の表記どおりにお名前を入力してください。',
        recommendedEn: 'Enter the guest name exactly as shown on their photo ID.',
        recommendedId: 'Isi nama tamu sesuai kartu identitas.',
        recommendedPlayId: 'Isi nama tamu sesuai kartu identitas resmi.',
        penalty: -4,
      });
      return;
    }

    const expectedHolder = scenario.document.holderName || scenario.guestName;
    if (
      scenario.document.docType !== 'None' &&
      !doGuestNamesMatch(walkinName, expectedHolder) &&
      !doGuestNamesMatch(walkinName, scenario.guestName)
    ) {
      onReportMistake({
        playerAction: t3(
          language,
          `Nama Walk-in tidak cocok: ${walkinName.trim()}`,
          `Walk-in name mismatch: ${walkinName.trim()}`,
          `ウォークイン氏名不一致: ${walkinName.trim()}`
        ),
        explanationJa: `入力されたお名前（${walkinName.trim()}）がご提示書類（${expectedHolder}）と一致しません。`,
        explanationEn: `The entered Walk-in name (${walkinName.trim()}) does not match the guest's ID (${expectedHolder}).`,
        explanationId: `Nama pada form Walk-in (${walkinName.trim()}) tidak sesuai dengan dokumen tamu (${expectedHolder}).`,
        explanationPlayId: `Nama pada formulir Walk-in (${walkinName.trim()}) tidak cocok dengan dokumen tamu (${expectedHolder}).`,
        recommendedJa: `ご提示書類の表記「${expectedHolder}」をご入力ください。`,
        recommendedEn: `Enter "${expectedHolder}" to match the guest's photo ID.`,
        recommendedId: `Masukkan nama "${expectedHolder}" sesuai identitas tamu.`,
        recommendedPlayId: `Masukkan nama "${expectedHolder}" sesuai kartu identitas tamu.`,
        penalty: -6,
      });
      return;
    }

    const exp = scenario.pmsExpectations;
    const expectedSmokingJa = formatSmokingShort(exp.smoking, 'ja');
    const expectedSmokingEn = formatSmokingShort(exp.smoking, 'en');
    const expectedSmokingId = formatSmokingShort(exp.smoking, 'id');
    const expectedRoomTypeJa = formatRoomTypeLabel(exp.roomType, 'ja');
    if (
      walkinType !== exp.roomType ||
      walkinSmoking !== exp.smoking ||
      walkinNights !== exp.nights ||
      (exp.highFloor && !walkinHighFloor)
    ) {
      onReportMistake({
        playerAction: t3(
          language,
          `Walk-in: ${walkinType} ${formatSmokingShort(walkinSmoking, 'id')} ${walkinNights} malam`,
          `Walk-in: ${walkinType} ${formatSmokingShort(walkinSmoking, 'en')} ${walkinNights} nights`,
          `ウォークイン: ${formatRoomTypeLabel(walkinType, 'ja')} ${formatSmokingShort(walkinSmoking, 'ja')} ${walkinNights}泊`
        ),
        explanationJa: `ご希望条件（${expectedRoomTypeJa}・${expectedSmokingJa}・${exp.nights}泊${exp.highFloor ? '・高層階' : ''}）と登録内容が一致していません。`,
        explanationEn: `Walk-in details do not match the guest's request (${exp.roomType}, ${expectedSmokingEn}, ${exp.nights} ${exp.nights === 1 ? 'night' : 'nights'}${exp.highFloor ? ', High Floor' : ''}).`,
        explanationId: isJa
          ? `Detail Walk-in tidak sesuai permintaan tamu (${exp.roomType}, ${exp.smoking}, ${exp.nights} malam${exp.highFloor ? ', Lantai Tinggi / 高層階' : ''}).`
          : `Detail Walk-in tidak sesuai permintaan tamu (${exp.roomType}, ${expectedSmokingId}, ${exp.nights} malam${exp.highFloor ? ', Lantai Tinggi' : ''}).`,
        explanationPlayId: `Detail Walk-in tidak sesuai permintaan tamu (${exp.roomType}, ${expectedSmokingId}, ${exp.nights} malam${exp.highFloor ? ', Lantai Tinggi' : ''}).`,
        recommendedJa: `ご希望[きぼう]どおりに${expectedRoomTypeJa}・${expectedSmokingJa}・${exp.nights}泊[はく]${exp.highFloor ? '・高層階[こうそうかい]' : ''}で登録[とうろく]してください。`,
        recommendedEn: `Select ${exp.roomType}, ${expectedSmokingEn}, ${exp.nights} ${exp.nights === 1 ? 'night' : 'nights'}${exp.highFloor ? ', and check High Floor' : ''}.`,
        recommendedId: isJa
          ? `Pilih ${exp.roomType}, ${exp.smoking}, ${exp.nights} malam${exp.highFloor ? ', centang Lantai Tinggi (高層階)' : ''}.`
          : `Pilih ${exp.roomType}, ${expectedSmokingId}, ${exp.nights} malam${exp.highFloor ? ', centang Lantai Tinggi (5F+)' : ''}.`,
        recommendedPlayId: `Pilih ${exp.roomType}, ${expectedSmokingId}, ${exp.nights} malam${exp.highFloor ? ', lalu centang Lantai Tinggi (5F+)' : ''}.`,
        penalty: -8,
      });
      return;
    }

    onCreateWalkin({
      guestName: walkinName.trim().toUpperCase(),
      roomType: walkinType,
      smoking: walkinSmoking,
      nights: walkinNights,
      highFloorRequested: walkinHighFloor,
      quietRequested: walkinQuiet,
    });
  };

  const handleRoomAssignClick = (room: HotelRoom) => {
    onPlayKeyClick();
    const exp = scenario.pmsExpectations;
    const validation = validateRoomAssignment(
      room,
      {
        roomType: exp.roomType,
        smoking: exp.smoking,
        highFloor: exp.highFloor,
        quiet: exp.quiet,
      },
      language
    );

    if (!validation.valid) {
      const smokingEn = formatSmokingShort(exp.smoking, 'en');
      const smokingJa = formatSmokingShort(exp.smoking, 'ja');
      const smokingId = formatSmokingShort(exp.smoking, 'id');
      const roomTypeJa = formatRoomTypeLabel(exp.roomType, 'ja');
      onReportMistake({
        playerAction: t3(
          language,
          `Pilih kamar ${room.roomNumber}`,
          `Select room ${room.roomNumber}`,
          `${room.roomNumber}号室を選択`
        ),
        explanationJa:
          validation.reasonJa || '選択された客室はお客様のご希望条件に合致していません。',
        explanationEn:
          validation.reasonEn || 'The selected room does not match the guest requirements.',
        explanationId:
          validation.reasonId || 'Kamar yang dipilih tidak sesuai syarat tamu.',
        explanationPlayId:
          validation.reasonId || 'Kamar yang dipilih tidak sesuai permintaan tamu.',
        recommendedJa: `「空室」の${roomTypeJa}・${smokingJa}${exp.highFloor ? '・5Fまたは6Fの高層階' : ''}${exp.quiet ? '・静かな部屋' : ''}をお選びください。`,
        recommendedEn: `Select a Clean ${exp.roomType} ${smokingEn} room${exp.highFloor ? ' on 5F or 6F' : ''}${exp.quiet ? ' marked Quiet' : ''}.`,
        recommendedId: isJa
          ? `Pilih kamar Clean (空室) bertipe ${exp.roomType} ${exp.smoking}${exp.highFloor ? ' di Lantai 5 atau 6' : ''}${exp.quiet ? ' yang tenang (静)' : ''}.`
          : `Pilih kamar Bersih bertipe ${exp.roomType} ${smokingId}${exp.highFloor ? ' di Lantai 5 atau 6' : ''}${exp.quiet ? ' yang bertanda Tenang' : ''}.`,
        recommendedPlayId: `Pilih kamar Bersih bertipe ${exp.roomType} ${smokingId}${exp.highFloor ? ' di Lantai 5 atau 6' : ''}${exp.quiet ? ' yang bertanda Tenang' : ''}.`,
        penalty: -8,
      });
      return;
    }

    onAssignOrChangeRoom(room.roomNumber);
  };

  const handleVerifyIdClick = () => {
    onPlayKeyClick();
    const expDisc = scenario.pmsExpectations.expectedDiscrepancy;
    const namesMismatch =
      scenario.document.docType !== 'None' &&
      Boolean(activeReservation) &&
      !doGuestNamesMatch(
        scenario.document.holderName,
        activeReservation?.guestName
      );

    if (expDisc || namesMismatch) {
      const mismatchPair = describeNameMismatch(
        activeReservation?.guestName,
        scenario.document.holderName
      );
      onReportMistake({
        playerAction: t3(
          language,
          'Klik Data Cocok meski ada anomali ID',
          'Clicked Verify Match despite ID anomaly',
          '不備がある状態で「確認完了」を実行'
        ),
        explanationJa:
          expDisc === 'NAME_TYPO' || namesMismatch
            ? `予約名と書類氏名の相違（${mismatchPair}）を見落としています。内容をよく照合し、「不一致を報告」を選択してください。`
            : expDisc === 'NO_ID'
              ? '身分証が提示されていません。「確認完了」は押さず、「不一致を報告（身分証忘れ）」を実行してください。'
              : expDisc === 'EXPIRED_ID'
                ? 'ご提示の身分証は有効期限が切れています。「不一致を報告（有効期限切れ）」を実行してください。'
                : '本人確認書類と予約記録に不一致があります。「不一致を報告」を使用してください。',
        explanationEn:
          expDisc === 'NAME_TYPO' || namesMismatch
            ? `You missed the spelling discrepancy (${mismatchPair}). Check both names carefully and click Flag Discrepancy.`
            : expDisc === 'NO_ID'
              ? 'No photo ID was presented! Do not click Verify Match—select Missing ID and click Flag Discrepancy.'
              : expDisc === 'EXPIRED_ID'
                ? 'The presented photo ID has expired! Select Expired ID and click Flag Discrepancy.'
                : 'There is a discrepancy between the ID and reservation record. Use Flag Discrepancy.',
        explanationId:
          expDisc === 'NAME_TYPO' || namesMismatch
            ? `Anda melewatkan perbedaan ejaan nama (${mismatchPair}). Periksa kedua nama dengan teliti lalu klik Lapor Anomali.`
            : expDisc === 'NO_ID'
              ? 'Tamu tidak membawa identitas foto. Jangan klik Data Cocok—pilih Tidak Membawa ID lalu klik Lapor Anomali.'
              : expDisc === 'EXPIRED_ID'
                ? 'Identitas foto tamu sudah kedaluwarsa. Pilih ID Kedaluwarsa lalu klik Lapor Anomali.'
                : 'Terdapat ketidakcocokan antara kartu identitas dan data reservasi. Gunakan Lapor Anomali.',
        explanationPlayId:
          expDisc === 'NAME_TYPO' || namesMismatch
            ? `Anda melewatkan perbedaan ejaan nama (${mismatchPair}). Periksa kedua nama dengan teliti lalu klik Lapor Anomali.`
            : expDisc === 'NO_ID'
              ? 'Tamu tidak membawa identitas foto. Jangan klik Data Cocok—pilih Tidak Membawa ID lalu klik Lapor Anomali.'
              : expDisc === 'EXPIRED_ID'
                ? 'Identitas foto tamu sudah kedaluwarsa. Pilih ID Kedaluwarsa lalu klik Lapor Anomali.'
                : 'Terdapat ketidakcocokan antara kartu identitas dan data reservasi. Gunakan Lapor Anomali.',
        recommendedJa: '正しい不一致理由を選択し、「不一致を報告」をクリックしてください。',
        recommendedEn: 'Select the matching discrepancy reason and click Flag Discrepancy.',
        recommendedId: isJa
          ? 'Gunakan tombol 不一致を報告 (Lapor Anomali) untuk mencatat ketidakcocokan.'
          : 'Pilih jenis anomali yang sesuai lalu klik Lapor Anomali.',
        recommendedPlayId:
          'Pilih alasan anomali yang sesuai lalu klik Lapor Anomali.',
        penalty: -10,
      });
      return;
    }
    onVerifyId();
  };

  const handleFlagDiscrepancyClick = () => {
    onPlayKeyClick();
    const expDisc = scenario.pmsExpectations.expectedDiscrepancy;
    if (!expDisc) {
      onReportMistake({
        playerAction: t3(
          language,
          `Melaporkan ${discrepancyType} pada ID yang valid`,
          `Flagged ${discrepancyType} on valid ID`,
          `問題のない書類に対し「不一致を報告 (${discrepancyType})」を実行`
        ),
        explanationJa: 'ご提示書類と予約データに不備はありません。「確認完了」を選択してください。',
        explanationEn: 'The guest ID and reservation record are actually valid and match. Click Verify Match instead.',
        explanationId: isJa
          ? 'Dokumen dan data reservasi tamu sebenarnya cocok dan valid. Gunakan Verify Match (確認完了).'
          : 'Dokumen dan data reservasi tamu sebenarnya cocok dan masih berlaku. Klik Verifikasi Cocok.',
        explanationPlayId:
          'Dokumen dan data reservasi tamu sebenarnya cocok dan masih berlaku. Klik Verifikasi Cocok.',
        recommendedJa: '「確認完了」ボタンをクリックしてください。',
        recommendedEn: 'Click Verify Match.',
        recommendedId: isJa
          ? 'Klik 確認完了 (Verifikasi Cocok).'
          : 'Klik Verifikasi Cocok.',
        recommendedPlayId: 'Klik tombol Verifikasi Cocok.',
        penalty: -6,
      });
      return;
    }
    if (discrepancyType !== expDisc) {
      onReportMistake({
        playerAction: t3(
          language,
          `Memilih jenis anomali yang salah (${discrepancyType})`,
          `Selected wrong discrepancy type (${discrepancyType})`,
          `誤った不一致理由を選択 (${discrepancyType})`
        ),
        explanationJa: `選択された不備区分が異なります。このケースは「${formatDiscrepancyLabel(expDisc)}」です。`,
        explanationEn: `Incorrect discrepancy type selected. This case is "${formatDiscrepancyLabel(expDisc)}".`,
        explanationId: `Jenis anomali tidak tepat. Kasus ini adalah "${formatDiscrepancyLabel(expDisc)}".`,
        explanationPlayId: `Jenis anomali kurang tepat. Kasus ini termasuk "${formatDiscrepancyLabel(expDisc)}".`,
        recommendedJa: `「${formatDiscrepancyLabel(expDisc)}」を選択して報告してください。`,
        recommendedEn: `Choose "${formatDiscrepancyLabel(expDisc)}" and click Flag Discrepancy.`,
        recommendedId: `Pilih "${formatDiscrepancyLabel(expDisc)}" lalu klik Lapor Anomali.`,
        recommendedPlayId: `Pilih "${formatDiscrepancyLabel(expDisc)}" lalu klik Lapor Anomali.`,
        penalty: -5,
      });
      return;
    }
    onFlagDiscrepancy(discrepancyType);
  };

  const handleCashPayment = () => {
    onPlayKeyClick();
    if (scenario.preferredPayment === 'Card') {
      onReportMistake({
        playerAction: t3(
          language,
          'Memproses Tunai padahal tamu memilih Kartu Kredit',
          'Processed Cash instead of Credit Card',
          'カード決済希望のお客様に現金精算を実行'
        ),
        explanationJa: 'お客様はクレジットカードでのお支払いを希望されています。',
        explanationEn: 'The guest requested payment by Credit Card.',
        explanationId: 'Tamu meminta pembayaran menggunakan Kartu Kredit.',
        explanationPlayId: 'Tamu meminta pembayaran menggunakan Kartu Kredit.',
        recommendedJa: '「クレジットカード」タブを選択して決済してください。',
        recommendedEn: 'Select the Credit Card payment method.',
        recommendedId: isJa
          ? 'Pilih tab Kartu Kredit (クレジットカード).'
          : 'Pilih metode Kartu Kredit.',
        recommendedPlayId: 'Pilih metode Kartu Kredit lalu proses pembayaran.',
        penalty: -5,
      });
      return;
    }
    const parsedChange = Number(changeInput);
    if (changeInput.trim() === '' || Number.isNaN(parsedChange)) {
      onReportMistake({
        playerAction: t3(
          language,
          'Nominal kembalian tunai belum diisi',
          'Empty cash change amount',
          'お釣り金額が未入力'
        ),
        explanationJa: '精算を確定する前に、正しいお釣り金額を入力してください。',
        explanationEn: 'Enter the exact change amount before processing cash payment.',
        explanationId: 'Masukkan jumlah uang kembalian yang tepat sebelum memproses.',
        explanationPlayId: 'Masukkan nominal uang kembalian yang tepat sebelum konfirmasi.',
        recommendedJa: `${formatYen(cashTendered)} − ${formatYen(billInfo.total)} を計算して入力してください。`,
        recommendedEn: `Calculate ${formatYen(cashTendered)} - ${formatYen(billInfo.total)} and enter the change.`,
        recommendedId: `Hitung ${formatYen(cashTendered)} - ${formatYen(billInfo.total)} lalu masukkan kembaliannya.`,
        recommendedPlayId: `Hitung ${formatYen(cashTendered)} - ${formatYen(billInfo.total)} lalu masukkan jumlah kembaliannya.`,
        penalty: -4,
      });
      return;
    }
    const check = validateCashChange(billInfo.total, cashTendered, parsedChange);
    if (!check.valid) {
      onReportMistake({
        playerAction: t3(
          language,
          `Memasukkan kembalian ${formatYen(parsedChange)}`,
          `Entered change ${formatYen(parsedChange)}`,
          `お釣り入力 ${formatYen(parsedChange)}`
        ),
        explanationJa: `お釣りの計算が誤っています。お預かり ${formatYen(cashTendered)} からご請求額 ${formatYen(billInfo.total)} を引くと ${formatYen(check.expectedChange)} になります。`,
        explanationEn: `Incorrect change calculation! ${formatYen(cashTendered)} tendered minus ${formatYen(billInfo.total)} bill equals ${formatYen(check.expectedChange)}.`,
        explanationId: `Perhitungan kembalian salah! Uang diterima ${formatYen(cashTendered)} dikurangi tagihan ${formatYen(billInfo.total)} seharusnya ${formatYen(check.expectedChange)}.`,
        explanationPlayId: `Hitungan kembalian keliru! Uang diterima ${formatYen(cashTendered)} dikurangi tagihan ${formatYen(billInfo.total)} seharusnya ${formatYen(check.expectedChange)}.`,
        recommendedJa: `お釣り金額として ${formatYen(check.expectedChange)} を入力してください。`,
        recommendedEn: `Enter ${formatYen(check.expectedChange)} as the change amount.`,
        recommendedId: `Masukkan kembalian sebesar ${formatYen(check.expectedChange)}.`,
        recommendedPlayId: `Masukkan nominal kembalian sebesar ${formatYen(check.expectedChange)}.`,
        penalty: -8,
      });
      return;
    }
    onProcessPayment('Cash', parsedChange);
  };

  const handleCardPayment = () => {
    onPlayKeyClick();
    if (scenario.preferredPayment === 'Cash' && !isPreAuthMode) {
      onReportMistake({
        playerAction: t3(
          language,
          'Memproses Kartu padahal tamu membayar Tunai',
          'Processed Card instead of Cash',
          '現金希望のお客様にカード決済を実行'
        ),
        explanationJa: 'お客様は現金をお渡しになり、お釣りを必要とされています。',
        explanationEn: 'The guest handed over cash and expects change.',
        explanationId: 'Tamu menyerahkan uang tunai dan memerlukan kembalian.',
        explanationPlayId: 'Tamu menyerahkan uang tunai dan memerlukan kembalian.',
        recommendedJa: '「現金」タブを選択し、お釣りを計算して精算してください。',
        recommendedEn: 'Select Cash and calculate the exact change.',
        recommendedId: isJa
          ? 'Pilih metode 現金 (Tunai) dan hitung kembaliannya.'
          : 'Pilih metode Tunai dan hitung kembaliannya.',
        recommendedPlayId: 'Pilih metode Tunai dan hitung uang kembaliannya.',
        penalty: -5,
      });
      return;
    }
    onProcessPayment('Card');
  };

  const handleRefundSubmit = () => {
    onPlayKeyClick();
    const parsed = Number(refundInput);
    if (refundInput.trim() === '' || Number.isNaN(parsed)) {
      onReportMistake({
        playerAction: t3(
          language,
          'Nominal pengembalian deposit belum diisi',
          'Empty deposit refund amount',
          '返金額が未入力'
        ),
        explanationJa: '処理を進める前に、正しいご返金額を入力してください。',
        explanationEn: 'Enter the exact deposit refund amount before processing.',
        explanationId: 'Masukkan nominal pengembalian deposit yang tepat sebelum memproses.',
        explanationPlayId: 'Masukkan nominal pengembalian deposit yang tepat sebelum memproses.',
        recommendedJa: `ご返金額 ${formatYen(expectedRefund)} を入力してください。`,
        recommendedEn: `Enter a refund amount of ${formatYen(expectedRefund)}.`,
        recommendedId: `Masukkan nominal pengembalian ${formatYen(expectedRefund)}.`,
        recommendedPlayId: `Masukkan nominal pengembalian sebesar ${formatYen(expectedRefund)}.`,
        penalty: -4,
      });
      return;
    }
    const check = validateRefundAmount(billInfo.total, parsed);
    if (!check.valid) {
      onReportMistake({
        playerAction: t3(
          language,
          `Memasukkan pengembalian ${formatYen(parsed)}`,
          `Entered refund ${formatYen(parsed)}`,
          `返金額入力 ${formatYen(parsed)}`
        ),
        explanationJa: `ご返金額の計算が誤っています。お返しすべき保証金残高は ${formatYen(check.expectedRefund)} です。`,
        explanationEn: `Incorrect refund calculation! The remaining deposit due back to the guest is ${formatYen(check.expectedRefund)}.`,
        explanationId: `Perhitungan pengembalian deposit salah! Sisa deposit yang harus dikembalikan ke tamu adalah ${formatYen(check.expectedRefund)}.`,
        explanationPlayId: `Perhitungan pengembalian deposit keliru! Sisa deposit yang harus dikembalikan ke tamu adalah ${formatYen(check.expectedRefund)}.`,
        recommendedJa: `ご返金額として ${formatYen(check.expectedRefund)} を入力してください。`,
        recommendedEn: `Enter ${formatYen(check.expectedRefund)} as the refund amount.`,
        recommendedId: `Masukkan nominal pengembalian sebesar ${formatYen(check.expectedRefund)}.`,
        recommendedPlayId: `Masukkan nominal pengembalian sebesar ${formatYen(check.expectedRefund)}.`,
        penalty: -8,
      });
      return;
    }
    onProcessPayment(scenario.preferredPayment, parsed);
  };

  const handleIssueReceiptClick = () => {
    onPlayKeyClick();
    const requiredCompany = scenario.pmsExpectations.companyReceiptName;
    if (requiredCompany) {
      const displayCompany = formatCompanyReceiptName(requiredCompany, language);
      if (!doesCompanyReceiptMatch(receiptAddressee, requiredCompany)) {
        onReportMistake({
          playerAction: t3(
            language,
            `Mencetak struk dengan nama: ${receiptAddressee || '(kosong)'}`,
            `Issued receipt with payee: ${receiptAddressee || '(empty)'}`,
            `誤った宛名で領収書発行: ${receiptAddressee || '（空欄）'}`
          ),
          explanationJa: `お客様は会社名「${requiredCompany}」での領収書発行をご希望です。先に領収書宛名欄を修正してください。`,
          explanationEn: `The guest requested a receipt addressed to "${displayCompany}". Update the Receipt Payee field first!`,
          explanationId: isJa
            ? `Tamu meminta 領収書 (Struk) diterbitkan atas nama perusahaan "${requiredCompany}". Perbarui kolom 宛名 di Kasir terlebih dahulu!`
            : `Tamu meminta struk diterbitkan atas nama perusahaan "${displayCompany}". Perbarui kolom Penerima Struk di Kasir terlebih dahulu.`,
          explanationPlayId: `Tamu meminta struk diterbitkan atas nama perusahaan "${displayCompany}". Perbarui kolom Penerima Struk terlebih dahulu.`,
          recommendedJa: `領収書宛名欄に「${requiredCompany}」と入力してから「領収書発行」をクリックしてください。`,
          recommendedEn: `Enter "${displayCompany}" in the Receipt Payee field and click Issue Receipt.`,
          recommendedId: isJa
            ? `Isi kolom 宛名 (Nama di Struk) dengan "${requiredCompany}" lalu klik Cetak Struk.`
            : `Isi kolom Penerima Struk dengan "${displayCompany}" lalu klik Cetak Struk.`,
          recommendedPlayId: `Isi kolom Penerima Struk dengan "${displayCompany}" lalu klik Cetak Struk.`,
          penalty: -6,
        });
        return;
      }
    }
    onIssueReceipt();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t3(
        language,
        'Komputer PMS Hotel Retro',
        'Retro Hotel PMS Computer',
        'ホテルPMS管理端末'
      )}
      data-testid="pms-modal"
      className="fixed inset-0 z-[60] bg-[#0d0907]/85 backdrop-blur-[2px] flex items-center justify-center p-1.5 pt-10 sm:p-4 sm:pt-11 md:pt-12 lg:p-6 lg:pr-[340px]"
    >
      {/* Retro CRT Bezel */}
      <div className="pixel-panel-dark bg-[#1b2432] w-full max-w-5xl h-full max-h-[92dvh] sm:max-h-[calc(100dvh-3.5rem)] lg:max-h-[calc(100dvh-2.5rem)] flex flex-col min-h-0 overflow-hidden shadow-2xl border-4 border-[#334e70]">
        {/* Monitor Top Bar */}
        <div className="shrink-0 bg-[#0e1520] border-b-2 border-[#334e70] px-2 py-1 md:px-4 md:py-2 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-2 md:gap-3 min-w-0">
            <span className="font-pixel-header text-[9px] sm:text-[10px] md:text-xs text-emerald-400 truncate">
              {t3(language, 'ALPS HAKUBA PMS', 'ALPS HAKUBA PMS', 'アルプス白馬 PMS')}
            </span>
            <span className="text-xs text-slate-300 hidden sm:inline truncate">
              {t3(
                language,
                `· Tamu Aktif: ${scenario.guestName}`,
                `· Active Guest: ${scenario.guestName}`,
                `· 対応中のお客様：${scenario.guestName}`
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            {allRequiredDone && (
              <button
                type="button"
                onClick={onFinishPmsAndClose}
                className="pixel-btn bg-amber-600 text-amber-50 px-2 py-0.5 text-[10px] md:px-3 md:py-1 md:text-xs font-bold whitespace-nowrap"
              >
                {t3(
                  language,
                  'Selesai & Kembali ke Tamu',
                  'Done & Return to Guest',
                  '操作完了 · 接客へ戻る'
                )}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t3(
                language,
                'Tutup Komputer PMS',
                'Close PMS Computer',
                'PMS端末を閉じる'
              )}
              className="pixel-btn bg-[#273549] text-slate-100 p-1 md:p-1.5 shrink-0"
            >
              <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </button>
          </div>
        </div>

        {/* CRT Screen Area */}
        <div className="relative flex-1 min-h-0 bg-[#0b1917] text-[#d1fae5] flex flex-col overflow-hidden">
          <div className="crt-scanlines absolute inset-0 pointer-events-none z-30 opacity-40" />

          {/* 4 Navigation Tabs */}
          <nav
            aria-label={t3(
              language,
              'Tab Sistem PMS',
              'PMS System Tabs',
              'PMS操作タブ'
            )}
            className="shrink-0 bg-[#0f2420] border-b-2 border-emerald-900 px-1.5 pt-1 md:px-3 md:pt-2 flex flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap gap-0.5 sm:gap-1 md:gap-1.5 z-10"
          >
            {[
              {
                id: 'reservations' as PmsTab,
                ja: '予約一覧',
                en: 'Reservations',
                idPrimary: 'Daftar Reservasi',
                idLabel: 'Daftar Reservasi & Walk-in',
              },
              {
                id: 'rooms' as PmsTab,
                ja: '客室管理',
                en: 'Room Rack',
                idPrimary: 'Rak Kamar',
                idLabel: 'Rak Kamar (2F–6F)',
              },
              {
                id: 'id_check' as PmsTab,
                ja: '本人確認',
                en: 'ID Verification',
                idPrimary: 'Verifikasi ID',
                idLabel: 'Verifikasi ID',
              },
              {
                id: 'cashier' as PmsTab,
                ja: '会計',
                en: 'Cashier',
                idPrimary: 'Kasir',
                idLabel: 'Kasir',
              },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  className={`px-1.5 py-1 text-[10px] sm:px-2 sm:py-1.5 sm:text-[11px] md:px-3 md:py-2 md:text-xs border-t-2 border-x-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0b1917] border-emerald-400 text-amber-300 font-bold'
                      : 'bg-[#122e28] border-emerald-900 text-emerald-200/75 hover:text-emerald-100'
                  }`}
                >
                  <span>{t3(language, tab.idPrimary, tab.en, tab.ja)}</span>
                  {effectiveShowTranslation && (
                    <span className="ml-1 text-[9px] md:ml-1.5 md:text-[11px] opacity-85">
                      ({tab.idLabel})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Tab Content Body */}
          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-1.5 sm:p-3 md:p-4 pb-4 sm:pb-5 z-10">
            {/* TAB 1: RESERVATIONS & WALK-INS */}
            {activeTab === 'reservations' && (
              <div className="grid grid-cols-2 lg:grid-cols-12 gap-1.5 sm:gap-3 md:gap-4 h-full min-h-0">
                {/* Reservation List */}
                <div className="min-w-0 lg:col-span-7 flex flex-col min-h-0 max-h-full">
                  <div className="shrink-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                    <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-amber-300 leading-tight">
                      {t3(
                        language,
                        'Daftar Reservasi Hari Ini',
                        "Today's Reservations",
                        '本日の予約一覧'
                      )}
                    </h3>
                    <div className="relative min-w-0 w-full sm:w-auto">
                      <Search className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-400 absolute left-2 top-1.5 md:left-2.5 md:top-2.5 pointer-events-none" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t3(
                          language,
                          'Cari nama / kode...',
                          'Search name / code...',
                          '氏名・予約番号で検索...'
                        )}
                        aria-label={t3(
                          language,
                          'Cari reservasi',
                          'Search reservations',
                          '予約を検索'
                        )}
                        className="w-full sm:w-44 md:w-auto bg-[#071210] border border-emerald-700 pl-6 pr-2 py-1 text-[10px] md:pl-8 md:pr-3 md:py-1.5 md:text-xs text-emerald-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  {filteredReservations.length === 0 ? (
                    <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-2">
                      <div className="border border-emerald-900 bg-[#071210] p-2 md:p-4 text-[10px] md:text-xs text-emerald-200/70 leading-snug break-words">
                        {t3(
                          language,
                          'Data reservasi tidak ditemukan. Untuk tamu Walk-in, silakan gunakan formulir pendaftaran di sebelah kanan.',
                          'No matching reservation found. For Walk-in guests, please use the registration form on the right.',
                          '該当する予約データが見つかりません。ウォークインのお客様は右側のフォームから新規登録してください。'
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar space-y-1.5 sm:space-y-2 pr-0.5 pb-2">
                      {filteredReservations.map((res) => {
                        const isSelected = res.id === activeReservationId;
                        const isDuplicate = Boolean(res.isDuplicateOf);
                        const resNoteBase = pickLocalizedPrimary(
                          language,
                          res.noteJa || '',
                          res.noteEn || cleanEmbeddedJapaneseTerms(res.note, 'en'),
                          res.note || '',
                          '',
                          res.notePlayId
                        );
                        return (
                          <div
                            key={res.id}
                            className={`border p-2 md:p-3 text-[10px] md:text-xs flex flex-col gap-1 md:gap-1.5 min-w-0 ${
                              res.checkInStatus === 'Cancelled'
                                ? 'bg-slate-900/60 border-slate-700 opacity-60'
                                : isSelected
                                  ? 'bg-[#102e26] border-amber-400'
                                  : 'bg-[#071210] border-emerald-800'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1 md:gap-2 min-w-0">
                              <div className="font-bold text-amber-200 flex flex-wrap items-center gap-1 md:gap-2 min-w-0 break-words">
                                <span className="font-mono break-all sm:break-normal">{res.bookingCode}</span>
                                <span>·</span>
                                <span className="break-words">{res.guestName}</span>
                              </div>
                              <span
                                className={`px-1 md:px-1.5 py-0.5 border text-[9px] md:text-[10px] whitespace-nowrap shrink-0 ${
                                  res.checkInStatus === 'Cancelled'
                                    ? 'border-red-500 text-red-300'
                                    : res.checkInStatus === 'CheckedIn'
                                      ? 'border-sky-400 text-sky-300'
                                      : 'border-emerald-500 text-emerald-300'
                                }`}
                              >
                                {formatCheckInStatus(res.checkInStatus)}
                              </span>
                            </div>

                            <div className="text-emerald-200/85 flex flex-wrap gap-x-2 gap-y-0.5 md:gap-3 leading-snug">
                              <span>
                                {formatRoomTypeLabel(res.roomType, language)} (
                                {formatSmokingShort(res.smoking, language)})
                              </span>
                              <span>
                                {t3(
                                  language,
                                  `${res.nights} Malam`,
                                  `${res.nights} ${res.nights === 1 ? 'Night' : 'Nights'}`,
                                  `${res.nights}泊`
                                )}
                              </span>
                              <span>
                                {res.prepaid
                                  ? t3(
                                      language,
                                      'Sudah Dibayar',
                                      'Pre-paid',
                                      '事前決済済'
                                    )
                                  : t3(
                                      language,
                                      'Bayar di Hotel',
                                      'Pay at Hotel',
                                      '現地精算'
                                    )}
                              </span>
                              {res.assignedRoom && (
                                <span className="text-amber-300 font-bold">
                                  {t3(
                                    language,
                                    `Kamar: ${res.assignedRoom}`,
                                    `Room: ${res.assignedRoom}`,
                                    `客室：${res.assignedRoom}号室`
                                  )}
                                </span>
                              )}
                            </div>

                            {resNoteBase && (
                              <div className="text-[9px] md:text-[11px] text-amber-200/75 leading-snug break-words">
                                {resNoteBase}
                              </div>
                            )}
                            {effectiveShowTranslation && res.note && (
                              <div className="text-[9px] md:text-[10px] text-emerald-300/75 leading-snug break-words">
                                {cleanEmbeddedJapaneseTerms(res.note, language)}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-1 md:gap-2 pt-0.5 md:pt-1">
                              {!isDuplicate && res.checkInStatus !== 'Cancelled' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onPlayKeyClick();
                                    onSelectActiveReservation(res.id);
                                  }}
                                  className="pixel-btn bg-emerald-800 text-emerald-50 px-1.5 py-0.5 text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                                >
                                  {isSelected
                                    ? t3(language, 'Dipilih', 'Selected', '選択中')
                                    : t3(
                                        language,
                                        'Pilih Reservasi',
                                        'Select Booking',
                                        'この予約を選択'
                                      )}
                                </button>
                              )}
                              {isDuplicate && res.checkInStatus !== 'Cancelled' && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onPlayKeyClick();
                                    onResolveDuplicate(res.id);
                                  }}
                                  className="pixel-btn bg-red-800 text-red-50 px-1.5 py-0.5 text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                                >
                                  {t3(
                                    language,
                                    'Batalkan Reservasi Ganda',
                                    'Cancel Duplicate Booking',
                                    '重複予約をキャンセル'
                                  )}
                                </button>
                              )}
                              {isSelected && requiredActions.includes('STORE_LUGGAGE') && (
                                <button
                                  type="button"
                                  disabled={completedActions.includes('STORE_LUGGAGE')}
                                  onClick={() => {
                                    onPlayKeyClick();
                                    onStoreLuggage(res.id);
                                  }}
                                  className="pixel-btn bg-amber-700 disabled:opacity-50 text-amber-50 px-1.5 py-0.5 text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                                >
                                  {completedActions.includes('STORE_LUGGAGE')
                                    ? t3(
                                        language,
                                        'Bagasi Dititipkan ✓',
                                        'Luggage Stored ✓',
                                        '手荷物お預かり済 ✓'
                                      )
                                    : t3(
                                        language,
                                        'Catat Bagasi',
                                        'Store Luggage',
                                        '荷物預かり登録'
                                      )}
                                </button>
                              )}
                              {isSelected && requiredActions.includes('RESOLVE_LOST_FOUND') && (
                                <button
                                  type="button"
                                  disabled={completedActions.includes('RESOLVE_LOST_FOUND')}
                                  onClick={() => {
                                    onPlayKeyClick();
                                    onResolveLostFound(res.id);
                                  }}
                                  className="pixel-btn bg-sky-700 disabled:opacity-50 text-sky-50 px-1.5 py-0.5 text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                                >
                                  {completedActions.includes('RESOLVE_LOST_FOUND')
                                    ? t3(
                                        language,
                                        'Barang Dikembalikan ✓',
                                        'Item Returned ✓',
                                        '遺失物返却済 ✓'
                                      )
                                    : t3(
                                        language,
                                        'Serahkan Barang',
                                        'Return Lost Item',
                                        '遺失物確認・返却'
                                      )}
                                </button>
                              )}
                              {isSelected && requiredActions.includes('EXTEND_STAY') && (
                                <button
                                  type="button"
                                  disabled={completedActions.includes('EXTEND_STAY')}
                                  onClick={() => {
                                    onPlayKeyClick();
                                    onExtendStay(res.assignedRoom);
                                  }}
                                  className="pixel-btn bg-indigo-700 disabled:opacity-50 text-indigo-50 px-1.5 py-0.5 text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                                >
                                  {completedActions.includes('EXTEND_STAY')
                                    ? t3(
                                        language,
                                        'Diperpanjang +1 Malam ✓',
                                        'Extended +1 Night ✓',
                                        '1泊延長済 ✓'
                                      )
                                    : t3(
                                        language,
                                        'Perpanjang +1 Malam',
                                        'Extend +1 Night',
                                        '+1泊延長'
                                      )}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Walk-in Registration Form */}
                <form
                  onSubmit={handleWalkinSubmit}
                  className="min-w-0 lg:col-span-5 bg-[#071210] border border-emerald-800 p-2 sm:p-3 md:p-3.5 pb-2.5 space-y-2 md:space-y-3 h-fit max-h-full min-h-0 overflow-y-auto no-scrollbar"
                >
                  <div className="flex items-center gap-1.5 md:gap-2 text-amber-300 font-bold text-[11px] sm:text-xs md:text-sm border-b border-emerald-900 pb-1.5 md:pb-2 leading-tight">
                    <UserPlus className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                    <span className="min-w-0 break-words">
                      {t3(
                        language,
                        'Registrasi Walk-in Baru',
                        'New Walk-in Registration',
                        '新規ウォークイン登録'
                      )}
                    </span>
                  </div>

                  <div>
                    <label
                      htmlFor="walkin-name"
                      className="block text-[10px] md:text-[11px] text-emerald-300 mb-0.5 md:mb-1 leading-tight"
                    >
                      {t3(language, 'Nama Tamu', 'Guest Name', 'お名前')}
                    </label>
                    <input
                      id="walkin-name"
                      type="text"
                      value={walkinName}
                      onChange={(e) => setWalkinName(e.target.value)}
                      placeholder="TAKAHASHI MISAKI"
                      className="w-full min-w-0 bg-[#0b1917] border border-emerald-700 px-1.5 py-1 text-[10px] md:px-2.5 md:py-1.5 md:text-xs text-emerald-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="walkin-type"
                        className="block text-[10px] md:text-[11px] text-emerald-300 mb-0.5 md:mb-1 leading-tight"
                      >
                        {t3(language, 'Tipe Kamar', 'Room Type', '部屋タイプ')}
                      </label>
                      <select
                        id="walkin-type"
                        value={walkinType}
                        onChange={(e) => setWalkinType(e.target.value as RoomType)}
                        className="w-full min-w-0 bg-[#0b1917] border border-emerald-700 px-1.5 py-1 text-[10px] md:px-2 md:py-1.5 md:text-xs text-emerald-100"
                      >
                        <option value="Single">
                          {formatRoomTypeLabel('Single', language)} (
                          {scenario.pmsExpectations.roomType === 'Single' &&
                          scenario.pmsExpectations.customNightRate
                            ? `${formatYen(scenario.pmsExpectations.customNightRate)}${t3(language, '/malam', '/night', '/泊')}`
                            : t3(language, '¥9,800/malam', '¥9,800/night', '¥9,800/泊')}
                          )
                        </option>
                        <option value="Double">
                          {scenario.pmsExpectations.roomType === 'Double' &&
                          (scenario.pmsExpectations.roomPlanLabelPlayId ||
                            scenario.pmsExpectations.roomPlanLabelEn ||
                            scenario.pmsExpectations.roomPlanLabelJa ||
                            scenario.pmsExpectations.roomPlanLabel)
                            ? `${formatRoomTypeLabel('Double', language)} · ${pickLocalizedPrimary(
                                language,
                                scenario.pmsExpectations.roomPlanLabelJa ||
                                  scenario.pmsExpectations.roomPlanLabel,
                                scenario.pmsExpectations.roomPlanLabelEn ||
                                  cleanEmbeddedJapaneseTerms(
                                    scenario.pmsExpectations.roomPlanLabel,
                                    'en'
                                  ),
                                scenario.pmsExpectations.roomPlanLabel,
                                'Double',
                                scenario.pmsExpectations.roomPlanLabelPlayId
                              )} (${formatYen(scenario.pmsExpectations.customNightRate ?? 14800)}${t3(language, '/malam', '/night', '/泊')})`
                            : scenario.pmsExpectations.roomType === 'Double' &&
                                scenario.pmsExpectations.customNightRate
                              ? `${formatRoomTypeLabel('Double', language)} (${formatYen(scenario.pmsExpectations.customNightRate)}${t3(language, '/malam', '/night', '/泊')})`
                              : t3(
                                  language,
                                  'Double (¥14,800/malam)',
                                  'Double (¥14,800/night)',
                                  'ダブル (¥14,800/泊)'
                                )}
                        </option>
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="walkin-smoking"
                        className="block text-[10px] md:text-[11px] text-emerald-300 mb-0.5 md:mb-1 leading-tight"
                      >
                        {t3(
                          language,
                          'Preferensi Merokok',
                          'Smoking Preference',
                          '禁煙・喫煙'
                        )}
                      </label>
                      <select
                        id="walkin-smoking"
                        value={walkinSmoking}
                        onChange={(e) =>
                          setWalkinSmoking(e.target.value as SmokingPref)
                        }
                        className="w-full min-w-0 bg-[#0b1917] border border-emerald-700 px-1.5 py-1 text-[10px] md:px-2 md:py-1.5 md:text-xs text-emerald-100"
                      >
                        <option value="禁煙">
                          {formatSmokingLabel('禁煙', language)}
                        </option>
                        <option value="喫煙">
                          {formatSmokingLabel('喫煙', language)}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="walkin-nights"
                      className="block text-[10px] md:text-[11px] text-emerald-300 mb-0.5 md:mb-1 leading-tight"
                    >
                      {t3(language, 'Jumlah Malam', 'Number of Nights', '宿泊数')}
                    </label>
                    <input
                      id="walkin-nights"
                      type="number"
                      min={1}
                      max={7}
                      value={walkinNights}
                      onChange={(e) =>
                        setWalkinNights(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="w-full min-w-0 bg-[#0b1917] border border-emerald-700 px-1.5 py-1 text-[10px] md:px-2.5 md:py-1.5 md:text-xs text-emerald-100 tabular-nums"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-4 text-[10px] md:text-xs pt-0.5 md:pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={walkinHighFloor}
                        onChange={(e) => setWalkinHighFloor(e.target.checked)}
                      />
                      <span className="leading-tight">
                        {t3(
                          language,
                          'Lantai Tinggi (5F+)',
                          'High Floor (5F+)',
                          '高層階 (5F以上)'
                        )}
                      </span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={walkinQuiet}
                        onChange={(e) => setWalkinQuiet(e.target.checked)}
                      />
                      <span className="leading-tight">
                        {t3(language, 'Kamar Tenang', 'Quiet Room', '静かな部屋')}
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full pixel-btn bg-amber-600 text-amber-50 py-1.5 md:py-2 text-[10px] md:text-xs font-bold"
                  >
                    {t3(
                      language,
                      'Daftarkan Walk-in',
                      'Register Walk-in',
                      'ウォークインを登録'
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* TAB 2: ROOM RACK & ASSIGNMENT */}
            {activeTab === 'rooms' && (
              <div className="space-y-1.5 sm:space-y-2 md:space-y-3 pb-2">
                <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2 border-b border-emerald-900 pb-1.5 md:pb-2">
                  <div className="min-w-0">
                    <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-amber-300 leading-tight">
                      {t3(
                        language,
                        'Manajemen Rak Kamar (2F–6F)',
                        'Room Rack Management (2F–6F)',
                        '客室管理ラック（2F–6F）'
                      )}
                    </h3>
                    <p className="text-[9px] sm:text-[10px] md:text-xs text-emerald-200/80 leading-tight truncate">
                      {t3(language, 'Permintaan Tamu: ', 'Guest Request: ', 'ご希望条件：')}
                      {formatRoomTypeLabel(scenario.pmsExpectations.roomType, language)} ·{' '}
                      {formatSmokingLabel(scenario.pmsExpectations.smoking, language)}
                      {scenario.pmsExpectations.highFloor
                        ? t3(
                            language,
                            ' · Lantai Tinggi (5F–6F)',
                            ' · High Floor (5F–6F)',
                            ' · 高層階 (5F–6F)'
                          )
                        : ''}
                      {scenario.pmsExpectations.quiet
                        ? t3(
                            language,
                            ' · Kamar Tenang',
                            ' · Quiet Room',
                            ' · 静かな部屋'
                          )
                        : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5 md:gap-2 text-[9px] sm:text-[10px] md:text-[11px]">
                    <span className="px-1.5 py-0.5 md:px-2 bg-emerald-950 border border-emerald-500 text-emerald-300">
                      {t3(language, 'Bersih (Siap)', 'Clean (Ready)', '空室')}
                    </span>
                    <span className="px-1.5 py-0.5 md:px-2 bg-sky-950 border border-sky-500 text-sky-300">
                      {t3(language, 'Terisi', 'Occupied', '滞在中')}
                    </span>
                    <span className="px-1.5 py-0.5 md:px-2 bg-amber-950 border border-amber-500 text-amber-300">
                      {t3(language, 'Kotor (Dibersihkan)', 'Dirty (Cleaning)', '清掃中')}
                    </span>
                    <span className="px-1.5 py-0.5 md:px-2 bg-red-950 border border-red-500 text-red-300">
                      {t3(language, 'Perbaikan', 'Maintenance', '故障')}
                    </span>
                  </div>
                </div>

                {/* Floors 6 down to 2 */}
                <div className="space-y-1 sm:space-y-1.5 md:space-y-2">
                  {[6, 5, 4, 3, 2].map((floor) => {
                    const floorRooms = rooms.filter((r) => r.floor === floor);
                    return (
                      <div
                        key={floor}
                        className="grid grid-cols-12 gap-1 sm:gap-1.5 md:gap-2 items-stretch"
                      >
                        <div className="col-span-2 sm:col-span-1 bg-[#071210] border border-emerald-800 flex items-center justify-center font-pixel-header text-[10px] md:text-xs text-amber-300 px-0.5">
                          {floor}F
                        </div>
                        <div className="col-span-10 sm:col-span-11 grid grid-cols-2 sm:grid-cols-4 gap-1 sm:gap-1.5 md:gap-2">
                          {floorRooms.map((room) => {
                            const isAssignedToActive =
                              activeReservation?.assignedRoom === room.roomNumber;
                            const statusStyle =
                              room.status === 'Clean'
                                ? 'bg-emerald-950/70 border-emerald-500 hover:bg-emerald-900/80'
                                : room.status === 'Occupied'
                                  ? 'bg-sky-950/70 border-sky-500 hover:bg-sky-900/70'
                                  : room.status === 'Dirty'
                                    ? 'bg-amber-950/60 border-amber-600'
                                    : 'bg-red-950/70 border-red-500';

                            return (
                              <button
                                key={room.roomNumber}
                                type="button"
                                onClick={() => {
                                  if (room.status === 'Occupied') {
                                    onPlayKeyClick();
                                    setSelectedRoomForAction(room.roomNumber);
                                  } else {
                                    handleRoomAssignClick(room);
                                  }
                                }}
                                className={`min-w-0 border-2 py-1.5 px-2 md:p-2 text-left transition-colors flex flex-col justify-between gap-0.5 md:gap-1 ${statusStyle} ${
                                  isAssignedToActive ? 'ring-2 ring-amber-300' : ''
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1 min-w-0">
                                  <span className="font-pixel-header text-[10px] md:text-xs text-amber-200 leading-none shrink-0">
                                    {room.roomNumber}
                                  </span>
                                  <span className="text-[8px] sm:text-[9px] md:text-[10px] px-1 border border-current/40 leading-tight whitespace-nowrap truncate">
                                    {formatSmokingShort(room.smoking, language)}
                                  </span>
                                </div>
                                <div className="text-[9px] sm:text-[10px] md:text-[11px] flex items-center justify-between gap-1 leading-tight min-w-0">
                                  <span className="truncate">{formatRoomTypeLabel(room.type, language)}</span>
                                  {room.isQuiet && (
                                    <span className="text-[8px] sm:text-[9px] md:text-[10px] text-emerald-300 shrink-0">
                                      {t3(language, 'Tenang', 'Quiet', '静か')}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[9px] md:text-[10px] opacity-90 truncate leading-tight">
                                  {room.status === 'Clean' &&
                                    t3(language, 'Bersih (Siap)', 'Clean (Ready)', '空室（案内可）')}
                                  {room.status === 'Occupied' &&
                                    `${t3(language, 'Terisi', 'Occupied', '滞在中')} · ${formatOccupantNameDisplay(room.occupantName, language)}`}
                                  {room.status === 'Dirty' &&
                                    t3(language, 'Kotor (Dibersihkan)', 'Dirty (Cleaning)', '清掃中')}
                                  {room.status === 'Maintenance' &&
                                    t3(language, 'Perbaikan', 'Maintenance', '故障')}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Room Action Bar when clicking an Occupied room */}
                {selectedRoomForAction && (
                  <div className="sticky bottom-0 z-20 bg-[#181f2c] border-2 border-amber-400 p-2 md:p-3 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 md:gap-3 shadow-lg">
                    <div className="text-[10px] sm:text-[11px] md:text-xs leading-snug min-w-0">
                      <span className="font-bold text-amber-300">
                        {t3(
                          language,
                          `Kamar ${selectedRoomForAction}`,
                          `Room ${selectedRoomForAction}`,
                          `${selectedRoomForAction}号室`
                        )}
                      </span>{' '}
                      {t3(
                        language,
                        'sedang Terisi. Pilih tindakan operasional yang diperlukan untuk kamar ini.',
                        'is currently Occupied. Choose the required operational action for this room.',
                        'は現在「滞在中」です。必要な管理操作を選択してください。'
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                      {requiredActions.includes('REISSUE_KEY') && (
                        <button
                          type="button"
                          disabled={completedActions.includes('REISSUE_KEY')}
                          onClick={() => {
                            onPlayKeyClick();
                            onReissueKey(selectedRoomForAction);
                            setSelectedRoomForAction(null);
                          }}
                          className="pixel-btn bg-amber-700 disabled:opacity-50 text-amber-50 px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap"
                        >
                          {completedActions.includes('REISSUE_KEY')
                            ? t3(
                                language,
                                'Kunci Diterbitkan Ulang ✓',
                                'Key Reissued ✓',
                                'キー再発行済 ✓'
                              )
                            : t3(
                                language,
                                'Terbitkan Ulang Kunci',
                                'Reissue Key',
                                'キー再発行'
                              )}
                        </button>
                      )}
                      {requiredActions.includes('EXTEND_STAY') && (
                        <button
                          type="button"
                          disabled={completedActions.includes('EXTEND_STAY')}
                          onClick={() => {
                            onPlayKeyClick();
                            onExtendStay(selectedRoomForAction);
                            setSelectedRoomForAction(null);
                          }}
                          className="pixel-btn bg-indigo-700 disabled:opacity-50 text-indigo-50 px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap"
                        >
                          {completedActions.includes('EXTEND_STAY')
                            ? t3(
                                language,
                                'Diperpanjang +1 Malam ✓',
                                'Extended +1 Night ✓',
                                '1泊延長済 ✓'
                              )
                            : t3(
                                language,
                                'Perpanjang +1 Malam',
                                'Extend +1 Night',
                                '+1泊延長'
                              )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onPlayKeyClick();
                          onMarkMaintenance(selectedRoomForAction);
                          setSelectedRoomForAction(null);
                        }}
                        className="pixel-btn bg-red-700 text-red-50 px-2 py-1 md:px-3 md:py-1.5 text-[10px] md:text-xs font-bold flex items-center gap-1 md:gap-1.5 whitespace-nowrap"
                      >
                        <Wrench className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                        <span>
                          {t3(
                            language,
                            'Tandai Perbaikan',
                            'Mark Maintenance',
                            '故障に設定'
                          )}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedRoomForAction(null)}
                        className="pixel-btn bg-slate-700 text-slate-100 px-2 py-1 md:px-2.5 md:py-1.5 text-[10px] md:text-xs whitespace-nowrap"
                      >
                        {t3(language, 'Batal', 'Cancel', '閉じる')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ID / PASSPORT VERIFICATION */}
            {activeTab === 'id_check' && (
              <div className="space-y-1.5 sm:space-y-2.5 md:space-y-4 pb-2">
                <div className="grid grid-cols-1 landscape:grid-cols-2 sm:grid-cols-2 gap-1.5 sm:gap-2.5 md:gap-4">
                  {/* Left: Guest Document */}
                  <div className="min-w-0 bg-[#071210] border-2 border-emerald-700 p-1.5 sm:p-2.5 md:p-4 space-y-1 sm:space-y-1.5 md:space-y-2.5">
                    <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-amber-300 border-b border-emerald-900 pb-0.5 sm:pb-1 md:pb-1.5 leading-tight break-words">
                      {t3(
                        language,
                        'Identitas Foto yang Ditunjukkan',
                        'Presented Photo ID',
                        '提示された本人確認書類'
                      )}
                    </h3>
                    {scenario.document.docType === 'None' ? (
                      <div className="bg-amber-950/80 border border-amber-500 p-1.5 sm:p-2.5 md:p-3 text-[10px] sm:text-[11px] md:text-xs text-amber-200 space-y-1 break-words">
                        <div className="font-bold flex items-center gap-1 sm:gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                          <span className="min-w-0 break-words">
                            {t3(
                              language,
                              'TIDAK ADA IDENTITAS FOTO',
                              'NO PHOTO ID PRESENTED',
                              '本人確認書類の提示なし'
                            )}
                          </span>
                        </div>
                        <p className="leading-snug">
                          {pickLocalizedPrimary(
                            language,
                            scenario.document.missingReasonJa ||
                              'お客様は身分証明書をお持ちではありません。',
                            scenario.document.missingReasonEn ||
                              cleanEmbeddedJapaneseTerms(
                                scenario.document.missingReasonId,
                                'en'
                              ),
                            scenario.document.missingReasonId ||
                              'Tamu tidak membawa kartu identitas.',
                            'Tamu tidak membawa kartu identitas.',
                            scenario.document.missingReasonPlayId
                          )}
                        </p>
                        {effectiveShowTranslation && scenario.document.missingReasonId && (
                          <p className="text-[9px] sm:text-[11px] text-amber-100/80 pt-1 border-t border-amber-600/40 leading-snug">
                            {cleanEmbeddedJapaneseTerms(
                              scenario.document.missingReasonId,
                              language
                            )}
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-0.5 sm:space-y-1.5 md:space-y-2 text-[10px] sm:text-[11px] md:text-xs leading-tight sm:leading-snug">
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(
                              language,
                              'Jenis Dokumen:',
                              'Document Type:',
                              '書類種別：'
                            )}
                          </span>
                          <span className="font-bold text-right break-words min-w-0">
                            {formatDocTypeLabel(scenario.document.docType)}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between items-start gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Nama Lengkap:', 'Full Name:', '氏名：')}
                          </span>
                          <span className="font-bold text-amber-200 text-right break-words min-w-0">
                            {scenario.document.holderName}
                            {isJa && scenario.document.holderNameRuby && (
                              <span className="block text-[9px] sm:text-[10px] md:text-[11px] font-normal text-emerald-200/80">
                                <FuriganaText
                                  text={scenario.document.holderNameRuby}
                                  showFurigana={showFurigana}
                                />
                              </span>
                            )}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'No. Dokumen:', 'Document No.:', '書類番号：')}
                          </span>
                          <span className="font-mono text-right break-all sm:break-words min-w-0">
                            {scenario.document.documentNumber}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(
                              language,
                              'Kewarganegaraan:',
                              'Nationality:',
                              '国籍：'
                            )}
                          </span>
                          <span className="text-right break-words min-w-0">
                            {formatNationalityDisplay(
                              scenario.document.nationality,
                              language
                            )}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Berlaku Hingga:', 'Expiry Date:', '有効期限：')}
                          </span>
                          <span className="font-mono text-right break-words min-w-0">
                            {scenario.document.expiryDate}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right: PMS Booking Record */}
                  <div className="min-w-0 bg-[#071210] border-2 border-emerald-700 p-1.5 sm:p-2.5 md:p-4 space-y-1 sm:space-y-1.5 md:space-y-2.5">
                    <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-emerald-300 border-b border-emerald-900 pb-0.5 sm:pb-1 md:pb-1.5 leading-tight break-words">
                      {t3(
                        language,
                        'Data Reservasi di PMS',
                        'PMS Reservation Record',
                        'PMS予約登録データ'
                      )}
                    </h3>
                    {!activeReservation ? (
                      <div className="text-[10px] sm:text-[11px] md:text-xs text-amber-200/80 py-1.5 sm:py-3 md:py-4 leading-snug break-words">
                        {t3(
                          language,
                          'Belum ada reservasi aktif yang dipilih. Untuk tamu Walk-in, daftarkan terlebih dahulu di tab Daftar Reservasi.',
                          'No active reservation selected yet. For Walk-in guests, register them in the Reservations tab first.',
                          '有効な予約が選択されていません。ウォークインのお客様は先に「予約一覧」タブから新規登録してください。'
                        )}
                      </div>
                    ) : (
                      <div className="space-y-0.5 sm:space-y-1.5 md:space-y-2 text-[10px] sm:text-[11px] md:text-xs leading-tight sm:leading-snug">
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Kode Booking:', 'Booking Code:', '予約番号：')}
                          </span>
                          <span className="font-mono text-right break-all sm:break-words min-w-0">
                            {activeReservation.bookingCode}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Nama di Sistem:', 'Name in System:', '予約名義：')}
                          </span>
                          <span className="font-bold text-amber-200 text-right break-words min-w-0">
                            {activeReservation.guestName}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Tipe Kamar:', 'Room Type:', '客室タイプ：')}
                          </span>
                          <span className="text-right break-words min-w-0">
                            {formatRoomTypeLabel(activeReservation.roomType, language)} (
                            {formatSmokingShort(activeReservation.smoking, language)})
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Lama Menginap:', 'Stay Duration:', '宿泊日数：')}
                          </span>
                          <span className="text-right break-words min-w-0">
                            {t3(
                              language,
                              `${activeReservation.nights} Malam`,
                              `${activeReservation.nights} ${activeReservation.nights === 1 ? 'Night' : 'Nights'}`,
                              `${activeReservation.nights}泊`
                            )}
                          </span>
                        </div>
                        <div className="flex flex-row justify-between gap-2 sm:gap-3 min-w-0">
                          <span className="text-emerald-300/75 shrink-0">
                            {t3(language, 'Catatan:', 'Notes:', '備考：')}
                          </span>
                          <span className="text-right break-words min-w-0">
                            {pickLocalizedPrimary(
                              language,
                              activeReservation.noteJa || '',
                              activeReservation.noteEn ||
                                cleanEmbeddedJapaneseTerms(activeReservation.note, 'en'),
                              activeReservation.note || '',
                              '',
                              activeReservation.notePlayId
                            )}
                          </span>
                        </div>
                        {effectiveShowTranslation && activeReservation.note && (
                          <div className="text-[9px] sm:text-[10px] md:text-[11px] text-emerald-300/75 text-right break-words">
                            {cleanEmbeddedJapaneseTerms(activeReservation.note, language)}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Controls */}
                <div className="bg-[#071210] border border-emerald-800 p-1.5 sm:p-2.5 md:p-4 flex flex-col landscape:flex-row sm:flex-row items-stretch landscape:items-center sm:items-center justify-between gap-1.5 sm:gap-3 md:gap-4">
                  <button
                    type="button"
                    disabled={!activeReservation}
                    onClick={handleVerifyIdClick}
                    className="pixel-btn bg-emerald-700 disabled:opacity-50 text-emerald-50 px-2.5 sm:px-3.5 md:px-4 py-1.5 sm:py-2 md:py-2.5 text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span>
                      {t3(language, 'Verifikasi Cocok', 'Verify Match', '確認完了')}
                    </span>
                  </button>

                  <div className="flex flex-row items-stretch gap-1.5 sm:gap-2 min-w-0 flex-1 landscape:flex-none sm:flex-none">
                    <select
                      aria-label={t3(
                        language,
                        'Jenis Anomali',
                        'Discrepancy Type',
                        '不一致の種別'
                      )}
                      value={discrepancyType}
                      onChange={(e) =>
                        setDiscrepancyType(
                          e.target.value as
                            | 'NAME_TYPO'
                            | 'DOUBLE_BOOKING'
                            | 'NO_ID'
                            | 'EXPIRED_ID'
                        )
                      }
                      className="flex-1 sm:flex-none sm:w-auto min-w-0 bg-[#0b1917] border border-amber-500 px-1.5 sm:px-2.5 py-1.5 sm:py-2 text-[10px] sm:text-xs text-amber-100"
                    >
                      <option value="NAME_TYPO">
                        {formatDiscrepancyLabel('NAME_TYPO')}
                      </option>
                      <option value="NO_ID">
                        {formatDiscrepancyLabel('NO_ID')}
                      </option>
                      <option value="EXPIRED_ID">
                        {formatDiscrepancyLabel('EXPIRED_ID')}
                      </option>
                      <option value="DOUBLE_BOOKING">
                        {formatDiscrepancyLabel('DOUBLE_BOOKING')}
                      </option>
                    </select>
                    <button
                      type="button"
                      disabled={!activeReservation}
                      onClick={handleFlagDiscrepancyClick}
                      className="pixel-btn bg-amber-700 disabled:opacity-50 text-amber-50 px-2 sm:px-3.5 md:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>
                        {t3(
                          language,
                          'Lapor Anomali',
                          'Flag Discrepancy',
                          '不一致を報告'
                        )}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: FRONT DESK CASHIER / POS */}
            {activeTab === 'cashier' && (
              <div className="grid grid-cols-1 landscape:grid-cols-2 sm:grid-cols-2 lg:grid-cols-12 gap-1.5 sm:gap-2.5 md:gap-4 h-auto landscape:h-full sm:h-full min-h-0 pb-2">
                {/* Itemized Bill */}
                <div className="min-w-0 lg:col-span-6 bg-[#071210] border-2 border-emerald-700 p-1.5 sm:p-2.5 md:p-4 space-y-1.5 md:space-y-3 h-fit landscape:max-h-full sm:max-h-full min-h-0 landscape:overflow-y-auto sm:overflow-y-auto no-scrollbar">
                  <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-amber-300 border-b border-emerald-900 pb-1 md:pb-2 leading-tight break-words">
                    {t3(language, 'Rincian Tagihan', 'Itemized Bill', '明細・ご請求額')}
                  </h3>
                  {!activeReservation ? (
                    <div className="text-[10px] md:text-xs text-amber-200/75 py-1.5 md:py-4 leading-snug break-words">
                      {t3(
                        language,
                        'Pilih atau daftarkan reservasi terlebih dahulu.',
                        'Select or create a reservation first.',
                        '先にご予約を選択または登録してください。'
                      )}
                    </div>
                  ) : (
                    <div className="space-y-1 md:space-y-2 text-[10px] md:text-xs leading-tight sm:leading-snug">
                      <div className="flex flex-row justify-between items-baseline gap-2 min-w-0">
                        <span className="break-words min-w-0">
                          {t3(language, 'Kamar', 'Room', '宿泊料金')} (
                          {pickLocalizedPrimary(
                            language,
                            activeReservation.roomPlanLabelJa ||
                              activeReservation.roomPlanLabel ||
                              formatRoomTypeLabel(activeReservation.roomType, 'ja'),
                            activeReservation.roomPlanLabelEn ||
                              cleanEmbeddedJapaneseTerms(
                                activeReservation.roomPlanLabel,
                                'en'
                              ) ||
                              activeReservation.roomType,
                            activeReservation.roomPlanLabel || activeReservation.roomType,
                            activeReservation.roomType,
                            activeReservation.roomPlanLabelPlayId
                          )}{' '}
                          ×{' '}
                          {t3(
                            language,
                            `${activeReservation.nights} malam`,
                            `${activeReservation.nights} ${activeReservation.nights === 1 ? 'night' : 'nights'}`,
                            `${activeReservation.nights}泊`
                          )}
                          )
                        </span>
                        <span className="font-mono tabular-nums text-right shrink-0">
                          {activeReservation.prepaid
                            ? t3(
                                language,
                                '¥0 (Sudah Dibayar)',
                                '¥0 (Pre-paid)',
                                '¥0（事前決済済）'
                              )
                            : formatYen(billInfo.roomSubtotal)}
                        </span>
                      </div>

                      {activeReservation.extras.map((ex, i) => {
                        const extraPrimary = pickLocalizedPrimary(
                          language,
                          ex.labelJa,
                          ex.labelEn,
                          ex.labelId,
                          t3(
                            language,
                            'Biaya Tambahan',
                            'Additional Charge',
                            '追加料金'
                          ),
                          ex.labelPlayId
                        );
                        return (
                          <div
                            key={i}
                            className={`flex flex-row justify-between items-baseline gap-2 min-w-0 ${
                              ex.amount < 0 ? 'text-emerald-300' : 'text-amber-200'
                            }`}
                          >
                            <span className="break-words min-w-0">
                              {isJa ? (
                                <FuriganaText
                                  text={ex.labelJa}
                                  showFurigana={showFurigana}
                                />
                              ) : (
                                <span>{extraPrimary}</span>
                              )}
                              {effectiveShowTranslation &&
                                ex.labelId &&
                                ` · ${cleanEmbeddedJapaneseTerms(ex.labelId, language)}`}
                            </span>
                            <span className="font-mono tabular-nums text-right shrink-0">
                              {ex.amount < 0
                                ? `-${formatYen(Math.abs(ex.amount))}`
                                : formatYen(ex.amount)}
                            </span>
                          </div>
                        );
                      })}

                      <div className="border-t border-emerald-800 pt-1 md:pt-2 flex flex-row justify-between items-baseline gap-2 text-[11px] sm:text-xs md:text-base font-bold text-amber-300">
                        <span>
                          {billInfo.total < 0
                            ? t3(
                                language,
                                'Total Pengembalian',
                                'Total Refund',
                                'ご返金額'
                              )
                            : t3(language, 'Total Tagihan', 'Total Due', '合計ご請求額')}
                        </span>
                        <span className="font-mono tabular-nums text-right shrink-0">
                          {billInfo.total < 0
                            ? formatYen(Math.abs(billInfo.total))
                            : formatYen(billInfo.total)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Payment Terminal */}
                <div className="min-w-0 lg:col-span-6 bg-[#071210] border-2 border-emerald-700 p-1.5 sm:p-2.5 md:p-4 space-y-1.5 md:space-y-3 h-fit landscape:max-h-full sm:max-h-full min-h-0 landscape:overflow-y-auto sm:overflow-y-auto no-scrollbar">
                  <h3 className="text-[11px] sm:text-xs md:text-sm font-bold text-emerald-300 border-b border-emerald-900 pb-1 md:pb-2 leading-tight break-words">
                    {t3(
                      language,
                      'Pembayaran & Struk',
                      'Payment & Receipt',
                      'お支払い・領収書発行'
                    )}
                  </h3>

                  {!scenario.pmsExpectations.paymentRequired ? (
                    <div className="text-[10px] md:text-xs text-emerald-200/85 space-y-1.5 md:space-y-2 leading-snug break-words">
                      <p>
                        {t3(
                          language,
                          'Reservasi ini sudah dibayar lunas atau tidak memerlukan pembayaran tambahan di kasir.',
                          'This reservation is already settled (Pre-paid) or requires no cashier payment.',
                          'このご予約はすでに事前決済済のため、追加のお支払いは不要です。'
                        )}
                      </p>
                      {requiredActions.includes('ISSUE_RECEIPT') && (
                        <button
                          type="button"
                          onClick={() => {
                            onPlayKeyClick();
                            onIssueReceipt();
                          }}
                          className="w-full sm:w-auto pixel-btn bg-amber-600 text-amber-50 px-2.5 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                        >
                          <Receipt className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span>
                            {t3(language, 'Cetak Struk', 'Issue Receipt', '領収書発行')}
                          </span>
                        </button>
                      )}
                    </div>
                  ) : isPreAuthMode ? (
                    <div className="space-y-1.5 md:space-y-3 text-[10px] md:text-xs leading-tight sm:leading-snug">
                      <div className="bg-[#0b1917] border border-sky-700 p-1.5 sm:p-2 md:p-3 space-y-1.5 md:space-y-2 min-w-0">
                        <div className="font-bold text-sky-300 break-words">
                          {t3(
                            language,
                            'Pra-Otorisasi Kartu (Deposit Jaminan)',
                            'Card Pre-Authorization (Deposit Hold)',
                            'カード事前承認（デポジット仮押さえ）'
                          )}
                        </div>
                        <p className="text-emerald-100/85 break-words">
                          {isId ? (
                            <>
                              Biaya kamar sudah dibayar. Lakukan pra-otorisasi deposit jaminan pada kartu kredit tamu sebesar{' '}
                              <strong className="font-mono text-amber-300">
                                {formatYen(scenario.pmsExpectations.depositAmount ?? 20000)}
                              </strong>
                              .
                            </>
                          ) : !isJa ? (
                            <>
                              Room charges are pre-paid. Authorize a security deposit hold on the guest&apos;s credit card for{' '}
                              <strong className="font-mono text-amber-300">
                                {formatYen(scenario.pmsExpectations.depositAmount ?? 20000)}
                              </strong>
                              .
                            </>
                          ) : (
                            <>
                              宿泊費は事前決済済です。館内利用（レストラン・スキーレンタル等）の保証金として、クレジットカードの事前承認（{' '}
                              <strong className="font-mono text-amber-300">
                                {formatYen(scenario.pmsExpectations.depositAmount ?? 20000)}
                              </strong>
                              ）を実行してください。
                            </>
                          )}
                        </p>
                        <button
                          type="button"
                          disabled={completedActions.includes('PROCESS_PAYMENT')}
                          onClick={handleCardPayment}
                          className="w-full pixel-btn bg-sky-700 disabled:opacity-50 text-white py-1.5 md:py-2 px-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                        >
                          <CreditCard className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span className="break-words">
                            {completedActions.includes('PROCESS_PAYMENT')
                              ? t3(
                                  language,
                                  'Pra-Otorisasi Disetujui ✓',
                                  'Pre-Auth Approved ✓',
                                  '事前承認完了 ✓'
                                )
                              : t3(
                                  language,
                                  'Proses Pra-Otorisasi Kartu',
                                  'Process Card Pre-Auth',
                                  '事前承認を実行'
                                )}
                          </span>
                        </button>
                      </div>

                      {requiredActions.includes('ISSUE_RECEIPT') && (
                        <button
                          type="button"
                          disabled={
                            !completedActions.includes('PROCESS_PAYMENT') ||
                            completedActions.includes('ISSUE_RECEIPT')
                          }
                          onClick={handleIssueReceiptClick}
                          className="w-full pixel-btn bg-amber-600 disabled:opacity-40 text-amber-50 py-1.5 md:py-2.5 px-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                        >
                          <Receipt className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span className="break-words">
                            {completedActions.includes('ISSUE_RECEIPT')
                              ? t3(
                                  language,
                                  'Struk Dicetak ✓',
                                  'Receipt Issued ✓',
                                  '領収書発行済 ✓'
                                )
                              : t3(
                                  language,
                                  'Cetak Slip Pra-Otorisasi',
                                  'Issue Pre-Auth Slip',
                                  '事前承認控えを発行'
                                )}
                          </span>
                        </button>
                      )}
                    </div>
                  ) : isRefundMode ? (
                    <div className="space-y-1.5 md:space-y-3 text-[10px] md:text-xs leading-tight sm:leading-snug">
                      <div className="bg-[#0b1917] border border-emerald-700 p-1.5 sm:p-2 md:p-3 space-y-1.5 md:space-y-2.5 min-w-0">
                        <div className="font-bold text-emerald-300 break-words">
                          {t3(
                            language,
                            'Proses Pengembalian Deposit',
                            'Deposit Refund Processing',
                            '保証金ご返金処理'
                          )}
                        </div>
                        <div className="flex flex-row justify-between items-baseline gap-2 min-w-0">
                          <span className="break-words">
                            {t3(
                              language,
                              'Sisa Deposit yang Dikembalikan:',
                              'Remaining Deposit to Refund:',
                              'お返しする保証金残高：'
                            )}
                          </span>
                          <span className="font-bold text-amber-300 font-mono tabular-nums shrink-0">
                            {formatYen(expectedRefund)}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <label
                            htmlFor="refund-amount-input"
                            className="block text-emerald-300 mb-0.5 md:mb-1 break-words"
                          >
                            {t3(
                              language,
                              'Masukkan Nominal Pengembalian (¥):',
                              'Enter Refund Amount (¥):',
                              'ご返金額を入力 (¥)：'
                            )}
                          </label>
                          <div className="flex flex-row gap-1.5 md:gap-2 min-w-0">
                            <input
                              id="refund-amount-input"
                              type="number"
                              value={refundInput}
                              onChange={(e) => setRefundInput(e.target.value)}
                              placeholder={t3(
                                language,
                                'mis. 25000',
                                'e.g. 25000',
                                '例：25000'
                              )}
                              className="flex-1 min-w-0 bg-[#071210] border border-emerald-600 px-2 md:px-2.5 py-1 md:py-1.5 text-[10px] md:text-xs text-amber-100 font-mono tabular-nums"
                            />
                            <button
                              type="button"
                              disabled={completedActions.includes('PROCESS_PAYMENT')}
                              onClick={handleRefundSubmit}
                              className="shrink-0 pixel-btn bg-emerald-700 disabled:opacity-50 text-white px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap"
                            >
                              {completedActions.includes('PROCESS_PAYMENT')
                                ? t3(
                                    language,
                                    'Pengembalian Selesai ✓',
                                    'Refund Completed ✓',
                                    '返金完了 ✓'
                                  )
                                : t3(
                                    language,
                                    'Proses Pengembalian',
                                    'Process Refund',
                                    '返金処理を実行'
                                  )}
                            </button>
                          </div>
                        </div>
                        <div className="text-[9px] md:text-[11px] text-emerald-300/70 break-words">
                          {t3(
                            language,
                            'Deposit dikurangi biaya tambahan: ',
                            'Deposit minus extras: ',
                            '保証金 − 追加利用額：'
                          )}
                          <button
                            type="button"
                            onClick={() => setRefundInput(String(expectedRefund))}
                            className="underline text-amber-300"
                          >
                            {t3(language, 'hitung otomatis', 'auto-calculate', '自動計算する')}
                          </button>
                        </div>
                      </div>

                      <div className="bg-[#0b1917] border border-emerald-800 p-1.5 sm:p-2 md:p-2.5 space-y-0.5 md:space-y-1 text-[10px] md:text-xs min-w-0">
                        <label
                          htmlFor="receipt-addressee-input"
                          className="block text-emerald-300 font-bold break-words"
                        >
                          {t3(
                            language,
                            'Penerima Struk:',
                            'Receipt Payee:',
                            '領収書宛名：'
                          )}
                        </label>
                        <input
                          id="receipt-addressee-input"
                          type="text"
                          value={receiptAddressee}
                          onChange={(e) => setReceiptAddressee(e.target.value)}
                          placeholder={t3(
                            language,
                            'Nama Tamu',
                            'Guest Name',
                            'お客様のお名前'
                          )}
                          className="w-full min-w-0 bg-[#071210] border border-emerald-600 px-2 md:px-2.5 py-1 md:py-1.5 text-[10px] md:text-xs text-amber-100"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={
                          !completedActions.includes('PROCESS_PAYMENT') ||
                          completedActions.includes('ISSUE_RECEIPT')
                        }
                        onClick={handleIssueReceiptClick}
                        className="w-full pixel-btn bg-amber-600 disabled:opacity-40 text-amber-50 py-1.5 md:py-2.5 px-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                      >
                        <Receipt className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                        <span className="break-words">
                          {completedActions.includes('ISSUE_RECEIPT')
                            ? t3(
                                language,
                                'Struk Dicetak ✓',
                                'Receipt Issued ✓',
                                '領収書発行済 ✓'
                              )
                            : t3(
                                language,
                                'Cetak Struk Pengembalian',
                                'Issue Refund Receipt',
                                'ご返金明細・領収書を発行'
                              )}
                        </span>
                      </button>
                    </div>
                  ) : billInfo.total === 0 ? (
                    <div className="text-[10px] md:text-xs text-emerald-200/85 space-y-2 leading-snug break-words">
                      <p>
                        {t3(
                          language,
                          'Saldo tagihan reservasi ini ¥0. Klik di bawah ini jika perlu mencetak struk.',
                          'The balance for this reservation is ¥0. Click below if a receipt is required.',
                          'このご予約のご請求残高は¥0です。明細が必要な場合は下から発行してください。'
                        )}
                      </p>
                      {requiredActions.includes('ISSUE_RECEIPT') && (
                        <button
                          type="button"
                          onClick={() => {
                            onPlayKeyClick();
                            onIssueReceipt();
                          }}
                          className="w-full sm:w-auto pixel-btn bg-amber-600 text-amber-50 px-2.5 md:px-4 py-1.5 md:py-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                        >
                          <Receipt className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span>
                            {t3(language, 'Cetak Struk', 'Issue Receipt', '領収書発行')}
                          </span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-1.5 md:gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onPlayKeyClick();
                            setPaymentMethod('Cash');
                          }}
                          className={`pixel-btn py-1.5 md:py-2 px-1.5 md:px-2 text-[10px] md:text-xs flex items-center justify-center gap-1 md:gap-1.5 ${
                            paymentMethod === 'Cash'
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          <Banknote className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span className="truncate">
                            {t3(language, 'Tunai', 'Cash', '現金')}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onPlayKeyClick();
                            setPaymentMethod('Card');
                          }}
                          className={`pixel-btn py-1.5 md:py-2 px-1.5 md:px-2 text-[10px] md:text-xs flex items-center justify-center gap-1 md:gap-1.5 ${
                            paymentMethod === 'Card'
                              ? 'bg-sky-700 text-white'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          <CreditCard className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                          <span className="truncate">
                            {t3(language, 'Kartu Kredit', 'Credit Card', 'クレジットカード')}
                          </span>
                        </button>
                      </div>

                      {paymentMethod === 'Cash' ? (
                        <div className="bg-[#0b1917] border border-emerald-800 p-1.5 sm:p-2 md:p-3 space-y-1.5 md:space-y-2.5 text-[10px] md:text-xs leading-tight sm:leading-snug min-w-0">
                          <div className="flex flex-row justify-between items-baseline gap-2 min-w-0">
                            <span className="break-words">
                              {t3(
                                language,
                                'Uang Tunai Diterima:',
                                'Cash Tendered by Guest:',
                                'お預かり金額：'
                              )}
                            </span>
                            <span className="font-bold text-amber-300 font-mono tabular-nums shrink-0">
                              {formatYen(cashTendered)}
                            </span>
                          </div>
                          <div className="min-w-0">
                            <label
                              htmlFor="cash-change-input"
                              className="block text-emerald-300 mb-0.5 md:mb-1 break-words"
                            >
                              {t3(
                                language,
                                'Hitung & Masukkan Kembalian (¥):',
                                'Calculate & Enter Change (¥):',
                                'お釣り金額を計算して入力 (¥)：'
                              )}
                            </label>
                            <div className="flex flex-row gap-1.5 md:gap-2 min-w-0">
                              <input
                                id="cash-change-input"
                                type="number"
                                value={changeInput}
                                onChange={(e) => setChangeInput(e.target.value)}
                                placeholder={t3(
                                  language,
                                  'mis. 400',
                                  'e.g. 400',
                                  '例：400'
                                )}
                                className="flex-1 min-w-0 bg-[#071210] border border-emerald-600 px-2 md:px-2.5 py-1 md:py-1.5 text-[10px] md:text-xs text-amber-100 font-mono tabular-nums"
                              />
                              <button
                                type="button"
                                disabled={completedActions.includes('PROCESS_PAYMENT')}
                                onClick={handleCashPayment}
                                className="shrink-0 pixel-btn bg-emerald-700 disabled:opacity-50 text-white px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-bold whitespace-nowrap"
                              >
                                {completedActions.includes('PROCESS_PAYMENT')
                                  ? t3(language, 'Lunas ✓', 'Paid ✓', '精算済 ✓')
                                  : t3(
                                      language,
                                      'Konfirmasi Tunai',
                                      'Confirm Cash',
                                      '現金精算を確定'
                                    )}
                              </button>
                            </div>
                          </div>
                          <div className="text-[9px] md:text-[11px] text-emerald-300/70 break-words">
                            {formatYen(cashTendered)} − {formatYen(billInfo.total)} = ? (
                            <button
                              type="button"
                              onClick={() =>
                                setChangeInput(
                                  String(
                                    calculateExpectedChange(
                                      billInfo.total,
                                      cashTendered
                                    )
                                  )
                                )
                              }
                              className="underline text-amber-300"
                            >
                              {t3(
                                language,
                                'hitung otomatis',
                                'auto-calculate',
                                '自動計算する'
                              )}
                            </button>
                            )
                          </div>
                        </div>
                      ) : (
                        <div className="bg-[#0b1917] border border-sky-800 p-1.5 sm:p-2 md:p-3 space-y-1.5 md:space-y-2 text-[10px] md:text-xs leading-tight sm:leading-snug min-w-0">
                          <p className="text-sky-200 break-words">
                            {isId ? (
                              <>
                                Terminal kartu siap menagih sebesar{' '}
                                <strong className="font-mono">
                                  {formatYen(billInfo.total)}
                                </strong>
                                .
                              </>
                            ) : !isJa ? (
                              <>
                                Card terminal ready to charge{' '}
                                <strong className="font-mono">
                                  {formatYen(billInfo.total)}
                                </strong>
                                .
                              </>
                            ) : (
                              <>
                                カード決済端末のご請求金額：{' '}
                                <strong className="font-mono">
                                  {formatYen(billInfo.total)}
                                </strong>
                              </>
                            )}
                          </p>
                          <button
                            type="button"
                            disabled={completedActions.includes('PROCESS_PAYMENT')}
                            onClick={handleCardPayment}
                            className="w-full pixel-btn bg-sky-700 disabled:opacity-50 text-white py-1.5 md:py-2 px-2 text-[10px] md:text-xs font-bold"
                          >
                            {completedActions.includes('PROCESS_PAYMENT')
                              ? t3(
                                  language,
                                  'Kartu Disetujui ✓',
                                  'Card Approved ✓',
                                  'カード決済完了 ✓'
                                )
                              : t3(
                                  language,
                                  'Proses Kartu Kredit',
                                  'Process Credit Card',
                                  'カード決済を実行'
                                )}
                          </button>
                        </div>
                      )}

                      <div className="bg-[#0b1917] border border-emerald-800 p-1.5 sm:p-2 md:p-2.5 space-y-0.5 md:space-y-1 text-[10px] md:text-xs min-w-0">
                        <label
                          htmlFor="receipt-addressee-input"
                          className="block text-emerald-300 font-bold break-words"
                        >
                          {t3(
                            language,
                            'Penerima Struk (Nama Tamu atau Perusahaan):',
                            'Receipt Payee (Guest or Company Name):',
                            '領収書宛名（個人名・会社名）：'
                          )}
                        </label>
                        <input
                          id="receipt-addressee-input"
                          type="text"
                          value={receiptAddressee}
                          onChange={(e) => setReceiptAddressee(e.target.value)}
                          placeholder={t3(
                            language,
                            'mis. PT Sakura Shoji',
                            'e.g. Sakura Shoji Co., Ltd.',
                            '例：株式会社サクラ商事'
                          )}
                          className="w-full min-w-0 bg-[#071210] border border-emerald-600 px-2 md:px-2.5 py-1 md:py-1.5 text-[10px] md:text-xs text-amber-100"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={
                          !completedActions.includes('PROCESS_PAYMENT') ||
                          completedActions.includes('ISSUE_RECEIPT')
                        }
                        onClick={handleIssueReceiptClick}
                        className="w-full pixel-btn bg-amber-600 disabled:opacity-40 text-amber-50 py-1.5 md:py-2.5 px-2 text-[10px] md:text-xs font-bold flex items-center justify-center gap-1.5 md:gap-2"
                      >
                        <Receipt className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" />
                        <span>
                          {completedActions.includes('ISSUE_RECEIPT')
                            ? t3(
                                language,
                                'Struk Dicetak ✓',
                                'Receipt Issued ✓',
                                '領収書発行済 ✓'
                              )
                            : t3(
                                language,
                                'Cetak Struk',
                                'Issue Receipt',
                                '領収書発行'
                              )}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Helper Footer inside CRT */}
          <div className="shrink-0 bg-[#071210] border-t border-emerald-900 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 flex items-center justify-between gap-2 text-[9px] sm:text-[10px] md:text-[11px] text-emerald-300/80 z-10">
            <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
              <BedDouble className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
              <span className="truncate">
                {t3(
                  language,
                  `Reservasi Aktif: ${activeReservation?.bookingCode || 'Belum dipilih'} · Kamar: ${activeReservation?.assignedRoom || '-'}`,
                  `Active Booking: ${activeReservation?.bookingCode || 'None'} · Room: ${activeReservation?.assignedRoom || '-'}`,
                  `選択中の予約：${activeReservation?.bookingCode || '未選択'} · 客室：${activeReservation?.assignedRoom || '-'}`
                )}
              </span>
            </span>
            {allRequiredDone ? (
              <span className="text-amber-300 font-bold truncate text-right shrink-0 max-w-[50%]">
                {t3(
                  language,
                  'Semua tugas PMS selesai! Klik "Selesai & Kembali ke Tamu".',
                  'All PMS tasks complete! Click "Done & Return to Guest".',
                  '必要なPMS操作はすべて完了しました。「操作完了 · 接客へ戻る」を押してください。'
                )}
              </span>
            ) : (
              <span className="hidden sm:inline truncate text-right shrink-0">
                {t3(
                  language,
                  'Ikuti daftar periksa di Catatan Tugas (kanan atas)',
                  'Follow the checklist in Task Memo (top-right)',
                  '右上の「対応メモ」で手順を確認できます'
                )}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
