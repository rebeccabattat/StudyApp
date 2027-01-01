# Study Sprint build log

## Study Sprint: Build Log Summary

*From the first MVP through V2 Stage 4*

### What was built

Study Sprint began as a simple study app for high school students: enter terms and definitions, save sets, practice flashcards, take untimed quizzes, see scores by set, and retry missed questions. The project used plain HTML, CSS and JavaScript so a new coder could follow the work.

V2 added a way to turn pasted notes into flashcards and questions that test understanding. Students copy an app-generated prompt into their chosen AI tool, paste the response back, review the preview, and save it under a required course. Imported questions can be studied alongside existing quizzes, with explanations, source passages, scoring and retries.

### Time spent — MVP

| MVP segment | Time |
| --- | --- |
| Planning and design | 1 hr 30 min |
| HTML, CSS and navigation | 1 hr |
| Notes, flashcards, quizzes and results | 1 hr |
| First working missed-question retries | 20 min |
| Remaining completion and polish | 1 hr 40 min |
| MVP total | 5 hr 30 min |

The final 1 hour 40 minutes is the remainder between the logged checkpoints and the reported MVP total; those later tasks were not individually timed.

### Time spent — V2

| V2 segment | Time |
| --- | --- |
| Planning + Stages 1–2: prompt and copying | 2 hr 20 min |
| Stage 3: import, validation and preview | 30 min |
| Stage 4: save and combined study | 15 min |
| V2 total through Stage 4 | 3 hr 5 min |
| Reported project time through V2 Stage 4 | 8 hr 35 min |

Reported project time is approximately 8 hours 35 minutes; actual total may be higher because unreported work is not included. The final Stage 5 walkthrough and fixes remain pending. Earlier planning reports and assistant task estimates are not added again.

## Prompts: What Worked and What Needed Revision

### Prompts that helped the build

- “Make this a simple coding experience so a new coder can understand.” This set a clear technical constraint: readable code and small steps, without unnecessary frameworks.

- “Walk me through the HTML structure as we go,” followed by similar CSS and JavaScript requests. Explanations and teaching comments made each change easier to connect to the visible app.

- “3B, keep explaining code and showing the diff” and the later lettered-stage requests. These kept implementation scoped to one reviewable step and made the changes visible.

- “Make course required so it can organize sets on My notes.” This clarified that course was essential metadata, leading to required entry, persistence and grouped sets while keeping older sets accessible.

- “Add clearer error messages and a copyable repair prompt so students don’t have to fix the JSON themselves.” This changed an error into a recovery path: preserve the response, explain the problem, and copy repair instructions into the AI conversation.

### Prompts and approaches that needed revision

- The first explanation of three AI-generation options was too technical. Questions about model downloads and keeping the app free led to the simpler copy-and-paste workflow. It avoids an app-operated paid AI integration or a large model download; the student’s chosen AI service still has its own limits.

- Early visual directions produced designs that felt too young, illustrated or distracting. Feedback such as “More mature design” and “No images on cards” narrowed the design toward readable study content.

- The initial assumption that course could be optional missed the organization requirement. The user corrected it before imported-set saving was completed.

- Requests for valid JSON and use of Gemini’s code-copy button did not reliably prevent formatting errors. Pasted outputs still contained HTML entities, line-ending backslashes, unescaped quotation marks, or altered source characters. More explicit formatting rules helped define the expected output, but did not remove the need for validation and repair.

- An early physics response was valid JSON and its quotes matched the notes, yet some questions repeated misleading source claims. The prompt was revised to omit conflicting passages. This exposed a limit: matching the source does not prove the answer is correct.

Lesson from the log: concrete constraints, examples, visible feedback and small stages worked better than relying on a single broad instruction. Prompt instructions guide an external AI; app checks enforce the import format.

## Wow Moments, Challenges and Remaining Work

### Wow moments and useful discoveries

- User-reported Cloud moment: “If this works, this is a wow moment! This would convince me to use the cloud.” After the localhost block and a stopped server were addressed, the updated Add notes page was visibly loaded on the desktop. The quote was conditional when made; the successful load was verified separately.

- The MVP’s complete 8/10 quiz → 1/2 retry → 1/1 retry sequence preserved the full-quiz score without another fix. Separate practice scores supported targeted review without rewriting the student’s recorded result.

- Scores of 83% (5 of 6) and 75% (3 of 4) appeared on separate study-set cards after refresh. Stable set IDs kept scores separate even when titles matched.

- The copy-and-paste approach made AI-assisted study possible without a paid integration built into the app. Existing flashcard and scoring code could also serve imported material, reducing duplicated work.

- These last discoveries were recorded as technical or design successes in the log; they are not presented as additional personal emotional reactions.

### Stuck or worried moments

- Seeing the current app was sometimes harder than changing it. Local file restrictions, “code execution is disabled,” localhost blocks, stopped servers and stale desktop views interrupted review. Loading the app through a local server and verifying the visible page helped distinguish a preview problem from an app problem.

- Malformed AI output repeatedly interrupted imports. Generic copying advice was insufficient. The response is now preserved, errors identify the problem, and a copyable repair prompt offers a next step without requiring students to edit JSON syntax.

- Accuracy and safety remained concerns. Imported content is rendered as plain text, and checks cover structure, limits, choices, answer references and source quotes. None of those checks guarantees factual accuracy, so students must review before saving. Pasting notes into an external AI service shares them with that provider.

- Combining question types required care: imported flashcards must not become duplicate quiz questions; manual questions still need suitable distractors; retries must retain choices and explanations without replacing full scores. Tests checked those behaviors and legacy-set loading.

---

## AI Generated Detailed chronological log

**Planning total through entry 23 — about 1.5 hours (90 minutes), estimated by the project creator.**
**Coding total for Stages 1–3 — about 1 hour combined for `index.html`, `style.css` and `script.js`, estimated by the project creator.**

**Total personal time through Stage 3 — about 2 hours 30 minutes, excluding assistant estimates.**


The assistant estimated about 22 minutes for individual tasks, including mockup generation. Those estimates overlap the planning session and should never be added to the total.

## 01 · Cloud setup and first game plan

**Assistant task estimate**  
Earlier work was untimed.

**Prompts that worked**  
- “Use $cloud-environment-onboarding:setup to set up this cloud environment” confirmed GitHub access and a clean repository containing only a README.
- “Plan mode” and “what do I need to plan” kept the work focused on design. The result was a six-screen proposal covering notes, flashcards, timed rounds, scoring and review. The timer and scoring rules are still open.

**Prompts that didn’t work**  
None reported so far. For future attempts, capture what went wrong and which revision helped.

**Wow moments**  
No personal reactions recorded yet. One idea worth trying is letting a scholar replay just the questions they missed, without a timer.

**Stuck or worried moments**  
No blocker reported. One design concern is how to keep quiz answers accurate when the notes are incomplete.

**Next step**  
Choose the first audience and a sample set of notes to walk through a round.

## 02 · Defining the first release

- **Assistant task estimate** — About one minute of planning and documentation (estimate).
- **Prompt that worked** — “Make this a simple coding experience so a new coder can understand.” This led to a plain JavaScript plan with a small flashcard exercise first.
- **What needed revision** — The initial proposal included a countdown and speed bonuses. The first release is untimed. Timed play comes later and speed never earns extra points.
- **Wow moments** — None reported yet.
- **Stuck or worried moments** — No blocker reported. The open design question is how much formatting students should need before pasting notes.
- **Next step** — Walk through a sample study set and choose the input format.

## 03 · Mixing saved notes

- **Assistant task estimate** — About two minutes estimated, including roughly one minute generating the mockups.
- **Prompt that worked** — “Select from several uploaded notes” led to checkboxes and a live term count on the existing dashboard. For now, each set comes from pasted text.
- **What needed revision** — The mockup made the correct answer look selected after a miss. Keep the original selection visible and label both answers.
- **Design discovery** — Keeping each term’s source makes it possible to show which topics need practice even in a mixed quiz.
- **Open concern** — A single term cannot provide multiple choices. Consider offering flashcards until two distinct terms are available.
- **Decisions** — Structured notes first, AI later. One point per correct answer, instant feedback, blue, turquoise and yellow.

## 04 · A more mature desktop design

- **Assistant task estimate** — About one minute estimated, including 48 seconds generating the mockup.
- **What missed** — The illustrated version felt too young and AI-generated for the desired high school audience.
- **What worked** — “More mature design” led to ruled lists, bold typography and selective highlighting in version two.
- **Design discovery** — Separate “Your answer” and “Correct” labels make a miss understandable without relying on color. No personal wow moment reported.
- **Concern** — With editing deferred, students need a chance to check pasted notes before saving.
- **Scope** — Full rounds use all selected terms. Quiz length options and editing or deleting sets remain possible later additions.

## 05 · Managing notes in the first release

- **Assistant task estimate** — About one minute estimated, including 50 seconds for the mockup.
- **What worked** — “Slightly more playful” with teal, pink and purple kept the notebook layout and added a layered flashcard design.
- **What changed** — Deferring edits and deletion missed a requirement. Both are now in the MVP plan.
- **Design discovery** — One form handles both new sets and corrections. No personal wow moment reported.
- **Concern** — Accidental deletion. Confirm the set by name before removing it.
- **Output** — Third mockup showing the library and edit form. Still in planning.

## 06 · Balancing color and illustration

- **Assistant task estimate** — About one minute estimated, including 54 seconds for the mockup.
- **Prompt that worked** — “Split difference between option 3 and option 1” paired the existing controls with small subject illustrations in Option 4.
- **What needed work** — Option 3’s colors felt disconnected. The new version repeats teal and mint across screens and limits pink and lavender to accents and supporting actions.
- **Design discovery** — The DNA icon connects the same topic across the library, flashcards and review.
- **Open concern** — Keep questions easy to scan as the illustrations return. The quiz uses labeled feedback and no subject art.

## 07 · Text-only cards and review

- **Assistant task estimate** — About one minute estimated, including 39 seconds for the mockup.
- **What missed** — The font, sizing, title and underlines in earlier designs distracted from the study material.
- **What worked** — “No images on cards” led to a two-screen concept showing both answers side by side.
- **Concern and discovery** — The illustrations implied image generation for arbitrary notes. Keeping each missed answer with the original question gives the review screen everything it needs locally.
- **Open choice** — The concept changes title styling and keeps Study Sprint as the working name.

## 08 · Compact flashcards and review

- **Assistant task estimate** — About one minute estimated, including 25 seconds for the mockup.
- **What missed** — Option 5 left too much empty space.
- **What worked** — “Needs some embellishment” inspired a subtle dot grid and layered paper edges in Option 6.
- **Design discovery** — A progress meter adds color while showing how far the scholar has come.
- **Concern** — Test the shorter card with multi-line definitions before settling on its size.

## 09 · Logo exploration

- **Assistant task estimate** — About half a minute estimated.
- **What worked** — Keeping the Option 6 header consistent made three logo concepts easy to compare.
- **What missed** — The three stripes need replacing.
- **Design discovery** — The checked cards echo both flashcards and quiz feedback.
- **Open concern** — Check legibility at small sizes once a mark is chosen.

## 10 · Curved S

- **Assistant task estimate** — About half a minute estimated.
- **What worked** — “More curvy and with all 3 colors” turned the angular two-color S into a flowing ribbon.
- **Design discovery** — The teal center connects the pink and purple ends to the title.
- **Open concern** — The header preview shows the smaller mark. Favicon size remains untested.

## 11 · Both initials

- **Assistant task estimate** — About half a minute estimated.
- **What changed** — “Should have 2 S” replaced the single initial with two curved ribbons, one for each word.
- **Design check** — Both letters remain distinct in the header preview. Favicon size remains untested.

## 12 · Interwoven initials

- **Assistant task estimate** — About half a minute estimated.
- **What missed** — Placing two letters side by side lost the compact shape of the original.
- **What worked** — Returning to the folded S and layering the ribbons created one compact mark.
- **Concern** — The second S may be subtle at small sizes.

## 13 · Logo feedback

- **Assistant task estimate** — Under one minute estimated.
- **What missed** — The interwoven logo was rejected. Clarify how the initials fit together before another draft.

## 14 · Flat double-S options

- **Assistant task estimate** — About half a minute estimated.
- **What worked** — “Slightly offset and overlapping” gave four variations in teal, pink and purple.
- **Discovery** — B uses purple where the letters meet, keeping both initials visible.
- **Concern** — D reads as one S. No final selection yet.

## 15 · Comparing A and C in the header

- **Assistant task estimate** — About half a minute estimated.
- **What worked** — Keeping the header constant made it easier to compare A, a rounded variation and C.
- **Concern** — The middle version makes the second initial harder to see. A and C remain candidates.

## 16 · Rounding option C

- **Assistant task estimate** — About one minute estimated.
- **What worked** — “I like C, make it more curved” kept the offset colors and softened the four ends in the rounded logo.
- **Open check** — Review the new curves at header size.

## 17 · Original Option C selected

- **Assistant task estimate** — Under one minute estimated.
- **Decision** — The rounded tips missed the mark. Keep the original Option C shown in the bottom row.

## 18 · Six-screen walkthrough

- **Assistant task estimate** — About two minutes estimated.
- **What worked** — Combining Option 6 with the original C produced a six-screen board for one ten-term session.
- **What missed** — The first pass rounded the logo and marked the correct answer as selected. The revision restored angled tips and removed conflicting radio buttons.
- **Design discovery** — The same missed term appears in immediate feedback and review. The two topic scores total 8/10.
- **Open check** — The shared form is shown in edit mode. Empty-state instructions still need testing when coding begins.

## 19 · First-time student walkthrough

- **Assistant task estimate** — Under one minute estimated.
- **What worked** — Reviewing the six screens as a first-time visitor highlighted the clear answer comparison and retry action.
- **Concern** — The filled editor hides the biggest first-use question. How should a student format their notes?
- **Next check** — Observe a student creating a set and retrying a miss without coaching. This review used static mockups only.

## 20 · First visit through retry

- **Assistant task estimate** — About three minutes estimated, including two minutes generating three boards.
- **What worked** — Showing several states of the same screens made room for instructions and error recovery.
- **Design discovery** — Showing 2/2 on retry alongside the original 8/10 makes progress visible.
- **Concern** — The drawn bars are approximate and the editor layout varies. Use calculated widths and one consistent form when building.

## 21 · Results trophy

- **Assistant task estimate** — About one minute estimated.
- **What worked** — Placing a gold trophy beside “Nice work!” adds a celebration while keeping study cards text-only.

## 22 · Planning quiz behavior

- **Assistant task estimate** — Under one minute estimated.
- **What worked** — Walking through a one-question retry exposed a gap in how to choose wrong answers.
- **Open question** — Confirm how to handle small sets and ambiguous definitions before coding.

## 23 · Final MVP plan

- **Assistant task estimate** — About two minutes estimated.
- **What worked** — The seven answers settled mixed questions, simple flashcards, one latest score, silent play, perfect-score confetti, biology samples and step-by-step teaching.
- **What needed revision** — The older plan still specified one question direction and self-ratings. Both are corrected.
- **Discovery** — A single missed question can still offer several choices by using the full original pool.
- **Concern** — Repeated definitions can create two valid answers. The plan flags exact conflicts and documents the limits of text matching.
- **Status** — Planning only. The walkthrough and test cases remain to be run after implementation.

## 24 · Stage 1 — HTML structure

- **Time** — About two minutes of assistant work estimated.
- **Prompt that worked** — “Walk me through the HTML structure as we go” led to six numbered sections with teaching comments in [index.html](index.html).
- **What changed** — One shared header and a temporary menu link to a scrollable preview. Welcome and sample sets share My notes. The editor, flashcards, quiz, results and review use sample content. Saving and scoring are disabled.
- **Discovery** — A summary inside details lets students reveal a definition with Space before we write JavaScript.
- **Stuck moment** — Chromium blocked direct local file navigation. Loading the same markup into the test page worked.
- **Verified in Chromium** — Six named regions, visible welcome, unique IDs, valid link targets, connected labels, jump to editor, typing, keyboard reveal and both topic meters passed.
- **Next** — Stage 2 adds CSS. Stage 3 will switch screens. Later stages connect notes, progress and retries.

## 25 · Viewing the HTML

- **Obstacle** — The workspace reported that code execution was disabled.
- **Solution** — Saved a local plain-text snapshot and verified it matches the Stage 1 HTML.
- **Assistant task estimate** — Under one minute.

## 26 · GitHub cleanup

- **Assistant task estimate** — Under one minute.
- **What changed** — Archived design drafts locally and kept the duplicate HTML snapshot local. The four current design boards show the chosen logo.
- **Lesson** — Check the staged files before pushing so the repository only contains current references.

## 27 · Stage 2 — Styling the six screens

- **Time** — About 3 minutes of assistant work.
- **Prompt that worked** — “Walk me through the CSS as we go and keep updating the build log.”
- **What changed** — Linked style.css from index.html, recreated the double S logo in SVG and styled all six sections. Numbered comments explain the CSS.
- **Wow moment** — Several shadows on one card create a stack of paper without extra HTML.
- **Stuck moment** — The corner decoration touched “My notes” in the screenshot. Moving the rings outward cleared the link.
- **Verified in Chromium** — Keyboard focus, sample navigation, checkbox selection, definition reveal and score meters passed. Long words fit without horizontal page scrolling at five widths from 320 to 1280 pixels.
- **Next** — Stage 3 uses JavaScript to show one screen at a time. Saving and scoring remain disabled.

## 28 · Stage 3 — One screen at a time

- **Time** — About 2 minutes of assistant work, estimated.
- **Prompt that worked** — “Walk me through the JavaScript as we go and keep updating the build log.”
- **What changed** — Added script.js and connected it with defer. The URL selects a screen, and the browser moves keyboard focus to its heading. My notes starts with the welcome message and shows the sample library on request.
- **Wow moment** — Switching screens with hidden keeps checkbox choices in memory while browser Back and Forward still work.
- **Concern** — Leaving the editor could lose a draft. The editor now asks before discarding text and requests a browser warning on refresh where supported.
- **Stuck moment** — Chromium blocked local file URLs. The test served the same files through a test URL. A test expecting /#editor also needed to include index.html in its URL.
- **Verified in Chromium** — One visible screen through all six views, keyboard open and cancel, selection controls, Back and Forward, keeping and discarding text, unknown links and reloading the quiz preview.
- **Next** — Stage 4 adds note parsing and editing. Preview questions and scores are still fixed examples.

## 29 · Stage 4 — Creating and editing notes

- **Time** — Roughly 4 minutes of assistant work. Personal time for Stage 4 is unreported. The creator's estimate through Stage 3 remains 2 hours 30 minutes.
- **Prompt that worked** — “Walk me through the JavaScript as we go and keep updating the build log.”
- **What changed** — An array holds editable study sets. Each set has a stable ID and an array of term and definition pairs. Typing updates a preview and line-specific feedback. Saving, deleting and selecting sets update the library totals.
- **Wow moment** — Finding only the first colon keeps a time like 9:30 intact. The sample biology sets use the same parser as pasted notes.
- **Challenge** — A separate quiz link on the flashcard preview could bypass selection rules. Both buttons now share the same check. Overlapping sets still allow flashcards.
- **Browser checks** — Tested blank names, missing separators, empty sides, repeated text, literal markup, draft cancellation, edits, deletion confirmation, selection counts, conflicting sets, the ten sample pairs and refresh.
- **Next** — Stage 5 adds browser storage. Refreshing clears the sets for now. Study rounds still use fixed examples.

### Stage 4 changes by file

- **`index.html`** — Replaced fixed sample rows with a reusable study set template. Added a live card preview and a warning that refreshing clears notes.
- **`script.js`** — Added creation, editing, confirmed deletion and selection totals. The editor flags duplicate terms or definitions by line number. When selected sets overlap, both quiz buttons stay disabled and the message names the conflicting sets. Flashcard previews remain available.
- **`style.css`** — Put each validation message on a separate line and made long previews scrollable.
- **`BUILD_LOG.md`** — Recorded the Stage 4 browser checks and the creator’s combined hour of coding across Stages 1–3.

## 30 · Stage 5A — Keeping study sets after refresh

- **Time** — About 2 minutes of assistant work, estimated. Personal time for this step is unreported.
- **Prompt that worked** — “Make small changes at a time, walk me through the JavaScript as we go.”
- **What changed** — Added loadSets first, then saveSets. Sets stay in this browser. Checkbox selections reset on reload.
- **Wow moment** — Restoring set 7 also reserved ID 8 for the next set.
- **Concern** — A failed read could lead to overwriting saved notes. The app pauses writes when it cannot read the library and warns students to copy temporary work.
- **Verified in Chromium** — Sample import, creation, editing and deletion survived reloads. Simulated blocked access, damaged JSON and failed writes showed warnings while the page remained usable.
- **Later** — Store the latest completed full quiz score once real scores are available. Never save the fixed example score.

## 31 · Stage 6A — Preview the first selected flashcard

- **Time** — About one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “Make small changes at a time, walk me through the JavaScript as we go.”
- **What changed** — startFlashcards builds a temporary deck from checked sets. showCard(0) displays the first term, topic and progress.
- **Wow moment** — The existing HTML handles both clicking and pressing Space to reveal the definition.
- **Concern** — A previous answer could stay visible. Closing the details element on each card prevents that.
- **Chromium checks** — Verified 10 sample terms, 4 Genetics terms, no selection and one custom term. Markup displayed as text, and the time 9:30 stayed intact.
- **Next** — Connect Previous and Next to showCard, then add keyboard navigation and shuffling in separate steps.

## 32 · Stage 6B — Previous and Next

- **Time** — About one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “6b” referred to the planned button navigation step.
- **Discovery** — Both buttons reuse showCard, so moving in either direction hides the answer and updates progress.
- **Edge case** — A single card is both first and last. Both buttons stay disabled.
- **Verified in Chromium** — Traversed all 10 sample cards forward and back, checked the topic transition, reopened at card one and tested a one-card set.

## 33 · Stage 6C — Arrow key navigation

- **Time** — Under one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “6c” identified the keyboard navigation step.
- **Discovery** — Calling click() on the existing buttons also respects their disabled state.
- **Concern** — Keyboard shortcuts could interfere with editing notes. The listener only handles unmodified left and right arrows on Flashcards.
- **Verified in Chromium** — Both directions, first and last card limits, Space to reveal on a focused card, hiding the answer on advance, Shift+Right and cursor movement in Notes.

## 34 · Stage 6D — Shuffle flashcards

- **Time** — Under one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “6d” identified the planned shuffle step.
- **Discovery** — Fisher–Yates swaps whole cards, keeping each term with its definition and topic.
- **Concern** — Shuffling during navigation would make Previous unreliable. Shuffle only when the temporary deck is ready.
- **Verified in Chromium** — Four sessions produced four orders with all ten sample cards intact. Previous returned to the first card after Next, the source sets stayed unchanged and a single card stayed in place.

## 35 · Stage 6E — Final card and quiz transition

- **Time** — Under one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “6e” selected the final flashcard step.
- **Discovery** — One last-card check controls both Next and the closing options.
- **Concern** — A one-card deck or overlapping sets cannot start a quiz. The final card explains why and links back to My notes.
- **Verified in Chromium** — Navigated ten cards, stepped back and returned, opened the quiz preview and tested both blocked cases. Stage 7 will replace the fixed quiz example.

## 36 · Stage 7A — First generated quiz question

- **Time** — About two minutes of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “stage 7” started question generation. “push 6e” published only the prior step.
- **Discovery** — The same deck builder serves both modes. Each question uses an answerKey to choose terms or definitions.
- **Concern** — Small sets need fewer choices or alternatives from other selected sets. Each question includes its answer once and prefers its own set.
- **Chromium checks** — Tested entry from My notes and the final card, both directions, 2, 3 and 10 pairs, and blocked one-pair and duplicate selections.
- **Next** — Enable answering and immediate feedback. The preview currently displays only the first question.

## 37 · Stage 7B — Immediate answer feedback

- **Time** — About one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “7b, explain” focused on the first answer and how it gets locked.
- **Discovery** — card[answerKey] looks up either the term or the definition with the same line of JavaScript.
- **Concern** — Repeated clicks could replace a choice. Record the first answer, disable all buttons and reject further changes.
- **Verified in Chromium** — Tested right and wrong answers in both directions, keyboard and mouse selection, repeated clicks and clearing feedback on a fresh preview.
- **Next** — Advance to the next question and track the running score.

## 38 · Stage 7C — Next question

- **Time** — About one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “7c, explain” focused on moving through a round.
- **Discovery** — Each new question replaces the Next button’s click handler, so only the current index is used.
- **Concern** — Rapid clicks could skip a question. Each prompt disables Next until answered. The final answer keeps feedback visible and marks the quiz complete.
- **Verified in Chromium** — Completed 10- and 4-question rounds with Enter and repeated clicks, checking counts, feedback reset, answer records and the final button.
- **Next** — Running score in Stage 7D.

## 39 · Stage 7D — Running score

- **Time** — Under one minute of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “7d, explain” focused on counting one point per correct answer.
- **Discovery** — Since questions cannot be skipped, index + 1 gives the number answered immediately after a choice.
- **Concern** — Repeated clicks could award extra points. The existing answer lock runs before the score changes.
- **Verified in Chromium** — Checked every answer in 10/10, 0/10 and 8/10 rounds, including duplicate clicks, advancing and resetting for a new quiz.

## 40 · Stage 7E — See results

- **Time** — About two minutes of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “7e, explain” connected the final answer to Results.
- **Discovery** — every() checks whether all questions have answers. A separate length check prevents an empty round from qualifying.
- **Concern** — The old example score and topic bars could misrepresent real performance. Replaced them with the completed round’s actual score. Added a warning before leaving an unfinished round.
- **Stuck moment** — The test expected /#quiz instead of /index.html#quiz. Corrected the test URL.
- **Verified in Chromium** — Direct Results link without a round, canceled exit, disabled navigation before answering, final feedback, Enter to see results, 10/10, 0/10, 8/10 and return to My notes.
- **Next** — Stage 8 adds percentages and topic breakdowns.

## 41 · Stage 8 — Results and latest score

- **Time** — About three minutes of assistant work, estimated. Personal time for this stage is unreported.
- **Prompt that worked** — “Do all of 8 together this time rather than breaking it into sections.”
- **What changed** — Results show a fraction, percentage, topic meters and a link to actual misses. Perfect rounds offer another quiz and brief silent confetti unless reduced motion is on. My notes shows the latest completed full score.
- **Discovery** — Grouping by set ID keeps the bars separate even if two sets share a title. Only the overall counts need browser storage.
- **Concern** — Rounding could make 200/201 look perfect. The display uses >99% in that case and checks exact counts for celebration.
- **Verified in Chromium** — 0/10, 8/10 with 5/6 and 3/4 topic bars, 9/10, 10/10, actual missed question counts, reduced motion, revisiting Results, reload, failed writes, damaged score data and a simulated 200/201 result.
- **Next** — Stage 9 adds missed-question retries with separate scores.

### 42. Personal time through Stage 8

The creator reported about 1 additional hour since the Stage 3 time update. That brings personal time to about **3 hours 30 minutes**, including 1.5 hours of planning and 2 hours of coding and review. Assistant estimates are excluded.

### 43. Stage 9A — Reuse the missed-question filter

- **Change** — Added `getMissedQuestions()` and used it in `showMisses()`. Review keeps its existing behavior. Retry controls come in a later step.
- **Learning** — `.filter()` returns a new array of questions whose chosen answer differs from the correct answer. It preserves the original list and question objects.
- **Prompt that worked** — Take only the first step of Stage 9 and explain each change.
- **Discovery** — One shared filter can supply both review and retry rounds.
- **Challenge** — Used the dedicated editing tool, but cannot guarantee that the chat interface displays its hover diff. Provided the code diff directly as well.
- **Checks** — JavaScript syntax and whitespace checks passed. Tested mixed answers, all correct, an empty list and preservation of the original list. No browser walkthrough for this refactor.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 30 minutes.

### 44. Stage 9B — Prepare fresh retry questions

- **Change** — Added `buildRetryQuestions()` on the existing `stage-9-review` branch. It copies the missed questions, preserves their cards, prompts and answer directions, and clears each copy's chosen answer. The retry button will be connected in the next step.
- **Learning** — `.map()` makes a new list. Explicit object properties make a separate question object for each retry, so answering it leaves the completed round's answer intact. Card data is shared and only read.
- **Prompt that worked** — Do 9B, explain the changes and keep the same branch.
- **Discovery** — A retry can preserve the exact question without changing its original answer record.
- **Concern** — Browser navigation and separate retry scores still need implementation before enabling retries in the interface.
- **Checks** — JavaScript syntax and whitespace checks passed. Checked multiple, single and zero misses, preserved prompts and directions, and independent answer records. No browser walkthrough because the helper is not connected to the interface yet.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 30 minutes.

### 45. Stage 9C — Connect missed-question retries

- **Change** — Added the review screen's retry link and connected it to `startRetry()` on the same `stage-9-review` branch. Retry rounds use fresh question copies, shuffle their order and reset the running score. Results are labeled as retry results.
- **Learning** — An `isRetry` boolean controls saving and celebration. `quizPool = deck.slice()` preserves the original full answer pool for every retry. The retry route requires a completed round with misses and entry from Review.
- **Prompt that worked** — Do 9C, explain the changes and keep the same branch.
- **Discovery** — The existing quiz screen can handle multiple practice rounds with the same question-rendering code.
- **Concern** — This step includes score protection and result labels so the newly enabled button provides a complete practice round. Broader navigation, interrupted-round and keyboard checks remain for subsequent polish.
- **Checks** — Syntax and whitespace checks passed. Chromium completed an 8/10 quiz, a 1/2 retry and a successful single-miss retry. Verified original prompts and directions, four answer choices even for one miss, separate result labels, no retry confetti, unchanged stored full-quiz score and 8/10 after reload. No page errors.
- **Time** — About 4 minutes of assistant work, excluded from the creator's reported 3 hours 30 minutes.

### 46. Personal time update after Stage 9C

The creator reported another 20 minutes of personal work. Recorded personal time is now about **3 hours 50 minutes**, including 1 hour 30 minutes of planning and 2 hours 20 minutes of coding and review. Assistant estimates are excluded.

### 47. Stage 9D — Check retry navigation and keyboard use

- **Change** — Kept `stage-9-review`. Leaving an unfinished round now checks whether the requested address differs from `currentHash`, including switching from retry to full quiz. Cancelling restores `currentHash` instead of always restoring `#quiz`.
- **Learning** — `currentHash` remembers the address of the displayed screen. The browser changes `window.location.hash` before calling our navigation handler, so comparing them identifies a navigation attempt.
- **Prompt that worked** — Do 9D, explain the changes and keep the same branch.
- **Discovery** — Retry links and full quiz links share a screen, so comparing screen names missed a change that could reset practice progress.
- **Stuck moment** — The initial browser check failed because cancelling an exit restored `#quiz` instead of the original `#retry` address. Fixed the address restoration and expanded the confirmation condition.
- **Checks** — Chromium passed cancelling a retry exit, cancelling Back, cancelling a switch to full quiz, confirming exit, Back/Forward after abandonment, refresh during retry, direct retry links, remaining-miss retries, a perfect round, starting a new ten-question full quiz and saving 10/10. Keyboard Tab and Enter reached and activated retry, the focus outline measured 3px and focus moved to the new heading. The Stage 9C sequence also passed again, including saved 8/10 after reload. No page errors. Syntax and whitespace checks passed.
- **Limit** — Automated browser checks used Chromium. Other browsers and a human keyboard walkthrough remain for the student walkthrough stage.
- **Time** — About 4 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes.

### 48. Stage 9E — Final review acceptance checks

- **Change** — Kept `stage-9-review`. Updated this log with the final Stage 9 acceptance results. No application code changes were needed.
- **Learning** — Acceptance checks follow a complete student journey and verify visible results alongside saved data. The shared missed-question filter, fresh retry copies and `isRetry` score guard worked together as planned.
- **Prompt that worked** — Do 9E, explain the changes and keep the same branch.
- **Checks** — Chromium selected the six-term Cell Biology and four-term Genetics sets. Verified ten questions, five in each direction, 8/10 with topic scores 5/6 and 3/4, a 1/2 retry and a successful 1/1 retry. Prompts and directions were preserved, the single-miss retry had four choices, and practice showed no confetti. After reload the saved score remained 8/10. A new perfect full quiz included all ten questions, celebrated and saved 10/10 through reload.
- **Edge cases** — A 0/10 round displayed and retried all ten misses without replacing its saved score with the practice result. A one-term set supported flashcards and disabled the quiz. Two distinct one-term sets with identical titles produced separate topic meters, a two-question quiz and a working single-question retry with two choices. No page errors.
- **Correction** — Earlier chat guidance suggested a one-term full quiz was possible. The existing selection rule requires at least two terms for a full quiz. A retry can contain one miss because it retains the original full answer pool. No selection rule was changed.
- **Wow moment** — The complete 8/10 to 1/2 to 1/1 practice sequence preserved the full-quiz score without needing another fix.
- **Limit** — These were automated Chromium checks. The human first-time student walkthrough and other-browser checks remain for Stage 10.
- **Time** — About 3 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes.

### 49. Last quiz scores by study set

- **Request** — Replace the overall last-quiz display with the approved per-set score concept. Kept the existing `stage-9-review` branch and made focused changes to storage, card rendering and styles.
- **Change** — Each set stores an optional `lastQuiz` fraction. Completed full quizzes group questions by stable set ID and update only participating sets. Cards display Last quiz, a percentage and correct counts, or No quiz yet. Removed the overall library score and updated the project plan.
- **Learning** — `.filter()` groups each set's questions and counts correct answers. Optional score fields let existing saved notes load without migration. The notes and scores share one storage write.
- **Decisions** — Edits preserve historical scores, deletion removes the set and its score, and retries never change them. The previous overall score cannot be split reliably, so older sets show No quiz yet until a new full quiz. The existing page layout is retained with a score section on each card.
- **Prompt that worked** — Show a mockup first, then add the approved per-set Last quiz score.
- **Wow moment** — The sample quiz displays 83% (5 of 6) and 75% (3 of 4) on separate cards after refresh.
- **Concern** — Damaged optional scores must not block loading valid notes. Invalid score fields are discarded while the notes remain usable. Failed saves show a warning and retain the current scores in memory.
- **Checks** — Chromium passed combined and single-set quizzes, preservation of unquizzed sets, retries, reload, historical scores after edits, deletion, identical titles, invalid score fields, legacy overall data, zero/perfect scores and failed saves. No page errors. Inspected the rendered desktop cards. Syntax and whitespace checks passed.
- **Time** — About 6 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. No changes pushed.

### 50. Results encouragement threshold

- **Request** — Show Nice work and the trophy only when more than half the answers are correct.
- **Change** — Added `moreThanHalf = score > total / 2`. Full quizzes at half or less show Round complete. The trophy is hidden at half or less on full quizzes and retries. Perfect full quizzes retain Perfect score; retries retain Practice complete.
- **Learning** — Compare exact counts before rounding percentages. The trophy has its own ID so JavaScript can toggle its `hidden` property.
- **Checks** — Chromium verified 0/10, 4/10, 5/10, 6/10, 10/10, retry scores 1/2 and 2/3, plus 100/201 and 101/201 to test rounding boundaries. Syntax check passed.
- **Discovery** — A percentage that rounds to 50% can still be above half. Exact counts handle both sides correctly.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Kept stage-9-review; saved locally without pushing.

### 51. Match the approved My notes card layout

- **Feedback** — The implemented per-set scores did not look like the approved mockup. The earlier implementation retained the stacked library layout instead of carrying through the card design.
- **Change** — Updated My notes to use a three-column desktop card grid, large teal scores, separate titles and term counts, Edit/Delete controls in the upper corner, pastel paper edges and a shared study action bar. Added the warm background and restrained purple dots on this screen. Preserved the existing logo and scoring behavior. Cards stack at narrower widths.
- **Learning** — CSS Grid lays out the cards with equal-width columns. Dedicated classes for titles, counts and score captions let JavaScript update content without relying on element order.
- **Decision** — Omitted the mockup's subject badges because the app has no subject/category field. Preserved the existing browser-storage notice. No new note metadata was invented.
- **Prompt that worked** — Compare the implemented page to the approved mockup and correct the visual mismatch.
- **Checks** — Per-set score browser checks still pass, including retries, reload, edits, deletion and failed writes. Inspected a rendered desktop screenshot with two scored sets and an unquizzed set. Verified three columns at 1440px, a stacked layout at 640px and no horizontal overflow with a long title. Syntax and whitespace checks passed.
- **Time** — About 5 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Kept stage-9-review; changes saved locally without pushing.

### 52. Preview the new tiles with the original background

- **Request** — Show the new tile layout with the original light teal dotted background and corner rings.
- **Change** — Removed the My notes background overrides from style.css. The original shared background and both corner rings now display behind the new tiles and bottom action bar.
- **Learning** — Removing the overrides allows the existing body and pseudo-element rules to apply again.
- **Checks** — Refreshed shared Chrome and visually confirmed the teal dots, both ring corners, tiles and action bar. Whitespace check passed.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Local preview only; no push or merge.

### 53. Give My notes more side spacing

- **Request** — Add side spacing so My notes stays clear of the corner rings.
- **Change** — Reduced the My notes header and main width from 92% to 84%, increasing the minimum side margins from 4% to 8%. Kept the existing maximum width.
- **Learning** — A narrower centered container adds equal space on both sides without changing the card contents.
- **Checks** — Refreshed the shared desktop preview and visually confirmed the cards and action bar sit clear of the rings. Whitespace check passed.
- **Time** — About 1 minute of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 58. Clean up CSS without changing appearance

- **Request** — Remove redundant styling, explain the outdated mockup comment and keep the design pull request unmerged.
- **Change** — Removed the duplicate notes-form shadow, the obsolete library heading rule, the overridden library fieldset margin and label padding, an ineffective label flex setting, and mutually overriding selected-label colors. Kept the final helper-text color with its own rule. Replaced the stale comment with “My notes tiles, per-set scores and study action bar”.
- **Learning** — Shared rules already provide some styles. Earlier declarations overridden by later rules can be removed after verifying the final appearance.
- **Concern** — The first comparison caught a helper-text color change; restored the original color before completing the cleanup. Fixed random quiz content in the comparison fixture so screenshots compare the same questions.
- **Checks** — All 12 screenshots matched exactly before and after cleanup: six screens at 1280px and 640px. Whitespace check passed.
- **Pull request** — Left the existing pull request untouched. It can stay open for revisions or be closed without merging if the creator wants to abandon it.
- **Time** — About 4 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 54. Remove the quiz scoring notice

- **Request and change** — Removed “The quiz includes all selected terms. Each correct answer earns one point.” from the page notice in index.html.
- **Learning** — Removing the paragraph changes the displayed copy while preserving quiz behavior.
- **Time** — Less than 1 minute of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 55. Use My notes alignment across all screens

- **Request** — Keep the logo in its My notes position on every screen and align the page headings with it.
- **Change** — Applied the shared `width: min(84%, 76rem)` container to the header, notice and main on every screen. Removed the narrower header rule, mobile header override and My notes-only width override.
- **Learning** — One shared container rule prevents screen-specific widths from moving the logo and page headings.
- **Checks** — Chromium measured matching logo and heading left edges and a stable logo position across all six sections at 1440px, 1244px and 640px. Refreshed shared Chrome and visually confirmed Add notes matches the My notes alignment. Whitespace check passed.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 57. Give every white content panel a colorful shadow

- **Request** — Results was missing a colorful shadow; audit the other white boxes too.
- **Change** — Made lavender paper shadows the default for shared content panels, covering Results and missed-question review cards. Even review cards use pink shadows to match their existing pink accents. Existing welcome, flashcard, study tile, form, quiz and action bar shadows remain colorful.
- **Learning** — A shared surface rule covers future panels too. Buttons, text fields and answer-choice controls keep their control styling.
- **Checks** — Chromium inspected computed shadows for the welcome panel, study tiles, action bar, notes form, flashcards, quiz, Results and both review-card colors. Whitespace check passed.
- **Time** — About 1 minute of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 56. Add paper shadows and contain the quiz question

- **Request** — Give the Add notes form and quiz box colorful shadows and place the quiz question inside its white box.
- **Change** — Added lavender and pink paper shadows to the notes form and quiz fieldset. Floated the quiz legend inside the padded fieldset and cleared the answers below it, preserving the accessible fieldset/legend relationship.
- **Learning** — Legends normally sit across a fieldset border. Floating the legend changes its visual placement; `clear: both` keeps the choices below it.
- **Checks** — Chromium verified that the question stays inside the box at 1440px and 640px, answers stay below it, no horizontal overflow appears, and answer feedback and Next still work. Whitespace check passed.
- **Preview** — Shared Chrome has an active quiz, so it was left unrefreshed to preserve progress. Updated styles load on the next refresh.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.

### 60. Add course fields and matching course badges

- **Request** — Add a Course field to Add notes and highlight the course on My notes in the tile's shadow color, following the mockup.
- **Change** — Added an optional labeled Course field shared by Add and Edit. Saved it with each study set, restored it when editing, and included course changes in draft confirmation. Older notes default to an empty course. Course badges appear above tile titles and hide when empty.
- **Learning** — Each tile now defines `--paper-color`; its shadow and course badge both use that variable, so their colors always match. Course labels use `textContent` to display input safely as plain text.
- **Decision** — Course is optional. Existing notes retain their content and scores without needing a course added. Course colors follow the tile position, as the existing shadow colors do.
- **Checks** — Chromium passed adding/editing courses, trimming whitespace, storage reload, course-only draft confirmation, cancellation, clearing badges, matching all three shadow colors, markup displayed as text and long-course wrapping at 640px. No page errors. Syntax and whitespace checks passed.
- **Time** — About 4 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally on design-updates-css-cleanup without pushing.


### 61. Match notes-card typography and spacing to the mockup

- **Request** — Adjust only typography and spacing on notes cards; keep everything else the same.
- **Change** — Increased title size and weight, term counts, course badges, Last quiz labels, score percentages and captions. Tightened the title line height and the space around the score divider. Kept the existing font family, colors, shadows, page alignment, bottom bar and all other screens.
- **Learning** — Card-specific selectors let us refine text hierarchy without changing global heading styles. Font size, weight, line height and letter spacing work together.
- **Checks** — Inspected a desktop screenshot with scored and unquizzed cards. Chromium confirmed text stays within cards and no horizontal overflow occurs at 1440px, 1100px and 640px. Whitespace check passed.
- **Time** — About 3 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.


### 62. Apply the mockup's typography and spacing across screens

- **Request** — Extend the card typography and spacing approach to all screens.
- **Change** — Added shared CSS variables for responsive page headings, panel headings and large scores. Applied them to page titles, panel titles, flashcards, Results and notes cards. Adjusted body and helper text, wordmark size, quiz/review questions, panel padding and button spacing. Kept the existing font family, colors, shadows, background, rings, alignment and screen structure.
- **Learning** — Shared CSS variables keep repeated type sizes consistent. Screen-specific styles remain where content needs a different emphasis, such as course labels versus a quiz question.
- **Checks** — Chromium verified consistent heading sizes and alignment with no horizontal overflow across six screens at 1440px, 1100px and 640px. A long quiz question stayed within its white panel. Inspected Quiz and Results screenshots. Course editing/storage checks and per-set score/retry checks passed again. Syntax and whitespace checks passed.
- **Limit** — The image mockup supplies visual proportions, not an exact font specification; the existing system sans-serif family is retained.
- **Time** — About 4 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally without pushing.
### 59. Hide duplicate visible quiz feedback

- **Request** — Remove the extra visible Correct/Incorrect message while preserving the screen-reader announcement.
- **Change** — Added a reusable `visually-hidden` CSS class to the existing `#quiz-feedback` status paragraph. Kept the live status role and JavaScript text updates, plus the visible Correct answer and Your answer labels.
- **Learning** — Clipping a small, absolutely positioned element hides it visually without removing it from the accessibility tree. `display: none` or the `hidden` attribute would also remove the announcement from assistive technology.
- **Checks** — Chromium verified both answer outcomes, clipped styling, feedback text in the accessibility tree, visible answer labels and clearing the announcement on Next. Whitespace check passed. Actual spoken output was not tested with a screen reader.
- **Time** — About 2 minutes of assistant work, excluded from the creator's reported 3 hours 50 minutes. Saved locally on design-updates-css-cleanup without pushing.

## 42 · Next-version planning — pasted notes and external AI

- **Time** — Approximately 30 minutes of planning, reported by the user. Assistant work was not separately timed.
- **Log updated (ET)** — 2026-12-30 11:03 PM EST. This is the update timestamp; the planning session start and end were not recorded. Use Eastern Time timestamps (EST or EDT as applicable) for future entries.
- **Prompts that worked** — “Don't do it yet, need to plan” established planning before implementation. “no cost to me or students, text based pdf, test understanding” clarified the constraints. Asking about copying a prompt into an AI tool led to the selected approach. “Should the next version have them paste notes in rather than pdf” simplified the first milestone.
- **What did not work** — The initial response moved toward implementation before planning was agreed. No app code changed; a feature branch was created. The first explanation of three generation options needed simpler examples and clarification of what a browser model download means. No generation prompt has been tested yet, so its quality is still unknown.
- **Decision** — Start with pasted notes, copy a prepared prompt into the student's chosen AI tool, paste its response back, then validate, review, edit and save. Add one text-based PDF later through the same notes field. Generate quantities based on distinct concepts, with optional ceilings up to 40 flashcards and 40 multiple-choice questions; never force those totals.
- **Wow / discovery moment** — The copy-and-paste workflow makes AI-assisted study sets possible without integrating a paid API or downloading a large browser model. This was a useful planning discovery; no personal emotional reaction was reported.
- **Stuck / worried moments** — Choosing between rules, browser models and hosted AI was unclear at first. Free AI tools still have their own limits. Large responses may be truncated, and forcing 40 of each item could produce repetition. Review is needed because valid formatting does not guarantee accurate content. Students share notes with their chosen provider when they paste the prompt there.
- **Verified** — PROJECT_PLAN.md now records the agreed flow, quantity limits, editable previews, validation, staged implementation and PDF deferral. Documentation diff passed whitespace checks. No app code or generation behavior was implemented or tested.
- **Next** — Continue planning as requested. During future work, keep logging time, successful and unsuccessful prompts, discoveries / wow moments, and stuck or worried moments. Attribute personal feelings only when reported.

## 43 · Planning decisions — combined quizzes

- **Timestamp (ET)** — 2026-12-30 11:08 PM EST.
- **Time** — About two minutes of assistant documentation work, estimated. Additional personal planning time unreported; the earlier approximately 30 minutes remains recorded separately.
- **Prompt that worked** — “Let's go with your recommendations. except should be able to study existing quizzes with imported understanding quizzes.” Approved the remaining recommendations and clarified combined study.
- **Decision** — Plan batches of up to 20 flashcards and 10 understanding questions, with note-based quantities and set limits of 40 each. Add editable review, draft preservation, repair prompts, long-note warnings and manual prompt testing. Combine legacy questions and imported understanding questions in one shuffled round with shared scoring and missed-question review.
- **Prompts that did not work** — No generation prompt tested in this step.
- **Wow / discovery** — Existing and imported questions can share the study flow while retaining their respective answer choices. No personal reaction reported.
- **Stuck / worried** — Mixing question types needs explicit rules to avoid double-counting imported flashcards and to preserve legacy distractor requirements. Recorded these rules in the plan.
- **Verified** — Documentation-only update; reviewed the diff and checked whitespace. No app code changed.

## 44 · Two-hour milestone planning

- **Timestamp (ET)** — 2026-12-30 11:16 PM EST.
- **Time** — About two minutes of assistant documentation work, estimated. User reported the MVP took approximately 5.5 hours; the new milestone targets two hours, not a guaranteed completion time. Additional personal planning time unreported.
- **Prompt that worked** — “Okay, let's go with the two-hour version. Update the plan with bite-sized stages and update the build log.” Made the reduced scope explicit.
- **Decision** — Five budgeted stages: prompt / format (20 min), notes / copying (20), import / read-only preview (30), save / combined study (30), walkthrough / fixes (20). Each has lettered substages and a checkpoint. Keep note-based quantities capped at 20 cards and 10 questions per initial batch.
- **Deferred** — Individual item editing, adding batches toward 40 of each, quantity controls, automatic repair prompts, broader draft recovery and PDF upload. Correct raw responses before saving in the first version.
- **Prompts that did not work** — No generation prompt tested during this documentation step.
- **Wow / discovery** — Reusing the MVP's study flow makes a smaller milestone plausible. No personal reaction reported.
- **Stuck / worried** — Import validation and combining question types may exceed the time budget. Preserve essential checks and existing behavior; assess progress rather than promising a deadline.
- **Verified** — Documentation only; reviewed changes and checked whitespace. No app code changed.

## 45 · Stage 1A — AI response format

- **Timestamp (ET)** — 2026-12-30 11:19 PM EST.
- **Time** — About two minutes of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “1A” kept this step focused on the response format.
- **Defined** — Version 1 JSON with flashcards (term / definition) and questions (prompt, four choices, zero-based correct answer, explanation and source quote). Set title and IDs remain app-owned. Allow empty lists individually, but require at least one item overall; cap cards at 20 and questions at 10.
- **Prompts that did not work** — None tested; generation prompt writing and AI trials remain 1B / 1C.
- **Wow / discovery** — Matching flashcard fields to existing pairs should simplify reuse. No personal reaction reported.
- **Stuck / worried** — Choice shuffling must keep the correct answer attached. A structurally valid response can still contain unsupported claims, so review remains necessary.
- **Verified** — Example JSON serialized and parsed successfully; required fields and bounds reviewed; documentation whitespace check passed. No app code changed and no external AI generation tested.
- **Next** — 1B: write the generation prompt using this format.

## 46 · Stage 1B — Generation prompt draft

- **Timestamp (ET)** — 2026-12-30 11:22 PM EST.
- **Time** — About two minutes of assistant work, estimated. Personal time unreported.
- **Prompt that worked** — “1B” focused this step on writing the prompt against the agreed format.
- **Defined** — Draft prompt requests note-based quantities up to 20 cards / 10 understanding questions, four plausible choices, a zero-based answer reference, explanation and verbatim supporting quote. Includes source-only instructions, JSON formatting rules and fewer complete items when space is limited.
- **Prompts that did not work** — No external AI trial yet; effectiveness remains unverified until 1C.
- **Wow / discovery** — Explicitly allowing fewer items helps avoid forcing weak questions from short notes. No personal reaction reported.
- **Stuck / worried** — Some notes cannot support four useful choices or any useful items. Prompt permits omission or empty lists; saving still requires at least one valid item. Source instructions and self-checks cannot guarantee accuracy or valid output.
- **Verified** — Reviewed field names and limits against 1A; documentation whitespace check passed. No app code changed.
- **Next** — 1C: try short and longer notes and inspect actual responses.

## 47 · Import safety planning

- **Timestamp (ET)** — 2026-12-30 11:30 PM EST.
- **Time** — About one minute of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “Add these safety checks to the plan” made importer protections explicit.
- **Decision** — Validate untrusted responses, render plain text, limit sizes, copy allowed fields only, require review and check source quotes against notes. Include adversarial cases in verification.
- **Prompts that did not work** — No AI trial in this step.
- **Wow / discovery** — The importer provides enforceable protections beyond prompt wording. No personal reaction reported.
- **Stuck / worried** — Matching quotes and valid JSON do not establish answer accuracy. Safety work may extend the target time.
- **Verified** — Documentation only; whitespace checked. No app code changed.
- **Next** — 1C: test the generation prompt with short and longer notes.

## 48 · Stage 1C — First response review and prompt revision

- **Timestamp (ET)** — 2026-12-30 11:42 PM EST.
- **Time** — About one minute for this documentation update, estimated; prior response review was not timed. Personal time unreported.
- **Prompt that worked** — “Update the prompt and make it easy for me to copy.”
- **Observed** — User-provided output parsed as JSON with 16 cards and 8 questions. All eight supporting quotes matched the supplied notes after whitespace normalization.
- **What did not work** — Generated questions repeated misleading source claims about a book on a table and walking on sand. Quote matching did not establish accuracy.
- **Change** — Added an explicit instruction to omit passages conflicting with other statements in the notes.
- **Wow / discovery** — Real output demonstrated both successful formatting and the limits of source-grounded generation. No personal reaction reported.
- **Stuck / worried** — Prompt revision cannot guarantee error detection; revised generation and a short-notes trial remain untested.
- **Verified** — Documentation whitespace check passed. No app code changed.

## 49 · Prompt formatting revision

- **Timestamp (ET)** — 2026-12-30 11:52 PM EST.
- **Time** — About two minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “Update the main prompt to prevent these formatting issues and make it easy for me to copy.”
- **Observed failures** — History paste contained HTML entities and line-ending backslashes. Python output contained unescaped quotes and changed underscores to asterisks.
- **Change / discovery** — Request one copyable JSON code block, explicit escaping, ordinary spaces and literal source characters.
- **Concern** — These instructions reduce errors but cannot guarantee valid or accurate output; importer validation remains required.
- **Verified** — Documentation whitespace checked. Revised prompt has not yet been tried externally. No app code changed.

## 50 · Stage 2A — Notes entry screen

- **Timestamp (ET)** — 2026-12-30 11:55 PM EST.
- **Time** — About three minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “2A” limited work to entry points and title / free-form notes fields.
- **Changed** — Added Generate from notes links to welcome and library, plus a labeled screen using existing routing and styles. Draft stays in fields between visits but is lost on refresh; copying and saving are not implemented yet.
- **Wow / discovery** — Existing hash navigation accepts the new screen without JavaScript changes.
- **Stuck / worried** — Default Playwright browser was unavailable and file navigation was blocked. Used installed Chromium with intercepted local HTTP requests for verification.
- **Verified** — Headless browser checked both entry points, free-form entry, navigation and retained draft. Whitespace checked.
- **Next** — 2B: build and display the prompt.

## 51 · Course field

- **Timestamp (ET)** — 2026-12-30 11:59 PM EST.
- **Time** — About one minute of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “It also needs a place to enter course.”
- **Changed** — Added an optional labeled course input to Generate from notes. Planned course storage as app-owned metadata in 4A.
- **Prompts that did not work** — None in this step.
- **Wow / discovery** — Existing text-input styling applies to the course field.
- **Stuck / worried** — Saving is not implemented yet; course currently lasts only in the page draft.
- **Verified** — Checked label/input association and whitespace.

## 52 · Required course and My notes organization

- **Timestamp (ET)** — 2026-12-31 12:01 AM EST.
- **Time** — About one minute of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “Make course required so it can organize sets on My notes.”
- **Changed** — Required course label and HTML attribute; plan now requires course metadata, save-time validation and grouping on My notes in Stage 4.
- **What did not work** — The earlier optional-field assumption did not meet the user's course organization requirement.
- **Wow / discovery** — Course grouping can retain selection and mixed quizzes across courses.
- **Stuck / worried** — Legacy sets lack courses; preserve them under Course not assigned until edited. Saving and grouping are still pending.
- **Verified** — Required attribute and associated label checked; documentation whitespace checked.

## 53 · Course saving and grouping

- **Timestamp (ET)** — 2026-12-31 12:03 AM EST.
- **Time** — About three minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “implement” authorized the planned course organization.
- **Changed** — Manual editor requires a trimmed course; course edits count as unsaved changes. Course persists with sets. My notes groups by normalized course names and preserves unassigned legacy sets. Imported saving remains pending.
- **Prompts that did not work** — None in this step.
- **Wow / discovery** — Grouping can reuse existing selection handlers without changing quiz logic.
- **Stuck / worried** — Existing sets lack courses; loading remains backward compatible and editing requires assignment.
- **Verified** — Headless Chromium passed legacy loading, blank-course rejection, editing, reload persistence, normalized grouping and combined selection. JavaScript syntax and whitespace checks passed.

## 54 · Course label wording

- **Timestamp (ET)** — 2026-12-31 12:04 AM EST.
- **Time** — Under one minute of assistant work, estimated; personal time unreported.
- **Prompt that worked** — Use just “Course” because the fields are required.
- **Changed** — Simplified both course labels; required attributes and validation remain.
- **Prompts that did not work / stuck moments** — None in this step.
- **Wow / discovery** — No new discovery reported.
- **Verified** — Both label replacements and whitespace checked.

## 55 · Stage 2B — Build and display prompt

- **Timestamp (ET)** — 2026-12-31 12:06 AM EST.
- **Time** — About two minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “2B” scoped this change to building and displaying the prompt.
- **Changed** — Added Build AI prompt and a read-only preview. Uses the agreed instructions and appends notes literally. Editing notes clears the old preview to avoid stale output. Copying remains 2C; validation remains 2D.
- **Prompts that did not work** — None in this step.
- **Wow / discovery** — Assigning textarea.value preserves quotes, underscores and markup as plain text.
- **Stuck / worried** — Generated responses still need validation; prompt instructions cannot guarantee correctness.
- **Verified** — Headless Chromium checked literal notes, instruction content, stale-preview clearing and rebuilding. JavaScript syntax and whitespace checks passed.

## 56 · Stage 2C — Copy prompt

- **Timestamp (ET)** — 2026-12-31 12:07 AM EST.
- **Time** — About two minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “2C” focused on clipboard feedback and fallback.
- **Changed** — Copy AI prompt writes the displayed text to the clipboard. Failure selects the prompt with manual-copy instructions. Editing or rebuilding clears feedback.
- **Prompts that did not work** — None in this step.
- **Wow / discovery** — A read-only textarea still supports selecting text for manual copying.
- **Stuck / worried** — Clipboard permissions vary; do not claim success when access fails.
- **Verified** — Headless Chromium with simulated clipboard success and rejection checked exact copied text, full fallback selection and feedback clearing. Syntax and whitespace checks passed.

## Integration · Latest GitHub main and prompt features

- **Timestamp (ET)** — 2026-12-31 12:14 AM EST.
- **Time** — About four minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — Bring in latest GitHub while keeping prompt features and required courses.
- **Changed** — Merged main 279918e into the feature branch. Retained latest typography, study-set cards, per-set scores and retry fixes alongside prompt generation / copying and required course grouping. Preserved both build-log histories.
- **What did not work** — Merge conflicts overlapped course fields and logs; reconciled both. One browser check used a multi-element checkbox locator; corrected test scope.
- **Wow / discovery** — Latest main already supplied course badges and persisted quiz scores, retained in the combined app.
- **Stuck / worried** — Earlier work started from stale main; checked remote revision and preserved local work in a checkpoint commit before merging.
- **Verified** — Browser checked prompt contents, blank-course rejection, course reload persistence, full combined sample quiz, results and per-set scores. Syntax and whitespace passed. No push or PR merge performed.

## Notes workspace · Entry-method tabs

- **Timestamp (ET)** — 2026-12-31 12:18 AM EST.
- **Time** — About two minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — One Add notes action with Generate from AI as the second tab.
- **Changed** — Removed separate home generation links; added styled navigation tabs to manual and AI screens. Switching methods retains drafts. Updated plan.
- **Prompts that did not work** — None.
- **Wow / discovery** — Existing routes support link-based tabs without new dependencies.
- **Stuck / worried** — Manual editor initialization could reset drafts on switching; prevented that reset.
- **Verified** — Browser checked single entry, both method links and draft preservation; syntax and whitespace passed.

## Notes workspace · Matching titles and panels

- **Timestamp (ET)** — 2026-12-31 12:29 AM EST.
- **Time** — About one minute of assistant work, estimated; personal time unreported.
- **Prompt that worked** — Use Add notes on both tabs, short instructions and matching white shadowed panels.
- **Changed** — AI heading now reads Add notes. Added method instructions and wrapped AI fields in the existing panel class.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — Shared panel styling provides identical background and shadow without extra CSS.
- **Verified** — Browser checked heading, navigation and matching computed panel styles; whitespace checked.

## Cloud desktop · Conditional wow moment

- **Timestamp (ET)** — 2026-12-31 12:36 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Wow moment (user reported)** — “If this works, this is a wow moment! This would convince me to use the cloud.”
- **Prompt** — Open on the desktop now.
- **Stuck / worried** — Retried after the localhost extension block and restarted the stopped app server.
- **Verified** — Desktop browser visibly loaded the updated Add notes page with both method tabs and the white AI panel.

## Notes workspace · Aligned metadata

- **Timestamp (ET)** — 2026-12-31 12:39 AM EST.
- **Time** — About two minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — Align study set name and course across tabs with matching helper text.
- **Changed** — Matched placeholders, associated identical helper descriptions and equalized instruction height above metadata fields.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — Shared spacing rules keep metadata steady when switching methods.
- **Verified** — Browser geometry and helper-text checks; whitespace checked.

## Notes workspace · Remove metadata helper text

- **Timestamp (ET)** — 2026-12-31 12:41 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — “Don't need helper text under”.
- **Changed** — Removed helper text and its aria-describedby references beneath name and course on both tabs. Matched placeholders and alignment retained.
- **Prompts that did not work / stuck moments** — Prior helper text was more than requested.
- **Wow / discovery** — None reported.
- **Verified** — Removed all four helper elements and associated references; whitespace checked.

## Notes workspace · Tab explanations

- **Timestamp (ET)** — 2026-12-31 12:43 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Reduce explainer spacing and clarify association with tabs.
- **Changed** — Moved explanations between tab navigation and white panels, prefixed each with its method, removed fixed height and tightened margins.
- **What did not work** — Previous fixed-height explanations inside panels looked like field directions.
- **Wow / discovery** — None reported.
- **Verified** — Checked explanation placement and whitespace; no behavior changed.

## Notes workspace · First-field spacing

- **Timestamp (ET)** — 2026-12-31 12:44 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Identify why AI panel content sits lower.
- **Changed** — Extended the manual form's zero first-paragraph margin to the AI panel.
- **What did not work** — Moving explanations exposed different first-field margins.
- **Wow / discovery** — None reported.
- **Verified** — Shared margin rule and whitespace checked.

## Prompt workflow · One-click copy

- **Timestamp (ET)** — 2026-12-31 12:49 AM EST.
- **Time** — About two minutes, estimated; personal time unreported.
- **Prompt that worked** — Option 3 with collapsible View prompt and manual-copy fallback.
- **Changed** — One Copy AI prompt action builds latest notes and copies; View prompt uses native details. Failure opens it and selects all text. Updated plan.
- **What did not work** — Separate Build and Copy actions were unclear.
- **Wow / discovery** — Native disclosure needs no extra dependency.
- **Stuck / worried** — Clipboard can be unavailable; manual fallback remains.
- **Verified** — Browser simulated success and failure, checking latest copied text, disclosure and selection; syntax and whitespace passed.

## View prompt · Disclosure arrow

- **Timestamp (ET)** — 2026-12-31 12:52 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Left-align View prompt with right/down disclosure arrow.
- **Changed** — Scoped flex alignment and CSS triangle to the prompt summary; open state rotates the arrow down.
- **Prompts that did not work / stuck moments** — Global flashcard summary styling had centered the disclosure.
- **Wow / discovery** — Native open state controls arrow direction without JavaScript.
- **Verified** — Scoped styles and whitespace checked; flashcard rules unchanged.

## View prompt · Label alignment and color

- **Timestamp (ET)** — 2026-12-31 12:53 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Left-align Your AI prompt and match View prompt to the back link's teal.
- **Changed** — Set prompt details text alignment to left and summary color to the existing teal variable.
- **Prompts that did not work / stuck moments** — Inherited details alignment centered the label.
- **Wow / discovery** — None reported.
- **Verified** — Scoped CSS and whitespace checked.

## Prompt preview · Code typography

- **Timestamp (ET)** — 2026-12-31 12:54 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Make the expanded prompt smaller and code-like.
- **Changed** — Scoped monospace font, .875rem size and 1.5 line height to the prompt textarea.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — None reported.
- **Verified** — Scoped CSS and whitespace checked; source notes font unchanged.

## Prompt preview · Copy icon

- **Timestamp (ET)** — 2026-12-31 12:56 AM EST.
- **Time** — About two minutes, estimated; personal time unreported.
- **Prompt that worked** — Add overlapping-squares copy icon below expanded prompt.
- **Changed** — Accessible labeled SVG button at bottom right; both copy buttons share one handler and pending state.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — Reused existing copy and fallback behavior.
- **Verified** — Browser simulated icon copy success and failure selection; syntax and whitespace passed.

## Stage 2D · Instructions and required inputs

- **Timestamp (ET)** — 2026-12-31 12:59 AM EST.
- **Time** — About two minutes, estimated; personal time unreported.
- **Prompt that worked** — “2D” scoped usage instructions, privacy and input validation.
- **Changed** — Added three workflow steps and external-provider privacy / usage-limit explanation. Both copy actions reject empty or whitespace-only title, course and notes, focus the first invalid field and announce the error.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — Shared copy handler enforces validation for both buttons.
- **Concern** — Importing remains unimplemented; instructions state that explicitly.
- **Verified** — Browser checked all blank fields, blocked copying, valid copying and icon validation; syntax and whitespace passed.

## AI directions · Label and layout planning

- **Timestamp (ET)** — 2026-12-31 01:08 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Add bold Directions above the steps and plan placement.
- **Changed** — Added a bold Directions label directly above the existing list.
- **Next layout proposal** — Group directions, privacy note, Copy button and View prompt into one section beneath the source notes, with consistent spacing. Add the response field afterward in 3A. Further layout changes are proposed, not implemented.
- **Prompts that did not work / stuck moments** — Current directions placement felt awkward to the user.
- **Wow / discovery** — None reported.
- **Verified** — Label appears once before the list; whitespace checked.

## AI directions · Simplified copy area

- **Timestamp (ET)** — 2026-12-31 01:10 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Remove directions for now and place smaller italic privacy note below Copy AI prompt.
- **Changed** — Removed Directions label and step list; moved privacy paragraph directly below main copy button and applied smaller italic styling.
- **What did not work** — Directions were not helpful to the user in this layout.
- **Wow / discovery** — None reported.
- **Verified** — Checked paragraph order, removed list and scoped CSS; whitespace passed.

## Prompt preview · Remove repeated label

- **Timestamp (ET)** — 2026-12-31 01:11 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Remove Your AI prompt title.
- **Changed** — Removed visible label and retained an accessible name on the textarea.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — None reported.
- **Verified** — Label replacement and whitespace checked.

## Privacy note · Below disclosure

- **Timestamp (ET)** — 2026-12-31 01:12 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Put privacy note under View prompt.
- **Changed** — Moved privacy paragraph after the disclosure, keeping it visible when collapsed. Small italic styling retained.
- **Prompts that did not work / stuck moments** — None.
- **Wow / discovery** — None reported.
- **Verified** — Paragraph follows closing details tag; whitespace checked.

## Privacy note · Tighter spacing

- **Timestamp (ET)** — 2026-12-31 01:13 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Reduce space between View prompt and privacy note.
- **Changed** — Removed disclosure bottom margin and reduced privacy top margin to .25rem.
- **Prompts that did not work / stuck moments** — Inherited panel margin left excess space.
- **Wow / discovery** — None reported.
- **Verified** — Scoped margin declarations and whitespace checked.

## Prompt copy icon · Tighter gap

- **Timestamp (ET)** — 2026-12-31 01:14 AM EST.
- **Time** — Under one minute, estimated; personal time unreported.
- **Prompt that worked** — Reduce space between prompt text box and copy icon.
- **Changed** — Removed textarea bottom margin / inline baseline gap and icon margin; reduced action-row gap to .125rem. Retained 44px target.
- **Prompts that did not work / stuck moments** — Multiple inherited margins had accumulated.
- **Wow / discovery** — None reported.
- **Verified** — Scoped spacing rules and whitespace checked.

## Pull request preparation · Chat changes

- **Timestamp (ET)** — 2026-12-31 01:19 AM EST.
- **Time** — About three minutes of assistant preparation, estimated; personal time unreported.
- **Prompt that worked** — Pull request of all changes done so far in this chat.
- **Scope** — Pasted-notes prompt workflow, copy disclosure and fallback, required course grouping, tabbed notes layout, project plan and full build history. AI response import remains future work.
- **Prompts that did not work / stuck moments** — None during preparation.
- **Wow / discovery** — Earlier user-reported Cloud desktop wow moment retained in the log.
- **Verified** — Final headless browser checks passed tabs and draft retention, required fields, clipboard success / rejection, course persistence and grouping, combined sample quiz and results. No page errors. Syntax and whitespace checks passed.

## Stage 3A · Read AI response

- **Timestamp (ET)** — 2026-12-31 01:23 AM EST.
- **Time** — About three minutes of assistant work, estimated; personal time for 3A unreported.
- **User timing correction** — V2 planning and implementing steps 1 and 2 took **2 hours 20 minutes**, reported by the user. This is a cumulative elapsed total, not additional time to sum with earlier planning estimates or the earlier 30-minute report. It excludes 3A.
- **Prompt that worked** — “3A” scoped the response field and JSON parsing only.
- **Changed** — Added AI response field, Read action and status. Accepts bare JSON or one complete json/unlabeled code fence; limits raw response to 100,000 characters before parsing. Invalid input stays intact. Field validation, preview and save remain later stages.
- **What did not work** — Initial preservation assertion compared CRLF source to browser-normalized textarea text; corrected the check to compare the entered value before and after parsing.
- **Wow / discovery** — Native JSON parsing supports escaped code examples without executing them.
- **Stuck / worried** — Successful parsing does not prove valid study material; success message explicitly says fields are not yet validated or saved.
- **Verified** — Browser passed bare/fenced JSON, CRLF input, empty/malformed/oversized rejection, draft preservation and feedback clearing. Syntax and whitespace passed.

## Error feedback · Red messages

- **Timestamp (ET)** — 2026-12-31 01:26 AM EST.
- **Time** — About one minute, estimated; personal time unreported.
- **Prompt that worked** — Error messages should appear in red.
- **Changed** — Red styling for manual / AI required-field errors, parsing errors and clipboard failure; success feedback keeps normal color.
- **Prompts that did not work / stuck moments** — New AI errors previously inherited ordinary text color.
- **Wow / discovery** — None reported.
- **Verified** — Browser checked red parse / required-field errors and normal success color; syntax and whitespace passed.

## JSON errors · Guided repair

- **Timestamp (ET)** — 2026-12-31 01:33 AM EST.
- **Time** — About four minutes, estimated; personal time unreported.
- **Prompt that worked** — Add clearer errors and copyable repair prompts so students need not fix JSON themselves.
- **Changed** — Syntax errors show a JSON line / column when provided by the browser, plus likely formatting cause. Copy repair prompt includes original response and formatting-only instructions; disclosure supports inspection and clipboard failure selection. Edits clear stale repair text; successful retry hides it. Updated scope in plan.
- **What did not work** — Earlier generic errors and repeated copying advice did not resolve malformed Gemini output.
- **Wow / discovery** — Repair can use the student's existing AI conversation without a paid integration.
- **Stuck / worried** — Parser locations identify where parsing stopped, not necessarily the original mistake. AI repairs still need validation and review. Empty / oversized input does not create a repair payload.
- **Verified** — Browser checked line-ending diagnosis, exact response inclusion, copy success / failure selection, edit reset, valid retry and oversized rejection. Syntax and whitespace passed.

## Stage 3B · Validate AI study material

- **Timestamp (ET)** — 2026-12-31 01:39 AM EST.
- **Time** — About five minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “3B, keep explaining code and showing the diff”.
- **Changed** — Validates version, object fields, lists, batch counts, text types / lengths, four normalized distinct choices, integer answer references and exact supporting quotes after whitespace normalization. Returns fresh allowed-field objects; errors identify the first failed item and offer repair where appropriate. Notes edits clear validation.
- **Limits** — Notes 50,000 characters at validation; term 300; definition / prompt / explanation 3,000; choice 1,000; quote 5,000. Raw response remains capped at 100,000.
- **Prompts that did not work / stuck moments** — None during this stage; quote presence cannot prove that a question is factually supported.
- **Wow / discovery** — Set detects duplicate answers after case / whitespace normalization.
- **Verified** — 26 validator cases plus browser UI checks for success, quote-error repair, stale-result clearing and null result after failure. JavaScript syntax and whitespace checks passed. Preview / saving not implemented.

## Stage 3C · Read-only study preview

- **Timestamp (ET)** — 2026-12-31 01:43 AM EST.
- **Time** — About four minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “3C, keep explaining the code and showing the diff”.
- **Changed** — Added separate card / question lists with counts, labeled correct choices, explanations and supporting passages. Imported strings use textContent. Preview clears on notes / response changes or failed reads. Empty sections have explicit messages; saving is not yet available.
- **Prompts that did not work / stuck moments** — None during implementation.
- **Wow / discovery** — createElement and textContent build readable material without interpreting imported markup.
- **Concern** — Valid format and source quotes do not establish factual accuracy; review instructions remain visible.
- **Verified** — Browser checked counts, content, correct answer labeling, literal HTML/script strings, one empty section, stale / error clearing and 390px viewport overflow. Syntax and whitespace checks passed.

## Stage 3D · Error recovery

- **Timestamp (ET)** — 2026-12-31 01:46 AM EST.
- **Time** — About three minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “3D, keep explaining the code and showing the diff”.
- **Changed** — Completed existing error / repair workflow with explicit response-preservation messages and correct focus for missing / oversized source notes. Associated response status with the source field for accessibility. No silent repairs or truncation.
- **What did not work** — Previous catch handler marked the AI response invalid even when the source notes were missing.
- **Wow / discovery** — An error can carry a field identifier so one handler directs students to the right input.
- **Concern** — AI repair output still requires validation; saving remains Stage 4.
- **Verified** — Six browser failure paths preserved title, course, notes and response; checked field focus, repair visibility, manual fallback selection and corrected retry with preview. Syntax and whitespace passed.

## Stage 4A · Save reviewed imports

- **Timestamp (ET)** — 2026-12-31 01:50 AM EST.
- **Time** — About seven minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “4A, keep explaining the code and showing the diff”.
- **Changed** — Added review confirmation and save action. Persist title, required course, source notes, cards and questions. Restore legacy sets and validated imports; edit imports through the AI workflow with stable IDs. Startup now occurs after all editor fields initialize. Counts appear on My notes; imported study selection remains disabled pending 4B–4D.
- **Prompts that did not work / stuck moments** — Existing storage assumed every set had manual pairs; adapted for question-only imports without allowing empty study sets.
- **Wow / discovery** — A failed write can restore the previous in-memory record while leaving the student's draft intact.
- **Concern** — Imports need a separate edit path to avoid losing questions in the manual editor. Browser storage remains local and can be cleared by the user.
- **Verified** — Headless browser passed review / course requirements, save and reload of mixed / card-only / question-only imports, stable-ID edits preserving questions, legacy loading, simulated write rollback and protection of unreadable storage. Syntax and whitespace passed.

## Stage 4B · Imported flashcard practice

- **Timestamp (ET)** — 2026-12-31 08:38 PM EST.
- **Time** — About three minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “4B, keep explaining the code and showing the diff”.
- **Changed** — Enabled imported sets with cards for selection and existing practice deck. Supports mixed manual / imported practice across courses. Updated counts and readiness messages. Imports with no cards remain unavailable. Quizzes with selected imports are explicitly blocked until 4C–4D.
- **Prompts that did not work / stuck moments** — None during this stage; practice and quiz eligibility need separate rules until question integration.
- **Wow / discovery** — Shared pair fields let imported cards use the existing deck without duplicating practice code.
- **Verified** — Browser passed import-only / mixed decks, question-only exclusion, literal markup display, Space flip, arrow navigation / flip reset, last-card quiz guard, manual quiz and reload practice. Syntax and whitespace passed.

## Stage 4C · Imported understanding quizzes

- **Timestamp (ET)** — 2026-12-31 08:43 PM EST.
- **Time** — About five minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “4C, keep explaining the code and showing the diff”.
- **Changed** — Question-only imports can be selected; imported-only quizzes use their own choices and correct text. Added post-answer explanations and supporting quotes with safe text rendering. Existing scoring / results work with imported answer snapshots; retries retain imported choices and explanation. Mixed quizzes remain 4D.
- **What did not work** — Initial browser script referenced a nonexistent retry button ID; corrected to the existing retry link.
- **Wow / discovery** — Keeping the correct answer as text decouples correctness from shuffled button positions.
- **Concern** — A question's choice list must be copied before shuffling so saved data stays intact.
- **Verified** — Browser passed one-question import, question-only selection, every correctAnswer index, post-answer / cleared explanations, literal markup display, double-click locking, full results, retries, unchanged original questions, unchanged full score after retry and manual quiz regression. Syntax and whitespace passed.

## Stage 4D · Combined manual and imported quizzes

- **Timestamp (ET)** — 2026-12-31 08:50 PM EST.
- **Time** — About five minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “4D, keep explaining the code and showing the diff”.
- **Changed** — Unified selection eligibility and quiz construction. Pair-based sets supply balanced term / definition questions and their distractor pool; imports with MC questions add their own questions without extra flashcard questions. Card-only imports use pair quizzes. Added explanations / passages to imported missed-question review.
- **Prompts that did not work / stuck moments** — No implementation failures; special care needed for a single pair alongside MC questions because MC choices cannot provide its same-type distractors.
- **Wow / discovery** — Existing per-set scoring and retry snapshots support mixed rounds once question pools are built correctly.
- **Verified** — Browser passed exact mixed totals and pair-direction balance, duplicate title / distinct source IDs, per-set scores, both missed types, correct retries without replacing full scores, unchanged imported data, lone-pair guard, standalone MC eligibility, duplicate-pair blocking, card-only import fallback and score reload. Syntax and whitespace passed.

## Stage 4 · Pull request preparation

- **Timestamp (ET)** — 2026-12-31 09:08 PM EST.
- **Time** — About four minutes of assistant work, estimated; personal time unreported.
- **Prompt that worked** — “pull request for stage 4”.
- **Changed** — Prepared a separate branch for review, including Stage 3 import / preview prerequisites that were not in the merged Part 2 pull request, plus Stage 4 saving, flashcards and combined quizzes. No new app behavior added during preparation.
- **What did not work** — An earlier save test expected “1 questions”; updated the external test expectation to the current singular “1 question” and reran successfully.
- **Wow / discovery** — Mixed quizzes preserve source-specific scores and imported explanations through missed-question retries.
- **Concern** — Stage 5's full walkthrough remains pending; browser storage is local and validation does not guarantee AI factual accuracy.
- **Verified** — JavaScript syntax and diff whitespace passed. Reran browser checks for reviewed saves, required course, reload, imported edits, legacy sets, failed-write rollback, corrupt-storage protection, mixed question totals, per-set scores, review / retry, pair eligibility and score persistence.

## Stage 4 · Reported time

- **Timestamp (ET)** — 2026-12-31 09:13 PM EST.
- **Time** — User reported 15 minutes total for Stage 4 (4A–4D). This is the actual reported stage time; earlier assistant estimates are not additional time.
- **Prompt that worked** — “stage 4 took 15 min”.

## Build reflection · Summary document

- **Timestamp (ET)** — 2026-12-31 09:17 PM EST.
- **Time** — About five minutes of assistant documentation work, estimated; excluded from the project totals in the summary.
- **Prompt that worked** — Create a 1–4 page summary covering time, prompts, wow moments and stuck / worried moments.
- **Created** — Editable Word document and three-page PDF in /workspace/outputs, summarizing the MVP through V2 Stage 4.
- **Timing** — 8 hours 5 minutes user reported; approximately 8 hours 30–35 minutes including the Stage 3 estimate. Earlier planning reports and assistant estimates were not added twice.
- **Care taken** — Distinguished the user's conditional Cloud wow quote from technical discoveries; retained AI accuracy, external-provider limits, browser storage and pending Stage 5 limitations.
- **Verified** — PDF page count is three; reviewed document content and final-page layout. No app code changed.

## Timing correction · V2 Stage 3 and MVP breakdown

- **Timestamp (ET)** — 2026-12-31 09:20 PM EST.
- **Time correction** — User reported 30 minutes for V2 Stage 3 (3A–3D), replacing the earlier 25–30 minute timestamp estimate.
- **Project total through V2 Stage 4** — Approximately 8 hours 35 minutes: MVP 5 hours 30 minutes + V2 planning / Stages 1–2 2 hours 20 minutes + V2 Stage 3 30 minutes + V2 Stage 4 15 minutes.
- **MVP breakdown** — Planning / design 1 hour 30 minutes; initial HTML / CSS / navigation (Stages 1–3) 1 hour; notes / cards / quizzes / results (Stages 4–8) 1 hour; retries through Stage 9C 20 minutes; remaining completion / polish 1 hour 40 minutes.
- **Basis** — The first four MVP segments use creator reports and differences between cumulative checkpoints. The final 1 hour 40 minutes is the remainder between the reported 3 hour 50 minute checkpoint and final 5 hour 30 minute MVP total; later tasks were not separately timed.
- **Prompt that worked** — Report Stage 3 time, update the build log and document, and break down MVP time from the log.
- **Updated** — Word summary and PDF now include a dedicated MVP timing breakdown; PDF is four pages. Earlier timing entries remain as history and are superseded by this correction.
- **Documentation work** — About four minutes of assistant work, estimated; excluded from the reported project total. No new wow or stuck moments reported.
- **Verified** — Totals reconcile without adding overlapping estimates or the earlier V2 planning report twice. Checked document text, PDF page count and the MVP page layout.

## Build reflection · Summary at the beginning of the log

- **Timestamp (ET)** — 2026-12-31 09:30 PM EST.
- **Prompt that worked** — Add the document at the beginning of the build log, show the five-part MVP time breakdown, remove the Basis column and omit the two requested sections.
- **Changed** — Inserted the full revised summary before the chronological entries and updated the Word / PDF versions. Time tables now have two columns; the PDF is three pages. Original chronological entries remain intact.
- **Time** — About four minutes of assistant documentation work, estimated; no additional personal project time reported.
- **Wow / stuck moments** — No new moments reported.
- **Verified** — Summary matches the document content, required exclusions are absent, totals remain 8 hours 35 minutes, and the PDF first-page layout was checked.

## Build reflection · Publish documentation updates for review

- **Timestamp (ET)** — 2026-12-31 09:37 PM EST.
- **Prompt that worked** — “pull request of changes”.
- **Changed** — Added the revised build-log summary and Word / PDF documents to the existing open Stage 4 pull request. Repository-relative document links now work on GitHub.
- **Timing clarification** — Approximately 8 hours 35 minutes is reported project time, not a verified all-activity total; actual time may be higher. Updated the current summary and document wording.
- **Time** — About three minutes of assistant preparation, estimated; no additional personal project time reported.
- **Wow / stuck moments** — No new moments reported.
- **Verified** — Three-page PDF, two-column document tables, requested section removals, document links and diff whitespace. No application code changed.

## Pull request · Keep summary in Markdown only

- **Timestamp (ET)** — 2026-12-31 09:39 PM EST.
- **Prompt that worked** — “take out the summary doc and pdf from the pull request”.
- **Changed** — Removed Word / PDF files and their links from the pull request; retained the complete summary in this Markdown log. Local export copies remain in /workspace/outputs.
- **Time** — About two minutes of assistant work, estimated; no additional personal project time reported.
- **Wow / stuck moments** — No new moments reported.
- **Verified** — Diff whitespace passed; checked the pull request file list excludes both exports.
