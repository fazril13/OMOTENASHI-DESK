# Full Bahasa Indonesia (`id`) Default Mode & Trilingual Parity (`ID | EN | JA`)

This upgrade turns **ALPS HOTEL HAKUBA** into a true three-language front-desk training simulator with **Bahasa Indonesia (`id`)** as the automatic first-visit default alongside **English (`en`)** and **Japanese (`ja`)**. Players experience complete hotel check-in, PMS, phrasebook, audio, and AI bonus workflows entirely in natural Indonesian with zero mixed-language leakage, while preserving strict isolation and existing gameplay parity across all three modes.

## User Review & Critical Decisions

> [!IMPORTANT]
> All three product decisions below were confirmed during clarification and establish the baseline for implementation.

- **Confirmed Decision 1 — Navigation & Lobby Naming (`id`)**: Primary Indonesian navigation uses **Mulai** (`Shift X`), **Kamus Perhotelan**, and **Pengaturan**, keeping consistent pixel typography inside the lobby menu panel and compact HUD chips.
- **Confirmed Decision 2 — Indonesian Etiquette Framing**: In `'id'` mode, all 12 shifts and distractors use **pure Indonesian hotel etiquette** (formal hospitality phrasing vs. overly casual `baito`/street distractors and procedural/calculation SOP errors) rather than translated Japanese Keigo lessons.
- **Confirmed Decision 3 — Currency & Hybrid AI Bonus Scenarios**: Keep Hakuba resort Yen (`¥`) pricing (`Single ¥9,800` / `Double ¥14,800`) consistent across all three languages, and upgrade the hybrid Gemini bonus scenario pipeline to generate native Indonesian shifts directly (with structured Indonesian fallbacks and 2-line length validation).
- **Automatic Default & Persistence Rule**: First-time visitors without a saved preference start automatically in `'id'`. Once any language (`ID`, `EN`, or `JA`) is selected, the choice persists in browser storage across reloads and shifts without overriding user selections.

---

## 1. Overview & Core Concept

- **What It Does**: Elevates Bahasa Indonesia from an optional secondary translation hint (`ID Trans`) into a full first-class playable language alongside English and Japanese. Every guest encounter, `A/B/C` dialogue choice, mistake explanation, 99-entry accordion phrasebook item, Task Memo checklist, PMS workflow, post-shift report, and AI-generated bonus encounter runs natively in `'id'`.
- **Target Audience / Persona**: Indonesian hospitality trainees, front-desk staff, and casual players who want an immediate, zero-friction entry experience in their native language, with the option to switch at any time into English or Japanese hospitality training.
- **Key Value**: Removes language friction on arrival while preserving the complete Hakuba front-desk operational rigor (ID discrepancy flagging, duplicate booking removal, room preferences, cash change & deposit refunds, and 4–6 step micro-turn pacing).

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **First-Visit Lobby Arrival**: On initial load with no stored preference, the lobby opens in **Bahasa Indonesia** (`OMOTENASHI DESK`). The Front Office staff bubble greets the player (*"Selamat datang di Alps Hotel Hakuba!"*), the left navigation shows **Mulai** (`Shift 1`), **Kamus Perhotelan**, and **Pengaturan**, and the bottom selector highlights `ID` within the three-way `ID | EN | JA` switcher.
  2. **Settings & `ID Trans` Guardrail**: Inside **Pengaturan** and the **Pause** modal, selecting `ID` hides and disables both the `ID Trans` toggle and Japanese `Furigana` controls (`effectiveShowTranslation = false` whenever `language === 'id'`). Switching to `EN` or `JA` deterministically resets `showTranslation` to `false` (`OFF`), ensuring learners always opt in deliberately.
  3. **Active Shift Micro-Turns & Response Cards**: Each shift keeps the 4-row CSS Grid shell, narrow `Task Memo` vertical rail (`Catatan Tugas`), textured reception desk background, and compact `A/B/C` cards capped cleanly within ~2 lines (`<= 14–16` words in `'id'`) with explicit overflow protection. Choice contrast pits polished Indonesian service (*"Baik, mohon tunggu sebentar."*) against overly casual speech (*"Iya bentar ya."*) and hotel SOP/math mistakes.
  4. **4-Tab PMS & Kamus Perhotelan**: All 4 PMS tabs (`Reservations` / `Daftar Reservasi`, `Room Rack` / `Rak Kamar`, `ID Verification` / `Verifikasi ID`, `Cashier` / `Kasir`), validation errors, company receipt fields, and all 99 single-line accordion phrasebook rows render 100% in Bahasa Indonesia—using the same single-sentence merged detail format when expanded and single-row horizontally scrollable category chips (`Semua`, `Check-in & Out`, `Etika & Bahasa`, `Kamar & PMS`, `Masalah & Keluhan`).
  5. **Audio (`id-ID`) & Shift Report**: Speech buttons (*"Dengar"*) and auto-play sequences attempt `id-ID` Web Speech voices and fail silently without blocking turn advancement if the user's browser lacks an Indonesian voice pack. The end-of-shift report presents Indonesian diagnostics (*Etika Pelayanan*, *Akurasi PMS*, *Kepuasan Tamu*, *Kecepatan Layanan*) while preserving identical weights and `S/A/B/C/D` thresholds.

- **Visual Identity & Typography**:
  - *Aesthetic Direction*: Retains the warm mahogany, amber gold, and emerald PMS retro pixel hospitality theme (`#211712` panels, `#fef6e4` cream text, amber `#F59E0B` highlights).
  - *Indonesian Length & Overflow Guardrails*: Indonesian phrases run slightly longer than Japanese kana, so HUD badges (`Shift X`, `TAMU 0/2`, `REP`, `Jeda`), scenario state chips, and modal tab triggers use compact spacing, `whitespace-nowrap`, `tabular-nums`, and `truncate` / `min-w-0` containment. All `A/B/C` response cards enforce `line-clamp-2` (or bounded 2-line height + `<= 16`-word `'id'` copy budget) across portrait mobile, landscape mobile, and desktop so cards never expand unevenly or clip inside the dialogue box.
  - *Zero-Pill & Anti-Slop Discipline*: Preserves single-line metadata with `·` separators in expanded phrasebook rows, hidden native scrollbars inside bounded `max-h-[92dvh]` containers, and no decorative status indicators.

- **Interactive Feedback**: Switching between `ID`, `EN`, and `JA` immediately cancels active TTS speech and timers, resets open accordion rows, updates the persisted language key cleanly, resets `ID Trans` to `false` (`OFF`), and swaps localized copy without losing shift progression or unlocked levels.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Dedicated Playable Indonesian Scenario Bundle vs. Overloading `ID Trans` Fields**
  - *Chosen Approach*: Keep a dedicated pure-Indonesian playable scenario bundle (paralleling the English scenario bundle across all 28 templates and 12 daily shifts) separate from the Indonesian-coaching hint fields shown when `ID Trans` is toggled `ON` during `JA` or `EN` study.
  - *Why*: In `JA` mode, toggling `ID Trans` ON helps a learner understand *why* a Japanese expression like *"〜の方"* is a `Baito Keigo` error. In `'id'` mode, players play natively in Indonesian and must see zero Japanese grammar explanations or mixed `"〜ni narimasu"` fragments—only pure Indonesian etiquette and SOP coaching.
  - *Alternatives Considered*: Reusing existing `textId` / `mistakeExplanationId` fields directly. Passed over because current `...Id` strings contain Japanese grammar references intended as learner study notes rather than standalone Indonesian gameplay copy.

- **Decision 2 — Deterministic `ID Trans` State Source of Truth (`showTranslation` + `effectiveShowTranslation`)**
  - *Chosen Approach*: Keep `showTranslation` as in-memory React state initialized to `false` (never persisted as `ON` across reloads), derive `effectiveShowTranslation = language === 'id' ? false : showTranslation` for all downstream components, AND explicitly call `setShowTranslation(false)` inside the `handleChangeLanguage` transition handler whenever switching to `'id'`, `'en'`, or `'ja'`.
  - *Why*: Guarantees two invariants simultaneously—`ID Trans` can never activate or remain visible in `'id'` mode, and switching into `'en'` or `'ja'` always starts cleanly with `ID Trans: OFF`.

- **Decision 3 — Native Indonesian Hybrid AI Generation, Validation & Curated Fallback**
  - *Chosen Approach*: Extend the server-side Gemini shift endpoint, JSON schema, and scenario sanitizer to accept `'id'` alongside `'en'` and `'ja'`, instructing Gemini to emit concise 4–6 micro-turn Indonesian scenarios (`<= 16` words per `A/B/C` option) backed by deterministic validation and curated short-turn Indonesian fallbacks.
  - *Why*: Ensures bonus AI shifts unlocked at later stages match the exact tone, 2-line card fit, and zero-leakage standard of the 12 core shifts without forcing fallback into English or Japanese.
  - *Alternatives Considered*: Running `'en'` prompts and falling back to Indonesian translations. Passed over because translated phrasing frequently exceeds the 2-line budget and weakens Indonesian casual-register distractors.

- **Decision 4 — Storage Contract & Safe First-Visit Default (`'id'`)**
  - *Chosen Approach*: Standardize persistence on the existing `omotenashi_language` key inside `window.localStorage` (also safely migrating any legacy variant if present, while keeping `omotenashi_daily_progress` untouched). Wrap reads and writes in defensive `try/catch` guards for SSR (`typeof window === 'undefined'`), restricted private-browsing storage, missing keys, or invalid values—returning `'id'` safely in every fallback path while honoring saved `'id'`, `'en'`, or `'ja'` choices.
  - *Why*: Guarantees `'id'` on first load with zero runtime exceptions across hardened browser contexts, while preserving existing users' explicit selections.

---

## 4. Technical Architecture & Data Strategy

- **Architecture & Localization Flow**:

```
┌─────────────────────────────────┐  default 'id' (missing/SSR/corrupt)  ┌─────────────────────────────┐
│  localStorage                   │ ───────────────────────────────────► │ Root Language State         │
│  key: 'omotenashi_language'     │ ◄─── persist 'id' | 'en' | 'ja' ──── │ + setShowTranslation(false) │
└─────────────────────────────────┘                                      │   on every switch           │
                                                                         └──────────────┬──────────────┘
                                                                                        │
          ┌─────────────────────────────┬───────────────────────────────┼───────────────────────────────┐
          ▼                             ▼                               ▼                               ▼
┌───────────────────┐       ┌───────────────────────┐       ┌───────────────────────┐       ┌───────────────────────┐
│  Scenario Engine  │       │ Scrubber & Allowlist  │       │ 4-Tab PMS, Kamus (99),│       │ Hybrid AI Shift Route │
│ (12 Shifts / 28   │       │ (Protected Proper     │       │ Memo & id-ID TTS      │       │ (Timeout, JSON Schema,│
│  Templates + AI)  │       │  Nouns, Yen, PMS)     │       │ (Mockable Watchdog)   │       │  Purity & Fallback)   │
└───────────────────┘       └───────────────────────┘       └───────────────────────┘       └───────────────────────┘
```

- **Data Model, Scrubber Allowlist & Language Guardrails**:
  - Extend the global language union to `'id' | 'en' | 'ja'` and route every UI label through `'id' | 'en' | 'ja'` lookup maps so no binary `language === 'en'` branch accidentally falls back to Japanese when `'id'` is active.
  - Upgrade `pickLocalizedPrimary` and text sanitization with a **protected proper-noun & domain-token allowlist** before stripping or rejecting non-Indonesian tokens in `'id'` mode:
    - *Protected Tokens Preserved Intact*: Hotel & geographic brands (`Alps Hotel Hakuba`, `Hakuba`), canonical guest/staff proper nouns (`Tanaka`, `Emily Carter`, `Johan`, etc.), currency & numerical codes (`¥`, `JPY`), and domain identifiers (`ID`, `PMS`, `OTA`, `SOP`, `Single`, `Double`).
    - *Rejected / Replaced Leakage*: Any raw Japanese kana/kanji (`[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9faf]`), inline `[furigana]` markup, or leaked English-only boilerplate prose triggers replacement from localized Indonesian dictionaries or pure Indonesian fallback strings.
  - Maintain strict 1:1 `choice.id` parity (`c1-keigo`, `c1-baito`, `c1-sonkeigo-mix`, calculation/closing IDs), identical REP cadence (`+1` routine, `+2` key/closing, `+3` recovery), penalty ladder (`-8` to `-12`), and Rank S evaluation weights (`0.30 / 0.32 / 0.28 / 0.10`) across `'id'`, `'en'`, and `'ja'`.

- **Hybrid AI Bonus Endpoint Validation & Reliability**:
  - Guard the `/api/generate-shift` request lifecycle with an explicit bounded upstream timeout (`AbortController` / request timeout cap ~12–15s) on both server and client so slow AI responses never stall shift loading—gracefully returning fallback triggers when `optional: true`.
  - Validate `'id'` AI payloads structurally and linguistically before admitting steps: require all 3 choices per step with unique `choice.id`s and single `isCorrect: true`, enforce `<= 16` words per Indonesian `choice.textId` (matching `<= 16` EN / `<= 38` plain JA caps), and reject any `'id'` choice containing raw Japanese characters or leaked English template prose (`"May I"`, `"Here you go"`).
  - Whenever an AI-generated step fails schema, purity, or 2-line length validation, swap cleanly to a curated short-turn Indonesian fallback step covering the same `opening`, `calculation`, or `closing` SOP beat—never rendering oversized text or mixed-language lines.

- **Interactive Component & State Mapping**:
  - **Lobby Navigation & Settings**: Render a compact `ID | EN | JA` switcher in the lobby footer and a balanced 3-button selector in Settings; render localized lobby speech bubbles (*"Selamat datang di Alps Hotel Hakuba!"*), **Mulai** (`Shift X`), **Kamus Perhotelan**, and **Pengaturan**.
  - **4-Tab PMS (`Daftar Reservasi`, `Rak Kamar`, `Verifikasi ID`, `Kasir`) & Task Memo**: Keep the exact 4-tab PMS architecture, sticky action bars, compact mobile overflow layout, and narrow scrollable `Task Memo` rail (`Catatan Tugas`), localizing every tab title, badge, room status, ID discrepancy label, cash/refund calculator message, and company receipt prompt into crisp Bahasa Indonesia.
  - **Kamus Perhotelan (Phrasebook)**: Provide 100% Indonesian titles, single-row horizontally scrollable categories (`Semua`, `Check-in & Out`, `Etika & Bahasa`, `Kamar & PMS`, `Masalah & Keluhan`), source tags (`Skenario`, `PMS Hotel`, `AI Dinamis`), and merged single-sentence definitions+context across all 99 accordion entries, with `Dengar` playing `id-ID` speech.
  - **Audio / TTS Engine (`id-ID`)**: Route `'id'` utterances to `utterance.lang = 'id-ID'` selecting matching `id` browser voices when present, scaling fallback timers to ~95ms/char, and executing full `stopSpeech()` teardown (canceling utterances, start watchdog, and 300–500ms pause timer) on step transition, rapid `Listen` clicks, accordion toggles/filters, language switch, or modal close. If no `id-ID` voice exists, the short watchdog unblocks turn sequencing cleanly with zero uncaught errors.
  - **Deterministic Verification & Headless Audio Testing**: Expand automated unit & parity test suites to verify: (a) `loadSavedLanguage()` storage fallback matrix (empty, missing, corrupt, throwing storage -> `'id'`, persisted `'en'`/`'ja'`/`'id'` respected), (b) `effectiveShowTranslation === false` in `'id'` mode and reset-to-`false` on `'en'`/`'ja'` transitions, (c) zero raw Japanese/English leakage across all 28 `'id'` scenario templates, protected allowlist preservation (`¥`, `Alps Hotel Hakuba`, guest names), and all 99 `'id'` phrasebook entries, (d) `<= 16` word length compliance and `choice.id` parity across `'id' | 'en' | 'ja'`, and (e) injectable/mocked `window.speechSynthesis` tests asserting `'id-ID'` utterance dispatch, missing-voice non-blocking completion, and `stopSpeech()` timer cancellation without relying on flaky browser audio hardware.

