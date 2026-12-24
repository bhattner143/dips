# Editorial notes: Teaching Statement v2

Source draft: `teaching-statement-2.tex` and `fit-sydney-bme.tex`. Facts were checked against
`../CV/teaching.tex`.
Outputs: `Dipankar_Bhattacharya_Teaching_Statement_v2.tex` (editable) and
`Dipankar_Bhattacharya_Teaching_Statement_v2.pdf`. Build with
`./compile.sh Dipankar_Bhattacharya_Teaching_Statement_v2` (pdflatex, run twice).

## Major structural changes

- I replaced the three numbered principles and the separate Interests, Experience and Mentoring blocks
  with six connected sections: philosophy, practice, inclusion, assessment, supervision and
  contribution. A short closing paragraph follows them.
- The opening quotation is now part of the first paragraph, so the page has no large italic epigraph.
- I removed the sentence that described what the rest of the statement would cover.
- The teaching-experience table became one prose paragraph, because dense tables are not wanted.
- I moved the Sydney "Teaching Interests" paragraph to the end and renamed it "Contribution to the School".
  It is marked in the `.tex` as a position-specific section. It now sits inside the main file rather
  than being pulled in from `fit-sydney-bme.tex`.
- I renumbered the references in order of first citation and set them as a compact run-in list. I added
  no new references.
- Your title now reads "Marie Skłodowska-Curie Fellow, Dyson School of Design Engineering", as on the CV.

## Sections condensed or removed

- **Experience:** I dropped the Galgotias unit titles and the Auckland unit codes, apart from MECHENG 706,
  which still appears in the feedback example. The counts are kept: nine units, about 60 undergraduates
  and 20 postgraduates.
- **Supervision:** I removed student names (Surtees, Liu, Ouyang, Dong, Jin and Tang) and the
  force-sensing gripper example to save space. The papers and project topics are kept. Restore the names
  if the panel values them.
- **Placement supervision:** this changed from present to past tense, because April to September 2026
  has ended.
- **Hyphenation:** I switched it off for a cleaner left-aligned edge.

## Claims that need evidence or a check

1. **MAEG5090 dates.** The draft table says CUHK 2021–2024, but `teaching.tex` says Spring 2026. The
   statement gives no date. Please confirm which is correct.
2. **Auckland teaching assistant dates.** The draft says 2017–2020, but the CV shows 2017–2019. The
   statement gives no date.
3. **Two-lane AI assessment.** I wrote this as "my approach" because there is no evidence it has been
   used in a unit you delivered. If you used it, for example in MAEG5090, name the unit and use past tense.
4. **Predict, simulate and measure in the laboratory.** No course is named. Please name the unit, or
   reframe it as a plan.
5. **Linear-algebra visuals.** The context is presumably Maths 2. Please confirm it and name it.
6. **Mid-semester anonymous feedback.** No unit is named and no example of a change you made is given.
   Adding one concrete change would be the strongest evidence for evaluating your teaching.
7. **Constructive-alignment example outcome.** It is not clear whether this was used in a real unit.
8. **Inclusion.** This rests only on varied prior preparation, the different routes into the material
   and the early low-stakes checks. The draft has no evidence on accessibility adjustments or support for
   particular groups, so I added none.
9. **Evaluating your teaching.** The draft has no student evaluation scores, peer observation or
   teaching qualification. The Graduate Certificate is presented as a future step.
10. **HKU supervision.** The CV lists Wenbo Dong as April–September 2026, but your HKU role ended in
    2025. Please also confirm the T-ASE paper's status: published, accepted or under review.

## Remaining placeholders

None.

## Final word count and length

| Measure | Words |
|---------|-------|
| Prose, excluding title block, headings, citation markers and references | **1,070** |
| Prose plus the six section headings | 1,091 |
| Prose, headings and title block | 1,107 |
| Reference list (not counted) | 133 |

The PDF is **two A4 pages** (checked with `pdfinfo`), and LaTeX reported no overfull lines.

## Layout

- **Page:** A4 with 22 mm side margins.
- **Font:** TeX Gyre Heros (a Helvetica clone, since pdflatex is used). Body text is 10.5 pt with
  1.08 line spacing, and the title is 15 pt.
- **Colour:** one navy accent for the title, headings and rules.
- **Header and footer:** a running header with your name and the document title from page 2 onwards,
  and "x of 2" page numbers.

## Quality-control checklist

- [x] Two pages or fewer, with the exact word count recorded above.
- [x] The opening states your values, the learning environment and the link to your discipline.
- [x] Each claim is backed by an example from the draft, with no invented facts.
- [x] Completed work is in past tense ("I was sole lecturer", "I supervised"). Plans are conditional
  ("I would", "my approach"). Statements of current practice are flagged above where no unit is named.
- [x] British English: summarise, formalise, specialisation, centred.
- [x] Consistent terms: *students* throughout, with *learners* used only in the cited scaffolding claim.
- [x] No placeholder text in the statement.
- [x] Original draft files are unchanged.
