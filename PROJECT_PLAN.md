# Study Sprint — Final MVP plan

**Selected logo** — Original Option C, shown in the [first visit header](FIRST_VISIT.png), with angled tips and overlapping teal, pink and purple initials.

A personal project for anyone who studies, especially high school students. The first release runs in a desktop or laptop browser. Students can start immediately without signing up. Use deep teal with pink and purple accents, playful cards and encouraging feedback to make personal progress feel rewarding.

## First release

1. **Home dashboard** — Select saved sets or add notes. Give each row Edit and Delete actions. Confirm deletion by naming the set and offering Cancel. Refresh selection totals after changes.
2. **Create or edit study set** — Title the set, optionally enter its course, paste notes and preview the generated material. Edit opens the same form with the saved title, course and notes. My notes displays the course above the tile title, highlighted with the tile's paper-shadow color. Sets without a course show no badge. Save changes updates the original set. Cancel leaves it unchanged.
3. **Flashcards** — Show the term first and flip to the definition. No self-ratings or mastery tracking.
4. **Quiz arena** — Jump straight into an untimed multiple-choice round or practice with cards first. Show progress and score. Lock each answer immediately, label the original choice and correct answer separately, and wait for Next.
5. **Results** — Show accuracy and which answers need practice. Show “Nice work!” only when more than half the answers were correct, with “Perfect score!” for a perfect full quiz. At half or less, show “Round complete”. The trophy appears only above half, including on retry results, which keep the “Practice complete” heading. Use exact counts for the threshold.
6. **Review your misses** — For each miss, keep the set title, original prompt, chosen answer and correct answer for the round. Show both answers side by side. Retry only missed questions or replay the full set. If every answer was correct, celebrate and offer another round.

No competition or speed bonuses. Scoring gives one point per correct answer. For example, getting four of five right shows 4/5 (80%) and offers one question to retry. Keep the retry result separate.

## Study flow and design

Option 6 uses layered paper edges, a mint dot grid and a progress meter. Let cards expand for longer notes. Use smaller headings, plain sans-serif type and no decorative underlines or card images. Teal marks actions and correct answers, purple labels sets and rose marks mistakes. Every full quiz uses all selected terms. Only a retry is limited to misses.

Use the approved mockup's type hierarchy throughout all six screens: consistent responsive page headings, two-rem panel titles, prominent score percentages, readable body and helper text, and consistent panel and control spacing. Keep the existing sans-serif font family, background, rings, colors and screen structure.

## Round rules

The MVP is silent and untimed. There are no penalties, speed bonuses or leaderboards.

1. **First visit.** Offer Add your first notes and Try a sample set. Include a ready-to-use biology sample with six Cell Biology and four Genetics pairs. Load it on request, select both sets and keep them editable. Never silently restore deleted samples.
2. **Selection.** Show the number of checked sets and pairs. Snapshot the selected pairs when starting a session. Keep the source set on each pair. Leave the saved sets separate.
3. **Practice.** Shuffle all selected cards. Click or press Space to flip. Arrow keys move between cards, starting each on its term. Disable Previous at the beginning and offer Start quiz on the final card when eligible.
4. **Full quiz.** Shuffle all selected pairs and ask each once. Randomly assign roughly half to each direction, randomly giving either direction the extra question for odd totals. Shuffle answer positions. “Which term matches this definition?” shows “A version of a gene” and offers terms including Allele. “Which definition matches this term?” shows “Allele” and offers definitions including “A version of a gene.” These are alternative uses of one pair.
5. **Choices.** Include the correct answer and up to three distinct alternatives of the same type from the selected sets. Prefer the same topic. For two or three pairs, show two or three choices. Show the source and progress. One click locks the answer. Show text and symbols alongside colors, update the running score once and wait for Next or See results.
6. **Results.** Show the exact fraction, percentage and per-topic breakdown. Calculate bars from the unrounded fractions. Trigger brief silent confetti once on a perfect full quiz, unless reduced motion is enabled. Keep the trophy and text visible without animation.
7. **Review.** Retry only remaining misses, preserving prompts and directions. Shuffle the choices using the original full pool even for one miss. Allow unlimited retries. Show retry results separately. When none remain, offer another full round or My notes.

## Edge cases and expected behavior

These defaults resolve cases beyond the seven confirmed preferences.

| Situation | Expected behavior |
|---|---|
| Empty title, no valid pairs, missing colon or empty side | Keep the draft, disable Save and explain what to fix by line number where relevant. Ignore blank lines, trim spaces and split only on the first colon. |
| Duplicate entries | Compare without case or extra whitespace. Flag repeated terms or definitions within a set before saving. Explain which lines conflict. |
| Selected sets share a term or definition | Keep flashcards available. Block ambiguous quizzes and identify the conflicting sets so the student can edit or deselect one. Never silently drop entries. Matching detects text duplicates only, so students should check for synonyms. |
| No selection or only one pair | Disable both modes at zero. Allow flashcards at one and explain that a quiz needs two distinct pairs. Apply this rule on the last card too. |
| Very long or unusual notes | Wrap text, grow the card and allow scrolling. Display pasted markup as plain text. |
| Edited or deleted selection | Keep stable set IDs. Recalculate counts immediately. Cancel preserves the original. Deleting the last set restores the welcome screen. |
| Repeated clicks or unanswered question | Prevent double scoring, skipping and advancing twice. Enable Next only after a choice. |
| Leaving a draft or unfinished quiz | Confirm before discarding via app navigation. Request a browser warning on refresh where supported. Unfinished work does not resume. |
| Zero or perfect score | At zero, offer practice on every miss with supportive copy. At perfect, hide retry. Check the counts for perfection so rounding never triggers confetti. |
| Browser storage unavailable, full or unreadable | Warn clearly. Keep working data in memory, allow copying notes and avoid overwriting unreadable data. Never claim a failed save succeeded. |

## What survives a refresh

Use browser localStorage for saved sets and **each set's latest completed full quiz score**. Show “Last quiz” with percentage and correct/total counts on each study set card, or “No quiz yet”. A combined quiz updates each participating set separately. Sets outside the quiz keep their previous scores. Retries never update saved scores. Editing notes preserves the historical fraction, and deleting a set removes its score. Keep answers, misses, selection and retries in memory only. Older overall scores cannot be attributed to sets, so they are not displayed. Explain that clearing site data removes local records and other browsers cannot see them.

## Beginner-friendly build and test plan

Before each stage, explain its goal and the new concept in plain language. Afterward, walk through the change, demonstrate a check and record the outcome in the build log.

| Stage | What we will learn | Check before moving on |
|---|---|---|
| 1. Structure | HTML sections, labels and buttons in index.html | Find all six screens and the welcome state. |
| 2. Appearance | CSS layout, colors and focus styles in style.css | Compare with Option 6 and logo C. Check contrast, long text and zoom. |
| 3. Navigation | Functions and events in script.js | Use the keyboard to open, leave and cancel screens. |
| 4. Notes | Arrays, objects and validation | Try the sample, paste valid and malformed notes, edit and delete sets. |
| 5. Storage | Saving and reading browser data | Reload after changes and simulate a failed save. |
| 6. Flashcards | Tracking position and card side | Test one card, both directions of navigation and the last card. |
| 7. Quiz | Shuffling and filtering | Test 1, 2, 3 and 10 pairs, duplicates, both directions and rapid clicks. |
| 8. Results | Conditions and percentages | Check 0/10, 8/10 and 10/10, including reduced motion. |
| 9. Review | Filtering misses | Retry one miss and multiple misses. Reload and verify the original score remains. |
| 10. Student walkthrough | Debugging and usability | Ask a first-time user to create, combine, study, quiz and retry without coaching. |

**Worked acceptance check.** Select six Cell Biology and four Genetics pairs. Expect ten questions, five each way. Miss one per topic. Expect 5/6 and 3/4, totaling 8/10. Retry two, miss one, then retry just that one successfully. After reload, Cell Biology still shows 83% (5 of 6) and Genetics shows 75% (3 of 4). Finish a new full quiz perfectly and verify both set cards show 100% with their own correct/total counts.

## Later

Free-form AI generation comes later. Keep any future API key on a server and explain what leaves the browser.
 
Consider a choice of 5, 10, 20 or all questions.

Add optional timed play alongside untimed play. Both modes use the same scoring. Adapt the website for phones and tablets. Possible additions include PDF and photo uploads, accounts and a mobile app.

## Updated desktop mockups for review

1. [First visit and notes](FIRST_VISIT.png) — Offer a sample or a first set. Explain browser storage. Count valid pairs and confirm deletion.
2. [Study round](STUDY_ROUND.png) — Support card clicks, Space and arrow keys. Keep feedback symbols and labels. Calculate each topic bar from correct answers divided by attempts (5/6 ≈ 83.3%, 3/4 = 75%).
3. [Additional states](EXTRA_STATES.png) — Disable study actions with no selection. Flag missing separators by line number. Keep field labels and formatting help in both editor modes. Offer the quiz on the last card. Report retry scores separately.

The diagrams are visual references. Test keyboard focus, full-row selection excluding edit/delete, color contrast and long notes in the working app.
