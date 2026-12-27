# Supplied transcripts

The native transcript API is a partial foundation for HND-014. It does not run
speech recognition, capture audio, infer a promise or certify consent. There is
a native search and correction console at `/app/transcripts`. Existing playback continues to require its independent recording
approval. Original supplied text is retained unchanged, rather than described
as machine output.

An active owner posts to `/api/handset/transcripts` with a completed provider
recording ID, duration in milliseconds, state and explicit confirmation
`authorize supplied transcript for my exact identity`. A `supplied` state needs
one to 200 speaker-labelled segments with unique IDs, English or Spanish,
bounded start and end offsets, text and confidence from zero to one. Confidence
below 0.8 is marked low. A `missing` state needs a reason and accepts no text.
This creates a separate audited, one-hour transcript-text grant for that exact
owner. It confers no audio access or outbound authority.

`GET /api/handset/transcripts` searches currently permitted effective text. It
accepts `q`, `recordingId`, `numberId`, inclusive `from` and `to` epoch-millisecond
bounds and `ownerId` for a cited action or promise owner. Source dates come from
the provider recording record. Search compares a literal phrase within one
current passage, ignoring case, differences in whitespace and canonical Unicode
composition. A follow-up owner and a phrase must match the same passage.
Search examines at most the latest 50 granted recordings and reports that
bound. It makes no whole-installation coverage claim. Unsupported filters are
refused. Revoked sources and grants contribute
no matches or counts. Search returns at most five matching moments and ten
annotations per recording. When the preview fills up, cited work takes priority.
Every returned annotation cites a displayed passage. Check `momentsBounded` and
`annotationsBounded` for partial previews. Detail retains every effective passage
and the latest 200 corrections and 200 annotations, with explicit bound flags.
Owner filtering and the work list use this annotation window. Older history
stays in storage. Other communication types and complete pagination remain open
work.

For a transcript ID, the following relative operations are available:

- `GET /api/handset/transcripts/{id}` returns the original, effective segments,
  exact recording offsets, correction history and separately typed annotations.
  A corrected segment carries the latest `correction` revision, `createdBy`
  and `createdAt` even if that revision falls outside the history window.
- `POST /api/handset/transcripts/{id}/corrections` accepts a segment ID,
  replacement `text` and current transcript `revision`. An atomic revision fence
  refuses stale and concurrent conflicting writes. The native actor and time
  remain in history.
- `POST /api/handset/transcripts/{id}/annotations` accepts a segment ID, `kind`
  and `text`. Kinds are summary, topic, sentiment, action and promise. Actions
  and promises require an active named `ownerId` and `dueState` of pending or
  scheduled. Only scheduled items carry a `dueAt` timestamp. A promise also
  requires `I confirm this exact cited promise`; it records the owner's assertion
  without treating that assertion as independently confirmed customer work.
- `POST /api/handset/transcripts/{id}/grants` requires an exact `personId`, an
  `expiresAt` within one hour and `approve this exact person to read transcript text`.
- `POST /api/handset/transcripts/{id}/revoke` accepts an exact `personId` and
  revokes all parallel text grants for that person and transcript.

All operations require a current native session. Writes require the owner and
same-origin proof. Reads require an independent exact-person text grant even for
an owner. Native person and issuing-owner versions, expiry, current number and
source revision are rechecked under database fences; search applies the same
checks before returning any text. Grant changes and reads are audited without
copying transcript content into the audit ledger. No derived index, embedding
cache or model request is created.

Policy approved by ct on 23 October 2026 at 12:11 UTC: only owners may supply, correct, annotate or grant
text; every reader needs a separate explicit text grant for at most one hour.
A playback grant alone grants no transcript access. Source revocation stops new
text reads and writes; copies already received cannot be recalled. Owner grant
administration never returns text and permits a fresh explicit reader approval
after expiry. Revocation can only remove access and remains available when a
source or reader grant is inactive. Physical retention,
erasure, restore fences and processor deletion are unproved and remain HND-066
obligations. Capture-consent qualification remains HND-013. HND-020, HND-043 and
HND-051 must inherit these source and independent text-access fences before
using this foundation. No DONE claim is made.

## Search and correction console

Open **Search permitted transcript text** from Recordings. Enter a phrase and
an optional **Day (UTC)**. **From** and **Through** include each selected minute
in full. If you also select a day, the range narrows that day. The API still
takes precise millisecond bounds. If an old phrase no longer matches after a
correction, choose **Search without the phrase** to keep the day and other
filters.

**Cited follow-ups** lists the saved promises and inferred actions attached to
the displayed passages. Open **Cited passage** to compare the speaker, exact
offsets, current wording, original supplied text and attributed revisions.
The transcript shows its other work too. Follow the link on a passage back to
its task. Returning to search restores the filters.

A correction never changes a saved task, owner or due time. The console shows
**Review needed after correction** when the cited passage changed at or after
the note's timestamp. Equal timestamps leave the order uncertain. Check the
current wording against the saved note before relying on it. The list is built
from existing annotations each time, so reloading or correcting a passage
cannot create an extra task. It does not establish whether the work was done.

Owners may correct English and Spanish segments with an atomic revision check.
Missing text keeps its reason and offers no correction or commitment authoring
form. Every page reuses the API's independent current text and source authority.
Desktop and handset journeys cover a seven-call week, the Tuesday citation
and owner, bilingual history, missing text and denied reads.

### Check a saved task against another line

From a saved note, choose **Review against the full transcript**. Read the
passages in time order, including lines that did not match the search. Pick
the line that supports your decision. For a correction to the citation itself,
pick the corrected line. You can also start at any passage and choose
**Compare with a saved task**. Check the task, owner and saved date before
choosing between similar notes.

The comparison keeps the saved citation and due state visible. You can
propose revised wording with a UTC time or a pending date, propose cancellation,
or keep the task as saved. **Discard proposal** clears your entries. Use
separate tabs to compare more than one task at once.

Proposals exist only on the open page. The address identifies the saved note,
the selected passage and the transcript revision. Reopening it reads the
evidence again. If either passage changed, check the earlier wording and
history before comparing the current text. A note outside the displayed
window cannot be selected by its previous link.

The transcript supports adding annotations and correcting text. Neither
operation replaces or cancels a saved task. Leaving the page or reloading
loses the proposal, including any reason. No proposal is sent or executed.

### Offline handover exercise

With the pinned dependencies installed, run the supplied-text projection test
from the checkout root.

```sh
node --test --test-concurrency=1 --test-name-pattern='Supplied workshop handover' tests/handset-media-privacy.mjs
```

The seven invented records are in `tests/helpers/handset-transcript-week.mjs`.
Compare the two dates matching “workshop booking”. On Tuesday 20 October, the
promise cites Speaker B at 32.005–37.049 seconds. The correction says four
places in Cedar. The earlier Desk note says six in Oak and needs review.
The cabinet check is a separate pending action in the full transcript.

On Wednesday, “Exhibit labels” finds two Thursday proofs. Compare the blue
hall task with the line at 28.095 seconds and the green hall task with the
line at 41 seconds. The first moves the proof to Friday at 15:30 UTC. The
second cancels the green proof. The west annex has its own Thursday task.
The test follows these comparison links and reopens them after a further
correction. It exercises the supplied records in memory without saving tasks.
