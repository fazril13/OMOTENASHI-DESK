import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFurigana, stripFurigana } from './furigana';
import {
  ALL_SCENARIO_TEMPLATES,
  generateStructuredShiftWithMemory,
} from '../data/scenarios';
import { GuestScenario } from '../types/game';
import { buildKamusEntries } from '../data/dictionary';
import { ALL_GUEST_PROFILES } from '../data/guestPool';

function assertScenarioFuriganaClean(scn: GuestScenario) {
  const texts: string[] = [scn.titleJa];
  if (scn.guestNameRuby) texts.push(scn.guestNameRuby);
  if (scn.document.holderNameRuby) texts.push(scn.document.holderNameRuby);
  for (const step of scn.steps) {
    texts.push(step.guestLineJa);
    for (const choice of step.choices ?? []) {
      texts.push(choice.textJa);
      if (choice.guestReplyJa) texts.push(choice.guestReplyJa);
      if (choice.recommendedJa) texts.push(choice.recommendedJa);
      if (choice.mistakeExplanationJa) texts.push(choice.mistakeExplanationJa);
    }
  }
  for (const kp of scn.keyPhrases) {
    texts.push(kp.phraseJa);
  }

  for (const t of texts) {
    const segments = parseFurigana(t);
    for (const seg of segments) {
      assert.equal(
        seg.text.includes('[') || seg.text.includes(']'),
        false,
        `Unparsed bracket in ${scn.id}: "${t}"`
      );
    }
  }
}

test('parseFurigana parses kanji compounds with readings into ruby segments', () => {
  const result = parseFurigana('いらっしゃいませ。お名前[なまえ]をお伺[うかが]いできますか。');
  assert.deepEqual(result, [
    { text: 'いらっしゃいませ。お' },
    { text: '名前', ruby: 'なまえ' },
    { text: 'をお' },
    { text: '伺', ruby: 'うかが' },
    { text: 'いできますか。' },
  ]);
});

test('parseFurigana handles plain kana and English strings cleanly', () => {
  assert.deepEqual(parseFurigana('ありがとうございます'), [
    { text: 'ありがとうございます' },
  ]);
  assert.deepEqual(parseFurigana(''), []);
});

test('stripFurigana removes bracket readings for clean TTS input', () => {
  const clean = stripFurigana('確認[かくにん]いたしました。501号室[ごうしつ]でございます。');
  assert.equal(clean, '確認いたしました。501号室でございます。');
});

test('all 28 structured scenario templates parse cleanly without raw brackets', () => {
  assert.equal(ALL_SCENARIO_TEMPLATES.length, 28);
  for (const scn of ALL_SCENARIO_TEMPLATES) {
    assertScenarioFuriganaClean(scn);
  }
});

test('stripFurigana removes HTML <ruby>/<rt>/<rp> tags as well as [bracket] readings', () => {
  assert.equal(
    stripFurigana('<ruby>確認<rt>かくにん</rt></ruby>いたします。'),
    '確認いたします。'
  );
  assert.equal(
    stripFurigana('<ruby>領収書<rp>(</rp><rt>りょうしゅうしょ</rt><rp>)</rp></ruby>を<ruby>お渡<rt>わた</rt></ruby>しします。'),
    '領収書をお渡しします。'
  );
});

test('all built-in Kamus dictionary entries parse cleanly with ruby furigana and no raw brackets', () => {
  const entries = buildKamusEntries();
  assert.ok(entries.length >= 30, `Expected >= 30 dictionary entries, got ${entries.length}`);
  for (const entry of entries) {
    const segments = parseFurigana(entry.wordJa);
    for (const seg of segments) {
      assert.equal(
        seg.text.includes('[') || seg.text.includes(']'),
        false,
        `Unparsed bracket in Kamus entry ${entry.id}: "${entry.wordJa}"`
      );
    }
  }
});

test('5 consecutive generated shifts with randomized guests parse cleanly without raw brackets', () => {
  let usedGuestNames: string[] = [];
  let recentTemplateIds: string[] = [];

  for (let day = 1; day <= 5; day++) {
    const result = generateStructuredShiftWithMemory({
      shiftDay: day,
      usedGuestNames,
      recentTemplateIds,
    });
    usedGuestNames = result.nextUsedGuestNames;
    recentTemplateIds = result.nextRecentTemplateIds;
    for (const scn of result.scenarios) {
      assertScenarioFuriganaClean(scn);
    }
  }
});

test('all 34 guest profiles parse cleanly without raw furigana brackets', () => {
  assert.equal(ALL_GUEST_PROFILES.length, 34);
  for (const profile of ALL_GUEST_PROFILES) {
    for (const field of [profile.guestNameRuby, profile.surnameJa]) {
      const segments = parseFurigana(field);
      for (const seg of segments) {
        assert.equal(
          seg.text.includes('[') || seg.text.includes(']'),
          false,
          `Unparsed bracket in guest profile ${profile.id}: "${field}"`
        );
      }
    }
  }
});


