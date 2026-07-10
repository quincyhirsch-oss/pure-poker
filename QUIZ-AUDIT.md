# Quiz Concept-Coverage Audit

*Goal (per Quincy): every distinct concept in a lesson should have its own quiz spot. Today most lessons test only their first concept.*
*Method: read each lesson's markdown, list the concepts it teaches, compare to the spots in `src/data/checkpoints/<module>.js`, flag the gap. Every proposed spot is grounded in that lesson's own text — no outside content.*

**Status legend:** ✅ complete · ➕ add N spot(s) · 🔴 major gap

**Bottom line: ~84 new spots across the course. Half of them (~40) are in the SRP Flop module.**

---

## Module 01 — Foundations (9 lessons) — add ~6
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| three-reasons-to-bet | merge identification (A7o K62r) | ➕1 | "When merging disappears → polarized": why K62 range-bets but K65 doesn't (equity edge 4.5%→1.6%) |
| three-pillars | AQ check on KQ7tt | ✅ | (overlaps three-reasons) |
| information-bets | why info bets fail | ✅ | single concept |
| range-vs-range | reg vs rec toggle | ✅ | (caution sub-point minor) |
| perfect-decisions-four-pillars | in-game shortcut order | 🔴 ➕2 | (a) Pillar 3 — "your bet size communicates" / accidental imbalance; (b) exploit calibration — when to deviate more vs less |
| betting-range-construction | value→size→bluff order | ➕1 | applying it: polar overbet (KQ7tt) vs dry small bet (K62r) |
| range-protection | checking AA, exploit angle | ✅ | |
| urgency-protection | high urgency (77 on T73tt) | ➕1 | low urgency / KK first to check on A65 / IP controls urgency |
| equity-chart-reading | U-shape → polar | ➕1 | EQR (equity realization rate) — >100% press, <100% respect |

## Module 02 — Preflop (8 lessons) — add ~6
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| 3bet-sizing | BB 5.4x sizing | ✅ | (the 3x tell lives in opponent-skill-tells) |
| aggressive-3betting | 3-bet wide vs weak | ➕1 | when to pull back (vs players who 4-bet correctly) + preflop EV compounds postflop |
| linear-vs-polarized-3bet | BB polar | ➕1 | why SB is linear (can't close action) |
| 4bet-bluff-selection | IP offsuit bluffs | 🔴 ➕1 | OOP 4-bet bluffs = suited broadways (and why suited just call IP) |
| avoid-cold-calling-3bets | the A4s fold | ✅ | |
| call-vs-3bet-table-dynamics | Scenario A (call) | ➕1 | Scenario B: weak opener + strong regs → 3-bet to isolate |
| opponent-skill-tells | tell #1 (OOP size) | ➕1 | tell #2 flop sizing / tell #3 what they 4-bet with |
| hand-value-by-stack-depth | (no checkpoint!) | ➕1 | short stack = raw equity, deep = playability |

## Module 03 — SRP Flop IP (31 lessons) — add ~40 🔴 THE BIG ONE
**Fill progress (hand-class drill format):** ✅ Ace-High (A72r + A72tt rebuilt as full hand-class drills; rest have concept spots) · ✅ King-High concept spots · ✅ Queen-High family (4 boards, +14 hand-class spots) — DONE & verified. ⏳ Jack-High (3), Middling (5), Paired & Special (8) remaining; also fold ace/king remaining boards into the full hand-class format.

Every board lesson teaches **3 concepts**: (1) bet decision/size, (2) **value threshold** (which hands bet), (3) **bluff selection** (which bluffs). Current spots test concept (1) almost exclusively. A few already test value (KK check, TT check).
**Plan: +1 value-threshold spot and/or +1 bluff-selection spot per board, only where the lesson specifies them.** Examples already in the text:
- A72r: value = bottom pair+; bluffs = KJ/QT/J9, 65/54
- ace-high-two-tone: value = Ax (KK checks); bluffs = flush-suit blockers
- A87 connected: bluff selection weights flush/straight-draw blockers
- J84tt / QJT / 952 / 962tt: polar — which hands bet B120 vs check (medium SDV)
- 882 / 877 / K77: trips-respect value + BDFD/overcard bluff selection
- AK7 monotone: why no bluffs work on the flop (turn-only value)
→ ~25 boards get +1, ~10 richer boards get +2. **≈40 spots.** (Detailed per-board list to be generated at fill time.)

## Module 04 — OOP & BB Defense (12 lessons) — add ~7
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| bb-range-check-flop | check 100% | ✅ | |
| donk-betting | the 876 spot | ✅ | |
| oop-srp-check-raising | XR-B-B exploit | ➕1 | XR-X-B secondary line + river-pairs-top caution |
| oop-srp-defending-barrels | B-B-B plan | ➕1 | B-X-B (always take river bluff) and X-B-B (over-fold turn) defenses |
| oop-srp-ip-checks-flop | X-B-B bluff | ✅ | |
| bb-defense-red-line | mistake #1 | 🔴 ➕2 | mistake #2 (bluff-catch spot selection — texture table) + mistake #3 (fighting back / check-call-check-bet) |
| oop-pfc-xr-strategy | XR range classes | ➕1 | follow-through: which draws continue on brick / straight vs flush completing bluffs |
| xr-852tt-case | polar b200 turn | ✅ | |
| xr-turn-barrel-case | which draws barrel | ✅ | |
| sb-flop-cbet-sizing | low-connected size-up | ➕1 | the three tiers: high-card b33 / low-connected b75 / very-low overbet |
| bvb-flop-overbet-king-turn | flop→turn sequence | ➕1 | pattern-recognition trap (932r 3BP looks same, range-bets small) |
| bvb-200bb-sb-tag | K66 trips advantage | ➕1 | A66 structure (b25→b40→b235 polar river) |

## Module 05 — Turn (10 lessons) — add ~3 (turn-strategy ✅ DONE this session)
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| turn-strategy | retained adv + size-down | ✅ done | (2 spots now) |
| turn-bucketing | buckets decide size | ✅ | |
| turn-sizing | never b33 | ➕1 | the full sizing menu by turn type |
| turn-type-dry-disconnected | K62→Q value | ✅ | (A2 bluff in explanation) |
| turn-type-equity-shifting | K65→7 b67 | ➕1 | hand selection: K8/K9 over KJ/KT (block check-raises) |
| turn-type-flush-completing | BB flush advantage | ✅ | |
| turn-type-overcard | J65→K + QX bluff | ✅ | |
| barreling-decisions | blocker selection | ✅ | |
| k56tt-6x-turn-case | wide betting range | ✅ | |
| turn-polarization-vs-recs | B75 vs nit | ➕1 | the same overbet gets paid MORE vs stations (player-specific) |

## Module 06 — River & Lines (6 lessons) — add ~3
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| ip-srp-value-betting | B-B-B best line | ➕1 | B-X-B: bet biggest with strongest, CHECK weaker value |
| ip-srp-bluffing-bbb | worst SRP line | ✅ | |
| ip-srp-bluffing-bxb | over-fold all sizes | ✅ | |
| ip-srp-bluffing-after-check | X-B-B mechanics | ➕1 | X-X-B bonus line (massively over-bluff, low threshold) |
| river-play | QQ range-read | ➕1 | multi-sizing (block / 75 / all-in); straights default big |
| hero-calls | emotional framework | ✅ | |

## Module 07 — 3-Bet & 4-Bet Pots (8 lessons) — add ~3
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| 3bet-pot-flop-framework | 2 spots (inversions + suits) | ➕1 | the texture decision tree (range-bet vs big-bet vs range-check 457/962/T63) |
| ip-3bet-pfa-notes | 874tt check-heavy | ➕1 | connectivity heuristic (872tt→b33 vs 852tt→b50) |
| paired-board-3bet-pot | high freq | ✅ | |
| ip-3bet-pot-bluffing-bbb | turn over-fold | ✅ | |
| aj-kk4-turn-barrel | barrel w/ equity | ✅ | case |
| bb-vs-ep-facing-turn-bet | blockerless KQ fold | ✅ | case |
| oop-3bet-pfr-turn-river | check-check weak | ✅ | |
| 4bet-pot-flop-study | T-high b50 | ➕1 | (only if vault supports more — currently thin) |

## Module 08 — Hand Reading & Blockers (4 lessons) — add ~1
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| hand-reading | filtering | ✅ | |
| blocker-theory | offensive vs defensive | ➕1 | combo counting as the math / blockers as the reason (KK river jam) |
| good-vs-bad-suits | board suit | ✅ | |
| paired-board-cbet | QQ4 two-urgency | ✅ | |

## Module 09 — Exploits & MDA (6 lessons) — add ~3
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| player-identification | sizing/showdown reads | ✅ | |
| exploiting-recs | 3 rec mistakes | ✅ | (hive-mind minor) |
| exploiting-regs-3bet-pots | execute framework | ➕1 | the 3 specific reg mistakes in 3-bet pots |
| mda-common-leaks | stat tunnel vision | ➕1 | over-complexity pitfall + what to study (patterns not stats) |
| opponent-overfold-adjustment | arrival range | ✅ | |
| game-selection | edge minus rake | ✅ | |

## Module 10 — Mental Game (13 lessons) — add ~1 ✅ ESSENTIALLY COMPLETE
One model per lesson = one concept = one spot. Correctly scoped already.
| Possible add | tilt-types: a "diagnose your own tilt" application spot (optional) |

## Module 11 — Study System (7 lessons) — add ~10 🔴
| Lesson | Currently tests | Gap | Proposed add |
|---|---|---|---|
| gto-wizard-study-guide | drills > charts | ✅ | (priming minor) |
| node-locking | override + re-solve | ✅ | |
| key-heuristics | 1 of ~7 rules | 🔴 ➕3 | line compression (X-X-B<X-B-B<B-B-B); player profile > population; never-b33 / balance-in-BBB |
| case-studies-river-bluffs | 1 of 4 hands | ➕2 | the other bundled hands (77 XR bluff, 87hh overbet, QT XR straight) |
| case-studies-big-folds | 1 of 5 hands | ➕2 | other bundled folds (AA KJ7, KQ QJT, Q9 multiway) |
| case-studies-value-calls | 1 of 5 hands | ➕2 | other bundled calls (AA river c/c, A10 BvB jam, A88 shove) |
| case-studies-tough-spots | 1 hand | ➕1 | the AT elasticity hand |

---

## Totals by module
| Module | New spots |
|---|---|
| 01 Foundations | ~6 |
| 02 Preflop | ~6 |
| 03 SRP Flop IP | **~40** |
| 04 OOP & BB Defense | ~7 |
| 05 Turn | ~3 (1 done) |
| 06 River & Lines | ~3 |
| 07 3-Bet/4-Bet Pots | ~3 |
| 08 Hand Reading | ~1 |
| 09 Exploits & MDA | ~3 |
| 10 Mental Game | ~1 (essentially done) |
| 11 Study System | ~10 |
| **TOTAL** | **~84** |

## Suggested fill order (highest learning value first)
1. **SRP Flop value-threshold + bluff-selection spots (~40)** — the core of the course; biggest coverage hole.
2. **Study System: key-heuristics + case studies (~10)** — the cheat sheet is "the whole course in one page"; case studies bundle untested hands.
3. **OOP/BB Defense red-line + barrels (~7)** and **Foundations four-pillars (~2)** — concept-dense lessons.
4. **Preflop (~6)**, **River (~3)**, **Turn (~3)**, **3-bet (~3)**, **Exploits (~3)**, **Hand-reading (~1)**.
