# Search Log

**Search date:** 2026-10-31  
**Review:** Noesis evidence review v1.0  
**Raw records:** `docs/research/records/`  
**Screening table:** `docs/research/analysis/screening_reviews.csv`

All counts are point-in-time. A later run will differ.

---

## 1. PubMed scoping searches

| Query | Hits | Retrieved | Saved file |
|---|---:|---:|---|
| cct | 2,951 | 300 | `pubmed_cct.json` |
| neurofeedback | 639 | 300 | `pubmed_neurofeedback.json` |
| ave | 102 | 102 | `pubmed_ave.json` |
| multimodal | 256 | 255 | `pubmed_multimodal.json` |
| adhd | 217 | 217 | `pubmed_adhd.json` |
| older | 1,092 | 300 | `pubmed_older.json` |
| safety | 817 | 298 | `pubmed_safety.json` |
| engagement | 258 | 258 | `pubmed_engagement.json` |
| transfer | 62 | 62 | `pubmed_transfer.json` |
| clinical | 1,196 | 300 | `pubmed_clinical.json` |
| **Total** | **7,590** | **2,392** | `pubmed_summary.json` |

The 300-record cap was a first-pass limit. It was not used as the review denominator.

## 2. Complete PubMed review corpus

| Query | Hits | Retrieved | Saved file |
|---|---:|---:|---|
| Initial modality block AND (`systematic review[pt] OR meta-analysis[pt]`) | 997 | 997 | `pubmed_reviews_full.json` |
| Expanded modality block AND (`systematic review[pt] OR meta-analysis[pt]`) | 1,495 | 1,495 | `pubmed_reviews_expanded.json` |

The expanded set is the denominator for the umbrella review. The initial 997-review query omitted working-memory training, cognitive stimulation/rehabilitation, serious games and VR-cognitive terms; this was detected during screening and corrected (D10). The initial file is retained as an intermediate record.

## 3. OpenAlex

| Layer | Records | Note |
|---|---:|---|
| Citation chasing, 8 seed PMIDs | 112 | 7 seeds matched; 100-record cap per seed |
| Keyword searches, 4 terms | 400 | 387 unique titles |
| **Total OpenAlex** | **512** | 475 new titles after cross-source dedup |

Saved as `openalex_citations.json` and `supplemental.json`.

## 4. ClinicalTrials.gov

| Term | Records |
|---|---:|
| cognitive training | 100 |
| neurofeedback | 100 |
| binaural beats | 66 |
| exergame cognition | 100 |
| **Total** | **366** (363 unique) |

- 24 records had posted results.
- 177 completed; 59 recruiting; 57 unknown; 41 not yet recruiting; 13 active not recruiting; 9 withdrawn; 7 enrolling by invitation; 3 terminated.
- 350 interventional; 16 observational.

Saved in `supplemental.json`.

## 5. Landmark retrieval

| Item | Count |
|---|---:|
| Requested landmarks | 14 |
| First-pass accepted | 8 |
| Completed with targeted queries | 6 |
| Records returned | 15 (one duplicate of an included review) |
| Unique landmarks added | 14 |

Saved as `landmarks.json`.

## 6. Deduplication

| Step | Count |
|---|---:|
| PubMed scoping records retrieved | 2,392 |
| Unique PubMed titles | 1,885 |
| OpenAlex records | 512 |
| New OpenAlex titles | 475 |
| **Unique bibliographic records** | **2,360** |
| Trial-registry records | 363 |
| PubMed review corpus | 1,495 (subset) |

## 7. Screening

| Step | Count |
|---|---:|
| Unique bibliographic records | 2,360 |
| Review corpus (expanded PubMed SR/MA) | 1,495 |
| Rule-excluded reviews | 457 |
| — recovered by targeted retrieval and extracted | 11 |
| — not extracted | 446 |
| Rule-eligible reviews | 1,038 |
| — extracted | 65 |
| — not extracted | 973 |
| Extracted from the review corpus | 76 |
| Extracted records outside the review corpus (landmarks and older reviews) | 8 |
| **Extracted into the evidence table** | **84** |
| — primary synthesis | 62 |
| — context only | 22 |
| Trial-registry records logged | 363 |
| Trials with results | 24 |

Reasons for non-extraction of the 973 rule-eligible reviews and 446 rule-excluded reviews:

- overlap with an extracted review covering the same modality × population × outcome cell;
- co-intervention or exercise-only focus that does not isolate a Noesis modality;
- lower relevance to the review questions after title/abstract triage;
- no extractable effect estimate in the abstract;
- the rule screen excluded the record, and targeted retrieval did not recover it.

These records are retained in `analysis/screening_reviews.csv`; they were not full-text assessed. This is a documented deviation from a full systematic review (see [PROTOCOL.md](PROTOCOL.md) §18).

## 8. Evidence table composition

| Dimension | Count |
|---|---:|
| Records | 244 |
| Outcomes | 540 |
| Primary outcomes | 258 |
| Systematic reviews/meta-analyses | 141 |
| Network meta-analyses | 20 |
| Other systematic reviews | 61 |
| RCTs | 19 |
| Umbrella reviews | 3 |
| DOI verified | 233 |
| DOI is a preprint | 4 |
| DOI unverified (PMID only) | 7 |
| Publication years | 2002-2026 |

By modality:

| Modality | Records |
|---|---:|
| cct | 111 |
| multimodal | 21 |
| neurofeedback | 30 |
| ave | 7 |
| multi_intervention | 19 |
| safety | 8 |
| engagement | 48 |

## 9. Metadata verification

Crossref title matching was used to confirm identifiers. PubMed DOI fields were not trusted directly because several were inconsistent with the article metadata (for example, a 2026 gerontology review carrying a 2023 BMC Geriatrics DOI).

Final table status:

| Status | Records |
|---|---:|
| DOI verified | 233 |
| DOI matches a preprint version | 4 |
| DOI unverified (cited by PMID only) | 7 |
| **Total** | **244** |

The verification files are `records/metadata_verification*.json`. A verified DOI is not evidence of inclusion; it only confirms the record's identity.

Six gaming-disorder engagement records (PMIDs 33028074, 37256740, 36571943, 40115446, 41317410, 41659171) were added 2026-11-02 as a targeted update: PubMed E-utilities `esearch` by title/DOI, PMCID-to-PMID resolution via the ID converter, and MEDLINE record confirmation via `esummary`. All six are MEDLINE-indexed; DOIs confirmed against the esummary article IDs.

Four further records closed dangling DESIGN_IMPLICATIONS citations the same day: three photosensitivity safety records (PMIDs 16146438, 16146439, 41283196; Epilepsy Foundation consensus and reviews grounding R14/R15) and one gamification meta-analysis (PMID 34982715, Hedges g 0.42, grounding R31). Identifiers confirmed via `esummary`; the gamification k/n and effect sizes were read from the PubMed abstract record. Two mechanism reviews stayed narrative-only by design: Clark 2009 near-miss (PMID 19217383, a primary experiment outside the umbrella-review scope) and Kahneman & Tversky 1979 (a book).

Three incentive-design records joined the table the same day (PMIDs 36367428, 24618584, 25933128): identifiers confirmed via `esummary`, DOIs matched. Two further mechanism sources stayed narrative-only by the same rule: the reward-memory review (PMID 26657967, structured narrative review) and the deposit-contract app RCT (PMID 36201384, a primary trial whose loss-frame-backfire and low-uptake warnings shaped R39).

Three goal-setting records joined the table the same day (PMIDs 38560998, 26445201, 30427874): specific goals (g=1.11), multi-component goal setting (d=0.55, daily-plus-weekly best) and implementation intentions with reinforcement (SMD 0.25). The goal-gradient mechanism (Kivetz et al., primary studies) stays narrative-only by the same rule and shapes the one-session-short nudge in R40.

Two retrieval-practice records joined the table the same day (PMIDs 25150680, 16719566): testing beats restudy (g=0.50) and spaced beats massed at every retention interval. Two education-journal reviews stayed narrative-only (Adesope 2017; Latimier et al. 2020: no MEDLINE record) but converge on the same prescription with moderators that shaped R41: stronger effects when test lags study by more than a day, and mixed recall-recognition formats best.

Two habit records joined the table the same day (PMIDs 39685110, 21626256): habit strength improves with intervention (SMD 0.69, ~2 months to start) and correlates with frequency at r=0.46. Lally et al. 2009 (single misses do not reset formation) and the habit-tracking guidelines stay narrative-only by the same rule and shape R42.

One planning-interventions record joined the table the same day (PMID 35742582, 41 RCTs, SMD 0.35, stronger with reinforcement). The HAPA meta-analysis and the Cochrane-style action/coping planning review stay narrative by rule (models and effect-modifier syntheses rather than new trial evidence); the coping-planning effect sizes (d≈0.6 self-report) they report shape R45 directly.

Two mental-contrasting records joined the table the same day (PMIDs 34054628, 30879403): MCII improves goal attainment (g=0.34) and mental contrasting alone improves health behaviour (g=0.28); interactive formation (g=0.47) beats document delivery (g=0.28), which calibrates the app-facing claims in R47.

One test-anxiety record joined the table the same day (PMID 29156362, 238 studies): anxiety is negatively related to performance and perceived pressure raises it; untimed beats timed, most for anxious test-takers. It grounds R50 (hide the clock) and the low-stakes framing throughout.

A 2026-11-08 targeted UX update added two self-determination-theory meta-analyses as context records: Sheeran et al. 2020 (PMID 32437175; 56 articles, 65 tests, d+=0.23, corrected d+>=0.15; autonomous motivation and perceived competence mediated) and Ntoumanis et al. 2021 (PMID 31983293; 73 studies; small-to-medium changes in need support, autonomous motivation and health behaviour). Both DOIs were checked against Crossref and both stay `context` because they measure engagement design, not cognitive-training efficacy. They ground R54 (practice menu with explicit choice) and R55 (brief autonomy-supportive test explanations). The same update added the literature note [PRACTICE_MENU_AND_BRIEFING.md](PRACTICE_MENU_AND_BRIEFING.md).

A 2026-11-08 data-collection update added two e-consent systematic reviews as context records: Cohen et al. 2023 (PMID 37656499; 35 studies, 13,281 participants; eConsent was better or not worse than paper for comprehension, acceptability and usability, no study favoured paper, cycle time increased) and Mazzochi et al. 2023 (PMID 36810093; 12 studies, 8,864 participants; enrolment effects mixed, comprehension/recall may improve, high heterogeneity). Both DOIs were checked against Crossref. The 2026 perspective on digital-phenotyping data banking (PMID 42443473) and the data-sharing measurement review (PMID 41813053) stayed narrative-only in [DATA_COLLECTION_AND_CONSENT.md](DATA_COLLECTION_AND_CONSENT.md): the first is a Perspective and the second found low-certainty survey measurement. These sources ground R57-R59.

The FAIR Guiding Principles (PMID 26978244; DOI 10.1038/sdata.2016.18) stayed narrative-only in [DATA_EXPORT_AND_REUSE.md](DATA_EXPORT_AND_REUSE.md): it is a principles paper, not an eligible systematic review, RCT or umbrella review. It grounds R61 (analysis-ready CSV companions) and R62 (self-describing manifest and data dictionary).

A 2026-11-08 new-game search added two executive-function context records: Nguyen et al. 2019 (PMID 30998045; 64 studies, 3,594 older adults; small near- and far-transfer effects, maintained at follow-up) and Basak et al. 2020 (PMID 32011155; 215 training studies; overall g=0.28, near g=0.37, far g=0.22; single-component EF training was most effective on near/far transfer, while multicomponent training also transferred and improved everyday functioning). They ground the experimental Task Switch focus test. Action-game and commercial brain-training meta-analyses (PMIDs 29172564, 37531408, 34251578) stayed narrative-only in [NEW_MECHANIC_CANDIDATES.md](NEW_MECHANIC_CANDIDATES.md): action-game genres conflict with the no-flashing safety posture, and the commercial-program review is not specific to a single task paradigm.

A 2026-11-08 spatial-span search added one context record: Olegário et al. 2025 (PMID 37822255; 31 trials in the systematic review, 13 in the meta-analysis; cognitive training improved Corsi Block working memory in healthy older adults, d=0.16, p=.002, while Digit Span backward and N-back were not significant). The DOI and metadata were verified via PubMed esummary. It grounds the experimental Spatial Span focus test (R65, ADR-047). Two task-specific working-memory reviews stayed narrative-only in [NEW_MECHANIC_CANDIDATES.md](NEW_MECHANIC_CANDIDATES.md): Melby-Lervåg and Hulme 2013 (PMID 22612437) found short-term visuospatial near transfer with limited maintenance, and their 2016 meta-analysis (PMID 27474138) found no convincing far transfer against treated controls. The 2026 spatial-memory rehabilitation review (PMID 41570544) is narrative-only because it has eight heterogeneous studies and no meta-analysis.

A 2026-11-08 mental-rotation search added one context record: Uttal et al. 2013 (PMID 22663761; 217 training studies; average spatial-training effect g=0.47, stable over delays and transferred to untrained spatial tasks). The DOI and metadata were verified via PubMed esummary. It grounds the experimental Mental Rotation focus test (R66, ADR-048). Hawes et al. 2022 (PMID 35073120; 29 studies, N=3,765, k=89; spatial thinking g=0.49, mathematics g=0.28) stayed narrative-only in the candidate note because its mathematics effect favoured concrete materials over computerized training; Sala and Gobet 2017 (PMID 29276344) also stayed narrative-only as a general far-transfer caution.

A 2026-11-08 scope search evaluated the remaining UFOV/visual-search and stop-signal candidates; both stayed out of scope and narrative-only (ADR-049). Edwards et al. 2018 (PMID 29175362) reviewed 44 UFOV-training studies from 17 RCTs: speed/attention and everyday-function gains, durable across ten years, adaptive better than non-adaptive, but no transfer to other neuropsychological outcomes. Woutersen et al. 2017 (PMID 29270605) found the UFOV subtests are not construct-pure, and UFOV remains a proprietary protocol with brief adaptive presentation. McGreen et al. 2024 (PMID 38309625) meta-analysed 32 Go/No-Go and Stop-Signal studies for appetitive behaviour (g=-0.21), not cognitive-training transfer; Go/No-Go already covers inhibition. No evidence-table record was added, so the review remained at 120 records and 282 outcomes.

A 2026-11-08 prospective-memory search added one context record: Tse et al. 2023 (PMID 35543836; 48 studies in the systematic review, 29 RCTs in the meta-analysis; immediate prospective-memory training effect g=0.54, long-term g=0.20 and not significant). The DOI and metadata were verified via PubMed esummary. It grounds the experimental Prospective Memory focus test (R67, ADR-050). The review is now 121 records and 283 outcomes, revision v1.5.

A 2026-11-08 paired-associates search added one context record: Chen et al. 2022 (PMID 36301274; 21 RCTs, 4,149 healthy older adults; mnemonic training improved episodic memory immediately g=0.408 and at follow-up g=0.418). The DOI and metadata were verified via PubMed esummary. It grounds the experimental Paired Associates focus test (R68, ADR-051). Gross et al. 2012 (PMID 22423647; 35 studies, g=0.31) stayed narrative-only as broader memory-strategy evidence. The review is now 122 records and 284 outcomes, revision v1.6.

A 2026-11-08 dual-task scope search kept cognitive-motor dual-task training narrative-only (ADR-052). Gao and Liu 2025 (PMID 40410069) found gait, balance, executive-function and fall-risk gains in community older adults; Hao et al. 2025 (PMID 40304821) network meta-analysed 32 RCTs in MCI/dementia and found dual cognitive-task training best for global cognition. Both are clinical or motor-cognitive populations, so no dual-task mechanic was added. The same update added an optional mnemonic strategy hint to Paired Associates, based on the Chen 2022 strategy-training evidence; it does not change scoring.

A 2026-11-08 verbal-fluency and face-name search kept both candidates out of scope (ADR-053). No eligible verbal-fluency training meta-analysis was found, and open-ended generation cannot be scored deterministically. Kelly et al. 2014 (PMID 24607830; 31 RCTs, 1,806 cognitive-training participants) reported face-name recall (p=0.02) and paired associates (p=0.001) gains versus no intervention, but it is not an active-control face-name meta-analysis and a validated face stimulus set would need privacy and consent handling. The Paired Associates mnemonic hint was also surfaced in the pre-test briefing as an optional Strategy tip.

A 2026-11-08 metacognition search found no confidence-calibration training meta-analysis. Sella et al. 2023 (PMID 36218025; 25 studies, 1,768 older adults; metacognitive training memory d=0.52, strategic training d=0.44, limited methodological quality) stayed narrative-only. An optional Low/Medium/High confidence check was added to the pre-test briefing and echoed on the result card with an explicit "not scored, not diagnostic" note (ADR-054); it is a reflection prompt, not metacognitive training. The check is now persisted per block in the session snapshot and completed result, and Menu History summarizes confidence versus accuracy within each mechanic level. Sessions CSV gains a `confidence` column.

A 2026-11-08 visual working-memory search found no eligible change-detection training meta-analysis. The broader working-memory/executive-function training records (PMIDs 30998045, 32011155) already in the corpus stayed the quantitative basis. Change Detection was added as an experimental focus test with an explicit task-specific evidence exception (R69, ADR-055), using a static coloured grid and one brief change; no evidence-table record was added.

A 2026-11-08 judgments-of-learning search added one context record: Ingendahl et al. 2025 (PMID 40875340; *Psychological Bulletin*; 344 effect sizes from 175 experiments, N=15,079; immediate JOL reactivity g=0.22, 95% CI [0.17, 0.27]; related pairs g=0.44, unrelated pairs g=-0.09; publication bias indicated). The DOI and metadata were verified via PubMed esummary/efetch. It bounds the optional confidence check: the app now states in the briefing that item-level confidence judgments can subtly change memory and that confidence is often a weak predictor, and it labels the block-level prompt as a reflection rather than a validated memory intervention (ADR-056). Double et al. 2018 (PMID 29161973) and Hu et al. 2025 (PMID 40845062) stayed narrative-only. The review is now 123 records and 285 outcomes, revision v1.7.

A 2026-11-08 targeted n-back search added one task-specific context record: Soveri et al. 2017 (PMID 28116702; *Psychonomic Bulletin & Review*; 203 effect sizes from 33 published randomized controlled n-back training trials in healthy adults; medium transfer to untrained n-back tasks, but very small effects on other working-memory tasks, fluid intelligence and cognitive control; no moderation by age, dose, single versus dual training, or verbal versus visuospatial content). The DOI and metadata were verified via PubMed esummary/efetch. It becomes the first N-back citation and tightens the core mechanic's brief, claim and qualifier from "closely related working-memory tasks" to "untrained n-back tasks, with little transfer beyond the task". The 2026 asymmetry meta-analysis (PMID 42711482) remains a supporting citation. The review is now 124 records and 286 outcomes, revision v1.8.

A 2026-11-08 complex-span and sustained-attention scan found no eligible training meta-analysis for either candidate. Complex span is normally an outcome measure, and the app already has three working-memory tasks; sustained attention is already embedded in Go/No-Go and Speed Tap. Both candidates stayed out of scope (ADR-058). The same update added a domain filter to the Choose-a-test page so the eleven-test list can be narrowed by construct; it changes presentation only and supports the existing explicit-choice design (R54). No evidence-table record was added, so the review remains at 124 records and 286 outcomes, revision v1.8.

A 2026-11-08 Go/No-Go and processing-speed scan found no eligible task-specific cognitive-training meta-analysis. Go/No-Go training records concern appetitive behaviour change rather than cognitive transfer; the existing inhibitory-control network meta-analysis (PMID 40398202) remains the basis. Processing-speed evidence is covered by the broad cognitive-training meta-analysis (PMID 32011155), and Speed Tap is not UFOV. Both candidates stayed out of scope (ADR-059). The same update adds signal-detection sensitivity (d′) to Go/No-Go results and a response-bias note; no evidence-table record was added, so the review remains at 124 records and 286 outcomes, revision v1.8.

A 2026-11-22 targeted extraction took eight reviews from the 973 rule-eligible but not previously extracted PubMed records (deviation D7), chosen to fill the working-memory transfer and durability cells: Hou et al. 2020 (PMID 32507890; 22 RCTs in adults 63.8-80.1; long-term updating g=0.45 [0.253-0.648], shifting 0.447 [0.246-0.648], inhibition 0.387 [0.228-0.547], maintenance 0.486 [0.352-0.620]), Karbach & Verhaeghen 2014 (PMID 25298292; 49 articles/61 samples, adults over 60; significant near transfer and smaller but significant far transfer, no adaptivity or dose moderation), Sala & Gobet 2020 (PMID 31939109; 41 studies, k=393, N=2,375; small-to-medium near transfer, far transfer to intelligence and attainment null, active-control g=0.001, SE=0.055), Wang et al. 2023 (PMID 36958492; 19 trials, n=1,051; anxiety Hedges g=-0.392, p=.009), Ophey et al. 2020 (PMID 33173503; 16 studies, n=675; no validated responder profile, context role), Pappa et al. 2020 (PMID 32738262; large training effect, moderate near transfer, non-significant far transfer, frontoparietal decreases), Spencer-Smith & Klingberg 2015 (PMID 25793607; 12 Cogmed studies; daily inattention SMD=-0.47 [-0.65,-0.29], follow-up -0.33 [-0.57,-0.09], visuospatial WM 0.66 [0.43,0.89], verbal WM 0.40 [0.18,0.62]), and Kassai et al. 2019 (PMID 30652908; children; near g=0.44, k=43, far g=0.11, k=17, p=.11). Each PMID, title, journal, year and DOI was re-read from the PubMed MEDLINE record with NCBI E-utilities `efetch`; all eight DOIs were already Crossref-verified in the table vocabulary and remain `verified`. Only estimates printed in the abstract were entered; where the abstract gave no magnitude the outcome keeps a null value with a narrative note. The 2026-11-08 Soveri n-back record (PMID 28116702) was already extracted and was not re-added. Seven records are primary and the methodological predictor review is context. The review is now 132 records and 308 outcomes, revision v1.9; 965 eligible residual reviews remain unextracted, so D7 is partially closed rather than resolved.

A 2026-11-23 targeted visual-search update added one context record: Zhang et al. 2022 (PMID 35838486, *Journal of Vision*; DOI 10.1167/jov.22.8.7), read from the PubMed MEDLINE record with E-utilities `efetch`. Five controlled experiments trained healthy adults on a conjunction search; training improved search behaviour, reduced saccade count and total scan time, and increased the target-locked N2pc. No pooled effect size is printed in the abstract, so the two outcomes keep null values with narrative notes and the record is `context`, not a source for a product claim. Two further sources stayed narrative-only in [NEW_MECHANIC_CANDIDATES.md](NEW_MECHANIC_CANDIDATES.md): Vialatte et al. 2023 (PMID 36922549) found a reading-accuracy gain from a symbol-search serious game in 21 children with reading disorders, and Bueichekú et al. 2019 (PMID 30859709) found resting-state connectivity change after 30 minutes of search training in 42 adults. This record grounds the experimental Visual Search focus test; D7 is unchanged. The review is now 133 records and 310 outcomes, revision v2.0.

A 2026-11-23 adherence update added one primary record from the residual eligible pool: Li et al. 2024 (PMID 38266127, *Age and Ageing*; DOI 10.1093/ageing/afad247), read from the PubMed MEDLINE record with E-utilities `efetch`. Fifty-five RCTs with 4,455 participants (mean age 73.9) gave a cross-domain training effect of Hedges g=0.286 (95% CI 0.224-0.348); subgroup analyses found significant effects when engagement or persistence exceeded 60% or adherence exceeded 80%, with higher persistence needed for memory, visuospatial and reasoning outcomes than for executive function, attention and language. The thresholds are observational moderators, not dose targets, so the app's adherence card presents them as study-level context with an explicit not-a-target caveat (R71, ADR-062). Buyle et al. 2022 (PMID 35989930) stayed narrative-only: its motivation findings concern exergame fall-prevention programmes, not cognitive-training adherence. The review is now 134 records and 312 outcomes, revision v2.1.

A 2026-11-23 everyday-function update added two primary records from the residual eligible pool, both read via E-utilities `efetch`. Kelly et al. 2014 (PMID 24607830, *Ageing Research Reviews*; DOI 10.1016/j.arr.2014.02.004) pooled 31 RCTs (1,806 training plus 386 mental-stimulation participants) and found executive-function gains against active controls (working memory p=0.04, processing speed p<0.0001, composite p=0.001) and memory gains against no intervention, while reporting that everyday functioning is largely under-investigated; transfer and maintenance were most often reported with adaptive training, at least ten sessions and long-term follow-up. Chandler et al. 2016 (PMID 27632385, *Neuropsychology Review*; DOI 10.1007/s11065-016-9330-4) pooled 30 controlled studies in MCI and found small median effects on ADLs (d=0.23), mood (d=0.16) and metacognition (d=0.30), but not quality of life (d=0.10), with computerized studies benefiting mood most. No pooled everyday-function estimate exists for healthy adults, so the Results screen now cites Kelly 2014 next to an explicit under-investigation caveat (ADR-063). The review is now 136 records and 319 outcomes, revision v2.2.

A 2026-11-23 clinical-boundary update added one primary record from the residual eligible pool: Westwood et al. 2023 (PMID 36977764, *Molecular Psychiatry*; DOI 10.1038/s41380-023-02000-7), verified from the PubMed MEDLINE record. Thirty-six RCTs (17 working-memory training) found no probably-blinded effect on ADHD total or hyperactivity/impulsivity symptoms; inattention showed a small SMD 0.17 (0.02-0.31) that doubled in the delivery setting, while verbal and visuospatial working memory improved (SMD 0.38, 0.24-0.53 and SMD 0.49, 0.31-0.67) and reading/arithmetic did not. The abstract prints reversed confidence bounds for the null symptom outcomes, so only the magnitude was entered and the inconsistency flagged. This record anchors a linked "what the review does not support" list on the Evidence screen (R73, ADR-064). The review is now 137 records and 324 outcomes, revision v2.3.

A 2026-11-23 game-design update added one primary record from the residual eligible pool: Wang et al. 2021 (PMID 32980574, *Archives of Gerontology and Geriatrics*; DOI 10.1016/j.archger.2020.104260), verified via E-utilities `efetch`. Fifteen RCTs with 759 community-dwelling older adults found small gains in processing speed (g=0.23), selective attention (g=0.40) and short-term memory (g=0.35); subgroup analyses favoured non-time-pressure games, multiplayer, computer platform, provider support, and sessions at most three times a week for at most 60 minutes, and game design moderated processing speed (beta=0.211, p=0.008). These are group-level design observations, not a dose prescription, so the Settings clock note presents them as context (R75, ADR-065). The review is now 138 records and 328 outcomes, revision v2.4.

A 2026-11-23 multimodal update added one primary record from the residual eligible pool: Wu et al. 2023 (PMID 37065695, *PeerJ*; DOI 10.7717/peerj.15108), verified via E-utilities `efetch`. Twenty-one RCTs found combined exercise and cognitive training better than no intervention on working memory (SMD 0.29, 0.14-0.44), but not different from exercise alone (SMD 0.16, -0.04-0.35) or cognitive training alone (SMD 0.08, -0.13-0.30), so synergy remains unproven. This becomes a fourth linked claim boundary on the Evidence screen (ADR-066). The review is now 139 records and 331 outcomes, revision v2.5.

A 2026-11-23 expectancy update added one context record from a targeted PubMed title search: Motter et al. 2024 (PMID 38230719, *Journal of Prevention of Alzheimer's Disease*; DOI 10.14283/jpad.2023.62), verified via E-utilities `efetch`. In a two-site RCT of 107 patients with MCI, expectancy was higher for computerized training than crosswords but was not associated with 78-week change in global cognition, everyday function or hippocampal volume, and did not interact with treatment. Baseline expectancy is therefore not a validated responder predictor, which becomes a fifth linked claim boundary on the Evidence screen (ADR-067). The record comes from a targeted search, not the residual corpus, so D7 is unchanged. The review is now 140 records and 333 outcomes, revision v2.6.

A 2026-11-23 clinical-mood update added one context record: Woolf et al. 2022 (PMID 33913064, *Neuropsychology Review*; DOI 10.1007/s11065-021-09487-3), verified via E-utilities `efetch`. Nine controlled studies in adults with diagnosed major depressive disorder produced moderate pooled cognitive and affective effects, but very few examined transfer to everyday functioning. The result is clinical and population-specific, so it becomes a sixth linked claim boundary: no mood-disorder treatment claim for a consumer app (ADR-068). This record came from a targeted search, so D7 is unchanged. The review is now 141 records and 336 outcomes, revision v2.7.

A 2026-11-23 serious-games update added one context record from the residual eligible pool: Abd-Alrazaq et al. 2023 (PMID 37043277, *Journal of Medical Internet Research*; DOI 10.2196/43607), verified via E-utilities `efetch`. Eleven RCTs in older adults with cognitive impairment showed verbal and nonverbal learning gains versus no/sham controls (P=.04 and P=.03) and nonverbal gains versus conventional cognitive training (P<.001), but only 2-5 trials entered each pool, 6 of 8 pooled studies were small, and the authors concluded that serious games should supplement rather than replace established interventions. The record is context only and its caveat is recorded in NEW_MECHANIC_CANDIDATES.md (ADR-070). D7 residuals fall to 958; the review is now 142 records and 338 outcomes, revision v2.8.

A 2026-11-23 data-reuse update resolved the two narrative-only citations in DATA_EXPORT_AND_REUSE.md into context records, both verified via E-utilities `efetch`. Wilkinson et al. 2016 (PMID 26978244, *Scientific Data*; DOI 10.1038/sdata.2016.18) defines the FAIR principles for documented, machine-readable, reusable data. Maxwell et al. 2026 (PMID 41813053, *BMJ Open*; DOI 10.1136/bmjopen-2025-100314) reviewed 60 data-sharing KAP surveys and found weak development and reporting, so data-sharing willingness cannot be inferred reliably. The research export panel now links the FAIR paper (ADR-073). These came from a targeted search, so D7 is unchanged. The review is now 144 records and 340 outcomes, revision v2.9.

A 2026-11-23 far-transfer update resolved Sala & Gobet 2017 (PMID 29276344, *Current Directions in Psychological Science*; DOI 10.1177/0963721417712760) from narrative-only to a context record, verified via E-utilities `efetch`. Three meta-analyses of chess, music and working-memory training found small-to-moderate effects inversely related to design quality and concluded that far transfer rarely occurs. The Evidence screen's near/far gradient now cites it directly (ADR-074). The record came from a targeted search, so D7 is unchanged; the review is now 145 records and 341 outcomes, revision v2.10.

A 2026-11-23 metacognition update resolved Sella et al. 2023 (PMID 36218025, *Aging & Mental Health*; DOI 10.1080/13607863.2022.2122931) from narrative-only to a context record, verified via E-utilities `efetch`. Twenty-five studies (N=1,768) of metacognitive training reported memory d=0.52 (0.19-0.84), metacognitive-belief d=0.58 (0.23-0.93) and strategy-use d=0.98 (0.46-1.49), with often-limited methodological quality. The Results confidence prompt now links this source to clarify that a one-item reflection is not the structured intervention (ADR-075). D7 is unchanged; the review is now 146 records and 343 outcomes, revision v2.11.

A 2026-11-23 visual-search context update resolved Vialatte et al. 2023 (PMID 36922549, *Scientific Reports*; DOI 10.1038/s41598-023-31037-5) from narrative-only to a context record, verified via E-utilities `efetch`. Twenty-one children with reading disorders improved reading accuracy after a month of daily symbol-search game training, without a speed-accuracy trade-off, but the single small clinical sample and within-subject training introduction preclude a transfer claim for healthy users. It is now a second, explicitly cautious citation on the Visual Search mechanic (ADR-076). D7 is unchanged; the review is now 147 records and 344 outcomes, revision v2.12.

A 2026-11-23 JOL-reactivity update resolved Double et al. 2018 (PMID 29161973, *Memory*; DOI 10.1080/09658211.2017.1404111) from narrative-only to a context record, verified via E-utilities `efetch`. Eliciting judgements of learning had no significant overall effect on memory (g=0.054, -0.027 to 0.135), with moderate reactivity only for related pairs (g=0.323) and word lists (g=0.384). The pre-test confidence note now carries both this and the earlier JOL meta-analysis (ADR-077). D7 is unchanged; the review is now 148 records and 346 outcomes, revision v2.13.

A 2026-11-23 motivation update resolved Buyle et al. 2022 (PMID 35989930, *Frontiers in Neurology*; DOI 10.3389/fneur.2022.903673) from narrative-only to a context record, verified via E-utilities `efetch`. In exergame fall-prevention trials, COM-B motivation and capability components influenced outcomes, but a game format alone may not improve fall risk or cognitive performance. The Evidence screen's Motivation safeguards now cite it alongside the gaming-disorder sources (ADR-078). D7 is unchanged; the review is now 149 records and 347 outcomes, revision v2.14.

A 2026-11-23 game-factor update resolved Smith & Basak 2023 (PMID 37531408, *PLOS ONE*; DOI 10.1371/journal.pone.0285925) from narrative-only to a context record, verified via E-utilities `efetch`. Sixty-three video-game training studies (118 investigations, N=2,079) gave a small overall cognitive gain (g=0.25), with transfer to attention/perception and higher-order cognition; individual gameplay features, not genre labels, predicted outcomes. The Motivation safeguards now cite it beside the other game-design sources (ADR-079). D7 is unchanged; the review is now 150 records and 349 outcomes, revision v2.15.

A 2026-11-23 spatial-training update resolved Hawes et al. 2022 (PMID 35073120, *Developmental Psychology*; DOI 10.1037/dev0001281) from narrative-only to a context record, verified via E-utilities `efetch`. Twenty-nine controlled studies (N=3,765, k=89) found spatial-thinking gains g=0.49 and smaller mathematics transfer g=0.28, with concrete materials outperforming computerized training. The Mental Rotation brief now cites both this and Uttal 2013, keeping its no-academic-claim boundary (ADR-080). D7 is unchanged; the review is now 151 records and 351 outcomes, revision v2.16.

A 2026-11-23 action-game update resolved Bediou et al. 2018 (PMID 29172564, *Psychological Bulletin*; DOI 10.1037/bul0000130) from narrative-only to a context record, verified via E-utilities `efetch`. Habitual action-game players differed from controls by g=0.55, but long-term interventions against other commercial games gave g=0.34, and publication bias was estimated to inflate published effects by about 30 percent; the genre remains excluded from Noesis on flashing/fast-presentation safety grounds. The Motivation safeguards now cite it (ADR-081). D7 is unchanged; the review is now 152 records and 353 outcomes, revision v2.17.

A 2026-11-23 inhibition-paradigm update resolved McGreen et al. 2024 (PMID 38309625, *Appetite*; DOI 10.1016/j.appet.2024.107215) from narrative-only to a context record, verified via E-utilities `efetch`. Thirty-two studies of Go/No-Go and Stop-Signal training with food cues gave a small behaviour effect (g=-0.21, -0.31 to -0.11), not cognitive transfer. The Go/No-Go brief now cites it beside the inhibitory-control evidence, keeping the no-daily-impulse-control claim (ADR-082). D7 is unchanged; the review is now 153 records and 354 outcomes, revision v2.18.

A 2026-11-23 visual-search mechanism update resolved Bueichekú et al. 2019 (PMID 30859709, *Human Brain Mapping*; DOI 10.1002/hbm.24560) from narrative-only to a context record, verified via E-utilities `efetch`. Forty-two adults showed task-relevant resting-connectivity changes after 30 minutes of visual-search training, with no whole-network change and no everyday-function outcome. It is now a third Visual Search citation so the neural result cannot be read as a user benefit (ADR-083). D7 is unchanged; the review is now 154 records and 356 outcomes, revision v2.19.

A 2026-11-23 incentive-design update resolved de Buisonjé et al. 2022 (PMID 36201384, *Journal of Medical Internet Research*; DOI 10.2196/38339) from narrative-only to a context record, verified via E-utilities `efetch`. In a 126-person app RCT, financial incentives beat no incentive, but deposit contracts had lower uptake (62% vs 100%) and were not superior to rewards, and loss frames underperformed gain frames (10.50 vs 14.67 goal days, P=.007). The Motivation safeguards now cite it beside the other incentive sources (ADR-084). D7 is unchanged; the review is now 155 records and 358 outcomes, revision v2.20.

A 2026-11-23 engagement-context update resolved two narrative-only sources into context records, both verified via E-utilities `efetch`: Faraoni 2023 (PMID 37469930, *Frontiers in Artificial Intelligence*; DOI 10.3389/frai.2023.1216340) argues that unperceived computational persuasion undermines autonomy and mental self-determination, and Miendlarzewska 2016 (PMID 26657967, *Neuroscience & Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2015.11.015) reviews how reward value can prioritise and generalise across memory. Both are now Motivation-safeguards citations (ADR-085). D7 is unchanged; the review is now 157 records and 360 outcomes, revision v2.21.

A 2026-11-23 dropout-feasibility update resolved Clausen et al. 2019 (PMID 30881315, *Frontiers in Psychiatry*; DOI 10.3389/fpsyt.2019.00062) from narrative-only to a context record, verified via E-utilities `efetch`. In a pilot home-based training trial, dropout was 38.5% in the executive-function arm and 57.1% in the word-game arm, completers liked the programme, and trained-task gains did not generalise to standard tests. The adherence card now cites it beside the larger meta-analysis (ADR-086). D7 is unchanged; the review is now 158 records and 362 outcomes, revision v2.22.

A 2026-11-23 measure-validity update resolved Woutersen et al. 2017 (PMID 29270605, *Journal of Vision*; DOI 10.1167/17.14.11) from narrative-only to a context record, verified via E-utilities `efetch`. Across 116 correlations in 18 articles, every cognitive domain correlated with every UFOV subtest and no subtest was selectively sensitive to one construct. Visual Search now cites it beside the training studies to explain the single-construct, block-level measurement choice (ADR-087). D7 is unchanged; the review is now 159 records and 363 outcomes, revision v2.23.

A 2026-11-23 data-governance update resolved O'Dea et al. 2026 (PMID 42443473, *npj Digital Medicine*; DOI 10.1038/s44277-026-00066-z) from narrative-only to a context record, verified via E-utilities `efetch`. This Perspective calls for harmonised standards and hybrid broad-plus-dynamic consent so participants retain control as analytics evolve. The research export panel now cites it beside the FAIR principles (ADR-088). D7 is unchanged; the review is now 160 records and 364 outcomes, revision v2.24.

A 2026-11-23 monitoring-accuracy update resolved Hu et al. 2025 (PMID 40845062, *Psychological Science*; DOI 10.1177/09567976251358838) from narrative-only to a context record, verified via E-utilities `efetch`. A meta-analysis (N=2,406) plus two replications found that stronger learners were slightly poorer at monitoring their own learning. The pre-test confidence note now cites it as a third source for the reflection-not-diagnostic wording (ADR-089). D7 is unchanged; the review is now 161 records and 365 outcomes, revision v2.25.

A 2026-11-23 UFOV-training update resolved Edwards et al. 2018 (PMID 29175362, *Neuroscience & Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2017.11.004) from narrative-only to a context record, verified via E-utilities `efetch`. Across 44 studies from 17 RCTs, UFOV training improved speed and attention with functional transfer and decade-long durability, but no transfer to other neuropsychological outcomes; the protocol is proprietary and not construct-pure (PMID 29270605). Visual Search now cites both sides (ADR-090). D7 is unchanged; the review is now 162 records and 367 outcomes, revision v2.26.

A 2026-11-23 engagement-process update resolved Brand et al. 2016 (PMID 27590829, *Neuroscience & Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2016.08.033) from narrative-only to a context record, verified via E-utilities `efetch`. The I-PACE model proposes that cue-reactivity, coping styles and reduced executive control maintain excessive Internet use. The Motivation safeguards now cite it for the no-real-stakes and no-push-cue design (ADR-091). D7 is unchanged; the review is now 163 records and 368 outcomes, revision v2.27.

A 2026-11-23 commercial-program update resolved Nguyen et al. 2022 (PMID 34251578, *Neuropsychology Review*; DOI 10.1007/s11065-021-09515-2) from narrative-only to a context record, verified via E-utilities `efetch`. Forty-three studies (N=2,636) of seven commercial brain-training programs showed small near transfer but no robust far transfer; after publication-bias adjustment only processing speed remained significant. The Evidence screen now lists this as a claim boundary (ADR-092). D7 is unchanged; the review is now 164 records and 370 outcomes, revision v2.28.

A 2026-11-23 dual-task update resolved Gao & Liu 2025 (PMID 40410069, *Geriatric Nursing*; DOI 10.1016/j.gerinurse.2025.05.005) from narrative-only to a context record, verified via E-utilities `efetch`. Cognitive-motor dual-task training improved gait, balance and executive function in community older adults, but the modality requires physical movement that Noesis does not have. The Evidence screen now lists a no-motor-benefit boundary (ADR-093). D7 is unchanged; the review is now 165 records and 372 outcomes, revision v2.29.

A 2026-11-23 dual-task comparison update resolved Hao et al. 2025 (PMID 40304821, *Aging Clinical and Experimental Research*; DOI 10.1007/s40520-025-03016-5) from narrative-only to a context record, verified via E-utilities `efetch`. In 32 RCTs (N=2,370) of MCI/dementia patients, dual cognitive task training ranked highest for global cognition and motor-cognitive training was the only mode improving executive function, with wide intervals. The modality boundary now cites it beside the community-dwelling fall-prevention review (ADR-094). D7 is unchanged; the review is now 166 records and 374 outcomes, revision v2.30.

A 2026-11-23 placebo update resolved Foroughi et al. 2016 (PMID 27325761, *PNAS*; DOI 10.1073/pnas.1601243113) from narrative-only to a context record, verified via E-utilities `efetch`. Suggestive recruitment alone produced apparent fluid-intelligence gains after a single training hour, while nonsuggestive controls did not. The no-intelligence-gain boundary now cites it beside the working-memory meta-analysis (ADR-095). D7 is unchanged; the review is now 167 records and 375 outcomes, revision v2.31.

A 2026-11-23 planning-and-cues update resolved three narrative-only engagement sources into context records, all verified via E-utilities `efetch`: Masicampo & Baumeister 2011 (PMID 21688924, *JPSP*; DOI 10.1037/a0024192) found that specific plans quiet unfulfilled-goal intrusions; Milkman et al. 2014 (PMID 25843979, *Management Science*; DOI 10.1287/mnsc.2013.1784) found temptation bundling raised gym visits initially but faded; Dixon et al. 2010 (PMID 20712818, *Addiction*; DOI 10.1111/j.1360-0443.2010.03050.x) showed losses-disguised-as-wins are as arousing as real wins. The practice-plan card and no-fake-win safeguard now cite them (ADR-096). D7 is unchanged; the review is now 170 records and 378 outcomes, revision v2.32.

A 2026-11-23 reward-mechanism update resolved three narrative-only sources into context records, all verified via E-utilities `efetch`: Schultz 2016 (PMID 27069377, *Dialogues in Clinical Neuroscience*; DOI 10.31887/DCNS.2016.18.1/wschultz) described dopamine reward-prediction-error coding; Li et al. 2016 (PMID 26063627, *Journal of Gambling Studies*; DOI 10.1007/s10899-015-9557-7) found jackpot goal-gradient and rollover effects raised bets up to 20.3%; Larche et al. 2021 (PMID 31760581, *Journal of Gambling Studies*; DOI 10.1007/s10899-019-09913-5) found rare loot-box rewards raised arousal and urge. The Evidence safeguards now cite them as one grouped reward-mechanism line justifying small, cosmetic, never-randomized bonuses (ADR-097). D7 is unchanged; the review is now 173 records and 381 outcomes, revision v2.33.

A 2026-11-23 transfer-foundation update resolved four more narrative-only sources into context records, all verified via E-utilities `efetch`: Clark et al. 2009 (PMID 19217383, *Neuron*; DOI 10.1016/j.neuron.2008.12.031) found near-misses recruit win-related circuitry; Karbach & Kray 2009 (PMID 19840052, *Developmental Science*; DOI 10.1111/j.1467-7687.2009.00846.x) found task-switching near transfer across the lifespan with less robust far transfer; Gross et al. 2012 (PMID 22423647, *Aging & Mental Health*; DOI 10.1080/13607863.2012.667783) pooled 35 studies for a modest trained-memory gain (g=0.31, 95% CI 0.22-0.39); Llana et al. 2026 (PMID 41570544, *Acta Psychologica*; DOI 10.1016/j.actpsy.2026.106260) reviewed spatial-memory rehabilitation. The Evidence screen's transfer-gradient copy now cites the three training studies, and the near-miss finding joins the existing near-miss safeguard (ADR-098). Schultz 1998 (PMID 9658025) was also verified but stays narrative-only because the 2000-2026 review window excludes it; the 2016 review carries that mechanism in the corpus. D7 is unchanged; the review is now 177 records and 387 outcomes, revision v2.34.

A 2026-11-23 residual-extraction update took four directly relevant reviews from the logged eligible pool, each verified via E-utilities `efetch`: Lampit et al. 2014 (PMID 25405755, *PLoS Medicine*; DOI 10.1371/journal.pmed.1001756) pooled 52 RCTs (N=4,885) for a small overall effect (g=0.22) with no benefit from unsupervised home training or more than three sessions a week; Peeters et al. 2023 (PMID 35157209, *Neuropsychology Review*; DOI 10.1007/s11065-022-09537-4) found self-monitoring linked to higher adherence and person-delivered feedback or non-specific rewards linked to lower efficacy across 90 papers; Luis-Ruiz et al. 2020 (PMID 32565174, *Neuroscience & Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2020.06.019) found near working-memory transfer with inconsistent, non-durable far transfer in 16 RCTs; Vartanian et al. 2022 (PMID 35432071, *Frontiers in Psychology*; DOI 10.3389/fpsyg.2022.868001) found training associated with decreased frontoparietal BOLD responses. The Settings clock note, adherence card and transfer-gradient copy now cite them (ADR-099). D7 residuals fall to 954; the review is now 181 records and 396 outcomes, revision v2.35.

A 2026-11-23 active-control update took two more reviews from the logged eligible pool, each verified via E-utilities `efetch`: Lee et al. 2026 (PMID 42356174, *Medicina*; DOI 10.3390/medicina62061162) pooled 37 studies and found digital cognitive interventions better than all controls (SMD 0.44, 95% CI 0.18-0.69) but not significantly better than active controls (SMD 0.24, 95% CI -0.35-0.82); Vafa et al. 2025 (PMID 39822168, *Applied Psychology: Health and Well-Being*; DOI 10.1111/aphw.12651) found 65% of studies reporting improvement with education and duration interacting by intervention type, so no universal dose follows. The Evidence screen now lists the active-control null as a claim boundary and cites the duration review on the transfer-gradient copy (ADR-101). D7 residuals fall to 952; the review is now 183 records and 400 outcomes, revision v2.36.

A 2026-11-23 clinical-claim update took two more reviews from the logged eligible pool, each verified via E-utilities `efetch`: Gates et al. 2011 (PMID 21942932, *BMC Geriatrics*; DOI 10.1186/1471-2318-11-55) found moderate memory gains from training in MCI with only five RCTs and no prevention outcome; Li et al. 2025 (PMID 40299473, *Aging & Mental Health*; DOI 10.1080/13607863.2025.2495794) found pooled sensitivity 0.84 and specificity 0.86 for validated unsupervised computerized MCI/dementia screening tools, with usability rarely assessed. The Evidence screen now states that Noesis makes no dementia-prevention or diagnostic claim and is not a validated screening tool (ADR-105). D7 residuals fall to 950; the review is now 185 records and 404 outcomes, revision v2.37.

A 2026-11-23 prospective-memory update resolved Tsang et al. 2022 (PMID 34275411, *Clinical Gerontologist*; DOI 10.1080/07317115.2021.1950253) from the eligible pool, verified via E-utilities `efetch`. Across 11 studies, strategy-based training appeared to help healthy older adults while process-based and combined evidence remained preliminary. The Prospective Memory game now cites it beside the 2023 meta-analysis and its brief states that this cue-in-ongoing-task paradigm is the process-based type with preliminary evidence (ADR-111). D7 residuals fall to 949; the review is now 186 records and 406 outcomes, revision v2.38.

A 2026-11-23 neuroimaging-mechanism update added two eligible reviews, verified via E-utilities `efetch`: Zhang et al. 2024 (PMID 39395643, *NeuroImage*; DOI 10.1016/j.neuroimage.2024.120885) found WM-training-related changes in frontoparietal and subcortical regions moderated by dose and task type; Li et al. 2026 (PMID 42092905, *Behavioral and Brain Functions*; DOI 10.1186/s12993-026-00338-w) pooled 67 imaging studies and found trained-task gains (g=0.546) with right SPL and ACC activation changes. The Evidence screen now states that these are mechanism markers, not general or everyday benefit (ADR-114). D7 residuals fall to 947; the review is now 188 records and 410 outcomes, revision v2.39.

A 2026-11-23 episodic-memory update added Mendonça et al. 2022 (PMID 35967680, *Frontiers in Psychology*; DOI 10.3389/fpsyg.2022.947519), verified via E-utilities `efetch`. Twenty-three of 572 identified articles reported benefits from varied episodic-memory training protocols in older adults, but the authors stress that more empirical studies are needed. The record is now a second, explicitly bounded citation on Paired Associates (ADR-116). D7 residuals fall to 946; the review is now 189 records and 412 outcomes, revision v2.40.

A 2026-11-23 child-age boundary update added Sala & Gobet 2017 (PMID 28165253, *Developmental Psychology*; DOI 10.1037/dev0000265), verified via E-utilities `efetch`. Across typically developing children aged 3-16, WM training improved trained/near skills (g=0.46) with minimal far transfer (g=0.12), effects shrinking with stronger designs and no academic gains. The Evidence screen now states that Noesis makes no child-development or academic claim (ADR-117). D7 residuals fall to 945; the review is now 190 records and 415 outcomes, revision v2.41.

A 2026-11-23 game-design context update added Ishibashi et al. 2023 (PMID 37257469, *Arquivos de Neuro-Psiquiatria*; DOI 10.1055/s-0043-1764413), verified via E-utilities `efetch`. Nine studies of game-based training in healthy older adults reported processing-speed and working-memory gains but no executive-function improvement, with healthy-adult evidence sparse. The Evidence screen's transfer-gradient copy now cites it as domain-specific context (ADR-121). D7 residuals fall to 944; the review is now 191 records and 417 outcomes, revision v2.42.

A 2026-11-23 mood-boundary update added Bai et al. 2026 (PMID 41765936, *Translational Psychiatry*; DOI 10.1038/s41398-026-03857-2), verified via E-utilities `efetch`. Across 27 RCTs, WM training produced a small post-training reduction in depressive symptoms (g=0.20) that was not maintained at follow-up, with uncertain clinical utility. The Evidence screen's no-mood-treatment boundary now cites it beside the consumer-training review (ADR-125). D7 residuals fall to 943; the review is now 192 records and 420 outcomes, revision v2.43.

A 2026-11-23 EF-taxonomy update added Webb et al. 2018 (PMID 29721646, *Neuropsychology Review*; DOI 10.1007/s11065-018-9374-8), verified via E-utilities `efetch`. Reanalysing an earlier CCT meta-analysis under a construct taxonomy produced substantively different effects, and common labels conflate executive function with fluid reasoning and retrieval fluency. The Results screen's no-single-score rationale now cites it (ADR-126). D7 residuals fall to 942; the review is now 193 records and 423 outcomes, revision v2.44.

A 2026-11-23 prognostic-boundary update added Roheger et al. 2021 (PMID 33986652, *Frontiers in Human Neuroscience*; DOI 10.3389/fnhum.2021.636355), verified via E-utilities `efetch`. Across 23 prognostic studies, age and baseline performance showed inconsistent results and the evidence was too heterogeneous for conclusions. The Evidence screen's no-response-prediction boundary now cites it (ADR-127). D7 residuals fall to 941; the review is now 194 records and 425 outcomes, revision v2.45.

A 2026-11-23 dementia-boundary update added Castro et al. 2023 (PMID 38151879, *The Journal of Nutrition, Health & Aging*; DOI 10.1007/s12603-023-2046-2), verified via E-utilities `efetch`. Across 15 multidomain lifestyle trials in at-risk older adults, cognitive outcomes were heterogeneous and individual component contributions could not be isolated. The Evidence screen's no-dementia-prevention boundary now cites it (ADR-128). D7 residuals fall to 940; the review is now 195 records and 427 outcomes, revision v2.46.

A 2026-11-23 prospective-ecology update added Jones et al. 2021 (PMID 33393806, *Neuropsychology*; DOI 10.1037/neu0000704), verified via E-utilities `efetch`. Across 73 intervention studies, cognitive training improved prospective-memory tasks but only 20% of those studies had high ecological validity. The Prospective Memory brief now states this caveat (ADR-129). D7 residuals fall to 939; the review is now 196 records and 429 outcomes, revision v2.47.

A 2026-11-23 everyday-boundary update added Sprague et al. 2019 (PMID 31002885, *Ageing Research Reviews*; DOI 10.1016/j.arr.2019.04.002), verified via E-utilities `efetch`. Across 75 RCTs, process and strategy training improved trained domains with weak transfer, and only nine studies examined everyday function. The Evidence screen's no-everyday-benefit boundary now cites it (ADR-130). D7 residuals fall to 938; the review is now 197 records and 432 outcomes, revision v2.48.

A 2026-11-23 EF-subdomain update added Bai et al. 2026 (PMID 41576774, *Archives of Gerontology and Geriatrics*; DOI 10.1016/j.archger.2026.106141), verified via E-utilities `efetch`. Across 115 RCTs (16,824 healthy adults), computerized training benefited inhibition while other interventions led on other executive-function subdomains. The transfer-gradient copy now cites it (ADR-131). D7 residuals fall to 937; the review is now 198 records and 435 outcomes, revision v2.49.

A 2026-11-24 leisure-game update added Lv et al. 2025 (PMID 39842256, *Journal of Clinical Neuroscience*; DOI 10.1016/j.jocn.2025.111055), verified via E-utilities `efetch`. Across 23 RCTs (n=1293), leisure games improved several cognitive domains versus traditional rehabilitation, but gains were domain-specific and sample-bound. The Evidence screen's serious-games boundary now cites it (ADR-132). D7 residuals fall to 936; the review is now 199 records and 437 outcomes, revision v2.50.

A 2026-11-24 commercial-game update added Bonnechère et al. 2020 (PMID 32943742, *Scientific Reports*; DOI 10.1038/s41598-020-72281-3), verified via E-utilities `efetch`. Across 16 RCTs (n=1543), commercial games improved selected cognitive domains but not attention or visuospatial ability. The Evidence screen's no-general-gain boundary now cites it (ADR-133). D7 residuals fall to 935; the review is now 200 records and 440 outcomes, revision v2.51.

A 2026-11-24 ADHD-boundary update added Cortese et al. 2015 (PMID 25721181, *Journal of the American Academy of Child & Adolescent Psychiatry*; DOI 10.1016/j.jaac.2014.12.010), verified via E-utilities `efetch`. Across 16 RCTs (n=759), ADHD symptom effects shrank under blinded raters and working-memory training did not transfer to symptoms or academics. The Evidence screen's no-ADHD-treatment boundary now cites it (ADR-134). D7 residuals fall to 934; the review is now 201 records and 443 outcomes, revision v2.52.

A 2026-11-24 neural-mechanism update added Chiasson et al. 2023 (PMID 37148977, *International Journal of Psychophysiology*; DOI 10.1016/j.ijpsycho.2023.04.005), verified via E-utilities `efetch`. Only a minority of neurofeedback studies reported meaningful task-performance effects. The Evidence screen's mechanism-vs-benefit note now cites it (ADR-135). D7 residuals fall to 933; the review is now 202 records and 445 outcomes, revision v2.53.

A 2026-11-24 child-WM update added Bharadwaj et al. 2022 (PMID 34085876, *Applied Neuropsychology: Child*; DOI 10.1080/21622965.2021.1920943), verified via E-utilities `efetch`. Across 11 Cogmed studies in school-age children, near working-memory gains did not generalize to attention, executive function or academics. The Evidence screen's child/academic boundary now cites it (ADR-136). D7 residuals fall to 932; the review is now 203 records and 448 outcomes, revision v2.54.

A 2026-11-24 everyday-generalization update added Reijnders et al. 2013 (PMID 22841936, *Ageing Research Reviews*; DOI 10.1016/j.arr.2012.07.003), verified via E-utilities `efetch`. Across 35 studies, objective cognitive gains appeared but everyday-life generalization remained unresolved. The Evidence screen's no-everyday-benefit boundary now cites it (ADR-137). D7 residuals fall to 931; the review is now 204 records and 450 outcomes, revision v2.55.

A 2026-11-24 real-world update added Vaportzis et al. 2019 (PMID 30707947, *Ageing Research Reviews*; DOI 10.1016/j.arr.2019.01.006), verified via E-utilities `efetch`. Across 43 community RCTs, cognitive activities alone did not beat controls while physical activity showed more consistent gains. The Settings clock note now cites it (ADR-138). D7 residuals fall to 930; the review is now 205 records and 452 outcomes, revision v2.56.

A 2026-11-24 clinical-value update added Gavelin et al. 2020 (PMID 32266520, *Neuropsychology Review*; DOI 10.1007/s11065-020-09434-8), verified via E-utilities `efetch`. This overview of 46 meta-analyses found small cognitive effects with clinical value unclear and most reviews low or critically low quality. The Evidence screen now states no clinical-benefit claim (ADR-139). D7 residuals fall to 929; the review is now 206 records and 454 outcomes, revision v2.57.

A 2026-11-24 visual-safety update added Fasilis et al. 2023 (PMID 37486487, *Advances in Experimental Medicine and Biology*; DOI 10.1007/978-3-031-31982-2_14), verified via E-utilities `efetch`. A review of VR cognitive rehabilitation in epilepsy showed visual environments are an active clinical consideration. The Safety screen now cites it beside the photosensitivity consensus (ADR-140). D7 residuals fall to 928; the review is now 207 records and 456 outcomes, revision v2.58.

A 2026-11-24 diagnostic-boundary update added Tsoy et al. 2021 (PMID 34101783, *The Journal of Prevention of Alzheimer's Disease*; DOI 10.14283/jpad.2021.11), verified via E-utilities `efetch`. A review of 10 self-administered computerized cognitive tools found variable psychometric rigor and few evaluated in clinical settings. The Evidence screen's no-diagnostic boundary now cites it (ADR-141). D7 residuals fall to 927; the review is now 208 records and 458 outcomes, revision v2.59.

A 2026-11-24 single-component update added Pérez-Blanco & Rodríguez-Salgado 2022 (PMID 35607814, *International Journal of Geriatric Psychiatry*; DOI 10.1002/gps.5728), verified via E-utilities `efetch`. Cognitive stimulation alone did not reduce subjective complaints while multicomponent programs did. The Evidence screen now cites it on the no-general-gain boundary (ADR-142). Floyd & Scogin 1997 (PMID 9100276) was also verified but excluded because the review window starts in 2000; it stays narrative-only. D7 residuals fall to 926; the review is now 209 records and 460 outcomes, revision v2.60.

A 2026-11-24 motor-boundary update added Fang et al. 2020 (PMID 31800322, *Games for Health Journal*; DOI 10.1089/g4h.2019.0016), verified via E-utilities `efetch`. Across 16 RCTs, balance gains came from movement-based exergame protocols with no screen-only effect. The Evidence screen's no-motor boundary now cites it (ADR-143). D7 residuals fall to 925; the review is now 210 records and 462 outcomes, revision v2.61.

A 2026-11-24 exergaming-cognition update added Stanmore et al. 2017 (PMID 28442405, *Neuroscience & Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2017.04.011), verified via E-utilities `efetch`. Across 17 RCTs (n=926), cognition gains came from physically active games paired with mental demand. The Evidence screen's no-motor boundary now cites it (ADR-144). D7 residuals fall to 924; the review is now 211 records and 464 outcomes, revision v2.62.

A 2026-11-24 SCD-intervention update added Bhome et al. 2018 (PMID 30030318, *BMJ Open*; DOI 10.1136/bmjopen-2018-021610), verified via E-utilities `efetch`. Across 20 RCTs, cognitive-training effects were null against active controls and on global cognition, with only 7 high-quality trials. The Evidence screen's no-clinical-benefit boundary now cites it (ADR-145). D7 residuals fall to 923; the review is now 212 records and 466 outcomes, revision v2.63.

A 2026-11-24 dementia-clinical-significance update added Huntley et al. 2015 (PMID 25838501, *BMJ Open*; DOI 10.1136/bmjopen-2014-005247), verified via E-utilities `efetch`. Across 33 studies, cognitive training did not improve general cognition in dementia and cognitive-stimulation gains on ADAS-Cog were generally not clinically significant. The Evidence screen's no-dementia boundary now cites it (ADR-148). D7 residuals fall to 922; the review is now 213 records and 468 outcomes, revision v2.64.

A 2026-11-24 commercial-validation update added Shah et al. 2017 (PMID 28092015, *Neuropsychology Review*; DOI 10.1007/s11065-016-9338-9), verified via E-utilities `efetch`. Of 18 commercial brain-training programs, only 7 had clinical studies and just 2 had Level I evidence. The Evidence screen's no-general-claim boundary now cites it (ADR-149). D7 residuals fall to 921; the review is now 214 records and 470 outcomes, revision v2.65.

A 2026-11-24 neurofeedback-methodology update added Ding et al. 2026 (PMID 40371570, *Brain Connectivity*; DOI 10.1089/brain.2024.0084), verified via E-utilities `efetch`. Across 31 PTSD-neurofeedback studies, only 13% evaluated effectiveness methods, most lacked explicit modulation guidance, and samples averaged 14-17. The Evidence screen's mechanism section now cites it (ADR-151). D7 residuals fall to 920; the review is now 215 records and 472 outcomes, revision v2.66.

A 2026-11-24 everyday-function-measurement update added Thérond et al. 2021 (PMID 33631438, *Journal of Affective Disorders*; DOI 10.1016/j.jad.2021.02.009), verified via E-utilities `efetch`. Across 8 controlled trials in depression, cognitive remediation improved global cognition (g=0.44) but the literature lacked everyday-function indicators. The Evidence screen's everyday-function boundary now cites it (ADR-152). D7 residuals fall to 919; the review is now 216 records and 474 outcomes, revision v2.67.

A 2026-11-24 neurofeedback-therapy update added Luctkar-Flude & Groll 2015 (PMID 25716351, *Integrative Cancer Therapies*; DOI 10.1177/1534735415572886), verified via E-utilities `efetch`. Across 17 studies (only 2 high quality), the authors found insufficient evidence that neurofeedback is an effective therapy for fatigue or cognitive impairment. The Evidence screen's mechanism section now cites it (ADR-153). D7 residuals fall to 918; the review is now 217 records and 476 outcomes, revision v2.68.

A 2026-11-24 serious-game-assessment update added Sabermahani et al. 2025 (PMID 39269887, *Games for Health Journal*; DOI 10.1089/g4h.2023.0106), verified via E-utilities `efetch`. Serious-game scores correlated only moderately with MMSE, ACE-R and MoCA (r=0.60-0.68) and subtest correlations were all below 0.6. The Evidence screen's no-diagnostic-claim boundary now cites it (ADR-154). D7 residuals fall to 917; the review is now 218 records and 478 outcomes, revision v2.69.

A 2026-11-24 child-training update added Karch et al. 2013 (PMID 24163706, *Deutsches Arzteblatt International*; DOI 10.3238/arztebl.2013.0643), verified via E-utilities `efetch`. Across 22 studies (17 RCTs), attention and executive-function effects were small and behavioral gains came mainly from studies without active controls. The Evidence screen's child-development boundary now cites it (ADR-155). D7 residuals fall to 916; the review is now 219 records and 480 outcomes, revision v2.70.

A 2026-11-24 combined-training update added Rieker et al. 2022 (PMID 35399365, *Frontiers in Human Neuroscience*; DOI 10.3389/fnhum.2022.838968), verified via E-utilities `efetch`. Across 50 studies (n=6164), combined cognitive-physical training produced no additive memory or global-cognition benefit over cognitive training alone, only a small executive-function advantage. The Evidence screen's combined-training boundary now cites it (ADR-156). D7 residuals fall to 915; the review is now 220 records and 482 outcomes, revision v2.71.

A 2026-11-24 blinded-neurofeedback update added Vollebregt et al. 2014 (PMID 24168522, *Journal of Child Psychology and Psychiatry*; DOI 10.1111/jcpp.12143), verified via E-utilities `efetch`. A double-blind placebo-controlled trial (n=41) and systematic review found no neurocognitive benefit from EEG-neurofeedback in ADHD. The Evidence screen's mechanism section now cites it (ADR-157). D7 residuals fall to 914; the review is now 221 records and 484 outcomes, revision v2.72.

A 2026-11-24 prognostic-factor update added Liebermann-Jordanidis et al. 2023 (PMID 37259962, *International Journal of Geriatric Psychiatry*; DOI 10.1002/gps.5923), verified via E-utilities `efetch`. Of 12,916 screened records only 6 addressed prognostic factors for training response, with data too rare and heterogeneous for conclusions. The Evidence screen's baseline-profile boundary now cites it (ADR-159). D7 residuals fall to 913; the review is now 222 records and 486 outcomes, revision v2.73.

A 2026-11-24 binaural-beat-cognition update added Basu & Banerjee 2023 (PMID 35842538, *Psychological Research*; DOI 10.1007/s00426-022-01706-7), verified via E-utilities `efetch`. Across 15 studies (31 effect sizes) the pooled effect was medium (g=0.40) but the systematic review found conflicting, parameter-dependent results. A new bounded app statement notes that Noesis uses no binaural beats or entrainment (ADR-160). D7 residuals fall to 912; the review is now 223 records and 488 outcomes, revision v2.74.

A 2026-11-24 diagnostic-test-accuracy update added Chan et al. 2018 (PMID 29921507, *Journal of the American Medical Directors Association*; DOI 10.1016/j.jamda.2018.05.010), verified via E-utilities `efetch`. Across 58 diagnostic studies (n=18450), even validated computerized memory tests reached only ~0.8-0.9 sensitivity/specificity with wide intervals. The Evidence screen's no-diagnostic-claim boundary now cites it (ADR-162). D7 residuals fall to 911; the review is now 224 records and 490 outcomes, revision v2.75.

A 2026-11-24 gamification-engagement update added Chen et al. 2025 (PMID 41171624, *JMIR Aging*; DOI 10.2196/78686), verified via E-utilities `efetch`. Across 8 trials (n=1454), gamified mHealth interventions raised physical activity short-term but had no long-term follow-up. The Evidence screen's Motivation-mode boundary now cites it (ADR-163). D7 residuals fall to 910; the review is now 225 records and 492 outcomes, revision v2.76.

A 2026-11-24 strategy-training update added Mowszowski et al. 2016 (PMID 27613718, *Neuropsychology Review*; DOI 10.1007/s11065-016-9329-x), verified via E-utilities `efetch`. Across 13 studies (n=4120), strategy-based training improved trained executive functions in 11/13 trials while far transfer and everyday function remained sparsely studied. The Evidence screen's task-specific near-transfer section now cites it (ADR-164). D7 residuals fall to 909; the review is now 226 records and 494 outcomes, revision v2.77.

A 2026-11-24 mood-treatment-boundary update added Hitchcock et al. 2017 (PMID 28086133, *Clinical Psychology Review*; DOI 10.1016/j.cpr.2016.12.003), verified via E-utilities `efetch`. Across 15 controlled studies, autobiographical memory training showed small, highly variable depression effects (d=0.32, range -0.18 to 1.91) with sparse anxiety evidence. The Evidence screen's no-mood-treatment boundary now cites it (ADR-165). D7 residuals fall to 908; the review is now 227 records and 496 outcomes, revision v2.78.

A 2026-11-24 ADL-durability update added Tulliani et al. 2022 (PMID 35918712, *Systematic Reviews*; DOI 10.1186/s13643-022-02032-0), verified via E-utilities `efetch`. Across 13 studies (n=1414), cognitive remediation gave only a small immediate ADL gain (SMD 0.17) with insufficient evidence of any lasting effect. The Evidence screen's no-everyday-function boundary now cites it (ADR-166). D7 residuals fall to 907; the review is now 228 records and 498 outcomes, revision v2.79.

A 2026-11-24 neurofeedback-specificity update added Perez et al. 2022 (PMID 35360168, *Frontiers in Neuroscience*; DOI 10.3389/fnins.2022.821136), verified via E-utilities `efetch`. Across 4 double-blind sham-controlled trials (n=152), EEG-neurofeedback effects had wide confidence intervals spanning the null and no quantitative synthesis was possible. The Evidence screen's mechanism section now cites it (ADR-167). D7 residuals fall to 906; the review is now 229 records and 500 outcomes, revision v2.80.

A 2026-11-24 brain-endurance update added Yu et al. 2026 (PMID 42318508, *Frontiers in Physiology*; DOI 10.3389/fphys.2026.1746298), verified via E-utilities `efetch`. Across 11 studies, brain endurance training improved endurance and trained-task reaction times only in protocols pairing cognitive with physical training. The Evidence screen's no-motor-component boundary now cites it (ADR-168). D7 residuals fall to 905; the review is now 230 records and 502 outcomes, revision v2.81.

A 2027-01-02 digital-sham update added Bos et al. 2023 (PMID 37874638, *Journal of Medical Internet Research*; DOI 10.2196/44764), verified via E-utilities `efetch`. Across 461 neuroscience studies covering 213 unique digital therapeutics, only 68 of 313 comparative studies (21.7%) used a sham control; shams were rarely validated, varied widely in design, and sham engagement or outcome-impact reporting was infrequent. The Evidence screen's active-control boundary now cites it (ADR-169). D7 residuals fall to 904; the review is now 231 records and 504 outcomes, revision v2.82.

A 2027-01-02 casual-videogame-mood update added Pine et al. 2020 (PMID 32053021, *Games for Health Journal*; DOI 10.1089/g4h.2019.0132), verified via E-utilities `efetch`. Across 13 studies of 9 casual videogames (6 anxiety, 2 depression, 4 stress or low mood), effects were described as promising but were not pooled. The Evidence screen's no-mood-treatment boundary now cites it (ADR-170). D7 residuals fall to 903; the review is now 232 records and 507 outcomes, revision v2.83.

A 2027-01-02 neurofeedback-ADHD-followup update added Van Doren et al. 2019 (PMID 29445867, *European Child & Adolescent Psychiatry*; DOI 10.1007/s00787-018-1121-4), verified via E-utilities `efetch`. Across 10 follow-up RCTs (NF n=256, control n=250), parent-rated inattention favored neurofeedback over non-active controls (SMD 0.38 post, 0.57 follow-up) and hyperactivity/impulsivity (0.25 post, 0.39 follow-up), but active treatments (mainly methylphenidate) had larger effects and favored active controls at pre-post (-0.44), with non-specific effects uncontrolled. The Evidence screen's no-ADHD-treatment boundary now cites it (ADR-171). D7 residuals fall to 902; the review is now 233 records and 510 outcomes, revision v2.84.

A 2027-01-02 neurofeedback-vs-methylphenidate update added Yan et al. 2019 (PMID 31221690, *Evidence-Based Mental Health*; DOI 10.1136/ebmental-2019-300088), verified via E-utilities `efetch`. Across 18 head-to-head RCTs (778 neurofeedback, 757 methylphenidate), methylphenidate was more efficacious on combined ADHD core symptoms (SMD -0.578; 95% CI -1.063 to -0.092) and on inattention (-0.959) and inhibition (-0.469), while dropouts were lower with neurofeedback (OR 0.412; 0.186 to 0.913); the difference disappeared in sensitivity analyses excluding Chinese and non-funded studies. The Evidence screen's no-ADHD-treatment boundary now cites it (ADR-172). D7 residuals fall to 901; the review is now 234 records and 514 outcomes, revision v2.85.

A 2027-01-02 biofeedback-anxiety update added Tolin et al. 2020 (PMID 32002934, *Advances in Experimental Medicine and Biology*; DOI 10.1007/978-981-32-9705-0_16), verified via E-utilities `efetch`. Across randomized trials of DSM-defined anxiety disorders, biofeedback broadly defined was superior to wait-list but not to active treatment conditions or to countertherapeutic physiological training, so specific effects could not be distinguished from nonspecific effects, and most included trials were rated weak on the EPHPP scale. The Evidence screen's active-control boundary now cites it (ADR-173). D7 residuals fall to 900; the review is now 235 records and 517 outcomes, revision v2.86.

A 2027-01-02 neurofeedback-healthy-EF update added Viviani & Vallesi 2021 (PMID 34117795, *Psychophysiology*; DOI 10.1111/psyp.13874), verified via E-utilities `efetch`. The systematic review was qualitative because the limited number of retrieved studies did not allow meta-analytical comparisons; it reported promising but methodologically weak evidence that EEG-neurofeedback boosts executive functions in healthy adults and said clear cognitive enhancement evidence is still lacking. The Evidence screen's mechanism-evidence block now cites it (ADR-174). D7 residuals fall to 899; the review is now 236 records and 519 outcomes, revision v2.87.

A 2027-01-02 depression-biofeedback update added Fernández-Alvarez et al. 2022 (PMID 34776024, *Psychological Medicine*; DOI 10.1017/S0033291721004396), verified via E-utilities `efetch`. In major depressive disorder studies, bio- and neurofeedback yielded a within-group Hedges g of 0.717 and a between-group g of 1.050 on depressive symptoms; in other mental or medical conditions the between-group effect was small (g=0.303). Treatment efficacy was significant only when accounting for experimental design in favor of RCTs over non-RCTs, and the authors said the field still has large room for improvement in research quality. The Evidence screen's no-mood-treatment boundary now cites it (ADR-175). D7 residuals fall to 898; the review is now 237 records and 522 outcomes, revision v2.88.

A 2027-01-02 neurofeedback-elderly-memory update added Lin et al. 2024 (PMID 38541096, *Medicina (Kaunas)*; DOI 10.3390/medicina60030369), verified via E-utilities `efetch` and the PMC full text. Across 14 clinical trials (n=284; 186 neurofeedback, 98 control) in healthy elderly and MCI, EEG neurofeedback was associated with improved working memory (k=11, Hedges g=0.665, 95% CI 0.473-0.858, I²=0) and episodic memory (k=12, g=0.595, 95% CI 0.333-0.856). Training time over 300 min was associated with gains while under 300 min was not significant. Only 1 of 14 trials was a double-blind RCT (JADAD 4); most were open-label or single-blind with small samples, and long-term sustainability was unknown. The Evidence screen's no-dementia-prevention row now cites it (ADR-176). D7 residuals fall to 897; the review is now 238 records and 526 outcomes, revision v2.89.

A 2027-01-02 MDD-neurofeedback update added Trambaiolli et al. 2021 (PMID 33587957, *Neuroscience and Biobehavioral Reviews*; DOI 10.1016/j.neubiorev.2021.02.015), verified via E-utilities `efetch`. The systematic review screened 585 studies and included 24 EEG/fMRI neurofeedback studies in MDD (N=480 experimental, N=194 control completing the primary endpoint). In most studies MDD patients showed symptom improvement superior to control groups (grouped by control-condition category), but most articles did not comply with the most stringent study quality and reporting practices; the authors closed with best-practice recommendations for designs and reporting. The Evidence screen's no-mood-treatment row now cites it (ADR-177). D7 residuals fall to 896; the review is now 239 records and 528 outcomes, revision v2.90.

A 2027-01-02 digital-game-child-training update added Ren et al. 2023 (PMID 36603312, *Research in Developmental Disabilities*; DOI 10.1016/j.ridd.2022.104418), verified via E-utilities `efetch`. Across 29 studies with cognitive outcomes in 1,535 children with neurodevelopmental disorders (ADHD, dyslexia, dyscalculia and related conditions), digital game-based training significantly enhanced core cognitive abilities, could be delivered remotely, and content and game features each made unique significant contributions; benefits could be maintained over a period but the authors said more studies are needed on retention. These are clinical NDD populations, not healthy child development. The Evidence screen's no-child-outcome row now cites it (ADR-178). D7 residuals fall to 895; the review is now 240 records and 530 outcomes, revision v2.91.

A 2027-01-02 exergame-aging-health update added Xu et al. 2020 (PMID 32589482, *Games for Health Journal*; DOI 10.1089/g4h.2019.0130), verified via E-utilities `efetch`. Of 806 screened articles, 23 studies of videogame interventions in adults aged 65 or older were included: 20 reported significant physical-health impact (balance, mobility, strength, physical fitness, walking performance/gait parameters) and 14 reported mental-health effects (balance confidence, executive functions, reaction time, processing speed); exergame was the most popular game type. The Evidence screen's no-motor-component row now cites it (ADR-179). D7 residuals fall to 894; the review is now 241 records and 532 outcomes, revision v2.92.

A 2027-01-02 theta-beta-ADHD update added Lee et al. 2023 (PMID 35471754, *Child Psychiatry and Human Development*; DOI 10.1007/s10578-022-01361-4), verified via E-utilities `efetch`. Nineteen studies met selection criteria and 12 entered meta-analysis of theta/beta-based neurofeedback for attention in children with ADHD; within-group effects were medium at post-treatment and large at follow-up, and between-group T/B NF was superior to waitlist control and physical activities but not stimulant medication. The authors said T/B NF has benefits for attention in children with ADHD but urged caution interpreting findings. The Evidence screen's no-ADHD-treatment row now cites it (ADR-180). D7 residuals fall to 893; the review is now 242 records and 534 outcomes, revision v2.93.

A 2027-01-02 tdcs-wmt-transfer update added Pergher et al. 2022 (PMID 36460294, *Brain Stimulation*; DOI 10.1016/j.brs.2022.11.008), verified via E-utilities `efetch`. Across 265 transfer measures in 18 studies of healthy adults comparing working-memory training with tDCS against working-memory training with sham, robust variance estimation found a small positive net effect of tDCS on overall transfer performance. Effects were sustained at follow-up ranging from 1 week to 1 year (median 1 month) and, although there were no significant differences by transfer distance, were most pronounced for non-trained working-memory tasks. The Evidence screen's mechanism-evidence block now cites it (ADR-181). D7 residuals fall to 892; the review is now 243 records and 537 outcomes, revision v2.94.

A 2027-01-02 youth-digital-mental-health update added Chen et al. 2024 (PMID 38533221, *Frontiers in Psychology*; DOI 10.3389/fpsyg.2024.1356554), verified via E-utilities `efetch`. The review synthesised 59 empirical studies from 2013-2023 on digital technology for youth mental health and meta-analysed 10 qualified experimental studies, finding a moderate significant pooled effect (Hedges g=0.43). Common targets were depression, anxiety, bullying, lack of social-emotional competence and COVID-19-related issues; mobile apps were used most frequently, followed by virtual reality, serious games and telemedicine. The Evidence screen's no-mood-treatment row now cites it (ADR-182). D7 residuals fall to 891; the review is now 244 records and 540 outcomes, revision v2.95.

One engagement-prompts record joined the table the same day (PMID 26747176, 14 trials, RR 1.27 with caution): technology prompts beat no strategy, best for new content sent early. No push channel is built: the evidence is borderline-heterogeneous and unsolicited push would trade against the autonomy the design protects; the in-app notices (milestones, far-check due, goal nudges) already implement the supported mechanism. See BEHAVIORAL 6.24.

One interleaving record joined the table the same day (PMID 31556629, 59 studies, g=0.42, blocking wins for word lists at g=-0.39): identifier confirmed via esummary, DOI matched. It grounds the default mixed lineup and the blocked far-check study phase (R52).

One adherence record joined the table the same day (PMID 35612886, 99 studies, engagement/primary/verified): personalization, reminders and stability support adherence while technical difficulties are the top barrier. It joins R53 alongside PMID 26747176; the in-app notices (milestones, far-check due, goal nudges) already implement the supported prompt mechanism with no push channel built. See BEHAVIORAL 6.24.

## 10. Tooling and commands

- PubMed: NCBI E-utilities (`esearch.fcgi`, `efetch.fcgi`), XML parsing with `xml.etree.ElementTree`.
- OpenAlex: `api.openalex.org/works`, `filter=pmid:`, `filter=cites:`.
- ClinicalTrials.gov: `clinicaltrials.gov/api/v2/studies`.
- Crossref: `api.crossref.org/works`, title and DOI lookups.
- No API keys were used. No credentials are stored.
- The one-off collector scripts are not part of the product; the exact queries above reproduce the search layer.

## 11. Deviations recorded during execution

| # | Deviation | Reason | Impact |
|---|---|---|---|
| D1 | External protocol registration not completed | PROSPERO requires an accountable human investigator and account | Protocol is internally versioned, not externally registered |
| D2 | No independent human dual screening | AI-assisted review; no second human reviewer available | Single-pass AI screening; rule-based checks and targeted verification instead |
| D3 | 20% double-screening sample not executed | Same constraint as D2 | Agreement statistics (kappa) cannot be reported |
| D4 | Independent GRADE not performed | Certainty would require full-text appraisal of every review | Certainty is recorded **as reported by the source** and is provisional |
| D5 | PsycINFO, Embase, CINAHL and ERIC not searched directly | No institutional access in this environment | OpenAlex and PubMed citation coverage mitigate but do not close the gap |
| D6 | English-language restriction | Feasibility | Language bias cannot be excluded |
| D7 | 973 rule-eligible and 446 rule-excluded reviews not extracted; 82 eligible reviews extracted 2026-11-22/24 (8 WM, 1 adherence, 2 everyday-function, 1 ADHD, 1 game-design, 1 multimodal, 1 serious-games, 4 transfer/behaviour-change, 2 active-control/context, 2 clinical-claim, 1 prospective-memory, 2 neuroimaging-mechanism, 1 episodic-memory, 1 child-age-boundary, 1 game-design-context, 1 mood-boundary, 1 EF-taxonomy, 1 prognostic-boundary, 1 dementia-boundary, 1 prospective-ecology, 1 everyday-boundary, 1 EF-subdomain, 1 leisure-game, 1 commercial-game, 1 ADHD-boundary, 1 neural-mechanism, 1 child-WM, 1 everyday-generalization, 1 real-world, 1 clinical-value, 1 visual-safety, 1 diagnostic-boundary, 1 single-component, 1 motor-boundary, 1 exergaming-cognition, 1 SCD-intervention, 1 dementia-clinical-significance, 1 commercial-validation, 1 neurofeedback-methodology, 1 everyday-function-measurement, 1 neurofeedback-therapy, 1 serious-game-assessment, 1 child-training, 1 combined-training, 1 blinded-neurofeedback, 1 prognostic-factor, 1 binaural-beat-cognition, 1 diagnostic-test-accuracy, 1 gamification-engagement, 1 strategy-training, 1 mood-treatment-boundary, 1 ADL-durability, 1 neurofeedback-specificity, 1 brain-endurance, 1 digital-sham, 1 casual-game-mood, 1 neurofeedback-adhd-followup, 1 neurofeedback-vs-methylphenidate, 1 biofeedback-anxiety, 1 neurofeedback-healthy-ef, 1 depression-biofeedback, 1 neurofeedback-elderly-memory, 1 mdd-neurofeedback-quality, 1 digital-game-child-training, 1 exergame-aging-health, 1 theta-beta-adhd, 1 tdcs-wmt-transfer, 1 youth-digital-mental-health) | Prioritisation by modality × population × outcome cell | 891 eligible reviews remain logged but not synthesised; partially closed |
| D8 | PubMed DOI fields unreliable | XML metadata inconsistency | Crossref verification used; 7 records are PMID-only and 4 carry preprint DOIs |
| D9 | Preprint identifiers retained for four records | Crossref matched a preprint version | Flagged `preprint`; conclusions do not rely solely on them |
| D10 | Initial 997-review corpus query omitted working-memory training, cognitive stimulation/rehabilitation, serious-game and VR-cognitive terms | Gap detected during screening | Query expanded to 1,495 reviews; final denominator and screening counts use the expanded corpus |
