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
              '【時制[じせい]・バイト敬語[けいご]】現在確認[げんざいかくにん]している内容[ないよう]に過去形[かこけい]「よろしかったでしょうか」を使[つか]うのは不自然[ふしぜん]です。「よろしいでしょうか」を使[つか]いましょう。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「お伺[うかが]い」は謙譲語[けんじょうご]のため、尊敬[そんけい]の「〜になられます」と組[く]み合[あ]わせられません。「確認[かくにん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sop-context': {
            mistakeExplanationJa:
              '【本人確認[ほんにんかくにん]SOP違反[いはん]】チェックイン時[じ]は原則[げんそく]として身分証明書[みぶんしょうめいしょ]の提示[ていじ]・照合[しょうごう]が必要[ひつよう]です。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]」は謙譲語[けんじょうご]のため「〜されます」と結[むす]び付[つ]きません。「拝見[はいけん]いたします」が正解[せいかい]です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】シングルは1泊[ぱく]9,800円[えん]です（14,800円[えん]はダブル料金[りょうきん]）。PMSの客室[きゃくしつ]タイプと料金[りょうきん]を確認[かくにん]しましょう。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]・時制[じせい]】料金案内[りょうきんあんない]で「〜になります」や過去形[かこけい]「よろしかったでしょうか」を使[つか]うと硬[かた]さが抜[ぬ]けます。「9,800円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】当館[とうかん]ではクレジットカードと現金[げんきん]の両方[りょうほう]をご利用[りよう]いただけます。',
          },
          'c2b-assumption': {
            mistakeExplanationJa:
              '【確認不足[かくにんぶそく]】お客様[きゃくさま]の希望[きぼう]を伺[うかが]わずに決済手段[けっさいしゅだん]を決[き]めつけず、「いかがいたしましょうか」と尋[たず]ねましょう。',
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
              '【防犯[ぼうはん]・プライバシーSOP違反[いはん]】ロビーで部屋番号[へやばんごう]を声[こえ]に出[だ]して読[よ]むのは違反[いはん]です。キーケースの文字[もじ]をご案内[あんない]しましょう。',
          },
          'c3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お渡[わた]しする場面[ばめん]で「お預[あず]かりいたします」は逆[ぎゃく]になります。「お渡[わた]しいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-time-sop': {
            mistakeExplanationJa:
              '【文脈[ぶんみゃく]・案内不足[あんないぶそく]】質問[しつもん]に答[こた]えた後[あと]、不要[ふよう]な案内[あんない]を断定[だんてい]せず、チェックイン時[じ]の基本案内[きほんあんない]のみに留[と]めましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【語彙[ごい]の誤用[ごよう]】移動[いどう]を表[あらわ]す「参[まい]ります」は固定[こてい]された設備[せつび]の位置[いち]には使[つか]えません。「ございます」を使[つか]いましょう。',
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
    docNotesJa: '有効な原本パスポート・氏名の綴りを確認',
    resNotesJa: [
      'OTA事前決済済・お名前の綴りを要注意確認',
      'OTAシステムの重複予約（ダブルブッキング）',
    ],
    steps: {
      'step-1': {
        choices: {
          'c1-sop-context': {
            mistakeExplanationJa:
              '【状況[じょうきょう]・文脈[ぶんみゃく]ミス】お客様[きゃくさま]はチェックインでご来館[らいかん]されています。画面[がめん]と状況[じょうきょう]を確認[かくにん]しましょう。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「申[もう]しました」は自分側向[じぶんがわむ]けです。お客様[きゃくさま]には「おっしゃいました」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】依頼[いらい]する時点[じてん]では「よろしいでしょうか」または「いただけますでしょうか」を使[つか]います。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]」に「〜なされます」は付[つ]けられません。「拝見[はいけん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS確認：(1)「予約一覧」で重複予約を解消、(2)「本人確認」で綴りの不一致（CATER vs CARTER）を報告、(3)「客室管理」で清掃済の禁煙ダブルを割り当ててください。',
      },
      'step-3': {
        choices: {
          'c3-sop-error': {
            mistakeExplanationJa:
              '【おもてなしSOP違反[いはん]】外部[がいぶ]サイトのせいにせず、フロントで誠実[せいじつ]に確認[かくにん]・修正案内[しゅうせいあんない]を行[おこな]いましょう。',
          },
          'c3-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】ホテルのお詫[わ]びでは「申[もう]し訳[わけ]ございません」と「キャンセルいたしました」が適切[てきせつ]です。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「二重請求[にじゅうせいきゅう]はございません」と明確[めいかく]に伝[つた]え、返却表現[へんきゃくひょうげん]も整[ととの]えましょう。',
          },
          'c3b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お返[かえ]しする場面[ばめん]では「お返[かえ]しいたします」を使[つか]います。',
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
          'c1-sop-error': {
            mistakeExplanationJa:
              '【ウォークインSOP違反[いはん]】空室確認[くうしつかくにん]と登録[とうろく]・本人確認[ほんにんかくにん]の前[まえ]に料金[りょうきん]を請求[せいきゅう]してはいけません。',
          },
          'c1-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】承諾時[しょうだくじ]に「大丈夫[だいじょうぶ]です」や語尾[ごび]の「〜ね」は控[ひか]え、「かしこまりました」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sop-context': {
            mistakeExplanationJa:
              '【SOP違反[いはん]】新規登録時[しんきとうろくじ]はチェックイン時点[じてん]で本人確認[ほんにんかくにん]を行[おこな]います。',
          },
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]」に「〜されます」は付[つ]けられません。「拝見[はいけん]いたします」が正解[せいかい]です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】9,800円[えん] × 2泊[はく] ＝ 19,600円[えん]です（18,600円[えん]ではありません）。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「〜になります」を避[さ]け、「19,600円[えん]でございます」と案内[あんない]しましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】現金[げんきん]・カードの両方[りょうほう]を受[う]け付[つ]けております。',
          },
          'c2b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】現在確認[げんざいかくにん]しているため「よろしいでしょうか」を使[つか]いましょう。',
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
              '【バイト敬語[けいご]】「〜からお預[あず]かりします」「〜になります」は避[さ]け、「お預[あず]かりいたします」「お渡[わた]しいたします」を使[つか]いましょう。',
          },
          'c3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お渡[わた]しする場面[ばめん]で「お受[う]け取[と]りいたします」は逆[ぎゃく]になります。',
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
          'c1-sop-error': {
            mistakeExplanationJa:
              '【防犯[ぼうはん]SOP違反[いはん]】身分証[みぶんしょう]をお忘[わす]れの場合[ばあい]は代替確認[だいたいかくにん]とPMSへの記録[きろく]が必須[ひっす]です。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「なさいます」はお客様向[きゃくさまむ]けです。スタッフは「確認[かくにん]いたします」を使[つか]います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】自分[じぶん]の記入動作[きにゅうどうさ]に「ご記入[きにゅう]なさいます」は使[つか]えません。「記録[きろく]いたします」を使[つか]いましょう。',
          },
          'c1b-sop-context': {
            mistakeExplanationJa:
              '【SOP違反[いはん]】代替確認[だいたいかくにん]では電話番号[でんわばんごう]や住所[じゅうしょ]の確認[かくにん]が必要[ひつよう]です。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：(1)「本人確認」で「不一致を報告（身分証忘れ）」を実行、(2)「客室管理」で静かな禁煙シングル（清掃済）を割り当ててください。',
      },
      'step-3': {
        choices: {
          'c3-sop-context': {
            mistakeExplanationJa:
              '【文脈確認[ぶんみゃくかくにん]ミス】事前決済済[じぜんけっさいず]みの案内[あんない]を確認[かくにん]してから回答[かいとう]しましょう。',
          },
          'c3-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】スタッフの案内[あんない]には「ご案内[あんない]いたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「ルームキーをお渡[わた]しいたします」と丁寧[ていねい]に案内[あんない]しましょう。',
          },
          'c3b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】鍵[かぎ]をお渡[わた]しする際[さい]は「お渡[わた]しいたします」を使[つか]います。',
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
          'c1-sop-skip-apology': {
            mistakeExplanationJa:
              '【クレーム対応[たいおう]SOP違反[いはん]】最初[さいしょ]にお詫[わ]びを述[の]べずに手続[てつづき]きへ入[はい]ると冷淡[れいたん]な印象[いんしょう]を与[あた]えます。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「お決[き]めになる」はお客様側[きゃくさまがわ]の動作[どうさ]です。手配[てはい]は「ご用意[ようい]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sop-error': {
            mistakeExplanationJa:
              '【客室要望[きゃくしつようぼう]SOP違反[いはん]】禁煙予約[きんえんよやく]のお客様[きゃくさま]を喫煙室[きつえんしつ]へ案内[あんない]してはいけません。同等[どうとう]の禁煙室[きんえんしつ]を用意[ようい]しましょう。',
          },
          'c1b-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】クレーム対応[たいおう]では「ご移動[いどう]の手配[てはい]をいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「客室管理」）：(1) 別の清掃済禁煙シングルへ「お部屋移動」を実行、(2) 元の401号室を「故障（点検中）」に設定してください。',
      },
      'step-3': {
        choices: {
          'c3-sop-context': {
            mistakeExplanationJa:
              '【文脈[ぶんみゃく]ミス】現在[げんざい]は部屋移動[へやいどう]に伴[ともな]う鍵[かぎ]のお渡[わた]しです。',
          },
          'c3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】新[あたら]しい鍵[かぎ]をお渡[わた]しする際[さい]は「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】ホテル側[がわ]の点検作業[てんけんさぎょう]に「点検[てんけん]されます」は使[つか]えません。「点検[てんけん]いたします」が正解[せいかい]です。',
          },
          'c3b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「大丈夫[だいじょうぶ]です」はクレーム後[ご]の結[むす]びとして軽[かる]すぎます。',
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
          'c1-sop-prepaid': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】事前決済済[じぜんけっさいず]みでも、朝食[ちょうしょく]とミニバー（計[けい]2,100円[えん]）の未精算残高[みせいさんざんだか]を確認[かくにん]しましょう。',
          },
          'c1-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】現在確認[げんざいかくにん]しているため「よろしいでしょうか」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「お預[あず]かり」に「〜されます」は付[つ]けられません。「お預[あず]かりいたします」が正解[せいかい]です。',
          },
          'c1b-sop-context': {
            mistakeExplanationJa:
              '【SOP違反[いはん]】チェックアウト時[じ]はルームキーを回収[かいしゅう]します。',
          },
        },
      },
      'step-calc': {
        choices: {
          'c2-calc-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】1,500円[えん] ＋ 600円[えん] ＝ 2,100円[えん]です（2,500円[えん]ではありません）。',
          },
          'c2-calc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】合計案内[ごうけいあんない]は「2,100円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'c2b-sop': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】事前決済済[じぜんけっさいず]みの客室料金[きゃくしつりょうきん]を二重請求[にじゅうせいきゅう]してはいけません。',
          },
          'c2b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「お支払[しはら]い方法[ほうほう]はいかがいたしましょうか」を使[つか]いましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作（「会計・精算」）：追加料金2,100円を確認し、現金5,000円（お釣り2,900円）で精算処理のうえ領収書を発行してください。',
      },
      'step-3': {
        choices: {
          'c3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お渡[わた]しする場面[ばめん]で「お預[あず]かりいたします」は逆[ぎゃく]になります。',
          },
          'c3-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「お渡[わた]しいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【接客用語[せっきゃくようご]ミス】「ご来店[らいてん]」は店舗向[てんぽむ]けです。ホテルでは「またのお越[こ]し」を使[つか]いましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】ホテル側[がわ]の待機[たいき]には「お待[ま]ち申[もう]し上[あ]げております」を使[つか]いましょう。',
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
          'c1-sop-preference': {
            mistakeExplanationJa:
              '【客室要望[きゃくしつようぼう]SOP違反[いはん]】ご希望[きぼう]は「喫煙[きつえん]」シングルです。無断[むだん]で禁煙[きんえん]ルームへ変更[へんこう]してはいけません。',
          },
          'c1-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝聴[はいちょう]」は謙譲語[けんじょうご]のためお客様[きゃくさま]には使[つか]えません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'c1b-sop-error': {
            mistakeExplanationJa:
              '【クレーム対応[たいおう]SOP違反[いはん]】PMSに静[しず]かな喫煙[きつえん]シングル（202号室[ごうしつ]）の空室[くうしつ]があります。',
          },
          'c1b-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「変更[へんこう]の手配[てはい]をいたします」を使[つか]いましょう。',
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
              '【対応[たいおう]マナー】移動[いどう]のお手数[てすう]にはお礼[れい]ではなくお詫[わ]びを伝[つた]えましょう。',
          },
          'c3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】新[あたら]しい鍵[かぎ]をお渡[わた]しする際[さい]は「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'c3b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「ゆっくり寝[ね]てください」はカジュアルすぎます。「お休[やす]みくださいませ」を使[つか]いましょう。',
          },
          'c3b-sonkeigo-mix': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「お休[やす]みいたします」は自分[じぶん]の動作[どうさ]です。お客様[きゃくさま]には「お休[やす]みくださいませ」を使[つか]いましょう。',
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
          'lk-sop-context': {
            mistakeExplanationJa:
              '【防犯[ぼうはん]SOP違反[いはん]】お名前[なまえ]と本人確認[ほんにんかくにん]が必要[ひつよう]です。',
          },
          'lk-sonkeigo-mix': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「おっしゃいます」はお客様向[きゃくさまむ]けです。「お伺[うかが]いいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'lk1b-sop-nocheck': {
            mistakeExplanationJa:
              '【防犯[ぼうはん]SOP違反[いはん]】本人確認[ほんにんかくにん]なしに鍵[かぎ]を再発行[さいはっこう]するのは極[きわ]めて危険[きけん]です。',
          },
          'lk1b-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]」に「〜されます」は付[つ]けられません。「拝見[はいけん]いたします」を使[つか]いましょう。',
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
              '【表現[ひょうげん]の精度[せいど]】「お渡[わた]しいたします」を使[つか]いましょう。',
          },
          'lk3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】鍵[かぎ]をお渡[わた]しする場面[ばめん]では「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'lk3b-sop': {
            mistakeExplanationJa:
              '【防犯[ぼうはん]SOP違反[いはん]】古[ふる]い鍵[かぎ]は無効化済[むこうかず]みであり、フロントへ返却[へんきゃく]いただくよう案内[あんない]しましょう。',
          },
          'lk3b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】案内文[あんないぶん]で「よろしかったでしょうか」は不自然[ふしぜん]です。',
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
          'lc-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「よろしかったでしょうか」を避[さ]け、「可能[かのう]でございます」と伝[つた]えましょう。',
          },
          'lc-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】スタッフの確認[かくにん]には「確認[かくにん]いたします」を使[つか]います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'lc1b-sop': {
            mistakeExplanationJa:
              '【本人確認[ほんにんかくにん]SOP違反[いはん]】延長手続[えんちょうてつづ]きにも必[かなら]ずご本人[ほんにん]確認[かくにん]が必要[ひつよう]です。',
          },
          'lc1b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】提示[ていじ]するのはお客様[きゃくさま]です。「ご提示[ていじ]いただけますでしょうか」を使[つか]いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'lcc-wrong-math': {
            mistakeExplanationJa:
              '【延長料金計算[えんちょうりょうきんけいさん]ミス】2時間[じかん] × 1,500円[えん] ＝ 3,000円[えん]です。',
          },
          'lcc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「3,000円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'lcc2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「払[はら]っちゃって」はプロとして不適切[ふてきせつ]です。',
          },
          'lcc2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】支払[しはら]うのはお客様[きゃくさま]です。「カードでのご精算[せいさん]でよろしいでしょうか」を使[つか]いましょう。',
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
              '【表現[ひょうげん]の精度[せいど]】「領収書[りょうしゅうしょ]をお渡[わた]しいたします」を使[つか]いましょう。',
          },
          'lc3-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]へは「お過[す]ごしくださいませ」を使[つか]います。',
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
          'cr-sop-nosettle': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】精算完了前[せいさんかんりょうまえ]に白紙[はくし]（宛名[あてな]なし）の領収書[りょうしゅうしょ]をお渡[わた]しすることは厳禁[げんきん]です。',
          },
          'cr-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「会社名[かいしゃめい]での発行[はっこう]を承[うけたまわ]ります」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'cr1b-sop-context': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】宛名[あてな]はスタッフが正確[せいかく]に記入[きにゅう]して発行[はっこう]します。',
          },
          'cr1b-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「おっしゃいます」はお客様向[きゃくさまむ]けです。「お伺[うかが]いいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'crc-wrong-math': {
            mistakeExplanationJa:
              '【計算[けいさん]ミス】ミニバー利用分[りようぶん]800円[えん]が抜[ぬ]けています。合計[ごうけい]は2,400円[えん]です。',
          },
          'crc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「合計[ごうけい]2,400円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'crc2-sop': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP誤[あやま]り】クレジットカード決済[けっさい]でも会社宛名[かいしゃあてな]の領収書[りょうしゅうしょ]を発行[はっこう]できます。',
          },
          'crc2-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「承[うけたまわ]りました」「カード精算[せいさん]いたします」を使[つか]いましょう。',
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
              '【表現[ひょうげん]の精度[せいど]】語尾[ごび]の「〜ね」やお渡[わた]し表現[ひょうげん]を整[ととの]えましょう。',
          },
          'cr3-sonkeigo': {
            mistakeExplanationJa:
              '【語彙[ごい]の誤用[ごよう]】「参[まい]りまして」は待機[たいき]には使[つか]えません。「お待[ま]ち申[もう]し上[あ]げております」を使[つか]いましょう。',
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
              '【クレーム対応[たいおう]SOP違反[いはん]】前[まえ]の宿泊客[しゅくはくきゃく]のせいにせず、まず深[ふか]くお詫[わ]びして別室[べっしつ]をご案内[あんない]しましょう。',
          },
          'sm-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】お客様[きゃくさま]の行動[こうどう]に「拝見[はいけん]いたします」は使[つか]えません。「ご覧[らん]になりますか」を使[つか]います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'sm1b-sop': {
            mistakeExplanationJa:
              '【クレーム対応[たいおう]SOP違反[いはん]】PMSに清掃済[せいそうず]みの禁煙[きんえん]シングルが空[あ]いています。',
          },
          'sm1b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】クレーム対応[たいおう]では明確[めいかく]かつ丁寧[ていねい]に案内[あんない]しましょう。',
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
              '【レジ言葉[ことば]】「新[あたら]しいお部屋[へや]のキーでございます」を使[つか]いましょう。',
          },
          'sm3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】新[あたら]しい鍵[かぎ]を渡[わた]す際[さい]は「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'sm3b-baito': {
            mistakeExplanationJa:
              '【接客[せっきゃく]マナー違反[いはん]】「お疲[つか]れさまでした」は不適切[ふてきせつ]です。お詫[わ]びを述[の]べましょう。',
          },
          'sm3b-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]には「お休[やす]みくださいませ」を使[つか]います。',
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
              '【おもてなしSOP違反[いはん]】確認前[かくにんまえ]にお客様[きゃくさま]の操作[そうさ]ミスと決[き]めつけたりキャンセル料[りょう]の話[はなし]を出[だ]したりしないようにしましょう。',
          },
          'db-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】スタッフの確認[かくにん]には「確認[かくにん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'db1b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】現在[げんざい]の依頼[いらい]に過去形[かこけい]は使[つか]いません。',
          },
          'db1b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】身分証[みぶんしょう]を提示[ていじ]していただくのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「取消[とりけし]は完了[かんりょう]しております」と明確[めいかく]に伝[つた]えましょう。',
          },
          'db3-wording': {
            mistakeExplanationJa:
              '【用語[ようご]ミス】「取消[とりけし]は完了[かんりょう]しております」と明確[めいかく]にお伝[つた]えしましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'db3b-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「〜になります」の連発[れんぱつ]を避[さ]け「〜でございます」を使[つか]いましょう。',
          },
          'db3b-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]には「お過[す]ごしくださいませ」を使[つか]います。',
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
              '【レジ言葉[ことば]】「空室[くうしつ]がございます」を使[つか]いましょう。',
          },
          'wdc-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】スタッフの案内[あんない]には「ご案内[あんない]いたします」を使[つか]います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'wdc1b-sop': {
            mistakeExplanationJa:
              '【防犯[ぼうはん]SOP違反[いはん]】ウォークインのお客様[きゃくさま]も必[かなら]ず本人確認[ほんにんかくにん]を行[おこな]います。',
          },
          'wdc1b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「〜とか」はくだけすぎています。「身分証明書[みぶんしょうめいしょ]をご提示[ていじ]いただけますでしょうか」を使[つか]いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'wdcc-wrong-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】2泊[はく] × 14,800円[えん] ＝ 29,600円[えん]です。',
          },
          'wdcc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]・時制[じせい]】「〜でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'wdcc2-wrong-math': {
            mistakeExplanationJa:
              '【釣銭計算[つりせんけいさん]ミス】30,000円[えん] − 29,600円[えん] ＝ 400円[えん]です。',
          },
          'wdcc2-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「お釣[つ]りは400円[えん]でございます」を使[つか]いましょう。',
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
              '【レジ言葉[ことば]】「お返[かえ]しでございます」と上品[じょうひん]に案内[あんない]しましょう。',
          },
          'wdc3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お釣[つ]りを渡[わた]す場面[ばめん]で「頂戴[ちょうだい]いたしました」は逆[ぎゃく]になります。',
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
          'ec-sop-blind': {
            mistakeExplanationJa:
              '【接客[せっきゃく]SOP違反[いはん]】まず清掃状況[せいそうじょうきょう]を確認[かくにん]し、入室不可[にゅうしつふか]でもお荷物預[にもつあず]かりをご提案[ていあん]しましょう。',
          },
          'ec-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】確認前[かくにんまえ]に過去形[かこけい]で質問[しつもん]しないようにしましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'ec1b-sop-context': {
            mistakeExplanationJa:
              '【SOP違反[いはん]】チェックイン前[まえ]の早期到着時[そうきとうちゃくじ]もお荷物[にもつ]をお預[あず]かりできます。',
          },
          'ec1b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】身分証[みぶんしょう]を提示[ていじ]していただくのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「大切[たいせつ]にお預[あず]かりいたしました」を使[つか]いましょう。',
          },
          'ec3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】引換券[ひきかえけん]はお客様[きゃくさま]にお渡[わた]しするものです。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'ec3b-baito': {
            mistakeExplanationJa:
              '【説明不足[せつめいぶそく]・口調[くちょう]】引換券[ひきかえけん]の提示案内[ていじあんない]が抜[ぬ]けています。',
          },
          'ec3b-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「お戻[もど]りになられます」は誤[あやま]りです。「お戻[もど]りの際[さい]は」を使[つか]います。',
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
              '【説明不足[せつめいぶそく]・時制[じせい]】旅館業法[りょかんぎょうほう]という正式[せいしき]な理由[りゆう]を明確[めいかく]に伝[つた]えましょう。',
          },
          'fpl-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]」に「〜になられます」は付[つ]けられません。「拝見[はいけん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'fpl1b-sop': {
            mistakeExplanationJa:
              '【法令[ほうれい]・SOP違反[いはん]】パスポート確認[かくにん]・写[うつ]し取得[しゅとく]は旅館業法[りょかんぎょうほう]の義務[ぎむ]です。',
          },
          'fpl1b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「ちゃんとしてます」では安心感[あんしんかん]を与[あた]えられません。',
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
              '【レジ言葉[ことば]】「お返[かえ]しいたします」を使[つか]いましょう。',
          },
          'fpl3-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「お返[かえ]しいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'fpl3b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「そっち」は不適切[ふてきせつ]です。「その通[とお]りでございます」を使[つか]いましょう。',
          },
          'fpl3b-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]には「お楽[たの]しみくださいませ」を使[つか]います。',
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
          'ext-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「空[あ]き状況[じょうきょう]を確認[かくにん]いたします」とスマートに答[こた]えましょう。',
          },
          'ext-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「おっしゃいます」はスタッフ自身[じしん]には使[つか]えません。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'ext1b-sop': {
            mistakeExplanationJa:
              '【PMS手順[てじゅん]ミス】そのまま「+1泊[ぱく]延長[えんちょう]」処理[しょり]が可能[かのう]です。',
          },
          'ext1b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「オッケーになります」は不適切[ふてきせつ]です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'extc-wrong-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】シングルの正規料金[せいきりょうきん]は1泊[ぱく]9,800円[えん]です。',
          },
          'extc-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「9,800円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'extc2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「切[き]っちゃって」は不適切[ふてきせつ]です。',
          },
          'extc2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】支払[しはら]うのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「ご延泊[えんぱく]と精算[せいさん]が完了[かんりょう]いたしました」を使[つか]いましょう。',
          },
          'ext3-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]には「お寛[くつろ]ぎくださいませ」を使[つか]います。',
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
          'fi-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】現在[げんざい]の確認[かくにん]に過去形[かこけい]は使[つか]いません。',
          },
          'fi-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「拝見[はいけん]なされます」は誤用[ごよう]です。「お調[しら]べいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'fi1b-sop-nocheck': {
            mistakeExplanationJa:
              '【遺失物[いしつぶつ]SOP違反[いはん]】本人確認前[ほんにんかくにんまえ]に特徴[とくちょう]を伝[つた]えたり引[ひ]き渡[わた]したりするのは厳禁[げんきん]です。',
          },
          'fi1b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】身分証[みぶんしょう]を提示[ていじ]していただくのはお客様[きゃくさま]です。',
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
              '【レジ言葉[ことば]】お客様[きゃくさま]の所持品[しょじひん]には「お返[かえ]しいたします」を使[つか]いましょう。',
          },
          'fi3-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】お客様[きゃくさま]へ戻[もど]す際[さい]は「お返[かえ]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'fi3b-baito': {
            mistakeExplanationJa:
              '【接客用語[せっきゃくようご]ミス】「ご来店[らいてん]」は店舗向[てんぽむ]けです。ホテルでは「またのお越[こ]し」を使[つか]いましょう。',
          },
          'fi3b-sop-context': {
            mistakeExplanationJa:
              '【文脈[ぶんみゃく]ミス】お客様[きゃくさま]はすでにご出発[しゅっぱつ]（チェックアウト後[ご]）です。「お気[き]をつけてお帰[かえ]りくださいませ」を使[つか]いましょう。',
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
              '【説明不足[せつめいぶそく]・時制[じせい]】違[ちが]い（禁煙[きんえん]・朝食付[ちょうしょくつ]き）の説明[せつめい]を添[そ]え、丁寧[ていねい]な表現[ひょうげん]を使[つか]いましょう。',
          },
          'hk1-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「お召[め]し上[あ]がりになる」はお客様向[きゃくさまむ]けです。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk1b-sop': {
            mistakeExplanationJa:
              '【本人確認[ほんにんかくにん]SOP】新規予約登録時[しんきよやくとうろくじ]は身分証照合[みぶんしょうしょうごう]が必須[ひっす]です。',
          },
          'hk1b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「了解[りょうかい]です」「〜とか」は不適切[ふてきせつ]です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk1c-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】2泊[はく] × 80,000円[えん] ＝ 160,000円[えん]です。',
          },
          'hk1c-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]・時制[じせい]】「160,000円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk1c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「〜で大丈夫[だいじょうぶ]ですか」はくだけすぎています。',
          },
          'hk1c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】ご到着[とうちゃく]されるのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「ご予約[よやく]確認書[かくにんしょ]をお渡[わた]しいたします」を使[つか]いましょう。',
          },
          'hk1e-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「ご到着[とうちゃく]されます」はお客様[きゃくさま]の動作[どうさ]です。',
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
          'hk2-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反[いはん]】保証金[ほしょうきん]は返金不可[へんきんふか]の手数料[てすうりょう]ではありません。',
          },
          'hk2-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「お預[あず]かりしております」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk2b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「全額[ぜんがく]ご返金[へんきん]いたします」を使[つか]いましょう。',
          },
          'hk2b-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】自分[じぶん]の返金動作[へんきんどうさ]に「ご返金[へんきん]なさいます」は使[つか]えません。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk2c-math': {
            mistakeExplanationJa:
              '【デポジット計算[けいさん]ミス】保証金[ほしょうきん]は1泊[ぱく]20,000円[えん] × 2泊[はく] ＝ 40,000円[えん]です。',
          },
          'hk2c-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「200,000円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk2c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「切[き]りますね」はホテル窓口[まどぐち]に不向[ふむ]きです。',
          },
          'hk2c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】支払[しはら]うのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「明細[めいさい]をお渡[わた]しいたします」を使[つか]いましょう。',
          },
          'hk2e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】書類[しょるい]を渡[わた]す場面[ばめん]では「お渡[わた]しいたします」を使[つか]います。',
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
          'hk3-wrong-proc': {
            mistakeExplanationJa:
              '【予約[よやく]SOP違反[いはん]】PMSの客室管理[きゃくしつかんり]で5〜6階[かい]の空室[くうしつ]を確認[かくにん]し、ご希望[きぼう]を記録[きろく]しましょう。',
          },
          'hk3-sop-context': {
            mistakeExplanationJa:
              '【確認[かくにん]ミス】禁煙[きんえん]マウンテンビューに空室[くうしつ]があります。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk3b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「ご提示[ていじ]いただけますでしょうか」「お伺[うかが]いできますでしょうか」を使[つか]いましょう。',
          },
          'hk3b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]・主語[しゅご]ミス】パスポートを提示[ていじ]していただくのはお客様[きゃくさま]です。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk3c-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】2泊[はく] × 60,000円[えん] ＝ 120,000円[えん]です。',
          },
          'hk3c-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「120,000円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk3c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「登録[とうろく]しちゃいますね」は不適切[ふてきせつ]です。',
          },
          'hk3c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】16時[じ]に到着[とうちゃく]されるのはお客様[きゃくさま]です。',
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
              '【表現[ひょうげん]の精度[せいど]】「お返[かえ]しいたします」を使[つか]いましょう。',
          },
          'hk3e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】パスポートを戻[もど]す際[さい]は「お返[かえ]しいたします」を使[つか]います。',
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
          'hk4-wrong-proc': {
            mistakeExplanationJa:
              '【法令[ほうれい]SOP違反[いはん]】海外[かいがい]からのお客様[きゃくさま]のパスポート確認[かくにん]（旅館業法[りょかんぎょうほう]）は必須[ひっす]です。',
          },
          'hk4-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「ご覧[らん]になられます」は主語[しゅご]が誤[あやま]っています。「拝見[はいけん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk4b-sop': {
            mistakeExplanationJa:
              '【フロントSOP違反[いはん]】事前決済済[じぜんけっさいず]みでもプリオーソリ手続[てつづき]きが必要[ひつよう]です。',
          },
          'hk4b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】目的[もくてき]を添[そ]えて丁寧[ていねい]にお願[ねが]いしましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk4c-math': {
            mistakeExplanationJa:
              '【会計手順[かいけいてじゅん]ミス】事前決済済[じぜんけっさいず]みの宿泊代[しゅくはくだい]を二重請求[にじゅうせいきゅう]してはいけません。',
          },
          'hk4c-baito': {
            mistakeExplanationJa:
              '【説明不足[せつめいぶそく]】用途[ようと]を明確[めいかく]にお伝[つた]えしましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk4c2-wrong-proc': {
            mistakeExplanationJa:
              '【プリオーソリSOP違反[いはん]】追加利用[ついかりよう]がなければ仮押[かりお]さえは全額解除[ぜんがくかいじょ]されます。',
          },
          'hk4c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「勝手[かって]にキャンセル」はホテル接客[せっきゃく]に不向[ふむ]きです。',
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
              '【案内漏[あんないも]れ】朝食[ちょうしょく]と温泉[おんせん]の営業時間[えいぎょうじかん]も必[かなら]ず案内[あんない]しましょう。',
          },
          'hk4e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】鍵[かぎ]を渡[わた]す場面[ばめん]では「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk4e2-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「チェックアウトは11時[じ]でございます」を使[つか]いましょう。',
          },
          'hk4e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】タオルをご持参[じさん]いただくのはお客様[きゃくさま]です。',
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
          'hk5-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「拝見[はいけん]できますでしょうか」を使[つか]いましょう。',
          },
          'hk5-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「ご覧[らん]になる」はお客様向[きゃくさまむ]けです。「拝見[はいけん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk5b-wrong-proc': {
            mistakeExplanationJa:
              '【予約[よやく]SOP違反[いはん]】現金[げんきん]・カードいずれの方法[ほうほう]でもご精算[せいさん]いただけます。',
          },
          'hk5b-baito': {
            mistakeExplanationJa:
              '【呼称[こしょう]・表現[ひょうげん]】お客様[きゃくさま]には「〜様[さま]」を用[よう]い、「承[うけたまわ]っております」を使[つか]いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk5c-math-rate': {
            mistakeExplanationJa:
              '【料金案内[りょうきんあんない]ミス】ご予約[よやく]の宿泊料金[しゅくはくりょうきん]は1泊[ぱく]60,000円[えん]です。',
          },
          'hk5c-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】簡潔[かんけつ]に「60,000円[えん]でございます」と案内[あんない]しましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk5c2-math': {
            mistakeExplanationJa:
              '【釣銭計算[つりせんけいさん]ミス】70,000円[えん] − 60,000円[えん] ＝ 10,000円[えん]です。',
          },
          'hk5c2-baito': {
            mistakeExplanationJa:
              '【バイト敬語[けいご]】「〜からお預[あず]かり」「〜になります」を避[さ]けましょう。',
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
              '【案内漏[あんないも]れ】温泉[おんせん]と朝食[ちょうしょく]の営業時間[えいぎょうじかん]も忘[わす]れずにお伝[つた]えしましょう。',
          },
          'hk5e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]・主語[しゅご]ミス】「お渡[わた]しいたします」「ごゆっくりお休[やす]みくださいませ」を使[つか]いましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk5e2-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「チェックアウトは11時[じ]でございます」を使[つか]いましょう。',
          },
          'hk5e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】タオルを持参[じさん]し休[やす]まれるのはお客様[きゃくさま]です。',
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
          'hk6-wrong-proc': {
            mistakeExplanationJa:
              '【フロントSOP違反[いはん]】清掃済[せいそうず]の空室[くうしつ]がある限[かぎ]り深夜[しんや]のウォークインも承[うけたまわ]ります。',
          },
          'hk6-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「空室[くうしつ]がございます」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk6b-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「拝見[はいけん]できますでしょうか」を使[つか]いましょう。',
          },
          'hk6b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]・言葉遣[ことばづか]いミス】お客様[きゃくさま]のパスポートを「拝見[はいけん]できますでしょうか」とお願[ねが]いしましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk6c-math': {
            mistakeExplanationJa:
              '【料金計算[りょうきんけいさん]ミス】60,000円[えん] ＋ 20,000円[えん] ＝ 80,000円[えん]です。',
          },
          'hk6c-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】明瞭[めいりょう]な敬語[けいご]で「80,000円[えん]でございます」とお伝[つた]えしましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk6c2-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反[いはん]】深夜到着[しんやとうちゃく]でも保証金[ほしょうきん]は条件[じょうけん]に従[したが]い返金[へんきん]されます。',
          },
          'hk6c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「切[き]りますね」は軽[かる]すぎます。',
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
              '【表現[ひょうげん]の精度[せいど]】「ルームキーをお渡[わた]しいたします」を使[つか]いましょう。',
          },
          'hk6e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】鍵[かぎ]の引[ひ]き渡[わた]しは「お渡[わた]しいたします」を使[つか]います。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk6e2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「ご飯[はん]」は避[さ]け「ご朝食[ちょうしょく]は7時[じ]、チェックアウトは11時[じ]でございます」を使[つか]いましょう。',
          },
          'hk6e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「どうぞごゆっくりお休[やす]みくださいませ」を使[つか]いましょう。',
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
          'hk7-wrong-proc': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】レストランやスキーレンタル等[など]のお部屋[へや]付[つ]け残高[ざんだか]を確認[かくにん]しましょう。',
          },
          'hk7-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】鍵[かぎ]をお預[あず]かりし、追加料金[ついかりょうきん]を確認[かくにん]いたします。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk7b-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「ご利用[りよう]はございませんでしたでしょうか」を使[つか]いましょう。',
          },
          'hk7b-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】「私[わたくし]が」を付[つ]けないようにしましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk7c-math': {
            mistakeExplanationJa:
              '【合算計算[がっさんけいさん]ミス】12,000円[えん] ＋ 8,500円[えん] ＝ 20,500円[えん]です。',
          },
          'hk7c-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「20,500円[えん]でございます」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk7c2-time-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]・時制[じせい]】「切[き]っちゃって」「よろしかったですか」は不適切[ふてきせつ]です。',
          },
          'hk7c2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】決済[けっさい]を受[う]ける立場[たちば]として「承[うけたまわ]ります」を使[つか]いましょう。',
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
              '【接客用語[せっきゃくようご]ミス】「ご来店[らいてん]」は店舗向[てんぽむ]けです。ホテルでは「またのお越[こ]し」を使[つか]いましょう。',
          },
          'hk7e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】領収書[りょうしゅうしょ]を渡[わた]す際[さい]は「お渡[わた]しいたします」を使[つか]い、ご滞在[たいざい]の感想[かんそう]も伺[うかが]いましょう。',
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
          'hk8-wrong-proc': {
            mistakeExplanationJa:
              '【デポジットSOP違反[いはん]】実費利用分[じっぴりようぶん]のみ差[さ]し引[ひ]き、残額[ざんがく]はご返金[へんきん]します。',
          },
          'hk8-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「鍵[かぎ]をお預[あず]かりいたします」を使[つか]いましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk8b-baito': {
            mistakeExplanationJa:
              '【表現[ひょうげん]の精度[せいど]】「残額[ざんがく]をご返金[へんきん]いたします」を使[つか]いましょう。',
          },
          'hk8b-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】残額[ざんがく]はホテル側[がわ]からお客様[きゃくさま]へご返金[へんきん]するものです。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk8c-math': {
            mistakeExplanationJa:
              '【返金額計算[へんきんがくけいさん]ミス】40,000円[えん] − 15,000円[えん] ＝ 25,000円[えん]です。',
          },
          'hk8c-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「25,000円[えん]をご返金[へんきん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk8c2-wrong-proc': {
            mistakeExplanationJa:
              '【会計[かいけい]SOP違反[いはん]】返金処理時[へんきんしょりじ]は必[かなら]ずPMSから精算明細書[せいさんめいさいしょ]を発行[はっこう]します。',
          },
          'hk8c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]】「少々[しょうしょう]お待[ま]ちくださいませ」を使[つか]いましょう。',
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
              '【レジ言葉[ことば]】「お渡[わた]しいたします」を使[つか]い、ご滞在[たいざい]の感想[かんそう]も伺[うかが]いましょう。',
          },
          'hk8e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】返金[へんきん]を渡[わた]す場面[ばめん]で「頂戴[ちょうだい]いたしました」は逆[ぎゃく]になります。',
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
              '【口調[くちょう]】「ルームキーをお預[あず]かりいたします」を使[つか]いましょう。',
          },
          'hk9-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】チェックアウト時[じ]はスタッフが鍵[かぎ]を「お預[あず]かりいたします」。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk9o2-baito': {
            mistakeExplanationJa:
              '【確認漏[かくにんも]れSOP違反[いはん]】必[かなら]ずPMSで追加利用[ついかりよう]がないか確認[かくにん]しましょう。',
          },
          'hk9o2-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】「ご利用[りよう]はございませんでしたか」を使[つか]いましょう。',
          },
        },
      },
      'step-calc': {
        choices: {
          'hk9c-math': {
            mistakeExplanationJa:
              '【デポジットSOP違反[いはん]】追加利用[ついかりよう]が0円[えん]なら40,000円[えん]を全額[ぜんがく]ご返金[へんきん]します。',
          },
          'hk9c-time-baito': {
            mistakeExplanationJa:
              '【時制[じせい]ミス】「全額[ぜんがく]ご返金[へんきん]いたします」を使[つか]いましょう。',
          },
        },
      },
      'step-calc-2': {
        choices: {
          'hk9c2-wrong': {
            mistakeExplanationJa:
              '【領収書[りょうしゅうしょ]SOP違反[いはん]】すべての返金処理[へんきんしょり]では必[かなら]ず返金領収書[へんきんりょうしゅうしょ]を発行[はっこう]します。',
          },
          'hk9c2-baito': {
            mistakeExplanationJa:
              '【口調[くちょう]・対応[たいおう]】お待[ま]たせせず速[はや]やかに処理[しょり]を進[すす]めましょう。',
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
              '【接客用語[せっきゃくようご]ミス】「ご来店[らいてん]」は店舗向[てんぽむ]けです。「またのお越[こ]し」を使[つか]いましょう。',
          },
          'hk9e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]・敬語[けいご]ミス】「ご返金[へんきん]いたします」「お待[ま]ち申[もう]し上[あ]げております」を使[つか]いましょう。',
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
          'hk10-wrong-proc': {
            mistakeExplanationJa:
              '【おもてなしSOP違反[いはん]】チェックアウト当日[とうじつ]のお荷物預[にもつあず]かりは無料[むりょう]で承[うけたまわ]っております。',
          },
          'hk10-sonkeigo': {
            mistakeExplanationJa:
              '【敬語[けいご]の混同[こんどう]】スタッフの動作[どうさ]には「お預[あず]かりいたします」「ご案内[あんない]いたします」を使[つか]います。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk10o2-wrong': {
            mistakeExplanationJa:
              '【案内[あんない]・SOP違反[いはん]】正面玄関[しょうめんげんかん]右手[みぎて]から30分[ぷん]毎[ごと]、荷物預[にもつあず]かりには本人確認[ほんにんかくにん]とPMS登録[とうろく]が必要[ひつよう]です。',
          },
          'hk10o2-baito': {
            mistakeExplanationJa:
              '【案内不足[あんないぶそく]】「正面玄関[しょうめんげんかん]右手[みぎて]・30分[ぷん]毎[ごと]」と正確[せいかく]に案内[あんない]しましょう。',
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
              '【表現[ひょうげん]の精度[せいど]】「お渡[わた]しいたします」を使[つか]いましょう。',
          },
          'hk10e-direction': {
            mistakeExplanationJa:
              '【方向[ほうこう]ミス】引換券[ひきかえけん]はお客様[きゃくさま]にお渡[わた]しするものです。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk10e2-baito': {
            mistakeExplanationJa:
              '【SOP違反[いはん]】必[かなら]ず引換券[ひきかえけん]のご提示[ていじ]をお願[ねが]いしましょう。',
          },
          'hk10e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】戻[もど]られるのはお客様[きゃくさま]ですので「お戻[もど]りの際[さい]は」を使[つか]います。',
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
          'hk11-wrong-proc': {
            mistakeExplanationJa:
              '【施設案内[しせつあんない]・SOP違反[いはん]】温泉[おんせん]はお部屋[へや]のタオルをご持参[じさん]いただき、鍵[かぎ]の不具合[ふぐあい]は直[なお]ちに対応[たいおう]します。',
          },
          'hk11-time-baito': {
            mistakeExplanationJa:
              '【謝罪不足[しゃざいぶそく]・時制[じせい]】鍵[かぎ]の不具合[ふぐあい]へのお詫[わ]びを添[そ]え、丁寧[ていねい]に案内[あんない]しましょう。',
          },
        },
      },
      'step-open-2': {
        choices: {
          'hk11o2-wrong': {
            mistakeExplanationJa:
              '【セキュリティ違反[いはん]】マスターキーの貸[か]し出[だ]しや本人確認省略[ほんにんかくにんしょうりゃく]は厳禁[げんきん]です。',
          },
          'hk11o2-baito': {
            mistakeExplanationJa:
              '【曖昧表現[あいまいひょうげん]】再発行手続[さいはっこうてつづ]きを行[おこな]う旨[むね]を明確[めいかく]に伝[つた]えましょう。',
          },
        },
      },
      'step-2': {
        pmsPromptHintJa:
          'PMS操作：「本人確認」で免許証を照合後、「客室管理」で401号室を選択し「キー再発行」を実行してください。',
      },
      'step-3': {
        choices: {
          'hk11e-wrong': {
            mistakeExplanationJa:
              '【キーSOP違反[いはん]】再発行[さいはっこう]を行[おこな]うと旧[きゅう]カードは自動的[じどうてき]に無効化[むこうか]されます。',
          },
          'hk11e-baito': {
            mistakeExplanationJa:
              '【確認漏[かくにんも]れ・口調[くちょう]】旧[きゅう]カード無効化[むこうか]の案内[あんない]と丁寧[ていねい]な表現[ひょうげん]を添[そ]えましょう。',
          },
        },
      },
      'step-close-2': {
        choices: {
          'hk11e2-baito': {
            mistakeExplanationJa:
              '【レジ言葉[ことば]】「営業[えいぎょう]しております」と丁寧[ていねい]にお伝[つた]えしましょう。',
          },
          'hk11e2-sonkeigo': {
            mistakeExplanationJa:
              '【主語[しゅご]ミス】お客様[きゃくさま]には「お寛[くつろ]ぎくださいませ」を使[つか]います。',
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
