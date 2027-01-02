# Design Implications

**Source:** [SYNTHESIS.md](SYNTHESIS.md)  
**Evidence table:** [analysis/evidence_table.json](analysis/evidence_table.json)  
**Status:** Product requirements derived from the review. Phase 1 measurement core is implemented in the app as of 2026-10-31.

---

## 0. Implementation status

The first vertical slice implements:

- four core mechanics (N-back, Go/No-Go, Reasoning, Speed Tap) as deterministic state machines, plus ten experimental focus tests (Task Switch, Flanker, Spatial Span, Mental Rotation, Prospective Memory, Paired Associates, Change Detection, Visual Search, Digit Symbol and Digit Span);
- a one-click start that begins the first block immediately;
- a session runner with per-block scoring and no composite score;
- local practice history with per-mechanic last/best accuracy, JSON export and targeted clearing;
- a practice menu that selects a single test or the interleaved session and shows the full block history;
- a literature-based briefing before every test block, with the clock paused until the user begins;
- an optional bilingual research consent flow with a random participant code and versioned consent record;
- a local email hand-off that downloads the JSON export and prepares a mailto draft for the study team;
- a session adherence log that records starts, completions and early endings for dropout analysis;
- analysis-ready CSV exports for session blocks and adherence events, alongside the JSON record;
- a self-describing export manifest and a field-level data dictionary;
- an experimental Task Switch focus test for set-shifting and switch-cost measurement;
- an experimental Flanker focus test for interference control and interference-cost measurement;
- an experimental Spatial Span focus test for visuospatial working-memory span measurement;
- an experimental Mental Rotation focus test for spatial-reasoning practice;
- an experimental Prospective Memory focus test for delayed-intention practice;
- an experimental Paired Associates focus test for verbal episodic-memory practice;
- an experimental Change Detection focus test for visual working-memory practice;
- an experimental Visual Search focus test for conjunction-attention practice;
- an experimental Digit Symbol focus test for digit-to-symbol association practice;
- an experimental Digit Span focus test for verbal sequence recall;
- resumable sessions: a validated local snapshot survives reloads and Android WebView restarts;
- an optional when/where practice plan, user-selected session length and difficulty, and a non-punitive weekly summary;
- a bounded Motivation mode: cosmetic variable bonuses, streak multipliers, a real near-best cue, optional bonus-only risk and a target time;
- older-adult display controls (larger text, higher contrast, reduced motion), per-mechanic accuracy sparklines and a non-blocking daily break cue;
- safety onboarding, local-only storage and explicit non-claims;
- an evidence registry linking each mechanic to PMIDs and claim boundaries;
- an AI harness (`?ai=1`, `window.__NOESIS__`) and a seeded CLI simulator;
- a Capacitor 7 Android wrapper with a verified debug APK build.

Not implemented yet: movement sessions, audio relaxation, neurofeedback, visual entrainment, clinician dashboards, accounts, cloud sync, and any clinical claim.

Adverse-event capture (R18) landed 2026-11-02: a post-session symptom check-in with stop rules, a Settings review list and a prohibited-claim content lint (R5); see ADR-010.

---

## 1. Product principles

1. **Measure, don't assert.** The product's core asset is trustworthy repeated measurement, not a new game.
2. **Separate modalities.** Cognitive training, neurofeedback, audio-visual entrainment and movement have different evidence, safety and regulatory profiles.
3. **Claim only what survives blinding and active controls.** If an internal trial cannot beat an active control, the product must not claim an effect.
4. **Safety is a feature, not a disclaimer.** Photosensitivity, exercise, audio and data protection are engineering requirements.
5. **Near transfer is the default promise; far transfer is a research question.**
6. **No medical claim without a regulatory pathway.**

---

## 2. Modality decisions

| Modality | Decision | Evidence basis | Claim boundary |
|---|---|---|---|
| Cognitive training / games | **Build now** | Near transfer is reliable; domain-specific effects in older adults and clinical groups | "Practice and track this skill"; no IQ, academic or dementia claim |
| Movement + cognitive training | **Build as optional add-on** | Most consistent small effect in older adults (0.26); FINGER 0.022 Z/year; AEs 7% vs 1% | "Supports a healthy lifestyle"; no prevention claim |
| Audio relaxation / binaural beats | **Build as wellness module** | Anxiety/pain effects; cognition mixed and parameter-dependent | "May support relaxation"; no memory or intelligence claim |
| Neurofeedback | **Experimental only** | Blinded ADHD effect null; consumer devices no cognitive benefit | No ADHD, cognition or sleep claim; supervised research use only |
| Visual entrainment / photic stimulation | **Defer** | Weak cognitive evidence; photosensitive seizure risk | Not in MVP |
| Biometrics / sleep / stress | **Wellness only** | Indirect evidence; no validated training effect | No diagnosis or treatment claim |
| tDCS / TMS / other stimulation | **Do not build** | Combination evidence weak; not consumer-safe | Not a Noesis modality |

---

## 3. Requirements

### 3.1 Evidence and claims

| ID | Requirement | Rationale | Evidence |
|---|---|---|---|
| R1 | Every activity declares one primary cognitive domain and one near-transfer task. | Prevents a composite "brain score" from hiding domain-specific effects. | 27697851, 42959097, 40640327 |
| R2 | The product reports domain scores separately; no single composite score is the primary outcome. | Composite improvements can occur while domain tests do not. | 40640327 |
| R3 | A far-transfer claim is allowed only after a pre-registered, actively controlled, blinded trial. | Far transfer is absent or fragile in the best-controlled reviews. | 22612437, 27474138, 27697851, 31939109, 30652908, 32738262 |
| R4 | The evidence registry tags each activity with modality, domain, evidence level, allowed claim and safety flags. | Makes claim drift a build error, not a marketing decision. | Review-wide |
| R5 | Prohibited claims are blocked at content authoring: IQ, intelligence, academic gain, dementia prevention, ADHD treatment, "brain age" reversal. | These claims are not supported and create regulatory risk. | 27474138, 39661381, 41016407 |
| R6 | Every claim shown to a user links to its evidence record and date. | The evidence is provisional and dated. | Protocol §15 |

### 3.2 Measurement and trials

| ID | Requirement | Rationale | Evidence |
|---|---|---|---|
| R7 | Near transfer, far transfer, everyday function, adherence and safety are measured on separate schedules. | The transfer gradient is the central finding. | 22612437, 27697851, 32507890, 25793607 |
| R8 | Any internal efficacy trial includes an active control and measures expectancy. | Passive controls inflate effects; expectancy can mimic neurofeedback. | 23360949, 40246295 |
| R9 | Outcome assessment is blinded or fully automated. | Blinding changes the ADHD and psychological-treatment results. | 39661381, 27238063 |
| R10 | A 3-month follow-up is mandatory for any durability claim. | Most effects fade; ACTIVE is the exception; WM subdomain effects can persist beyond six months. | 42959097, 24417410, 32507890, 25793607 |
| R11 | Dose (sessions, minutes, weeks) is recorded and dose-response is modelled, not assumed. | Dose is not linear or universal. | 42711482, 41772608, 36853526 |
| R12 | Adaptive difficulty is opt-in, experimental and logged; it is never marketed as superior without an A/B test. | Adaptivity has a mechanistic rationale but not a consistent behavioural advantage. | 41772608, 42711482, 25298292; ADR-012 |
| R13 | Trial protocols and analysis plans are pre-registered internally before data collection. | Protects against post-hoc claim construction. | Protocol §18 |

### 3.3 Safety

| ID | Requirement | Rationale | Evidence |
|---|---|---|---|
| R14 | A photosensitivity screen is required before any flashing or high-contrast visual content. | Photosensitivity affects 0.3-3%; 15-25 Hz is most provocative. | 16146439, 16146438, 41283196 |
| R15 | Visual content enforces luminance, frequency, red-flash and stripe-density limits, with an emergency stop. | Designer guidance specifies concrete limits. | 16146438, 41283196 |
| R16 | Movement content requires a health screen, progression limits and fall-risk controls. | Exercise increased AEs from 1% to 7% in FINGER. | 25771249 |
| R17 | Audio output enforces volume limits and hearing-safety guidance. | Binaural-beat reviews report hearing-related adverse events inconsistently. | 41176178 |
| R18 | Adverse events are captured every session, with stop rules and a review queue. | Consumer neurofeedback and game studies often do not assess harms. | 40246295, 40264083 |
| R19 | Neurofeedback is available only with validated hardware, learning metrics and a sham-controlled research protocol. | Consumer-grade devices show no cognitive benefit and no target modulation. | 40246295, 40275307 |
| R20 | Neural and biometric data require explicit consent, purpose limitation, retention limits and deletion. | EEG/biometric data are sensitive. | Safety review §9.4 |
| R21 | A regulatory triage is completed before any clinical claim or clinical population is targeted. | Clinical claims may create a medical-device obligation. | Safety review §9.5 |

### 3.4 Engagement and delivery

| ID | Requirement | Rationale | Evidence |
|---|---|---|---|
| R22 | Adherence is a primary product metric, not a secondary analytics event. | Dropout and sustained use decide real-world dose. | 40779747 |
| R23 | Use explicit behaviour-change techniques: goal setting, action planning, self-monitoring, instruction. | BCT count moderated exergame effectiveness. | 40779747 |
| R24 | Game framing is treated as a delivery layer; it is not evidence of efficacy. | Gamification evidence is mixed. | 39605199, 40474799 |
| R25 | Session length and frequency defaults are explicit and adjustable; no "more is better" messaging. | Dose effects are non-linear. | 42711482, 39028199 |
| R26 | The product distinguishes "training" from "assessment" in the UI. | Practice effects can masquerade as improvement. | 42897476 |
| R27 | Motivation mode confines variable bonuses, streak multipliers, near-best cues, corrective off-by-one feedback and optional risk to cosmetic momentum; cognitive scores are never affected. | These mechanisms are real but can distort training data or exploit loss aversion. | Clark 2009 (PMID 19217383); Kahneman & Tversky 1979 |
| R28 | Session length and difficulty are user-selected; no hidden difficulty adaptation is marketed as superior. | Autonomy support is low-risk; adaptivity claims are not established. | SDT (Ryan 2006); 41772608 |
| R29 | The when/where practice plan is optional, local-only and editable. | Implementation intentions support follow-through; coercion does not. | Gollwitzer & Sheeran 2006 |
| R30 | The weekly summary is informational and never creates a loss-framed streak. | Loss-framed summaries can encourage overtraining and anxiety. | Kahneman & Tversky 1979; 33028074 |
| R31 | Motivation mode is disclosed, switchable, capped at 100 points per block, and uses no real money or purchasable currency. | Transparency and removal protect autonomy and reduce compulsive-use risk. | 33028074; 34982715 |
| R32 | Core progress is banked before any risk; only bonus momentum can be lost. | The engagement layer must never endanger the measurement record. | ADR-007; 33028074 |
| R33 | Display controls include larger text and higher contrast; interactive targets stay at least 44px. | Older adults and low-vision users need readable, reachable controls. | ADR-008; WCAG target-size guidance |
| R34 | Trends are per-mechanic and never aggregated into a composite score. | Domain-specific change is the defensible measurement unit. | 40640327; 27697851 |
| R35 | The daily break cue is informational and never locks the user out. | Engagement must not become coercion; overuse is a documented risk. | 33028074; ADR-008 |
| R36 | Heavy-use patterns (many sessions in a day, back-to-back sessions, long daily totals) trigger a caring check-in with a one-tap Motivation pause for today; nothing ever locks the user out. | The disorder base rate is highest among heavy users and impulsive users; detection plus a non-coercive response is the proportional safeguard. | 33028074; 36571943; 37256740; 41659171; ADR-011 |
| R37 | Engagement pull uses verified behaviour-change techniques only: goal-setting, self-monitoring, feedback on behaviour and real-achievement celebration (consistency calendar, milestones, personal-best highlights). No loss framing, no random rewards, no purchasable currency. | Gamification moves behaviour while active (g=0.42) but fades after; BCT count moderates effectiveness. Pull must be re-earned each session, never extracted through compulsion drivers. | 34982715; 40779747; ADR-013 |
| R38 | Trial arms are protocol-gated, consented and logged: enrollment requires an investigator-provided trial ID, an assigned arm and explicit consent; every session carries its arm in the export; randomisation stays with the protocol, never in the app. The default product is always the control experience. | An investigational-device RCT must trace exposures per participant while keeping the marketed-safe default untouched; safety monitoring runs in every arm. | ADR-014 |
| R39 | The engagement arm differs by incentive design, not just reminders: a higher-variance bonus schedule (60/25/15) for stronger reward-prediction errors, and an attendance-contingent finisher bonus framed as gain. Schedules are disclosed per arm. | Deposit contracts beat lotteries and persist after removal; unexpected rewards drive dopaminergic consolidation; loss frames backfired versus gain frames, so the stake is attendance and the framing is gain. | 36367428; 24618584; 25933128; ADR-015 |
| R40 | The app sets one explicit weekly practice-day goal (default 3, adjustable 1-7) and shows progress with a goal-gradient nudge one day short and a met-goal acknowledgment. The per-session when-where intention stays as the daily companion; unrewarded specific goals are the supported configuration; days, not sessions, are counted because spaced days beat crammed sessions. | Specific goals move behaviour strongly (g=1.11), unrewarded goals beat rewarded ones, daily-plus-weekly beats weekly-only, and implementation intentions need reinforcement. | 38560998; 26445201; 30427874; 16719566; ADR-016 |
| R41 | Every block is retrieval practice with feedback, and the app says so: each task pulls an answer out of memory and scores it immediately. Spacing is structural (daily goal, back-to-back check-in, consistency calendar), not advisory. | Testing beats restudy (g=0.50, stronger with effortful recall and feedback); spaced retrieval beats massed at every retention interval. | 25150680; 16719566; ADR-017 |
| R42 | A slipped day gets a warm, evidence-true response, never a penalty: missing one day does not reset habit formation, and the habit horizon is about two months. The calendar shows the accumulation; nothing subtracts from it. | Habit strength improves with intervention (SMD 0.69) but takes ~2 months to start; single misses do not materially affect formation; habit correlates with frequency at r=0.46 and moderates intention. | 39685110; 21626256; ADR-018 |
| R43 | Each mechanic offers focused single-task sessions, and home suggests the weakest recent link: spaced retrieval works best on what you almost know, and delayed retest beats immediate restudy. Focus is explicit choice, never a lock-in. | Testing with feedback and spacing drive retention; mixed formats and delayed retest strengthen the effect. | 25150680; 16719566; ADR-019 |
| R44 | The plan form offers an optional temptation-bundling pairing (train with an existing indulgence). Bundling lifted gym visits 51% enforced and ~10-14% self-set; the self-set version is all an app can honestly offer. | Temptation bundling pairs a want with a should; effects fade, and most of the value is front-loaded. | 25843979; ADR-020 |
| R45 | The plan form completes the HAPA planning bundle: action cues (when/where), temptation-bundling pairing, and a coping response for obstacles. Planning interventions work at SMD 0.35 and work better with reinforcement. | Multi-component and coping planning show small-to-medium effects with reinforcement during follow-up; self-set terms work best. | 35742582; ADR-021 |
| R47 | planning copy and claims use document-delivered effect sizes (~0.28 for MCII, not the interactive 0.47); interactive formation means user-typed, self-set plans, and the saved plan keeps goal and obstacle visible together. | Mental contrasting works at g=0.28 and MCII at g=0.34, but document delivery runs lower; contrasting the future with the obstacle is itself effective. | 34054628; 30879403; ADR-022 |
| R48 | A monthly word-recognition far check runs on its own schedule and store, never mixed into practice metrics. It states plainly that reviews usually find no far transfer, so either answer is useful data; sessions carry the trial arm. | Far transfer is absent or fragile in the best-controlled reviews; a separate schedule keeps the measurement honest. | 27697851; 27474138; ADR-024 |
| R49 | The portable export is the complete trial record: practice sessions, far checks and symptom reports in one JSON file, each tagged with the study arm where applicable. Nothing stays stranded on-device. | Portability and analysis require the full record in one place. | ADR-025 |
| R50 | Sessions offer a hide-the-clock option for anxious trainers, default off with the clock shown. Anxiety impairs performance and perceived pressure raises anxiety; untimed beats timed, most for the anxious. | Test anxiety is small-to-moderate and negatively related to performance; self-esteem protects. | 29156362; ADR-026 |
| R51 | Every completed session records its engagement exposure (bonus schedule, banked total, finisher, per-block tiers) and the export carries the adaptation log, so the schedule manipulation is verifiable per participant. | A trial arm difference that cannot be audited in the data does not exist for analysis. | ADR-027 |
| R52 | Default sessions interleave the four core mechanics; focus sessions are the deliberate blocked exception. The ten experimental focus tests (Task Switch, Flanker, Spatial Span, Mental Rotation, Prospective Memory, Paired Associates, Change Detection, Visual Search, Digit Symbol and Digit Span) are focus-only until the default lineup is revalidated. Interleaving beats blocking for inductive learning (g=0.42, strongest for complex similar material); word lists reverse it (blocking wins, g=-0.39), which the far checks blocked word-study respects. | Scheduling shapes inductive learning; material determines the direction. | 31556629; ADR-028; ADR-045; ADR-046; ADR-047; ADR-048; ADR-050; ADR-051; ADR-055 |
| R53 | In-app notices are the only engagement prompts: milestones, far-check due, weekly-goal nudges. No push channel is built or planned; unsolicited push would trade against autonomy, and adherence evidence names personalization, reminders and stable usable design as the drivers with technical difficulties the top barrier. See ADR-029. | Technology prompts beat no strategy (RR 1.27) with high heterogeneity; new-content prompts sent early work best. | 26747176; 35612886; ADR-029 |
| R46 | Settings offers a copyable one-line weekly summary (days, sessions, minutes, goal progress) for accountability reporting to a coach, clinician or investigator. Social support aids adherence; accounts do not exist, so the user pastes it themselves. | Self-monitoring plus social accountability support adherence; no new data leaves the device except by user action. | ADR-022 |
| R54 | A practice menu exposes every test and the complete local block history. Users can start one test, start or resume the interleaved session, or review past blocks. Explicit choice is autonomy support and is never marketed as a cognitive advantage. | SDT interventions have a small reliable behaviour effect mediated by autonomous motivation and perceived competence; focus sessions already provide the blocked exception. | 32437175; 31983293; ADR-040 |
| R55 | Before every test block, a brief explanation states the construct, the response rule, the supported claim, the explicit non-claims, a primary source and the safety note. The session clock does not run until the user begins. The briefing changes no score and is not itself efficacy evidence. | Test anxiety is negatively related to performance and perceived pressure raises it; predictable low-stakes framing plus claim transparency reduces avoidable ambiguity without adding a cognitive claim. | 29156362; ADR-040 |
| R56 | History reports each block separately with its mechanic, level, accuracy and summary. It never creates a composite score and never compares blocks across levels. | The review's measurement unit is the domain-specific block; composite scores can hide domain-specific nulls. | 40640327; 27697851; ADR-040 |
| R57 | Research data sharing is opt-in, consent-gated and pseudonymous. The export carries a random participant code and a versioned consent record, but no name, email address or account identifier. The study contact email is never written into the data file. | eConsent improves comprehension and auditability; data banking needs participant control and data minimisation. | 37656499; 36810093; 42443473; ADR-041 |
| R58 | Informed consent is a separate, bilingual (English/Turkish), versioned document covering purpose, data, hand-off, voluntariness, risks, benefits, confidentiality, retention, withdrawal and contact. Consent is blocked when the study contact is missing; withdrawal is available in Settings and stops future emails. | eConsent is better or not worse than paper for comprehension, acceptability and usability; a contact and a withdrawal path are part of an informed process. | 37656499; 36810093; ADR-041 |
| R59 | The email hand-off is user-triggered and local: the app downloads the JSON file and prepares a recipient/subject/body draft with attachment instructions. It never sends automatically, never stores an SMTP credential, and never uploads data to a Noesis server. | A server-backed upload would add a new controller and security surface; local-first portability is already required. | R49; 37656499; ADR-041 |
| R60 | Every session start is logged with its seed, block count, study arm and timestamp. Completion and early ending update the same event with the ending timestamp and the number of blocks completed. The log is shown in Settings and included in JSON exports; it contains no name, email address or account identifier, and Delete local data clears it. | Adherence is a primary outcome; a completed-session-only history cannot estimate dropout, and high dropout is documented in computerized training. | 40779747; 35612886; 30881315; ADR-042 |
| R61 | Settings offers local CSV exports for session blocks and adherence events. The sessions CSV has one row per block with stable headers and preserves the full metric and motivation objects as JSON strings; the adherence CSV has one row per event. Both are generated from the same local stores as the JSON export, use no server, and contain no name, email address or account identifier. | FAIR data stewardship calls for interoperable, reusable formats and machine-readable metadata; a nested JSON alone shifts flattening work and transcription risk to the study team. | 26978244; 41813053; R49; ADR-043 |
| R62 | Every JSON export carries a manifest with the app version, export schema version, evidence-review version, data-dictionary version, export timestamp, consent version and record counts. The data dictionary documents every JSON field and both CSV layouts; a field change updates the dictionary and its version in the same commit. | Reuse and reproducibility depend on provenance and documented field meanings; metadata must travel with the data. | 26978244; ADR-044 |
| R63 | Task Switch is an experimental focus test: a static coloured shape is answered under an alternating colour or shape rule, and the block reports accuracy, switch/repeat accuracy and switch cost. It is not in the default four-block lineup, makes no general-intelligence or everyday-function claim, and uses no flashing. | Executive-function training meta-analyses show small near- and far-transfer effects; single-component EF training was most effective in one analysis, while multicomponent training also transferred; the app adds one task without claiming superiority over multicomponent training or changing the validated core lineup. | 30998045; 32011155; ADR-045 |
| R64 | Flanker is an experimental focus test: a static five-arrow row asks for the centre arrow's direction under congruent or incongruent flankers, and the block reports accuracy, congruent/incongruent reaction time and interference cost. It is not in the default lineup, makes no general-intelligence or everyday-function claim, and uses no flashing. | No Flanker-specific training meta-analysis was eligible in this review; the standard interference-control paradigm is covered by the broader EF training evidence with small near transfer, so the app ships it as a claim-bounded experimental focus test. | 30998045; 32011155; ADR-046 |
| R65 | Spatial Span is an experimental focus test: a slow 3x3 grid sequence is reproduced by tapping, with an adaptive span and accuracy/mean-span/longest-span metrics. It is not in the default lineup, makes no general-intelligence, academic or everyday-function claim, and uses no flashing. | A 2025 meta-analysis found a small Corsi Block effect in healthy older adults (d=0.16); working-memory training reviews show short-term visuospatial near transfer but no convincing far transfer, so the app ships it as claim-bounded task practice. | 37822255; 22612437; 27474138; ADR-047 |
| R66 | Mental Rotation is an experimental focus test: two static block figures are compared as a rotation or a mirror image, with accuracy, same/mirror accuracy and reaction time. It is not in the default lineup, makes no mathematics, academic, general-intelligence or everyday-function claim, and uses no flashing. | A 2013 meta-analysis of 217 training studies found g=0.47 with stable transfer to untrained spatial tasks; a 2022 meta-analysis found a smaller mathematics effect that favoured concrete materials over computerized training, so only spatial-task practice is claimed. | 22663761; 35073120; 29276344; ADR-048 |
| R67 | Prospective Memory is an experimental focus test: an ongoing vowel/consonant classification runs while a Q cue requires a Remember response. It reports ongoing accuracy, cue hits/misses, false alarms and reaction time. It is not in the default lineup and makes no long-term, everyday-function or diagnostic claim. | A 2023 meta-analysis of 29 RCTs found a moderate immediate effect (g=0.54) but a non-significant long-term effect (g=0.20); methodological quality varied. | 35543836; ADR-050 |
| R68 | Paired Associates is an experimental focus test: a word pair is studied, then the partner is retrieved from four options, with accuracy and reaction-time metrics. It is not in the default lineup and makes no general-memory, academic, everyday-function or diagnostic claim. | A 2022 meta-analysis of 21 RCTs (n=4,149) found mnemonic training improved episodic memory immediately (g=0.408) and at follow-up (g=0.418), but the evidence is strategy-based, not this exact task. | 36301274; ADR-051 |
| R69 | Change Detection is an experimental focus test: a brief coloured array is held across a delay, then the changed square is selected, with accuracy, set-size and reaction-time metrics. It is not in the default lineup and makes no general-memory, academic, everyday-function or diagnostic claim. | No task-specific change-detection training meta-analysis was found; broader working-memory/executive-function training meta-analyses show short-term near transfer, so the claim is task practice only. | 30998045; 32011155; ADR-055 |
| R70 | Visual Search is an experimental focus test: a static conjunction grid (red-circle target among red squares and blue circles) with alternating small and large sets, reporting accuracy, reaction time and the within-session set-size cost. It is not in the default lineup and makes no general-attention, reading, academic or diagnostic claim. | Conjunction-search training improves the trained search and eye-movement efficiency, but no pooled healthy-adult transfer estimate exists; the two supporting clinical/neural sources are narrative-only. | 35838486; 36922549; 30859709; ADR-061 |
| R71 | The adherence card shows the local completion rate plus an evidence note: trial benefits appeared above study-level engagement/persistence of 60% or adherence of 80%, framed as context rather than a personal target or guarantee. | A 55-RCT meta-analysis (n=4,455) found g=0.286 cross-domain and significant effects only above those subgroup thresholds; they are observational moderators, not dose targets. | 38266127; ADR-062 |
| R72 | Every result card sits beside a linked caveat that everyday-function transfer is under-investigated in healthy adults and that trained-task/near-transfer gains do not establish a daily-life benefit. | Kelly 2014 (31 RCTs) found executive/memory gains but little everyday-function evidence; Chandler 2016 found only small ADL/mood effects in MCI, not a basis for a healthy-user claim. | 24607830; 27632385; ADR-063 |
| R73 | The Evidence screen lists three linked claim boundaries: no general-intelligence or academic gain, no ADHD symptom treatment, and no established everyday-function benefit in healthy adults. | Blinded-outcome CCT meta-analysis found no ADHD symptom effect (SMD 0.12) but working-memory gains (SMD 0.38-0.49); the working-memory and everyday-function reviews support the other two boundaries. | 22612437; 36977764; 24607830; ADR-064 |
| R74 | The Evidence screen's claim-boundary list states that combining exercise with cognitive training has not shown a reliable extra working-memory benefit over either component alone. | Wu 2023 (21 RCTs) found SMD 0.29 versus no intervention but 0.16 versus exercise and 0.08 versus cognitive training alone, both non-significant. | 37065695; ADR-066 |
| R75 | The clock option in Settings carries a linked note: game-training trials in older adults reported small near-domain gains and non-time-pressure formats among preferable design features, framed as group-level context, not a personal prescription. | Wang 2021 (15 RCTs, n=759) found g=0.23-0.40 near-domain effects and design-feature subgroups; those subgroups are observational, not a dose rule. | 32980574; ADR-065 |
| R76 | The Evidence screen's claim-boundary list states that baseline expectancy does not reliably predict training response, so the app does not personalise assignment by self-expectancy. | Motter 2024 (107-patient RCT) found no association between expectancy and 78-week cognition or everyday function and no expectancy-by-treatment interaction. | 38230719; ADR-067 |
| R78 | The Evidence screen's claim-boundary list states that no mood-disorder treatment claim follows from consumer brain training; the app logs symptoms for safety, not as a therapeutic outcome. | Woolf 2022 found moderate effects in diagnosed MDD with almost no everyday-transfer evidence, a clinical population unlike the app's users. | 33913064; ADR-068 |
| R79 | Digit Symbol is an experimental focus test: a static four-pair digit-shape legend, one target shape per trial and four digit buttons, reporting accuracy, response time and the within-block change. It is not in the default lineup and makes no general-speed, intelligence or everyday-function claim. | Broad training meta-analyses support small processing-speed near transfer; no task-specific digit-symbol training meta-analysis was found, so the record stays narrative-only. | 32011155; 32980574; 30998045; ADR-069 |
| R80 | The monthly far-check card links its no-transfer caveat to the underlying meta-analysis rather than stating it as unsupported assertion. | Melby-Lervåg & Hulme 2013 is in the corpus and reports reliable trained-task gains with no convincing generalization; a linked caveat keeps the app's central claim boundary verifiable. | 22612437; ADR-071 |
| R81 | The safety onboarding screen links its seizure and exercise questions to the corpus sources that justify them. | Epilepsy Foundation consensus and FINGER are in the corpus; linked citations make the safety posture auditable without adding medical advice. | 16146438; 25771249; ADR-072 |
| R82 | The research export panel links its documented, locally controlled file format to the FAIR principles, and consent stays explicit and revocable because data-sharing attitudes are not reliably measurable. | Wilkinson 2016 defines FAIR; Maxwell 2026 found weak measurement properties in 60 data-sharing surveys. | 26978244; 41813053; ADR-073 |
| R83 | The Evidence screen's near/far transfer explanation links the synthesis showing that effect sizes shrink with design quality and far transfer rarely occurs. | Sala & Gobet 2017 pooled chess, music and working-memory training meta-analyses and concluded that far transfer is rare. | 29276344; ADR-074 |
| R84 | When a confidence rating is shown, the result card links the metacognitive-training evidence and states that a one-item reflection prompt is not that intervention. | Sella 2023 found benefits from structured metacognitive training but often-limited study quality; the app's prompt is descriptive only. | 36218025; ADR-075 |
| R85 | Visual Search cites both the conjunction-search training study and the clinical symbol-search study, with the latter explicitly framed as context rather than a transfer claim for healthy users. | Zhang 2022 supports task-specific search gains; Vialatte 2023 is a 21-child single-group reading study with limited generalisability. | 35838486; 36922549; ADR-076 |
| R86 | The pre-test confidence note cites two independent JOL meta-analyses and keeps the prompt framed as reflection rather than a memory intervention. | Double 2018 found no overall reactivity (g=0.054) with material-dependent subgroups; Ingendahl 2025 found small immediate reactivity and publication bias. | 29161973; 40875340; ADR-077 |
| R87 | The Motivation safeguards cite the exergame motivation review alongside gaming-disorder sources, and rewards remain cosmetic because a game format alone does not establish outcomes. | Buyle 2022 found motivation components shape adherence but no cognitive or fall-risk benefit from the game format itself. | 35989930; ADR-078 |
| R88 | The Motivation safeguards also cite the game-factor meta-analysis, which reports small overall effects and feature-level rather than genre-level prediction. | Smith & Basak 2023 found g=0.25 across 63 studies and that gameplay features, not genre labels, predicted transfer; the app therefore promises task practice, not genre benefits. | 37531408; ADR-079 |
| R89 | Mental Rotation cites both spatial-training meta-analyses and keeps its no-academic-claim boundary, noting that computerized paradigms were weaker than concrete materials. | Hawes 2022 found spatial-thinking g=0.49 and math transfer g=0.28 with modality and transfer-distance moderators. | 22663761; 35073120; ADR-080 |
| R90 | The Motivation safeguards cite the action-game meta-analysis and keep action games excluded on flashing/fast-presentation safety grounds. | Bediou 2018 found g=0.55 for habitual players but only g=0.34 in interventions, with about 30 percent publication-bias inflation. | 29172564; ADR-081 |
| R91 | Go/No-Go cites the appetitive-behaviour meta-analysis and keeps its no-daily-impulse-control claim; Stop-Signal remains out of scope. | McGreen 2024 found g=-0.21 for food-related behaviour, not cognitive transfer. | 38309625; ADR-082 |
| R92 | Visual Search cites the neural training study explicitly as a mechanism finding, not evidence of user benefit. | Bueichekú 2019 found task-relevant resting-connectivity change after short training with no whole-network or everyday outcome. | 30859709; ADR-083 |
| R93 | Motivation mode uses cosmetic, capped rewards with gain framing and no real stakes; the safeguards cite the incentive-design RCT for the uptake and framing findings. | de Buisonjé 2022 found deposit contracts cut uptake and loss frames underperformed gain frames. | 36201384; ADR-084 |
| R94 | Motivation safeguards also cite the autonomy and reward-learning sources: rewards stay conspicuous and switchable, and never change scores, content or claims. | Faraoni 2023 links unperceived persuasion to loss of autonomy; Miendlarzewska 2016 shows reward can bias what is learned. | 37469930; 26657967; ADR-085 |
| R95 | The adherence card cites a second source showing that early endings are common in home-based training and that completers still report liking it. | Clausen 2019 found 38.5% and 57.1% dropout in two pilot arms; the app records early endings without judgement. | 30881315; ADR-086 |
| R96 | Visual Search cites the UFOV construct-purity meta-analysis to justify single-construct, block-level measurement rather than a composite score. | Woutersen 2017 found every domain correlated with every UFOV subtest and no subtest selectively sensitive to one construct. | 29270605; ADR-087 |
| R97 | The research export panel cites data-governance guidance beside FAIR: consent stays versioned and revocable so participation remains controllable. | O'Dea 2026 recommends harmonised standards and hybrid consent models that preserve participant control as analytics evolve. | 26978244; 42443473; ADR-088 |
| R98 | The pre-test confidence note cites three JOL sources, including monitoring-accuracy evidence, and keeps the prompt descriptive rather than diagnostic. | Hu 2025 found stronger learners were slightly poorer at monitoring their learning (N=2,406), so self-ratings cannot calibrate performance. | 40875340; 29161973; 40845062; ADR-089 |
| R99 | Visual Search cites both the positive UFOV training meta-analysis and the construct-purity critique, explaining the choice of transparent single-construct tasks over a proprietary composite. | Edwards 2018 found functional transfer and durability but no transfer to other neuropsychological outcomes; Woutersen 2017 found no subtest measures one construct. | 29175362; 29270605; ADR-090 |
| R100 | Motivation safeguards cite the I-PACE process model to justify avoiding variable stakes, loss cues and push notifications. | Brand 2016 identifies cue-reactivity and reduced executive control as maintenance mechanisms of excessive use. | 27590829; ADR-091 |
| R101 | The Evidence screen lists commercial brain training as a no-general-gain boundary, consistent with the app's task-practice-only framing. | Nguyen 2022 found near transfer across seven programs but no robust far transfer after publication-bias adjustment. | 34251578; ADR-092 |
| R102 | The Evidence screen states that Noesis makes no gait, balance or fall-prevention claim because it has no motor component. | Gao & Liu 2025 found such benefits only from cognitive-motor dual-task training, a modality the app does not deliver. | 40410069; ADR-093 |
| R103 | The modality boundary also notes that dual-task cognitive effects come from clinical, movement-based interventions, not a screen-based consumer tool. | Hao 2025 found executive-function gains only for motor-cognitive dual-task modes in MCI/dementia, with wide intervals. | 40304821; ADR-094 |
| R104 | The no-intelligence-gain boundary cites the placebo study, and the app uses neutral claim language throughout to avoid suggestive framing. | Foroughi 2016 found apparent IQ gains after one hour when recruitment was suggestive, with no gain in controls. | 22612437; 27325761; ADR-095 |
| R105 | The optional practice plan cites planning and temptation-bundling evidence; motivation safeguards cite the losses-disguised-as-wins study to justify real, not fabricated, near-best cues. | Masicampo 2011 found plans quiet unfulfilled goals; Milkman 2014 found bundling effects fade; Dixon 2010 found fake wins are as arousing as real ones. | 21688924; 25843979; 20712818; ADR-096 |
| R106 | The Evidence safeguards cite reward-prediction, jackpot goal-gradient and rare-reward mechanisms to justify keeping bonuses small, cosmetic and never randomized. | Schultz 2016 described prediction-error coding; Li 2016 found goal-gradient/rollout betting amplification; Larche 2021 found rare rewards raise arousal and urge. | 27069377; 26063627; 31760581; ADR-097 |
| R107 | The transfer-gradient copy cites task-switching, memory-strategy and spatial-training evidence to state that practice gains are task-specific rather than general. | Karbach 2009 found near transfer exceeding far; Gross 2012 found a modest g=0.31 trained-memory gain; Llana 2026 found trained spatial-task gains; Clark 2009 joins the near-miss safeguard. | 19840052; 22423647; 41570544; 19217383; ADR-098 |
| R108 | The clock note, adherence card and transfer-gradient copy cite residual-pool evidence on design moderators, behaviour-change techniques and neural mechanisms; all are framed as group-level context, not personal targets. | Lampit 2014 found no benefit from unsupervised home practice or >3 sessions/week; Peeters 2023 linked self-monitoring to adherence and non-specific reward to lower efficacy; Luis-Ruiz 2020 found inconsistent far transfer; Vartanian 2022 found reduced frontoparietal activation. | 25405755; 35157209; 32565174; 35432071; ADR-099 |
| R109 | Digit Span is an experimental verbal working-memory focus test: static digits, forward/backward recall, adaptive span, reporting accuracy and forward/backward span metrics; it makes no general-memory or transfer claim. | Working-memory reviews support trained-task and near-transfer gains with smaller far transfer; no task-specific digit-span training meta-analysis was found, so the rationale stays indirect and claim-bounded. | 25793607; 32507890; 30998045; 35432071; ADR-100 |
| R110 | The Evidence screen lists the active-control null as a claim boundary and the transfer copy cites intervention-duration context with an explicit no-dose-prescription caveat. | Lee 2026 found no significant digital-training advantage over active controls; Vafa 2025 found duration and education interacting with intervention type. | 42356174; 39822168; ADR-101 |
| R111 | The Results screen explains why blocks are reported separately instead of as one composite score. | Woutersen 2017 found no UFOV subtest measures a single construct; Sala & Gobet 2020 found near transfer grows with training-outcome similarity, so component-level comparison is more informative. | 29270605; 31939109; ADR-102 |
| R112 | Digit Span gets the same level-aware mean/longest-span trend card and Choose-a-test trend line as Spatial Span, with descriptive-only caveats. | Consistent within-level comparison avoids cross-level confusion; this is a presentation rule, not a new efficacy claim. | R107; R109; ADR-103 |
| R113 | The Home screen's weakest-link focus suggestion cites testing-effect and distributed-practice evidence, framed as group-level context rather than a personal dose target. | Rowland 2014 found testing beats restudy; Cepeda 2006 found spacing beats massing across retention intervals. | 25150680; 16719566; ADR-104 |
| R114 | The Evidence screen states no dementia-prevention claim and no diagnostic claim, distinguishing validated screening tools from this consumer focus-test app. | Gates 2011 found low-quality memory gains in MCI without a prevention outcome; Li 2025 reports screening accuracy for validated tools that Noesis does not have. | 21942932; 40299473; ADR-105 |
| R115 | A project-wide grounding test requires every PMID hardcoded in any UI source to resolve to the evidence table, so citations cannot drift silently. | All 75 in-app PMIDs currently resolve; the check covers screens, panels and components rather than only the Evidence screen. | ADR-106 |
| R116 | The review revision reported by the app and in research exports matches the revision declared in the research README. | The shipped constant had drifted to v1.8 while the corpus reached v2.37, mislabelling exported data; a guard test now compares them. | ADR-107 |
| R117 | Digit Span has committed browser proof scripts for gameplay and within-level trends, matching the dogfood proofs of the other games. | The proofs drive a real three-block session and seeded history, capture screenshots and assert no console errors. | R109; R112; ADR-108 |
| R118 | Digit Span and Digit Symbol accept their advertised keyboard keys (0-9 and 1-4 respectively) so keyboard users are not forced to use the pointer. | The global keydown handler previously covered only the older mechanics even though both views published controls. | ADR-109 |
| R119 | The research README's record and outcome counts are checked against the evidence table so prose cannot drift during an evidence wave. | The snapshot test pinned counts in code only; the canonical docs line is now parsed and compared as well. | ADR-110 |
| R120 | The Prospective Memory brief cites a 2022 review stating that process-based training evidence is preliminary, matching the app's cue-in-ongoing-task paradigm. | Tsang 2022 found strategy-based training promising but process-based and combined evidence too preliminary for conclusions. | 34275411; ADR-111 |
| R121 | The pre-test briefing lists every citation after the primary source so additional evidence is visible before a block starts. | Previously only `citations[0]` was rendered, so carefully added secondary sources were invisible in the UI. | R120; ADR-112 |
| R122 | The Evidence screen lists the serious-games caveat as a claim boundary: games supplement, not replace, established interventions. | Abd-Alrazaq 2023 found low-certainty learning gains in impaired older adults and explicitly recommended games as a supplement to care. | 37043277; ADR-113 |
| R123 | The Evidence screen distinguishes neural mechanism markers from general or everyday benefit with two imaging meta-analyses. | Zhang 2024 and Li 2026 report training-related activation changes accompanying trained-task gains, not transfer to daily life. | 39395643; 42092905; ADR-114 |
| R124 | The trial dossier and design traceability list all ten experimental focus tests, and a test guards the dossier's list. | The dossier still named only seven focus tests after Visual Search, Digit Symbol and Digit Span shipped. | ADR-115 |
| R125 | Paired Associates cites an older-adult episodic-memory review beside the mnemonic meta-analysis, with the heterogeneous evidence caveat. | Mendonça 2022 found reported benefits across varied protocols but stressed the need for more empirical studies. | 35967680; ADR-116 |
| R126 | The Evidence screen states that Noesis makes no child-development or academic claim, since the app is not age-gated and the training evidence is adult-based. | Sala & Gobet 2017 found near gains with minimal far transfer and no academic benefit in typically developing children, with effects shrinking in stronger designs. | 28165253; ADR-117 |
| R127 | Digit Span has a committed resume proof covering mid-session reload and completion, matching the other focus tests. | The proof verifies the persisted snapshot, Resume session label, restored seed/level/trial phase and three completed blocks without console errors. | R117; ADR-118 |
| R128 | Visual Search and Digit Symbol have committed gameplay proofs, giving all ten games the same dogfood coverage. | The proofs drive a real three-block session, capture screenshots and report block metrics with no console errors. | ADR-119 |
| R129 | Reasoning and Speed Tap also have committed gameplay proofs, completing played-session coverage for every mechanic. | The proofs use each mechanic's response action (option selection and Space-style response) and report block metrics without console errors. | ADR-120 |
| R130 | The transfer-gradient copy cites game-based training evidence showing domain-specific gains and sparse healthy-adult studies. | Ishibashi 2023 found processing-speed and working-memory gains but no executive-function improvement in game training. | 37257469; ADR-121 |
| R131 | Visual Search and Digit Symbol get within-level accuracy and response-time trend cards and briefing lines, completing per-level comparison for the focus tests. | Both games previously reported only a single block result; the cards reuse the existing dual-metric presentation with descriptive caveats. | ADR-122 |
| R132 | Jump chips on the Evidence and Settings screens meet the 44px touch-target minimum and their labels meet the 12px text-size floor. | The UI audit flagged 22 chips at 32px and two labels at 11.52px; the re-run reports zero such findings across all twelve views. | ADR-123 |
| R133 | The hero decoration stays inside its card on narrow screens and interactive controls (buttons, checkboxes, radios, selects, summaries) meet the 44px touch target. | The audit's three clipped cards and eleven overflow nodes fell to zero clipped and two intentional scrollable chip rows; all remaining small-target flags are inline prose links. | ADR-124 |
| R134 | The no-mood-treatment boundary cites a 2026 RCT meta-analysis showing a small, non-durable symptom effect in clinical samples. | Bai 2026 found post-training g=0.20 that was not maintained at follow-up, with uncertain clinical utility. | 41765936; ADR-125 |
| R135 | The no-single-score rationale cites an executive-function taxonomy reanalysis showing that construct labels change conclusions. | Webb 2018 found common classifications conflate executive function with fluid reasoning and retrieval fluency, and attention with perception. | 29721646; ADR-126 |
| R136 | The no-response-prediction boundary cites a systematic review finding inconsistent prognostic factors after training. | Roheger 2021 found age and baseline performance inconsistent across 23 studies and no validated profile for assigning users. | 33986652; ADR-127 |
| R137 | The no-dementia-prevention boundary cites a multidomain lifestyle review showing heterogeneous outcomes and no isolable cognitive-training contribution. | Castro 2023 found mixed results across 15 trials in at-risk older adults, where single components could not be separated. | 38151879; ADR-128 |
| R138 | The Prospective Memory brief states that training gains came mostly from lab tasks with low ecological validity, so no everyday-function benefit follows. | Jones 2021 found cognitive-training efficacy but high ecological validity in only 20% of those studies. | 33393806; ADR-129 |
| R139 | The no-everyday-function boundary cites a broad behavioral-intervention review showing weak transfer and sparse everyday-function evidence. | Sprague 2019 found trained-domain gains across 75 RCTs but weak non-trained transfer and only nine everyday-function studies. | 31002885; ADR-130 |
| R140 | The transfer-gradient copy cites a network meta-analysis showing that interventions benefit different executive-function subdomains. | Bai 2026 found computerized training's clearest effect on inhibition while other interventions led on other subdomains. | 41576774; ADR-131 |
| R141 | The serious-games boundary cites pooled leisure-game RCTs to show that game gains are domain-specific and sample-bound, not a general or care-replacement claim. | Lv 2025 found cognitive gains across 23 RCTs of leisure games versus traditional rehabilitation in older adults. | 39842256; ADR-132 |
| R142 | The no-general-gain boundary cites a second commercial-games meta-analysis showing selective domain improvements rather than a general cognitive benefit. | Bonnechère 2020 found gains in speed, working memory and executive function but none in attention or visuospatial ability. | 32943742; ADR-133 |
| R143 | The no-ADHD-treatment boundary cites a second RCT meta-analysis showing blinded symptom effects shrink and WM gains do not reach symptoms or academics. | Cortese 2015 found total symptom SMD 0.37 with proximal raters versus 0.20 with blinded raters. | 25721181; ADR-134 |
| R144 | The mechanism-vs-benefit note cites a neurofeedback review showing that neural-signal feedback rarely improves task performance. | Chiasson 2023 found only a minority of studies with meaningful effects on cognitive or affective lab tasks. | 37148977; ADR-135 |
| R145 | The child/academic boundary cites a second child meta-analysis showing near working-memory gains without transfer to academics or attention. | Bharadwaj 2022 found Cogmed improved verbal and visuospatial WM in school-age children but not far-transfer outcomes. | 34085876; ADR-136 |
| R146 | The no-everyday-function boundary cites a third review reporting objective cognitive gains with everyday-life generalization still unresolved. | Reijnders 2013 found gains across several cognitive domains but low CONSORT adherence and no resolution of daily-life transfer. | 22841936; ADR-137 |
| R147 | The Settings clock note cites a real-world intervention meta-analysis showing cognitive-only activities did not beat controls. | Vaportzis 2019 found more consistent gains from physical activity across 43 community RCTs. | 30707947; ADR-138 |
| R148 | The no-clinical-benefit boundary cites an umbrella review showing small cognitive effects with unclear clinical value. | Gavelin 2020 found small pooled effects across cognition-oriented treatments and over half of reviews critically low quality. | 32266520; ADR-139 |
| R149 | The Safety screen's photosensitivity evidence note cites an epilepsy VR review alongside the seizure consensus and FINGER trial. | Fasilis 2023 showed visual virtual environments are an active consideration in epilepsy cognitive rehabilitation. | 37486487; ADR-140 |
| R150 | The no-diagnostic boundary cites a review of self-administered computerized cognitive tools to reinforce that Noesis is not a validated screening instrument. | Tsoy 2021 found variable psychometric rigor and few tools evaluated in intended clinical settings. | 34101783; ADR-141 |
| R151 | The no-general-gain boundary cites a review showing isolated cognitive stimulation had no effect while multicomponent programs did. | Pérez-Blanco 2022 found single-component stimulation did not reduce subjective complaints, so the app's single-construct games make no general claim. | 35607814; ADR-142 |
| R152 | The no-motor-benefit boundary cites a second meta-analysis showing balance gains came from movement-based exergames. | Fang 2020 found dynamic/perceived balance benefits from 2-3 weekly 40-minute movement sessions, not screen-only tasks. | 31800322; ADR-143 |
| R153 | The no-motor boundary also cites an exergaming cognition meta-analysis to show gains paired movement with mental demand. | Stanmore 2017 found global-cognition gains across 17 RCTs of physically active games in healthy and clinical samples. | 28442405; ADR-144 |
| R154 | The no-clinical-benefit boundary cites a meta-analysis showing active-control and global-cognition effects were null in subjective cognitive decline. | Bhome 2018 found a small overall gain (g=0.13) that vanished against active controls (g=0.02) and on global measures (g=0.06). | 30030318; ADR-145 |
| R155 | The no-general-gain boundary surfaces the landmark Simons 2016 review already in the corpus, making the authoritative verdict visible in-app. | Simons 2016 found trained-task gains, less near transfer and little far or everyday transfer, with no cited study meeting all best practices. | 27697851; ADR-146 |
| R156 | The no-motor boundary also surfaces the in-corpus Li 2026 review showing pure cognitive training did not improve balance or single-task mobility. | Li 2026 found no single-task gait or balance gain from strictly nonphysical training, only a dual-task gait-speed effect. | 42525971; ADR-147 |
| R157 | The no-dementia-prevention boundary cites a 33-study meta-analysis showing cognitive training did not improve general cognition in dementia and stimulation gains were rarely clinically significant. | Huntley 2015 found MMSE gains for cognitive stimulation but no general-cognition benefit from training and only 2/9 ADAS-Cog studies reached the minimum clinically important difference. | 25838501; ADR-148 |
| R158 | The no-general-claim boundary cites a review showing most commercial brain-training programs lack clinical validation. | Shah 2017 found only 7 of 18 programs had clinical studies and just 2 had Level I evidence, with a caution about selective reporting. | 28092015; ADR-149 |
| R159 | The mechanism section cites a neurofeedback methodology review showing the research base itself lacks protocol guidance and process evaluation. | Ding 2026 found only 13% of 31 studies evaluated NF effectiveness methods, most lacked modulation guidance, and samples averaged 14-17. | 40371570; ADR-151 |
| R160 | The no-everyday-function boundary cites a clinical meta-analysis whose positive cognitive gains came without everyday-function indicators. | Thérond 2021 found global-cognition gains in depression (g=0.44) but the literature lacked indicators of everyday functioning. | 33631438; ADR-152 |
| R161 | The mechanism section cites a systematic review concluding neurofeedback lacks sufficient evidence as a therapy, reinforcing the no-neurofeedback-claim boundary. | Luctkar-Flude 2015 found only 2 of 17 studies high quality and insufficient evidence that neurofeedback is an effective therapy for fatigue or cognitive impairment. | 25716351; ADR-153 |
| R162 | The no-diagnostic-claim boundary cites a meta-analysis showing serious-game scores correlate only moderately with clinical screening tests. | Sabermahani 2025 found game-test correlations of 0.60-0.68 overall and below 0.6 for cognitive subtests. | 39269887; ADR-154 |
| R163 | The child-development boundary cites a meta-analysis showing weak specific effects in children and behavior gains that lacked active controls. | Karch 2013 found small attention (0.18) and executive-function (0.17) effects, with the largest behavior effect (0.58) from uncontrolled studies. | 24163706; ADR-155 |
| R164 | The combined-training boundary cites a 50-study meta-analysis showing no additive memory or global-cognition benefit from combining physical and cognitive training. | Rieker 2022 found combined training matched cognitive-only training on memory, attention, language, speed and global cognition, with only a small executive-function edge. | 35399365; ADR-156 |
| R165 | The mechanism section cites a double-blind placebo-controlled neurofeedback trial that found no neurocognitive gain, strengthening the no-neural-feedback-benefit boundary with a blinded source. | Vollebregt 2014 found no significant effect on attention, executive function, working memory or time processing versus placebo neurofeedback in 41 children with ADHD. | 24168522; ADR-157 |
| R166 | The baseline-profile boundary cites a systematic review showing too few prognostic studies to predict who benefits from training. | Liebermann-Jordanidis 2023 found only 6 of 12,916 studies addressed prognostic factors, with data too rare and heterogeneous for conclusions. | 37259962; ADR-159 |
| R167 | A new bounded statement says Noesis uses no binaural beats or entrainment, citing a meta-analysis whose cognitive effects were mixed and parameter-dependent. | Basu 2023 found a medium pooled effect (g=0.40) but conflicting theta/beta results and called for robust designs. | 35842538; ADR-160 |
| R168 | The no-diagnostic-claim boundary cites a diagnostic-accuracy review showing that even validated computerized memory tests have moderate, variable accuracy. | Chan 2018 found computerized verbal memory tests reached 0.89 sensitivity/0.82 specificity with wide intervals across 58 studies. | 29921507; ADR-162 |
| R169 | The Motivation-mode boundary cites a gamified-mHealth review showing near-term behavior gains without long-term follow-up, supporting cosmetic, non-score-changing rewards. | Chen 2025 found 8 trials (n=1454) raised physical activity short-term with no long-term follow-up and small samples. | 41171624; ADR-163 |
| R170 | The task-specific near-transfer section cites a strategy-based training review showing reliable trained-task gains with sparse far transfer. | Mowszowski 2016 found strategy training improved executive functions in 11/13 trials (g>0.3) but far transfer and everyday function were sparsely studied. | 27613718; ADR-164 |
| R171 | The no-mood-treatment boundary cites a review showing even targeted clinical memory training had small, highly variable effects. | Hitchcock 2017 found depression effects of d=0.32 ranging -0.18 to 1.91, with anxiety/stress evidence too sparse for conclusions. | 28086133; ADR-165 |
| R172 | The no-everyday-function boundary cites a meta-analysis showing daily-living gains were small and did not last. | Tulliani 2022 found only a small immediate ADL benefit (SMD 0.17) with insufficient evidence of any lasting effect in MCI/early dementia. | 35918712; ADR-166 |
| R173 | The mechanism section cites a sham-controlled review showing closed-loop brain-training effects had null-spanning confidence intervals and no synthesizable specificity. | Perez 2022 found only 4 double-blind sham-controlled trials (n=152), all with 95% CIs spanning the null and too heterogeneous to pool. | 35360168; ADR-167 |
| R174 | The no-motor-component boundary cites a meta-analysis showing endurance and trained-task gains required pairing cognitive with physical training. | Yu 2026 found brain endurance training improved endurance (SMD 0.87 under fatigue) and Stroop/PVT reaction times only in protocols with a physical component. | 42318508; ADR-168 |
| R175 | The active-control boundary cites a digital-sham review showing most comparative digital-therapeutic trials lacked a sham and used unvalidated, widely varying shams. | Bos 2023 found only 68 of 313 comparative studies (21.7%) used a sham; shams were rarely validated and sham engagement/impact reporting was infrequent. | 37874638; ADR-169 |
| R176 | The no-mood-treatment boundary cites a systematic review showing casual videogame mood evidence is early and unpooled. | Pine 2020 found 13 studies across 9 casual videogames (6 anxiety, 2 depression, 4 stress/low mood) reporting promising but unpooled effects. | 32053021; ADR-170 |
| R177 | The no-ADHD-treatment boundary cites a follow-up meta-analysis showing neurofeedback's apparent durability came from unblinded parent ratings and trailed active medication. | Van Doren 2019 found between-group parent-rated inattention gains versus non-active controls (SMD 0.57 at follow-up) but active treatments had larger effects and favored active controls at pre-post (-0.44). | 29445867; ADR-171 |
| R178 | The no-ADHD-treatment boundary cites a head-to-head meta-analysis showing methylphenidate outperformed neurofeedback on core ADHD symptoms and attention, though the difference vanished in sensitivity analyses. | Yan 2019 pooled 18 RCTs (n=1,535) and found methylphenidate superior on combined ADHD symptoms (SMD -0.578), inattention (-0.959) and inhibition (-0.469), with lower dropout for neurofeedback (OR 0.412). | 31221690; ADR-172 |
| R179 | The active-control and no-anxiety-treatment boundary cites a systematic review showing biofeedback for anxiety disorders beat wait-list but not active treatment or countertherapeutic physiological training, so specific effects could not be separated from nonspecific effects. | Tolin 2020 found broad biofeedback superior to wait-list in RCTs of DSM anxiety disorders, not superior to active or countertherapeutic controls, and most included trials rated weak on the EPHPP scale. | 32002934; ADR-173 |
| R180 | The mechanism section cites a healthy-adult EEG-neurofeedback review showing too few executive-function studies for meta-analysis and methodologically weak evidence. | Viviani & Vallesi 2021 ran a qualitative review only (retrieved studies too few to meta-analyse) and reported promising but methodologically weak evidence for executive-function effects. | 34117795; ADR-174 |
| R181 | The no-mood-treatment boundary cites a depression meta-analysis of bio- and neurofeedback showing self-reported symptom gains, significant only when accounting for RCT versus non-RCT design and with research quality still weak. | Fernández-Alvarez 2022 reported within-group g=0.717 and between-group g=1.050 in MDD, g=0.303 between groups in other conditions, and said the field has large room for improvement in research quality. | 34776024; ADR-175 |
| R182 | The no-dementia-prevention boundary cites an elderly neurofeedback memory meta-analysis showing short-term gains from small, mostly unblinded trials rather than dementia prevention. | Lin 2024 pooled 14 trials (n=284) and found working-memory g=0.665 and episodic-memory g=0.595 after >300 min training, but only 1 of 14 was a double-blind RCT and long-term effects were unknown. | 38541096; ADR-176 |
| R183 | The no-mood-treatment boundary cites an MDD neurofeedback systematic review showing most studies reported greater symptom improvement than controls but most missed the most stringent quality and reporting practices. | Trambaiolli 2021 reviewed 24 EEG/fMRI neurofeedback studies (N=480 experimental, 194 control) in MDD; most reported superiority over controls, but most articles did not comply with the most stringent study quality and reporting practices. | 33587957; ADR-177 |
| R184 | The no-child-outcome boundary cites a meta-analysis of digital game-based training in children with neurodevelopmental disorders showing near cognitive gains and limited retention evidence, not healthy child development. | Ren 2023 pooled 29 studies (1,535 children with NDDs) and found core cognitive gains deliverable remotely, with content and game features each contributing; retention needs more study. | 36603312; ADR-178 |
| R185 | The no-motor-component boundary cites an aging videogame systematic review showing physical-health gains came mostly from exergames that pair movement with play. | Xu 2020 reviewed 23 studies in adults 65+: 20 reported physical-health impact (balance, mobility, strength, fitness, gait), 14 reported mental-health effects, and exergame was the most popular type. | 32589482; ADR-179 |
| R186 | The no-ADHD-treatment boundary cites a child theta/beta neurofeedback meta-analysis showing it beat waitlist and physical activity but not stimulant medication, with authors urging caution. | Lee 2023 reviewed 19 studies (12 meta-analysed) of theta/beta neurofeedback in children with ADHD; between-group superiority appeared over waitlist and physical activities but not stimulant medication. | 35471754; ADR-180 |
| R187 | The mechanism-evidence block cites a tDCS-plus-working-memory-training meta-analysis showing only a small net transfer gain, strongest on non-trained working-memory tasks. | Pergher 2022 pooled 18 studies (265 transfer measures) comparing WMT+tDCS with WMT+sham: a small net effect, sustained at follow-up 1 week to 1 year, most pronounced on non-trained WM tasks, with no significant difference by transfer distance. | 36460294; ADR-181 |
| R188 | The no-mood-treatment boundary cites a youth digital mental-health review showing a moderate pooled effect (g=0.43) from only 10 experimental studies across apps, VR, serious games and telemedicine. | Chen 2024 synthesised 59 studies and meta-analysed 10; mobile apps were most used, followed by VR and serious games, with gaps in the most affected age group. | 38533221; ADR-182 |
| R189 | The no-ADHD-treatment boundary cites a meta-analysis showing neurofeedback did not improve tested executive functions in children with ADHD. | Louthrenoo 2022 pooled 10 RCTs in children aged 5-18 and found no neurofeedback effect on response inhibition, sustained attention or working memory; session count showed only a non-significant trend for inhibition (p=.06). | 34697957; ADR-183 |
| R190 | The no-mood-treatment boundary cites an older-adult meta-analysis showing digital mental-health interventions reduced depression and anxiety symptoms with high heterogeneity and immersive or physical modalities performing best. | Ibrahim 2026 pooled 19 RCTs (n=718, aged 50+): depression SMD -0.656 (CI -0.932 to -0.380), anxiety SMD -0.559 (CI -0.740 to -0.380), I² 69.6%-97%; VR and exergaming outperformed app-based approaches. | 41705303; ADR-184 |
| R191 | The no-motor-component boundary cites an exergame-versus-physical-training meta-analysis showing exergame intervention produced greater postural control and dynamic balance gains and reduced falls. | Chen 2021 pooled 20 studies (n=845 healthy older adults): sway path length SMD -0.66 (CI -0.91 to -0.41), sway speed -0.49, dynamic balance -0.19; 90-119 min/week over 8+ weeks reduced falls. | 34819097; ADR-185 |
| R192 | The no-ADHD-treatment boundary cites a systematic review showing computerized executive-function training in children with ADHD produced mixed, heterogeneous results with important risk of bias. | Robledo-Castro 2023 reviewed 20 articles: 7 reported effects on working memory and attention, 5 on inhibitory control, 4 on planning, while others reported none; high risk of bias and inconsistent evidence on general benefits. | 37477014; ADR-186 |
| R193 | The mechanism-evidence block cites an older-adult meta-analysis showing tDCS added to cognitive training improved working memory but requires a stimulator device. | Lv 2024 pooled 6 RCTs (n=323): tDCS plus CT improved working memory versus sham (SMD 0.35, 95% CI 0.11-0.59, I²=0%), strongest at 2 mA and >=10 sessions (SMD 0.72). | 39376507; ADR-187 |

---

## 4. Architecture implications

These are constraints on the future engine, not an implementation plan.

### 4.1 Evidence registry

A versioned registry that maps every activity to:

- modality (`cct`, `movement`, `audio`, `neurofeedback`);
- target domain;
- near-transfer task;
- evidence record IDs;
- evidence level (`supported`, `experimental`, `wellness_only`, `prohibited`);
- allowed claim text;
- safety flags and required screens;
- dose parameters;
- regulatory status.

The registry is the single source of truth for what the product may say. Content authoring fails closed: an activity without an allowed claim cannot ship.

### 4.2 Measurement service

- Separate batteries for near transfer, far transfer and everyday function.
- Alternate forms to reduce practice effects.
- Automated scoring and timestamped raw data.
- Baseline-adjusted analysis.
- Expectancy and blinding metadata.
- Pre-registration linkage.

### 4.3 Safety service

- Photosensitivity questionnaire and risk classification.
- Hard content limits enforced at render time, not by author discipline.
- Exercise screening and stop rules.
- Audio volume ceiling.
- Adverse-event capture with severity, causality and follow-up.
- Data consent and deletion workflow.

### 4.4 Personalization

- Adaptive difficulty is allowed as a hypothesis.
- The default progression must be explainable to the user.
- Adaptation logic must be logged so it can be audited.
- A fixed-difficulty arm must remain available for comparison.

### 4.5 Claim engine

- Every user-facing claim is generated from the registry, not typed ad hoc.
- Claims carry an evidence level and a date.
- Prohibited phrases are blocked in UI copy, store listings and marketing.
- A claim can be downgraded automatically when its evidence record is superseded.

---

## 5. MVP scope

### Phase 1 (weeks 0-12): measurement and cognitive core

- Evidence registry and claim engine.
- Near-transfer battery for working memory, attention and reasoning/speed.
- Four core modules: adaptive updating, sustained attention, reasoning strategy and simple reaction time.
- Safety layer: photosensitivity screen, AE capture, data consent.
- Adherence instrumentation.
- Internal pilot with an active control.

**Not in Phase 1:** neurofeedback, visual entrainment, clinical claims, dementia prevention, ADHD.

### Phase 2 (weeks 12-24): movement and relaxation

- Optional movement+cognition sessions with screening and progression limits.
- Audio relaxation module with parameter transparency and volume limits.
- Behaviour-change techniques for adherence.
- 3-month follow-up in the pilot.
- Far-transfer battery.

### Phase 3 (weeks 24-52): experimental and clinical

- Neurofeedback research module only with validated hardware, learning metrics and sham control.
- Clinical adjunct study in a supervised rehabilitation setting.
- Regulatory triage before any clinical claim.
- No direct-to-consumer medical claims.

### Never build without new evidence

- A composite "brain age" or "IQ gain" score.
- Dementia-prevention claims.
- ADHD-treatment claims.
- Consumer EEG cognitive-enhancement claims.
- Photic stimulation without a photosensitivity layer.

---

## 6. Pilot design

A defensible first study:

| Element | Choice |
|---|---|
| Population | Adults 50-75 with subjective cognitive concerns, not diagnosed MCI |
| Arms | Adaptive CCT, fixed-difficulty CCT, active control (novelty-matched computer activities) |
| Duration | 12 weeks, 3 sessions/week, 30 minutes |
| Primary outcome | Near-transfer composite in the trained domain |
| Secondary outcomes | Far-transfer composite, everyday function, adherence, adverse events |
| Follow-up | 3 months |
| Blinding | Automated cognitive outcomes; blinded assessor for functional outcomes |
| Analysis | Baseline-adjusted ANCOVA, intention-to-treat, pre-registered |
| Power | Pilot powered for feasibility and effect-size estimation, not confirmatory efficacy |
| Safety | Photosensitivity screen, AE capture, stop rules |

A pilot of 40 per arm is enough to estimate feasibility and variance; it is not enough to confirm a small far-transfer effect. A confirmatory trial should be powered for the smallest effect the product intends to claim.

---

## 7. Traceability

Every requirement above maps to at least one evidence record. The reverse mapping is maintained in the evidence table's `product_use` field. When a new review changes a record's conclusion:

1. update the evidence table;
2. rerun `python -m noesis review check`;
3. identify requirements whose evidence level changed;
4. update or withdraw the claim;
5. record the change in the project decisions log.

This is the mechanism that keeps the product honest as the literature evolves.
