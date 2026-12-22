export interface RubySegment {
  text: string;
  ruby?: string;
}

/**
 * Parses Japanese strings formatted with bracketed furigana markup like:
 * "いらっしゃいませ。お名前[なまえ]をお伺[うかが]いできますか。"
 * Handles kanji/compound runs before `[reading]`, splitting out leading kana
 * so only the Kanji (or Kanji+mixed stem immediately before `[...]`) receives `<ruby>`.
 */
export function parseFurigana(input: string): RubySegment[] {
  if (!input) return [];

  const segments: RubySegment[] = [];
  // Match a base token (kanji / katakana / Latin / Japanese characters excluding brackets and punctuation)
  // followed by [reading]. Specifically match the trailing Kanji/々/ヶ sequence before [reading].
  const regex = /([\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF々ヶ]+)\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: input.slice(lastIndex, match.index) });
    }
    segments.push({
      text: match[1],
      ruby: match[2],
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ text: input.slice(lastIndex) });
  }

  return segments;
}

/**
 * Strips `[furigana]` annotations attached to kanji tokens and any `<rt>...</rt>` / `<ruby>` HTML tags
 * to produce clean Japanese text for TTS speech synthesis or plain display, while preserving
 * placeholder tokens like `{guest_name}`, currency, and bracketed UI labels.
 */
export function stripFurigana(input: string): string {
  if (!input) return '';
  return input
    .replace(/<rp>[\s\S]*?<\/rp>/gi, '')
    .replace(/<rt>[\s\S]*?<\/rt>/gi, '')
    .replace(/<\/?ruby>/gi, '')
    .replace(
      /([\u4E00-\u9FFF\u3400-\u4DBF\uF900-\uFAFF々ヶ]+)\[([^\]]+)\]/g,
      '$1'
    );
}
