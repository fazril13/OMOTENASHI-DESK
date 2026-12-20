import { GuestScenario } from '../types/game';

export interface ChoiceJapaneseBundle {
  mistakeExplanationJa?: string;
}

export interface StepJapaneseBundle {
  pmsPromptHintJa?: string;
  choices?: Record<string, ChoiceJapaneseBundle>;
}

export interface ScenarioJapaneseBundle {
  memoSummaryJa?: string;
  docNotesJa?: string;
  missingReasonJa?: string;
  resNotesJa?: string[];
  extrasJa?: string[];
  roomPlanLabelJa?: string;
  resRoomPlanLabelsJa?: string[];
  steps: Record<string, StepJapaneseBundle>;
  keyPhrases: Array<{
    contextJa: string;
  }>;
}

export const SCENARIO_JAPANESE_COMPANION: Record<string, ScenarioJapaneseBundle> = {
  'scn-smooth-checkin': {
    memoSummaryJa:
      '通常チェックイン（ビジネス客）。本人確認を行い、禁煙シングル（清掃済）を割り当て、クレジットカードで9,800円を精算して領収書を発行してください。',
    docNotesJa: '東京都在住・ビジネス出張',
    resNotesJa: ['シングル・禁煙 1泊'],
    steps: {
      'step-1': {
        choices: {
          'c1-baito': {
            mistakeExplanationJa:
              '【バイト敬語】お客様を「〜の方」と呼ぶ表現や、現在のご確認に過去形「よろしかったでしょうか」を使うのは不適切です。「田中様」「よろしいでしょうか」を使いましょう。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「お伺い」は謙譲語のため、尊敬の「〜になられます」と組み合わせることはできません。「確認いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】身分証などの名詞に「〜の方」を付けるのは不適切です。「身分証明書をご提示いただけますでしょうか」を使いましょう。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「拝見」は自分の動作をへりくだる謙譲語のため、尊敬の「〜されます」と結び付けることはできません。「拝見いたします」が正解です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算ミス】シングルルームは1泊9,800円です（14,800円はダブルルームの料金）。PMSの客室タイプと料金を必ず確認しましょう。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】料金案内で「〜の方」「〜になります」「よろしかったでしょうか」を使うと未熟な印象を与えます。「9,800円でございます」を使いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カードの方」という表現や、お客様のご希望を伺わずに決めつける言い方は控えましょう。「お支払い方法はいかがいたしましょうか」が適切です。',
          },
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計SOP違反】当館ではクレジットカードと現金の両方をご利用いただけます。誤ってカード決済をお断りしてはいけません。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証を照合し、「客室管理」で清掃済の禁煙シングルを割り当て、「会計・精算」でクレジットカード9,800円の決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'c3-sop-privacy': {
            mistakeExplanationJa:
              '【防犯・プライバシーSOP違反】どれほど敬語が丁寧でも、ロビーで部屋番号を声に出して読み上げるのは防犯上の重大な違反です。カードキーケースの文字を指し示しましょう。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の誤用】鍵をお渡しする場面で「お預かりいたします」と言うと意味が逆になります。正しくは「お渡しいたします」です。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】場所のご案内で「〜の方」「〜になります」は使いません。「左手にございます」を使いましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の誤用】移動を表す「参ります」は固定された場所には使えません。施設の位置には「ございます」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'クッション言葉を添えて身分証明書をお願いする場面' },
      { contextJa: 'バイト敬語「〜になります」を使わずルームキーを渡す場面' },
    ],
  },

  'scn-anomaly-typo': {
    memoSummaryJa:
      '予約名のスペル不一致（CATER vs CARTER）およびOTA経由の重複予約が発生しています。重複予約を解消し、本人確認で不一致を報告のうえ、禁煙ダブル（清掃済）を割り当ててください。',
    docNotesJa: '有効な原本パスポート・姓：CARTER',
    resNotesJa: [
      'OTA事前決済済・お名前の綴りを要注意確認',
      'OTAシステムの重複予約（ダブルブッキング）',
    ],
    steps: {
      'step-1': {
        choices: {
          'c1-baito': {
            mistakeExplanationJa:
              '【バイト敬語】お名前に「〜の方」を付けるのは不適切です。「カーター様」とお呼びしましょう。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「申しました」は自分側に使う謙譲語のため、お客様の動作には使えません。お客様には「おっしゃいました」を使います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】パスポートに「〜の方」を付けたり、現在の依頼に「よろしかったでしょうか」を使ったりするのは控えましょう。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「拝見」に尊敬の「〜されます」を付けることはできません。「拝見いたします」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS確認：(1)「予約一覧」で重複予約を解消、(2)「本人確認」で綴りの不一致（CATER vs CARTER）を報告、(3)「客室管理」で清掃済の禁煙ダブルを割り当ててください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」や「すみません」はホテルのお詫びとしては不十分です。「申し訳ございません」「修正いたしました」を使いましょう。',
          },
          'c3-sop-error': {
            mistakeExplanationJa:
              '【おもてなしSOP違反】予約サイトのせいにして目の前のお客様への対応を断るのは、フロント業務として不適切です。誠実にシステム修正を行いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「請求の方」「二重になりません」はカジュアルすぎます。「二重請求はございません」と明確にお伝えしましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】パスポートをお返しする場面では「お渡しいたします」を使い、「お預かりいたします」とは言いません。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'PMS端末でお調べする際にお待ちいただく丁寧な表現' },
      { contextJa: '予約データの不備が見つかった際に落ち着いてお詫びする場面' },
    ],
  },

  'scn-walkin-highfloor': {
    memoSummaryJa:
      '予約なしのウォークイン（禁煙シングル・高層階5F以上・2泊・現金20,000円支払／合計19,600円・お釣り400円）。新規登録、本人確認、客室割当、現金精算と領収書発行を行ってください。',
    docNotesJa: '大阪府在住・急なご宿泊',
    steps: {
      'step-1': {
        choices: {
          'c1-baito': {
            mistakeExplanationJa:
              '【バイト敬語】承諾時に「大丈夫です」を使うのは避け、「かしこまりました」を用いましょう。「〜の方」も不自然です。',
          },
          'c1-sop-error': {
            mistakeExplanationJa:
              '【ウォークインSOP違反】空室確認・新規予約登録・本人確認を済ませる前に宿泊代金を請求してはいけません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「免許証の方」のように書類へ「〜の方」を付けるのは避けましょう。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「拝見」に「〜されます」は付けられません。「拝見いたします」が正解です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算ミス】シングル1泊9,800円 × 2泊 ＝ 19,600円です（18,600円ではありません）。お案内の前に必ず検算しましょう。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】料金案内に「〜の方」「〜になります」を使うのは不適切です。「19,600円でございます」を使いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「現金の方」「よろしかったでしょうか」は不適切です。「お支払い方法はいかがいたしましょうか」を使いましょう。',
          },
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計SOP違反】当館では現金とカードの両方を受け付けております。現金払いを誤って断ってはいけません。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：(1)「予約一覧」でウォークイン登録（シングル・禁煙・2泊・高層階）、(2)「本人確認」で免許証照合、(3)「客室管理」で5階または6階の清掃済禁煙シングルを割当、(4)「会計・精算」で現金20,000円（お釣り400円）を精算し領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜からお預かりします」「〜になります」はコンビニ等のレジ言葉です。「2万円をお預かりいたします」「お渡しいたします」を使いましょう。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】お釣りと鍵をお客様へ差し出す場面で「お受け取りいたします」と言うと意味が逆になります。「お渡しいたします」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '予約なしのウォークインのお客様を迅速にお迎えする場面' },
      { contextJa: '現金精算後にお釣りと領収書を上品にお渡しする場面' },
    ],
  },

  'scn-forgot-id': {
    memoSummaryJa:
      '身分証明書（免許証等）をご自宅に忘れたお客様です。セキュリティSOPに従い「本人確認」で不一致（身分証なし）を報告し、連絡先確認のうえ静かな禁煙シングルを割り当ててください。',
    missingReasonJa:
      'お客様が身分証明書をご自宅にお忘れになりました。ホテルの規定により「身分証なし（未持参）」を報告のうえ、予約情報・連絡先による本人確認を行ってください。',
    resNotesJa: ['静かなお部屋をご希望・事前決済済'],
    steps: {
      'step-1': {
        choices: {
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】自分（「私が」）の動作に尊敬語「なさいます」は使えません。「確認いたします」を使いましょう。',
          },
          'c1-sop-error': {
            mistakeExplanationJa:
              '【防犯SOP違反】国内のお客様であっても、身分証をお忘れの場合は連絡先等の代替確認とPMSへの「身分証なし」記録が必須です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】自分の記入動作に尊敬語「ご記入なさいます」は使えません。「記録いたします」「お伺いいたします」を使いましょう。',
          },
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」と過去形「よろしかったですか」は不適切です。「お伺いできますか」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：(1)「本人確認」で「不一致を報告（身分証忘れ）」を実行、(2)「客室管理」で静かな禁煙シングル（清掃済）を割り当ててください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」の連発と「〜になります」は不自然です。「ご用意いたしました」を用いましょう。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】スタッフ自身の動作に受け身・尊敬の「ご案内されます」は使えません。「ご案内いたします」を使いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カギの方になります」は不自然です。「ルームキーをお渡しいたします」を使いましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】鍵をお渡しする際は「お渡しいたします」を使い、「お預かりいたします」とは言いません。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '身分証をお忘れのお客様に対する代替確認フレーズ' },
      { contextJa: 'お客様の感謝の言葉に謙虚に応じる丁寧な返答' },
    ],
  },

  'scn-complaint-ac': {
    memoSummaryJa:
      '401号室ご滞在のお客様から空調（エアコン）故障のクレーム。別の清潔な禁煙シングルへお部屋移動し、401号室を「故障（点検中）」に設定してください。',
    docNotesJa: '401号室ご滞在中（シングル禁煙）・空調不具合の申告',
    resNotesJa: ['401号室ご滞在中（シングル禁煙）'],
    steps: {
      'step-1': {
        choices: {
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「お決めになる」はお客様側の動作です。スタッフが手配する場合は「ご用意いたします」を使いましょう。',
          },
          'c1-sop-skip-apology': {
            mistakeExplanationJa:
              '【クレーム対応SOP違反】敬語が正しくても、最初にお詫びの言葉を述べずに手続きへ入ると、ご立腹のお客様に冷淡な印象を与えます。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「禁煙の方」「部屋を替えます」はクレーム対応では軽すぎます。「ご移動の手配をいたします」を使いましょう。',
          },
          'c1b-sop-error': {
            mistakeExplanationJa:
              '【客室要望SOP違反】禁煙ルームでご予約のお客様を無断で喫煙ルームへ移動してはいけません。同等の禁煙シングルをご用意しましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「客室管理」）：(1) 別の清掃済禁煙シングルへ「お部屋移動」を実行、(2) 元の401号室を「故障（点検中）」に設定してください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「キーになります」といった表現と謝罪不足は、クレーム解決後の対応として不適切です。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】新しい鍵をお渡しする場面で「お預かりします」と言うと意味が逆になります。「お渡しいたします」を使いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「大丈夫です」といった軽い表現は、クレーム後のクロージングとして不適切です。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】ホテル側の点検作業に尊敬語「点検なさいます」は使えません。「点検いたします」が正解です。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'クレームを受けた際にまずお伝えする誠実なお詫び' },
      { contextJa: '客室設備の不具合が発生した際にお詫びする表現' },
    ],
  },

  'scn-checkout-extras': {
    memoSummaryJa:
      '404号室チェックアウト。宿泊代は事前決済済ですが、ご朝食1,500円＋ミニバー600円＝合計2,100円の追加精算が必要です。現金5,000円をお預かりし、お釣り2,900円と領収書を発行してください。',
    docNotesJa: '404号室チェックアウト・宿泊費事前決済済・朝食およびミニバー追加精算あり',
    resNotesJa: ['宿泊費事前決済済・追加精算合計：¥2,100'],
    extrasJa: ['ご朝食', 'ミニバー利用'],
    steps: {
      'step-1': {
        choices: {
          'c1-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「よろしかったでしょうか」は不適切です。丁寧にご挨拶とご滞在の感想を伺いましょう。',
          },
          'c1-sop-prepaid': {
            mistakeExplanationJa:
              '【会計SOP違反】宿泊費が事前決済済であっても、朝食とミニバー（計2,100円）の未精算残高があります！必ず追加利用の有無を確認しましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「ルームキーの方」「よろしかったでしょうか」は不適切です。「ルームキーをお預かりいたします」を使いましょう。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「お預かり」は謙譲語のため「〜になられます」と結合できません。「お預かりいたします」が正解です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算ミス】ご朝食1,500円 ＋ ミニバー600円 ＝ 2,100円です（2,500円ではありません）。明細の合算を正確に行いましょう。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】会計金額を伝える場面で「〜の方」「〜になります」を使うのは不適切です。「2,100円でございます」を使いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お支払いの方」ではなく「お支払い方法はいかがいたしましょうか」を使いましょう。',
          },
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計SOP違反】事前決済済のお部屋代を二重請求してはいけません。追加利用分の2,100円のみをご精算します。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：追加料金2,100円を確認し、現金5,000円（お釣り2,900円）で精算処理のうえ領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方になります」はレジ言葉です。「お渡しいたします」を使いましょう。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】お釣りと領収書をお渡しする場面で「お預かりいたします」と言うと意味が逆になります。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【接客用語の誤り】小売店向けの「ご来店」はホテルでは使いません。「いってらっしゃいませ」「またのお越しをお待ちしております」が正解です。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】自分たち（「私ども」）にお待ちなさいますは誤用です。「お待ち申し上げております」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'チェックアウト時にご滞在の感想を伺う挨拶' },
      { contextJa: '「ご来店」を使わないホテル標準のお見送り敬語' },
    ],
  },

  'scn-noise-complaint': {
    memoSummaryJa:
      '302号室（喫煙シングル）のお客様からエレベーター騒音のクレーム。静かな喫煙シングル（202号室）へお部屋移動し、302号室を「故障（点検中）」に設定してください。',
    docNotesJa: '302号室ご滞在中・エレベーター音への苦情',
    resNotesJa: ['302号室ご滞在中（シングル・喫煙）'],
    steps: {
      'step-1': {
        choices: {
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「拝聴」は自分側の謙譲語でありお客様には使えません。「ご迷惑をおかけし申し訳ございません」を使いましょう。',
          },
          'c1-sop-preference': {
            mistakeExplanationJa:
              '【客室要望SOP違反】お客様のご希望は「喫煙」シングルです！無断で禁煙ルームへ変更してはいけません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「喫煙シングルの方」「ご移動になる」は不自然です。「変更の手配をいたします」を使いましょう。',
          },
          'c1b-sop-error': {
            mistakeExplanationJa:
              '【クレーム対応SOP違反】PMSには静かな喫煙シングル（202号室）に空室があります。客室状況を確認せずお断りしてはいけません。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「客室管理」）：静かな清掃済の喫煙シングル（202号室）へお部屋移動し、302号室を「故障（点検中）」に設定してください。',
      },
      'step-3': {
        choices: {
          'c3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「ご移動の方ありがとうございました」は不自然で、移動のお手間をおかけしたお詫びを述べるべき場面です。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】新しい鍵をお渡しする際は「お渡しいたします」を使い、「お預かりいたします」とは言いません。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「302の方」「ゆっくり寝てください」はカジュアルすぎます。「お休みくださいませ」を使いましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「お休みいたします」は自分が休む意味になります。お客様には「お休みくださいませ」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'お部屋移動のお手続きを締めくくるお詫び表現' },
    ],
  },

  'scn-lost-key': {
    memoSummaryJa:
      '204号室のお客様がルームキーを紛失。防犯SOPに基づき、必ず先に「本人確認」で身分証を照合してから「客室管理」でキー再発行を行ってください。',
    docNotesJa: '204号室ご滞在中・ルームキー紛失',
    resNotesJa: ['204号室ご滞在中・鍵紛失のご申告'],
    steps: {
      'step-1': {
        choices: {
          'lk-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「よろしかったでしょうか」はホテルのフロント対応として不適切です。',
          },
          'lk-sonkeigo-mix': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「おっしゃいます」はお客様の動作に使う語です。伺う際は「お伺いいたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'lk1b-sop-nocheck': {
            mistakeExplanationJa:
              '【防犯SOP違反】お名前や部屋番号の確認だけで本人確認（身分証照合）なしに鍵を再発行するのは極めて危険です。必ず身分証を確認しましょう。',
          },
          'lk1b-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「拝見」に「〜されます」を付けることはできません。「確認いたします」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証を照合したあと、「客室管理」で204号室を選び「キー再発行」を実行してください。',
      },
      'step-3': {
        choices: {
          'lk3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方になります」は不自然です。「お渡しいたします」を使いましょう。',
          },
          'lk3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】鍵をお客様に差し出す際は「お渡しいたします」を使います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'lk3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「よろしかったでしょうか」はセキュリティ案内には不向きです。',
          },
          'lk3b-sop': {
            mistakeExplanationJa:
              '【防犯SOP違反】古い鍵は無効化済みであることと、見つかった場合はフロントへ返却いただくよう必ず案内しましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '鍵紛失時に防犯上の理由を添えて身分証をお願いする表現' },
    ],
  },

  'scn-late-checkout': {
    memoSummaryJa:
      '504号室のお客様が14:00までのレイトチェックアウトをご希望（2時間 × 1,500円 ＝ 3,000円）。本人確認のうえ、クレジットカードで3,000円を精算し領収書を発行してください。',
    docNotesJa: '504号室ご滞在中・14:00までのレイトチェックアウト希望',
    resNotesJa: ['504号室・14:00まで延長希望'],
    extrasJa: ['レイトチェックアウト延長料金（2時間 × ¥1,500）'],
    steps: {
      'step-1': {
        choices: {
          'lc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「14時までの方」「よろしかったでしょうか」は不自然です。「ご延長は可能でございます」と答えましょう。',
          },
          'lc-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】スタッフ自身の確認動作に「ご確認になられます」は使えません。「確認いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'lc1b-sop': {
            mistakeExplanationJa:
              '【本人確認SOP違反】チェックアウト延長の手続きにも必ず身分証によるご本人確認が必要です。',
          },
          'lc1b-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】身分証を提示するのはお客様ですので「ご提示いただけますでしょうか」を使いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'lcc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜になります」「よろしかったでしょうか」ではなく「3,000円でございます」と案内しましょう。',
          },
          'lcc-wrong-math': {
            mistakeExplanationJa:
              '【延長料金計算ミス】12:00〜14:00は2時間分（2時間 × 1,500円 ＝ 3,000円）です。1時間分の1,500円ではありません！',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'lcc2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「払っちゃって」はプロとして不適切な表現です。',
          },
          'lcc2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】支払うのはお客様ですので「カードでのご精算でよろしいでしょうか」と伺いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証を照合したあと、「会計・精算」でクレジットカード3,000円の決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'lc3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「領収書の方になります」ではなく「領収書をお渡しいたします」を使いましょう。',
          },
          'lc3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「お寛ぎいたします」は自分がくつろぐ意味になります。お客様へは「お過ごしくださいませ」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'レイトチェックアウトの延長料金を上品にご案内する場面' },
    ],
  },

  'scn-company-receipt': {
    memoSummaryJa:
      '403号室チェックアウト（ご朝食1,600円＋ミニバー800円＝2,400円）。お客様は会社宛名「株式会社サクラ商事」での領収書発行をご希望です。',
    docNotesJa: '403号室チェックアウト・法人宛名領収書希望',
    resNotesJa: ['403号室・会社宛名の領収書をご希望'],
    extrasJa: ['ご朝食', 'ミニバー利用'],
    steps: {
      'step-1': {
        choices: {
          'cr-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「領収書の方」「よろしかったでしょうか」は未熟な印象を与えます。「会社名での発行を承ります」を使いましょう。',
          },
          'cr-sop-nosettle': {
            mistakeExplanationJa:
              '【会計SOP違反】精算完了前に白紙（宛名なし）の領収書をお渡しすることは厳禁です。必ず精算後にスタッフが正しく宛名を記入して発行します。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'cr1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「会社名の方」「よろしかったでしょうか」は避けましょう。',
          },
          'cr1b-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「おっしゃいます」はお客様に使う語です。「お伺いいたします」を使いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'crc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方が」「〜になりますがよろしかったでしょうか」を避け、「合計2,400円でございます」と伝えましょう。',
          },
          'crc-wrong-math': {
            mistakeExplanationJa:
              '【計算ミス】ミニバー利用分800円の合算が抜けています。正しい合計は1,600円 ＋ 800円 ＝ 2,400円です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'crc2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「宛名の方」「〜になりますね」はレジ対応のような軽い表現です。',
          },
          'crc2-sop': {
            mistakeExplanationJa:
              '【会計SOP誤り】クレジットカードでのご精算でも、ご指定の会社宛名で領収書を発行できます。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：クレジットカード2,400円を決済し、領収書宛名欄に「株式会社サクラ商事」と入力して「領収書発行」をクリックしてください。',
      },
      'step-3': {
        choices: {
          'cr3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「領収書の方になります」や語尾の「〜ね」はお見送りの場面にふさわしくありません。',
          },
          'cr3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の誤用】「参りまして」は移動を表す語のため、待機を表す場面には不適切です。「お待ち申し上げております」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '領収書の宛名（会社名等）をお伺いする定番表現' },
    ],
  },

  'scn-smoke-smell': {
    memoSummaryJa:
      '602号室（禁煙シングル）にタバコ臭が残っているとのクレーム。別の清掃済禁煙シングルへお部屋移動し、602号室を「故障（点検中）」に設定してください。',
    docNotesJa: '602号室ご滞在中・禁煙室でのタバコ臭申告',
    resNotesJa: ['602号室ご滞在中（禁煙シングル）'],
    steps: {
      'step-1': {
        choices: {
          'sm-sop-blame': {
            mistakeExplanationJa:
              '【クレーム対応SOP違反】前の宿泊客のせいにしたり消臭スプレーだけで済ませようとしたりするのは厳禁です。まず深くお詫びしましょう。',
          },
          'sm-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様の行動に「拝見いたします」は使えません。「ご覧になりますか」とするか、すぐにお部屋替えをご案内しましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'sm1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】クレーム対応で「〜の方」「よろしかったでしょうか」は不適切です。',
          },
          'sm1b-sop': {
            mistakeExplanationJa:
              '【クレーム対応SOP違反】PMSの客室管理には清掃済みの禁煙シングルが空いています。必ず別室をご案内しましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「客室管理」）：清掃済の別の禁煙シングルへ「お部屋移動」を実行し、元の602号室を「故障（点検中）」に設定してください。',
      },
      'step-3': {
        choices: {
          'sm3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「鍵の方になります」は二重のバイト敬語です。「新しいお部屋のキーでございます」を使いましょう。',
          },
          'sm3-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】新しい鍵をお客様に渡す際は「お渡しいたします」を使いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'sm3b-baito': {
            mistakeExplanationJa:
              '【接客マナー違反】お部屋移動のご足労に対して「お疲れさまでした」は不適切です。お詫びとご休養のお声かけをしましょう。',
          },
          'sm3b-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様へ休養をお祈りする際は、自分の行為を表す「お休みいたします」ではなく「お休みくださいませ」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '客室不備でお客様に不快な思いをさせた際の深いお詫び' },
    ],
  },

  'scn-double-booking': {
    memoSummaryJa:
      'PMSに重複予約（事前決済済1件＋OTAシステム重複1件）が登録されています。お客様を責めずに重複予約を解消し、本人確認のうえ禁煙シングルを割り当ててください。',
    docNotesJa: '本人確認書類有効・OTA予約データの重複登録',
    resNotesJa: [
      '正規予約（事前決済済）',
      'OTAシステム重複データ（未決済）',
    ],
    steps: {
      'step-1': {
        choices: {
          'db-sop-blame': {
            mistakeExplanationJa:
              '【おもてなしSOP違反】確認前に「お客様が二度押しされたのでは」と疑ったりキャンセル料の話を出したりするのは厳禁です。まず丁寧に状況を確認しましょう。',
          },
          'db-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】スタッフ自身の確認作業に「ご確認になられます」は誤用です。「確認いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'db1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」の重複と「よろしかったでしょうか」は不適切です。',
          },
          'db1b-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】身分証をご提示いただくのはお客様ですので「ご提示いただけますでしょうか」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」で重複予約を解消し、「本人確認」で身分証照合のうえ、「客室管理」で清掃済の禁煙シングルを割り当ててください。',
      },
      'step-3': {
        choices: {
          'db3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「取消の方」は不適切です。「取消は完了しております」と伝えましょう。',
          },
          'db3-sonkeigo': {
            mistakeExplanationJa:
              '【用語ミス】「ご予約いたしました」ではなく「取消は完了しております」と明確にお伝えしましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'db3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜になります」の連発を避け「〜でございます」を使いましょう。',
          },
          'db3b-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様に寛ぎを促す際は「お過ごしいたします」ではなく「お過ごしくださいませ」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '重複予約が見つかった際にお客様を安心させる表現' },
    ],
  },

  'scn-walkin-double-cash': {
    memoSummaryJa:
      'ウォークイン：禁煙ダブル・高層階（5F以上）・2泊。お預かり現金30,000円（合計29,600円／お釣り400円）。新規登録・本人確認・客室割当・精算・領収書発行を行ってください。',
    docNotesJa: 'ウォークイン・ダブル禁煙・高層階・2泊・現金30,000円',
    steps: {
      'step-1': {
        choices: {
          'wdc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「空室になります」「よろしかったでしょうか」は誤用です。「空室がございます」を使いましょう。',
          },
          'wdc-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】自分側の動作に「ご案内なされます」は使えません。「ご案内いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'wdc1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「登録の方」「〜とか」はくだけすぎています。「身分証明書をご提示いただけますでしょうか」を使いましょう。',
          },
          'wdc1b-sop': {
            mistakeExplanationJa:
              '【防犯SOP違反】ウォークインのお客様も必ず本人確認（身分証照合）を行ってから客室を割り当てます。',
          },
        },
      },
      'step-calc': {
        choices: {
          'wdcc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「〜になります」の繰り返しを避け、「〜でございます」を用いましょう。',
          },
          'wdcc-wrong-math': {
            mistakeExplanationJa:
              '【料金計算ミス】ダブルは1泊14,800円のため、2泊合計は29,600円です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'wdcc2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お釣りの方」「〜になります」を避け、「お釣りは400円でございます」と答えましょう。',
          },
          'wdcc2-wrong-math': {
            mistakeExplanationJa:
              '【釣銭計算ミス】30,000円 − 29,600円 ＝ 400円です（2,000円ではありません）。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」でウォークイン登録（ダブル・禁煙・2泊・高層階）、「本人確認」で免許証照合、「客室管理」で503または603号室を割当、「会計・精算」で現金30,000円（お釣り400円）精算と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'wdc3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お返しになります」「鍵の方」を避け、「お返しでございます」と上品にご案内しましょう。',
          },
          'wdc3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】お釣りを渡す場面で「頂戴いたしました」と言うと逆の意味になります。「お返しでございます」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'レジでお釣りを丁重にお渡しして確認をお願いする場面' },
    ],
  },

  'scn-early-checkin': {
    memoSummaryJa:
      '12:30の早着（アーリーチェックイン希望）。指定予定の201号室（禁煙シングル）が「清掃中」のため、本人確認のうえ「予約一覧」で荷物預かりを登録してください。',
    docNotesJa: '12:30早着・201号室は現在清掃中',
    resNotesJa: ['12:30早着・201号室は清掃中'],
    steps: {
      'step-1': {
        choices: {
          'ec-baito': {
            mistakeExplanationJa:
              '【バイト敬語】PMS確認前の「清掃の方」「よろしかったでしょうか」は不適切です。',
          },
          'ec-sop-blind': {
            mistakeExplanationJa:
              '【接客SOP違反】まずPMSで清掃状況を確認し、入室不可の場合でもお荷物預かりサービスをご提案するのがホテルの基本です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'ec1b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」の連発はフロント接客として不適切です。',
          },
          'ec1b-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】身分証を提示していただくのはお客様ですので、「ご提示いただけますでしょうか」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証照合後、「客室管理」で201号室が清掃中であることを確認し、「予約一覧」の予約カードから「荷物預かり登録」を実行してください。',
      },
      'step-3': {
        choices: {
          'ec3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お荷物の方」「お預かりになります」は誤りです。「大切にお預かりいたしました」を使いましょう。',
          },
          'ec3-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】お預かり証（引換券）はお客様にお渡しするものです。「こちらが引換券でございます」と伝えましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'ec3b-baito': {
            mistakeExplanationJa:
              '【説明不足・口調】引換券の提示案内が抜けており、「来てくださいね」もくだけすぎています。',
          },
          'ec3b-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語・主語ミス】「お戻りいたします」では自分が戻る意味になってしまいます。お客様に対しては「お戻りの際は」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'チェックイン前にお客様のお荷物をお預かりする場面' },
    ],
  },

  'scn-foreign-passport-law': {
    memoSummaryJa:
      '訪日外国人のお客様（禁煙ダブル・1泊・事前決済済）。旅館業法に基づくパスポート提示・写しのお願いを丁寧にご説明し、本人確認と禁煙ダブルの客室割当を行ってください。',
    docNotesJa: '海外からのご宿泊者・旅館業法によるパスポート写し必須',
    resNotesJa: ['ダブル・禁煙 1泊（事前決済済・海外客）'],
    steps: {
      'step-1': {
        choices: {
          'fpl-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「よろしかったでしょうか」が多用されており、旅館業法という正式な理由の説明も抜けています。',
          },
          'fpl-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「拝見」に「〜になられます」は結び付きません。「拝見いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'fpl1b-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「ちゃんとしてます」「〜の方もらって」では個人情報保護への安心感を与えられません。',
          },
          'fpl1b-sop': {
            mistakeExplanationJa:
              '【法令・SOP違反】旅館業法に基づく訪日外国人のお客様のパスポート確認・写し取得は義務であり、省略できません。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」でパスポートを照合し、「客室管理」で清掃済の禁煙ダブルを割り当ててください。',
      },
      'step-3': {
        choices: {
          'fpl3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お返しになります」ではなく「お返しいたします」を使いましょう。',
          },
          'fpl3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】「お戻し申し上げられます」は誤用です。「お返しいたします」を使いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'fpl3b-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「そっちの方」は不適切です。「左様でございます」を使いましょう。',
          },
          'fpl3b-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様に旅の楽しみを願う表現は「お楽しみいたします」ではなく「お楽しみくださいませ」です。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '海外からのご宿泊者に旅館業法のパスポート確認をお願いする場面' },
    ],
  },

  'scn-stay-extension': {
    memoSummaryJa:
      '301号室ご滞在のお客様が1泊延泊をご希望。「予約一覧」または「客室管理」から「延泊（+1泊）追加」を行い、「会計・精算」でクレジットカード9,800円の決済と領収書発行を実施してください。',
    docNotesJa: '301号室ご滞在中・1泊延泊希望（シングル ¥9,800）',
    resNotesJa: ['301号室・同じお部屋で1泊延長をご希望'],
    steps: {
      'step-1': {
        choices: {
          'ext-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「延泊の方」「よろしかったでしょうか」を避け、「空き状況を確認いたします」とスマートに答えましょう。',
          },
          'ext-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「おっしゃいます」はお客様・目上の方の発言に使う言葉で、スタッフ自身の対応には使えません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'ext1b-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「オッケーになります」は不適切です。「ご延泊を承れます」を使いましょう。',
          },
          'ext1b-sop': {
            mistakeExplanationJa:
              '【PMS手順ミス】301号室は一旦チェックアウトせず、そのまま「+1泊延長」処理が可能です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'extc-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「〜になります」「よろしかったでしょうか」を控え、「9,800円でございます」を使いましょう。',
          },
          'extc-wrong-math': {
            mistakeExplanationJa:
              '【料金計算ミス】シングルの正規料金は1泊9,800円です。根拠のない割引料金（5,000円）を案内してはいけません。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'extc2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カードの方で切っちゃって」は不適切です。「ご精算を承ります」を使いましょう。',
          },
          'extc2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】支払うのはお客様ですので、「ご精算を承ります」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」または「客室管理」301号室から「延泊（+1泊）追加」を実行し、「会計・精算」でクレジットカード9,800円の決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'ext3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「登録になりました」はホテル公式の結びとして不適切です。',
          },
          'ext3-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様へ「お寛ぎいたします」と自らの動作を表す言葉を向けるのは誤りです。「お寛ぎくださいませ」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '連泊・延泊のお申し込みを丁重に承る場面' },
    ],
  },

  'scn-forgotten-item': {
    memoSummaryJa:
      '201号室をチェックアウトされたお客様が忘れた充電器をお探しです。防犯SOPとして必ず先に「本人確認」を行ってから、「予約一覧」で「遺失物を返却」をクリックしてください。',
    docNotesJa: '201号室チェックアウト済・お忘れ物（充電器）のお問い合わせ',
    resNotesJa: ['清掃部門より遺失物収得：白色USB-C充電器（201号室）'],
    steps: {
      'step-1': {
        choices: {
          'fi-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お忘れ物の方」「よろしかったでしょうか」は不適切です。',
          },
          'fi-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「拝見なされます」は誤用です。スタッフの確認には「お調べいたします」「確認いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'fi1b-sop-nocheck': {
            mistakeExplanationJa:
              '【遺失物SOP違反】お名前・本人確認を済ませる前に遺失物の特徴を伝えたり引き渡したりすると、別人に誤交付する重大事故につながります。',
          },
          'fi1b-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】身分証を提示していただくのはお客様です。「ご提示いただけますでしょうか」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証を照合したあと、「予約一覧」の対象予約カードにある「遺失物を返却」をクリックしてください。',
      },
      'step-3': {
        choices: {
          'fi3-baito': {
            mistakeExplanationJa:
              '【バイト敬語】お客様の所持品をお渡しする際に「〜になります」は不適切です。「お忘れ物でございます」を用いましょう。',
          },
          'fi3-sonkeigo': {
            mistakeExplanationJa:
              '【方向ミス】お客様へお品物を戻す際は「お返しいたします」を使いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'fi3b-baito': {
            mistakeExplanationJa:
              '【接客用語ミス】「ご来店」は店舗用のためホテルでは誤用です。「またのお越しをお待ちしております」を使いましょう。',
          },
          'fi3b-sonkeigo': {
            mistakeExplanationJa:
              '【重大な意味の誤り】「またお忘れになるのをお待ちしております」は極めて失礼です！「またのお越しをお待ちしております」と伝えましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'お忘れ物を無事にお客様へお返しする場面' },
    ],
  },

  'scn-hakuba-twin-compare': {
    memoSummaryJa:
      'お客様がツインベッドルーム（1泊60,000円）とクラシックツイン（1泊80,000円・禁煙・朝食付）を比較し、クラシックツイン2泊（計160,000円・デポジットなし・カード払）を選択されました。到着予定時刻も確認してください。',
    docNotesJa: 'デポジットなしの新規予約登録',
    roomPlanLabelJa: 'クラシックツイン（禁煙・朝食付）',
    steps: {
      'step-1': {
        choices: {
          'hk1-baito': {
            mistakeExplanationJa:
              '【バイト敬語・説明不足】「〜の方」「〜になります」が多用され、肝心の違い（禁煙・朝食付）の説明も漏れています。',
          },
          'hk1-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「お召し上がりになられます」はお客様への敬語であり、自分の行動（「私が」）には使えません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk1b-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「了解です」「免許証とか」はホテルフロントの表現として不適切です。',
          },
          'hk1b-sop': {
            mistakeExplanationJa:
              '【本人確認SOP】新規予約登録時は「本人確認」画面でお客様の身分証を照合する手順が必須です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk1c-math': {
            mistakeExplanationJa:
              '【料金計算ミス】2泊 × 80,000円 ＝ 160,000円です（140,000円ではありません）。',
          },
          'hk1c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】予約受付の場面で「〜の方」「〜になります」「よろしかったでしょうか」を使うのは不適切です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk1c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜になります」「カードの方で大丈夫」はくだけすぎています。',
          },
          'hk1c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】ご到着されるのはお客様ですので、「私ども」と「ご到着なさいます」を併用してはいけません。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」で新規予約作成（ダブル・禁煙・2泊）、「本人確認」で身分証照合、「客室管理」で清掃済の禁煙ダブルを割当、「会計・精算」でカード160,000円決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'hk1e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「予約の方」「〜になります」は小売店の接客表現のようで予約完了の挨拶に不向きです。',
          },
          'hk1e-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語の主語ミス】「ご到着なさいます」はお客様の動作に使う語であり、「私ども」を主語にすることはできません。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'クラシックツインの朝食付プランを案内する表現' },
      { contextJa: '新規予約時にお客様のご到着予定時刻を確認する表現' },
    ],
  },

  'scn-hakuba-deposit-booking': {
    memoSummaryJa:
      'クラシックツイン2泊（80,000円×2＝160,000円）＋デポジット（20,000円×2＝40,000円）で合計200,000円（カード払）。デポジットはチェックアウト時に返金・精算されることを説明してください。',
    roomPlanLabelJa: 'クラシックツイン',
    steps: {
      'step-1': {
        choices: {
          'hk2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】保証金の説明に「〜の方」「〜になります」「大丈夫ですか」といった軽い表現はふさわしくありません。',
          },
          'hk2-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反】保証金（デポジット）は返金不可の手数料ではありません。追加利用がなければチェックアウト時に全額返金する規定です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk2b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「返ってくる方になります」は不自然な接客表現です。',
          },
          'hk2b-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】自分側の返金動作に「ご返金なさいます」は使えません。「ご返金いたします」が正解です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk2c-math': {
            mistakeExplanationJa:
              '【デポジット計算ミス】保証金は1泊あたり20,000円のため、2泊で40,000円です。宿泊費160,000円＋保証金40,000円＝合計200,000円となります。',
          },
          'hk2c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「全部の方」「〜になります」「よろしかったでしょうか」の使用は避けましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk2c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カードの方で切りますね」はホテル窓口に不向きです。',
          },
          'hk2c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】支払うのはお客様ですので、「クレジットカードで承ります」と案内しましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」で新規予約作成（ダブル・禁煙・2泊）、「本人確認」で照合、「客室管理」で禁煙ダブル割当、「会計・精算」でカード200,000円（室料160,000円＋保証金40,000円）を精算し領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'hk2e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「明細の方になります」は誤用です。「明細をお渡しいたします」を使いましょう。',
          },
          'hk2e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】書類をお客様に渡す場面では「お預かりいたします」ではなく「お渡しいたします」を使用します。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '1泊ごとの保証金（デポジット）をご説明する表現' },
      { contextJa: 'チェックアウト時の保証金返金についてお伝えする謙譲語' },
    ],
  },

  'scn-hakuba-mountain-view': {
    memoSummaryJa:
      'マウンテンビュー（高層階5F以上・静かなお部屋）の禁煙ダブル2泊（1泊60,000円＝120,000円・カード払）をご希望。新規登録、本人確認、503/603号室割当、精算・領収書発行のうえ16:00の到着予定を確認してください。',
    roomPlanLabelJa: 'ツイン・マウンテンビュー',
    steps: {
      'step-1': {
        choices: {
          'hk3-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】スタッフ自身の確認には「ご覧になる」は使えません。「空室がございます」が正解です。',
          },
          'hk3-wrong-proc': {
            mistakeExplanationJa:
              '【予約SOP違反】必ずPMSの客室管理で5〜6階の空室状況を確認し、高層階・静かなお部屋のご希望を正確に記録しましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk3b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「パスポートの方」は不適切です。「ご提示いただけますでしょうか」を使いましょう。',
          },
          'hk3b-sonkeigo': {
            mistakeExplanationJa:
              '【方向・主語ミス】パスポートを提示していただくのはお客様ですので、「ご提示いただけますでしょうか」とお願いしましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk3c-math': {
            mistakeExplanationJa:
              '【料金計算ミス】2泊 × 60,000円 ＝ 120,000円です（100,000円ではありません）。',
          },
          'hk3c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「2泊の方」「〜になります」「よろしかったでしょうか」は予約窓口の表現として不適切です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk3c2-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「登録しちゃいますね」はホテルフロントの表現として不適切です。',
          },
          'hk3c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】16時に到着されるのはお客様ですので、「16時のご到着にて承ります」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」で新規予約登録（ダブル・禁煙・2泊・高層階と静かな部屋をチェック）、「本人確認」でパスポート照合、「客室管理」で503または603号室を割当、「会計・精算」でカード120,000円決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'hk3e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「パスポートの方お返しになります」は不自然です。「パスポートをお返しいたします」を使いましょう。',
          },
          'hk3e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】お客様のパスポートを戻す際は「お返しいたします」を使います。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '白馬の山並みを望む高層階客室のご要望を確認する場面' },
      { contextJa: '予約完了時にご来館を心待ちにする最上級の結び表現' },
    ],
  },

  'scn-hakuba-checkin-preauth': {
    memoSummaryJa:
      '宿泊費は事前決済済ですが、お部屋付け（レストラン・スキーレンタル等）保証のためカード事前承認（プリオーソリ）20,000円が必要です。パスポート確認、禁煙ダブル割当のうえ、館内案内（朝食1F・温泉2F・ロッカー1F・チェックアウト11:00）を行ってください。',
    resNotesJa: ['事前決済済・お部屋付け保証用のカード事前承認（¥20,000）が必要'],
    roomPlanLabelJa: 'クラシックツイン（事前決済済）',
    resRoomPlanLabelsJa: ['クラシックツイン（事前決済済）'],
    steps: {
      'step-1': {
        choices: {
          'hk4-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「ご覧になられます」は主語が誤っています。「拝見いたします」を使いましょう。',
          },
          'hk4-wrong-proc': {
            mistakeExplanationJa:
              '【法令SOP違反】海外からのお客様のパスポート確認（旅館業法）は必須です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk4b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カードの方」「よろしかったでしょうか」を控え、目的を添えて丁寧にお願いしましょう。',
          },
          'hk4b-sop': {
            mistakeExplanationJa:
              '【フロントSOP違反】事前決済済でも、お部屋付け保証のためカード事前承認（プリオーソリ）の手続きは必須です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk4c-math': {
            mistakeExplanationJa:
              '【会計手順ミス】事前決済済のお客様に宿泊代を二重請求してはいけません！プリオーソリ保証枠20,000円のみを処理します。',
          },
          'hk4c-baito': {
            mistakeExplanationJa:
              '【バイト敬語・説明不足】「〜の方」「よろしかったでしょうか」を控え、用途を明確にお伝えしましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk4c2-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「勝手にキャンセル」「大丈夫ですよ」はホテル接客に不向きです。',
          },
          'hk4c2-wrong-proc': {
            mistakeExplanationJa:
              '【プリオーソリSOP違反】追加利用がなければ仮押さえは手数料なしで全額解除されます。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」でパスポート照合、「客室管理」で清掃済禁煙ダブルを割当、「会計・精算」でカード事前承認（プリオーソリ）20,000円と確認伝票の発行を行ってください。',
      },
      'step-3': {
        choices: {
          'hk4e-baito': {
            mistakeExplanationJa:
              '【バイト敬語・案内漏れ】「〜の方になります」の使用に加え、朝食（7:00〜）や温泉（15-22時・6-10時）の営業時間案内が抜けています。',
          },
          'hk4e-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語の主語ミス】自分に対して「お入りになられます」は誤用です。お客様へは「どうぞごゆっくりお寛ぎくださいませ」とご案内しましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk4e2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「11時の方になります」は誤用です。「チェックアウトは11時でございます」を使いましょう。',
          },
          'hk4e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】タオルをご持参いただくのはお客様ですので、「お部屋のタオルをご持参くださいませ」と案内しましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'チェックイン時のお部屋付け保証枠（プリオーソリ）を案内する場面' },
      { contextJa: '白馬2階温泉におけるバスタオル持参ルールのご説明' },
      { contextJa: 'ルームキーで開錠する1階スキーロッカーのご説明' },
    ],
  },

  'scn-hakuba-checkin-payhere': {
    memoSummaryJa:
      '現地決済チェックイン：ツインベッドルーム1泊（60,000円）、現金70,000円お預かり（お釣り10,000円）。本人確認・客室割当・現金精算・領収書発行のうえ館内施設をご案内してください。',
    resNotesJa: ['現地決済・現金払い'],
    roomPlanLabelJa: 'ツインベッドルーム',
    resRoomPlanLabelsJa: ['ツインベッドルーム'],
    steps: {
      'step-1': {
        choices: {
          'hk5-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「よろしかったでしょうか」の重複はホテルのフロントとして不適切です。',
          },
          'hk5-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語と謙譲語の混同】「ご覧になる」はお客様側の動作です。スタッフが確認する際は「拝見いたします」を使いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk5b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】お客様には「〜様」を用い、「〜の方になります」は避けて「ご予約を承っております」を使いましょう。',
          },
          'hk5b-wrong-proc': {
            mistakeExplanationJa:
              '【予約SOP違反】現地決済のご予約も有効であり、現金・カードいずれの方法でもご精算いただけます。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk5c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「1泊の方」「よろしかったでしょうか」を避け、簡潔に料金をご案内しましょう。',
          },
          'hk5c-math-rate': {
            mistakeExplanationJa:
              '【料金案内ミス】ご予約の宿泊料金は1泊60,000円です（65,000円ではありません）。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk5c2-math': {
            mistakeExplanationJa:
              '【釣銭計算ミス】70,000円 − 60,000円 ＝ お釣りは10,000円です（5,000円ではありません）。',
          },
          'hk5c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜からお預かり」「〜になります」はレジ・コンビニ型のバイト敬語です。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で身分証照合、「客室管理」で清掃済禁煙ダブルを割当、「会計・精算」で現金70,000円（お釣り10,000円）を精算し領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'hk5e-baito': {
            mistakeExplanationJa:
              '【バイト敬語・案内漏れ】「〜になります」「〜の方」の使用に加え、温泉と朝食の営業時間案内が抜けています。',
          },
          'hk5e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の誤用】お釣り渡しや挨拶で「お預かり」「お休みいたします」と方向・主語を逆にしてはいけません。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk5e2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「11時の方になります」は誤用です。「チェックアウトは11時でございます」を使いましょう。',
          },
          'hk5e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】タオルを持参し休まれるのはお客様ですので、「ご持参ください」「お休みくださいませ」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '予約時の支払い区分（現地決済）の表現' },
      { contextJa: 'レジでお釣りを丁寧に差し出す際の定番敬語' },
    ],
  },

  'scn-hakuba-walkin-late': {
    memoSummaryJa:
      '深夜のウォークイン：禁煙ダブル1泊（60,000円）＋デポジット20,000円＝合計80,000円（カード払）。新規登録・本人確認・客室割当・決済処理のうえ翌朝の温泉・朝食時間をご案内してください。',
    roomPlanLabelJa: 'ツインベッドルーム',
    steps: {
      'step-1': {
        choices: {
          'hk6-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「空きになります」「〜の方」は不自然です。「空室がございます」を使いましょう。',
          },
          'hk6-wrong-proc': {
            mistakeExplanationJa:
              '【フロントSOP違反】PMSに清掃済の空室がある限り、深夜のウォークインのお客様も丁重にお受けし、PMSへ新規登録を行うのが原則です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk6b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「パスポートの方」「よろしかったでしょうか」は避け、「拝見できますでしょうか」を使いましょう。',
          },
          'hk6b-sonkeigo': {
            mistakeExplanationJa:
              '【主語・言葉遣いミス】「私のパスポート」ではなく、お客様のパスポートを「拝見できますでしょうか」とお願いしましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk6c-math': {
            mistakeExplanationJa:
              '【料金計算ミス】60,000円 ＋ 20,000円 ＝ 合計80,000円です（70,000円ではありません）。',
          },
          'hk6c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」「〜になります」「いいですか」を控え、明瞭な敬語で金額をお伝えしましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk6c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「カードの方で切りますね」はホテルフロントの表現として軽すぎます。',
          },
          'hk6c2-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反】深夜到着であっても保証金20,000円は追加利用がなければチェックアウト時に返金されます。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「予約一覧」でウォークイン登録（ダブル・禁煙・1泊）、「本人確認」でパスポート照合、「客室管理」で清掃済禁煙ダブルを割当、「会計・精算」でカード80,000円決済と領収書発行を行ってください。',
      },
      'step-3': {
        choices: {
          'hk6e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「鍵の方お渡しになります」は誤りです。「ルームキーをお渡しいたします」を使いましょう。',
          },
          'hk6e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語・尊敬語ミス】鍵の引き渡しは「お渡しいたします」を使い、「参ります」に尊敬の「〜られます」を付ける二重敬語ミスも避けましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk6e2-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「ご飯」「〜になります」は避け、「ご朝食は7時、チェックアウトは11時でございます」と伝えましょう。',
          },
          'hk6e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】お休みになるのはお客様ですので、「どうぞごゆっくりお休みくださいませ」と伝えましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '夜間遅くに到着されたお客様へのねぎらいの挨拶' },
      { contextJa: '白馬2階温泉の翌朝営業時間を案内する表現' },
    ],
  },

  'scn-hakuba-checkout-extras': {
    memoSummaryJa:
      '宿泊費は事前決済済ですが、お部屋付け追加利用（ご夕食12,000円＋スキーレンタル8,500円＝合計20,500円）の精算が必要です。カード決済と領収書発行を行ってください。',
    resNotesJa: ['403号室事前決済済・夕食およびスキーレンタル追加利用を確認'],
    roomPlanLabelJa: 'クラシックツイン（事前決済済）',
    resRoomPlanLabelsJa: ['クラシックツイン（事前決済済）'],
    extrasJa: ['レストランご夕食（ディナー）', 'スキーレンタル利用'],
    steps: {
      'step-1': {
        choices: {
          'hk7-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】鍵をお預かりする際は「お預かりいたします」、請求を確認する際は「確認いたします」を使いましょう。',
          },
          'hk7-wrong-proc': {
            mistakeExplanationJa:
              '【会計SOP違反】宿泊費が事前決済済でも、レストランやスキーレンタル等のお部屋付け残高がある場合は必ず精算が必要です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk7b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「ミニバーの方」「してませんでしたよね」は不適切です。「ご利用はございませんでしたでしょうか」を使いましょう。',
          },
          'hk7b-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】「私が」を付けて自分の動作にしてはいけません。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk7c-math': {
            mistakeExplanationJa:
              '【合算計算ミス】ご夕食12,000円 ＋ スキーレンタル8,500円 ＝ 20,500円です（19,500円ではありません）。',
          },
          'hk7c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「追加の方」「〜になります」を避けてご案内しましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk7c2-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「切っちゃって」「よろしかったですか」はホテルフロントに不向きです。',
          },
          'hk7c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】決済手続きを行う立場として「クレジットカードにて承ります」を使いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：カードで追加利用合計20,500円を決済し、領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'hk7e-baito': {
            mistakeExplanationJa:
              '【接客用語の誤り】「ご来店」は店舗用のためホテルでは不適切です。「またのお越しをお待ちしております」を使いましょう。',
          },
          'hk7e-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】ご滞在の感想を伺う際は「ご滞在はいかがでしたでしょうか」とお客様を主語にして尋ねましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'チェックアウト時にお部屋付け利用分を確認する表現' },
      { contextJa: 'チェックアウト時にご滞在のご感想をお伺いする表現' },
    ],
  },

  'scn-hakuba-checkout-partial-refund': {
    memoSummaryJa:
      'お預かりデポジット40,000円から、レストラン11,000円＋スキーレンタル4,000円（計15,000円）を差し引いた差額25,000円を返金します。「会計・精算」で25,000円の返金処理と領収書発行を行ってください。',
    resNotesJa: ['お預かりデポジット ¥40,000 − 追加利用 ¥15,000 ＝ ご返金 ¥25,000'],
    roomPlanLabelJa: 'クラシックツイン',
    resRoomPlanLabelsJa: ['クラシックツイン（デポジット ¥40,000）'],
    extrasJa: [
      'レストランご飲食',
      'スキーレンタル利用',
      'お預かりデポジット充当（¥40,000）',
    ],
    steps: {
      'step-1': {
        choices: {
          'hk8-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」および「いいですか」の使用はプロらしくありません。',
          },
          'hk8-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反】保証金は実費利用分（15,000円）のみを差し引き、残額は必ずお客様へご返金します。没収は厳禁です。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk8b-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「残りの方をお返しになります」は不自然です。「残額をご返金いたします」を使いましょう。',
          },
          'hk8b-sonkeigo': {
            mistakeExplanationJa:
              '【主語ミス】返金するのはホテル側ですので「私どもよりご返金いたします」が正解です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk8c-math': {
            mistakeExplanationJa:
              '【返金額計算ミス】40,000円 −（11,000円 ＋ 4,000円）＝ 25,000円です（15,000円ではありません）。',
          },
          'hk8c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お返しの方」「〜になりますがよろしかったでしょうか」は不自然です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk8c2-baito': {
            mistakeExplanationJa:
              '【口調が軽い】「レシートの方」「待っててください」を避け、丁寧な表現にしましょう。',
          },
          'hk8c2-wrong-proc': {
            mistakeExplanationJa:
              '【会計SOP違反】返金処理時は必ずPMSから精算明細書（領収書）を発行してお渡しします。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：返金額25,000円を入力して返金処理を実行し、返金明細・領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'hk8e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「お返しになります」「領収書の方」は避け、「お渡しいたします」を用いてご滞在の感想も添えましょう。',
          },
          'hk8e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語の方向ミス】返金をお客様へお渡しする場面で「頂戴いたしました」と逆に表現してはいけません。「ご返金いたします」「お渡しいたします」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '保証金から追加利用分を差し引く際の謙譲表現' },
      { contextJa: 'チェックアウト時に保証金の残額を返金する場面' },
    ],
  },

  'scn-hakuba-checkout-full-refund': {
    memoSummaryJa:
      'お預かりデポジット40,000円に対し、追加利用が0円です。「会計・精算」で40,000円の全額返金処理を行い、領収書を発行してください。',
    resNotesJa: ['追加のお部屋付け利用なし・デポジット全額返金 ¥40,000'],
    roomPlanLabelJa: 'クラシックツイン',
    resRoomPlanLabelsJa: ['クラシックツイン（デポジット ¥40,000）'],
    extrasJa: ['お預かりデポジット全額返金（追加利用 ¥0）'],
    steps: {
      'step-1': {
        choices: {
          'hk9-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方」は避け、「ルームキーをお預かりいたします」と丁寧に受け取りましょう。',
          },
          'hk9-sonkeigo': {
            mistakeExplanationJa:
              '【方向の誤り】チェックアウト時はスタッフが鍵を「お預かりいたします」のであり、返却するのではありません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk9o2-baito': {
            mistakeExplanationJa:
              '【バイト敬語・確認漏れ】「〜の方」「大丈夫です」を避け、必ずPMSで追加利用がないか確認しましょう。',
          },
          'hk9o2-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様の利用を尋ねる際に「お使いいたしませんでしたか」は誤用です。「ご利用はございませんでしたか」を使いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk9c-math': {
            mistakeExplanationJa:
              '【デポジットSOP違反】追加利用が0円の場合、お預かりしているデポジット40,000円は1円も差し引かず全額ご返金します。',
          },
          'hk9c-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「全額の方」「〜になりますがよろしかったですか」は不適切です。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk9c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語・対応遅延】「返金の方」を避け、お待たせせず速やかに返金と領収書の発行を進めましょう。',
          },
          'hk9c2-wrong': {
            mistakeExplanationJa:
              '【領収書SOP違反】全額返金であっても、すべての返金処理では必ずPMSから返金領収書を発行します。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：返金額40,000円を入力して全額返金処理を行い、領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'hk9e-baito': {
            mistakeExplanationJa:
              '【バイト敬語・用語ミス】「お返しになります」「ご来店」は誤りです。「お渡しいたします」「またのお越し」を使いましょう。',
          },
          'hk9e-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】返金と再訪の挨拶には「ご返金いたします」「お待ち申し上げております」を正しく使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '追加利用がない場合に保証金を100%返金する際の表現' },
      { contextJa: '追加請求が0円であることを丁寧にお伝えする表現' },
    ],
  },

  'scn-hakuba-luggage-transport': {
    memoSummaryJa:
      'チェックアウト後の15:00まで荷物預かりと、白馬駅行きシャトルバスの案内（正面玄関を出て右手・30分おき発車）を希望されています。本人確認のうえ「予約一覧」で荷物預かりを登録してください。',
    resNotesJa: ['15:00までお荷物預かり＆白馬駅行きシャトルバス案内希望'],
    roomPlanLabelJa: 'ツインベッドルーム',
    resRoomPlanLabelsJa: ['ツインベッドルーム'],
    steps: {
      'step-1': {
        choices: {
          'hk10-sonkeigo': {
            mistakeExplanationJa:
              '【尊敬語の主語ミス】お客様をお預かり・ご案内するのはスタッフですので、謙譲語「お預かりいたします」「ご案内いたします」を使いましょう。',
          },
          'hk10-wrong-proc': {
            mistakeExplanationJa:
              '【おもてなしSOP違反】当ホテルではチェックアウト当日のお荷物預かりを無料で承っております。PMSで荷物預かりを登録しましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk10o2-baito': {
            mistakeExplanationJa:
              '【バイト敬語・案内不足】「〜の方」の重複を避け、「正面玄関右手・30分毎」と身分証の確認を正確に伝えましょう。',
          },
          'hk10o2-wrong': {
            mistakeExplanationJa:
              '【案内・SOP違反】シャトルは正面玄関右手から30分毎に出発し、お荷物預かりには必ず本人確認とPMS登録が必要です。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」でパスポート照合後、「予約一覧」の対象予約から「荷物預かり登録」をクリックしてください。',
      },
      'step-3': {
        choices: {
          'hk10e-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「〜の方になります」ではなく「お渡しいたします」を使いましょう。',
          },
          'hk10e-sonkeigo': {
            mistakeExplanationJa:
              '【方向の誤り】荷物引換券はお客様に「お渡しいたします」ものであり、スタッフが持ち帰るものではありません。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk10e2-baito': {
            mistakeExplanationJa:
              '【SOP違反・言葉遣い】お引き取り時は別スタッフ対応の場合もあるため、必ず引換券のご提示をお願いしましょう。',
          },
          'hk10e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語の誤り】15時に戻られるのはお客様ですので、「お戻りの際はこちらをお見せください」が正解です。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: 'お荷物の一時預かり時にお渡しする引換券の名称' },
      { contextJa: '白馬駅行きシャトルバス乗り場の道案内表現' },
    ],
  },

  'scn-hakuba-onsen-facility': {
    memoSummaryJa:
      '2階温泉のタオル利用規則のご案内と、1階スキーロッカーが開かないカードキーの不具合対応です。「本人確認」で身分証照合のうえ、「客室管理」401号室で「キー再発行」を実行してください。',
    resNotesJa: ['401号室・1Fスキーロッカー開錠不可＆2F温泉タオル規則のお問い合わせ'],
    steps: {
      'step-1': {
        choices: {
          'hk11-baito': {
            mistakeExplanationJa:
              '【バイト敬語・謝罪不足】「〜の方」の重複に加え、ロッカーの鍵が開かなかったご不便へのお詫びが漏れています。',
          },
          'hk11-wrong-proc': {
            mistakeExplanationJa:
              '【施設案内・SOP違反】アルプスホテル白馬の2階温泉はお部屋のタオルをご持参いただく規則であり、鍵の不具合は直ちに対応する必要があります。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk11o2-baito': {
            mistakeExplanationJa:
              '【バイト敬語・曖昧表現】「〜の方」「直ると思います」を避け、キー再発行のため身分証を拝見する旨を明確に伝えましょう。',
          },
          'hk11o2-wrong': {
            mistakeExplanationJa:
              '【セキュリティ違反】本人確認なしでの対応や、スタッフ用マスターキーの貸し出しは厳禁です。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で免許証を照合後、「客室管理」で401号室を選択し「キー再発行」を実行してください。',
      },
      'step-3': {
        choices: {
          'hk11e-baito': {
            mistakeExplanationJa:
              '【バイト敬語・確認漏れ】「〜の方になります」を避け、旧カードが無効化されたことも明確にお伝えしましょう。',
          },
          'hk11e-wrong': {
            mistakeExplanationJa:
              '【キーSOP違反】セキュリティ上、キー再発行を行うと旧カードは自動的に無効化されます。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk11e2-baito': {
            mistakeExplanationJa:
              '【バイト敬語】「温泉の方」「〜になります」を避け、「営業しております」と丁寧にお伝えしましょう。',
          },
          'hk11e2-sonkeigo': {
            mistakeExplanationJa:
              '【謙譲語と尊敬語の混同】お客様に温泉でのリラックスを勧める際に「お寛ぎいたします」は誤用です。「お寛ぎくださいませ」を使いましょう。',
          },
        },
      },
    },
    keyPhrases: [
      { contextJa: '館内設備やロッカーキーの不備をお詫びする表現' },
      { contextJa: '温泉のタオル持参ルールを説明する際の脱衣所用語' },
    ],
  },
};

export function attachJapaneseCompanionData(
  scenarios: GuestScenario[]
): GuestScenario[] {
  return scenarios.map((scn) => {
    const bundle = SCENARIO_JAPANESE_COMPANION[scn.id];
    if (!bundle) return scn;

    return {
      ...scn,
      memoSummaryJa: bundle.memoSummaryJa ?? scn.memoSummaryJa,
      document: {
        ...scn.document,
        notesJa: bundle.docNotesJa ?? scn.document.notesJa,
        missingReasonJa: bundle.missingReasonJa ?? scn.document.missingReasonJa,
      },
      initialReservations: scn.initialReservations.map((res, idx) => ({
        ...res,
        roomPlanLabelJa: bundle.resRoomPlanLabelsJa?.[idx] ?? res.roomPlanLabelJa,
        noteJa: bundle.resNotesJa?.[idx] ?? res.noteJa,
        extras: res.extras.map((ex, eIdx) => ({
          ...ex,
          labelJa: bundle.extrasJa?.[eIdx] ?? ex.labelJa,
        })),
      })),
      pmsExpectations: {
        ...scn.pmsExpectations,
        roomPlanLabelJa: bundle.roomPlanLabelJa ?? scn.pmsExpectations.roomPlanLabelJa,
      },
      steps: scn.steps.map((step) => {
        const stepJa = bundle.steps[step.id];
        if (!stepJa) return step;
        return {
          ...step,
          pmsPromptHintJa: stepJa.pmsPromptHintJa ?? step.pmsPromptHintJa,
          choices: step.choices?.map((ch) => {
            const cJa = stepJa.choices?.[ch.id];
            if (!cJa) return ch;
            return {
              ...ch,
              mistakeExplanationJa:
                cJa.mistakeExplanationJa ?? ch.mistakeExplanationJa,
            };
          }),
        };
      }),
      keyPhrases: scn.keyPhrases.map((kp, idx) => ({
        ...kp,
        contextJa: bundle.keyPhrases[idx]?.contextJa ?? kp.contextJa,
      })),
    };
  });
}
