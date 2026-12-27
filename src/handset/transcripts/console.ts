import { consolePage, escape as e, field, Fault } from '../core'
import { isWork, type Annotation, type Detail, type Evidence, type Match, type Moment, type Segment } from './evidence'

export const base = '/app/transcripts'
const notice = '<p>Owner-supplied text. Speech accuracy and capture consent are unqualified. Playback permission is separate.</p>'
const dayName = new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'UTC' })
const date = (at: number) => `${dayName.format(at)} · ${new Date(at).toISOString()}`
const stamp = (at: number) => new Date(at).toISOString().replace('T', ' ').replace(/(:00)?\.000Z$/, 'Z').replace('Z', ' UTC')
const seconds = (ms: number) => (ms / 1000).toFixed(3).replace(/0{1,2}$/, '')
const moment = (s: Segment) => `${e(s.speaker)} · ${e(s.language)} · ${seconds(s.startMs)}–${seconds(s.endMs)} seconds`
export const anchor = (id: string) => '#moment-' + encodeURIComponent(id)
const confidence = (s: Moment) => s.lowConfidence ? '<strong>Low confidence supplied text</strong> ' : ''

// The console accepts calendar days and whole minutes. The API still uses exact,
// inclusive millisecond bounds. Never interpret an operator's device timezone.
function utc(value: string, day: boolean) {
 const iso = value + (day ? 'T00:00:00.000Z' : ':00.000Z')
 const at = Date.parse(iso)
 if (!Number.isFinite(at) || at < 0 || new Date(at).toISOString() !== iso) throw new Fault('invalid_search_date')
 return at
}

export function searchParams(input: URLSearchParams) {
 const params = new URLSearchParams(input)
 for (const [key, value] of input) if (!value) params.delete(key)
 const day = params.get('day'), from = params.get('from'), through = params.get('to')
 params.delete('day')
 const start = day ? utc(day, true) : 0
 const first = Math.max(start, from ? utc(from, false) : 0)
 const last = Math.min(day ? start + 86400000 - 1 : Infinity, through ? utc(through, false) + 59999 : Infinity)
 if (first > last) throw new Fault('invalid_search_date')
 if (day || from) params.set('from', String(first))
 if (day || through) params.set('to', String(last))
 return params
}

const workTitle = (a: Annotation) => a.kind === 'promise' ? 'Human-confirmed promise' : 'Inferred action'
const styles = '<link rel="stylesheet" href="/handset-transcripts.css">'
const taskAnchor = (a: Annotation) => '#follow-up-' + encodeURIComponent(a.id)

// A return visit can point at the same two records. Always resolve them against
// this detail read, never against a search preview, a position or similar text.
export function reviewContext(item: Detail, url: URL) {
 const params = new URLSearchParams(url.search)
 const tasks = params.getAll('review'), passages = params.getAll('passage'), revisions = params.getAll('reviewAt')
 for (const key of ['review', 'passage', 'reviewAt']) params.delete(key)
 const search = params.size ? '?' + params : ''
 const task = item.annotations.find(a => isWork(a) && a.transcript_id === item.id && a.id === tasks[0])
 const passage = item.segments.find(s => s.id === passages[0])
 const cited = item.segments.find(s => s.id === task?.segment_id)
 const revision = Number(revisions[0] ?? item.revision)
 const validRevision = task && passage
  ? revisions.length === 1 && /^\d+$/.test(revisions[0]) && revision <= item.revision
  : revisions.length === 0
 const invalid = !validRevision || tasks.length > 1 || passages.length > 1
  || (tasks.length === 1 && !cited) || (passages.length === 1 && !passage)
 // A correction elsewhere in the transcript doesn't change this comparison.
 const changed = item.segments.filter(s => (s === cited || s === passage) && s.correction && s.correction.revision > revision)
 return { item, search, invalid, revision, changed, task: invalid ? undefined : task, passage: invalid ? undefined : passage }
}

type Review = ReturnType<typeof reviewContext>

function reviewLink(item: Evidence, search: string, task?: Annotation, passage?: Moment) {
 const params = new URLSearchParams(search)
 if (task) params.set('review', task.id)
 if (passage) params.set('passage', passage.id)
 if (task && passage && 'revision' in item) params.set('reviewAt', String(item.revision))
 return e(`${base}/${item.id}?${params}${task ? taskAnchor(task) : '#follow-ups'}`)
}

function quote(s: Moment) {
 return `${confidence(s)}<q lang="${s.language}">${e(s.text)}</q>`
}

function supportingText(item: Detail, s: Moment, sameLine = false) {
 const corrected = s.correction
 return `${sameLine ? '' : `<a href="${anchor(s.id)}">${moment(s)}</a><p>${quote(s)}</p>`}
  ${corrected ? `<p>Revision ${corrected.revision} · ${e(corrected.createdBy)} · ${stamp(corrected.createdAt)}</p>
   <p><strong>Original supplied text</strong><br><q>${e(item.original.find(raw => raw.id === s.id)!.text)}</q></p>` : ''}
  ${sameLine ? `<p><a href="${anchor(s.id)}">Inspect the cited passage${corrected ? ' and correction history' : ''}</a></p>` : ''}`
}

function earlierText(item: Detail, s: Moment, revision: number) {
 const prior = item.corrections.findLast(c => c.segment_id === s.id && c.revision <= revision)
 // An older correction can fall out of the history window. Never substitute
 // the original in that case, even when the current wording matches it.
 if (!prior && item.historyBounded && revision > 0) {
  return `<p>The available history cannot establish the previous wording at ${moment(s)}.</p>`
 }
 const original = item.original.find(raw => raw.id === s.id)!
 return `<p><strong>Superseded wording at the linked revision</strong><br>
  <a href="${anchor(s.id)}">${moment(s)}</a><br><q>${e(prior?.replacement ?? original.text)}</q><br>
  ${prior ? `Revision ${prior.revision} · ${e(prior.created_by)} · ${stamp(prior.created_at)}` : 'Original supplied text'}</p>`
}

// Only the evidence references go in links. The proposal has no submit action.
const proposal = `<form class="transcript-proposal" method="dialog" autocomplete="off">
 <fieldset><legend>Your proposal · unsaved</legend>
  <p>This address reopens the evidence only. Your proposal stays on this page until you leave or reload. Open other reviews in separate tabs to keep both in view.</p>
  <label><input type="radio" name="proposal" value="scheduled">Revise the task or due time</label>
  <label><input type="radio" name="proposal" value="pending">Revise the task with the date pending</label>
  <label><input type="radio" name="proposal" value="cancel">Propose cancellation</label>
  <label><input type="radio" name="proposal" value="keep">Keep as saved</label>
  <div class="proposed-details">
   <label class="proposed-task">Proposed task<input type="text" required pattern=".*\\S.*"></label>
   <label class="proposed-time">Proposed due time (UTC)<input type="datetime-local" min="1970-01-01T00:00" max="9999-12-31T23:59" required></label>
   <label>Reason (optional)<textarea rows="2"></textarea></label>
   <p role="status">
    <span class="incomplete">Enter the new task and any required time to complete the proposal.</span>
    <span class="replace">This would replace the saved wording and due time.</span>
    <span class="pending">This would replace the task and leave its date open.</span>
    <span class="cancel">This proposes cancelling the task. The saved note stays on record.</span>
    <span class="keep">This would leave the task as saved.</span>
   </p>
   <button type="reset">Discard proposal</button>
  </div>
 </fieldset></form>`

function comparison({ item, search, passage, changed, revision }: Review, task: Annotation, cited: Moment) {
 if (!passage) {
  const choices = item.segments.map(s => `<li><a href="${reviewLink(item, search, task, s)}">
   <strong>${moment(s)}</strong>${s === cited ? ' · Cited by this task' : ''}${s.correction ? ' · Revision ' + s.correction.revision : ''}
   <br>${quote(s)}</a></li>`).join('')
  return `<h3>Choose a passage to compare</h3>
   <p>Read all ${item.segments.length} passages in time order. Choose the one that supports your proposal.</p>
   <ol class="hs-rows transcript-choices">${choices}</ol>`
 }
 const relation = passage === cited ? 'You chose the cited line' : passage.startMs === cited.startMs ? 'Another line at the same time'
  : passage.startMs > cited.startMs ? 'Selected later passage' : 'Selected earlier passage'
 return `<section class="hs-split transcript-comparison">
  <div><h3>${relation}</h3>${supportingText(item, passage, passage === cited)}
   <p><a href="${reviewLink(item, search, task)}">Choose another passage</a></p></div>
  ${changed.length ? `<div><p role="alert">A passage in this comparison has been corrected since this link was made. Check the original and correction history.</p>
    ${changed.map(s => earlierText(item, s, revision)).join('')}
    <a href="${reviewLink(item, search, task, passage)}">Compare the current wording</a></div>` : proposal}</section>`
}

function workList(items: Evidence[], search: string, review?: Review) {
 const rows = items.flatMap(item => {
  const moments = new Map(item.segments.map(s => [s.id, s]))
  return item.annotations.filter(isWork).map(a => {
   const s = moments.get(a.segment_id)!
   const path = review ? '' : `${base}/${item.id}${search}`
   // A correction changes the evidence, never the saved assertion or schedule.
   // Equal timestamps do not establish which was written first.
   const corrected = s.correction && s.correction.createdAt >= a.created_at
   const prior = s.correction && s.correction.createdAt > a.created_at
   const label = corrected ? `${prior ? 'Earlier' : 'Saved'} ${workTitle(a).toLowerCase()}` : `Saved ${a.kind}`
   const due = a.due_at === null ? '' : ` · ${stamp(a.due_at)} (${dayName.format(a.due_at)})`
   const incoming = review?.task ? undefined : review?.passage
   return `<li id="follow-up-${e(a.id)}" class="transcript-task">
    <h3>${corrected ? 'Review needed after correction' : workTitle(a)}</h3>
    <div class="hs-split">
     <div><p>${review ? '' : date(item.recordedAt) + ' · '}<a href="${e(path + anchor(s.id))}">Cited passage · ${moment(s)}</a></p>
      <p><strong>${s.correction ? 'Corrected line · Revision ' + s.correction.revision : 'Original line as supplied'}</strong><br>${quote(s)}</p></div>
     <div><p class="transcript-saved"><strong>${e(label)}</strong> · ${stamp(a.created_at)}<br><span>${e(a.text)}</span><br>Owner ${e(a.owner_id)} · ${e(a.due_state)}${due}</p>
      ${corrected ? `<p class="hs-notice">${prior ? 'The correction did not update this task or its due date.' : 'The note and correction have the same timestamp. Check which came first.'}</p>` : ''}</div>
    </div>
    ${review?.task === a ? comparison(review, a, s)
     : `<a href="${reviewLink(item, search, a, incoming)}">${incoming ? 'Compare this task with the selected passage' : 'Review against the full transcript'}</a>`}
   </li>`
  })
 })
 return `<section id="follow-ups"><h2>Cited follow-ups (${rows.length})</h2>
  ${review?.invalid ? '<p role="alert">The selected task or passage is unavailable in this view. Choose again from the records shown.</p>' : ''}
  ${review?.passage && !review.task ? `<h3>${rows.length ? 'Choose a task for this passage' : 'Selected passage'}</h3>${supportingText(review.item, review.passage)}` : ''}
  ${rows.length ? `<p>${review
   ? 'Dates reflect the saved notes. Compare them with all passages before acting.'
   : 'Only notes on matching passages are shown. Later changes or cancellations may be outside this preview. Dates reflect the saved notes.'}</p>
   <ol class="hs-rows">${rows.join('')}</ol>` : '<p>No cited actions or promises shown.</p>'}</section>`
}

export function searchPage(url: URL, matches: Match[], invalidDate = false) {
 const value = (key: string) => url.searchParams.get(key) ?? ''
 const form = `<form id="filters" method="get" action="${base}#results">
  ${field('Search permitted text', 'q', value('q'), 'search', false)}
  ${field('Day (UTC)', 'day', value('day'), 'date', false)}
  <button>Search transcripts</button>
  <p>Search uses the current wording. You can narrow the day or search across dates with the limits below. Each limit includes the whole minute.</p>
  ${field('From (UTC)', 'from', value('from'), 'datetime-local', false)}
  ${field('Through (UTC)', 'to', value('to'), 'datetime-local', false)}
  ${field('Number ID', 'numberId', value('numberId'), 'text', false)}
  ${field('Follow-up owner ID', 'ownerId', value('ownerId'), 'text', false)}
  <a href="${base}">Clear filters</a></form>`
 if (invalidDate) return consolePage('Transcript evidence search',
  '<p role="alert">Check the UTC dates. The range must include part of the selected day and start before it ends.</p>' + form, 400)

 const withoutPhrase = new URLSearchParams(url.search)
 withoutPhrase.delete('q')
 const retry = value('q') && withoutPhrase.size
  ? `<a href="${base}?${e(withoutPhrase.toString())}#results">Search without the phrase</a> to keep the other filters.`
  : 'Try the day alone if the wording has changed.'
 const cards = matches.map(item => {
  const path = `${base}/${item.id}${url.search}`
  const single = item.segments.length === 1 ? item.segments[0] : undefined
  const passages = item.segments.map(s => `<p><a href="${e(path + anchor(s.id))}">${moment(s)}</a>
   ${s.correction ? ' · Corrected' : ''}<br>${confidence(s)}${e(s.text)}</p>`).join('')
  return `<article><h2><a href="${e(path)}">${date(item.recordedAt)}</a></h2>
   <p>${e(item.provenance)}</p>${item.state === 'missing' ? missing(item) : passages}
   <p>${item.annotations.length} cited annotations shown</p>
   ${single ? `<p><a href="${reviewLink(item, url.search, undefined, single)}">Check this passage against saved work</a></p>`
    : passages ? `<p><a href="${e(path)}#follow-ups">Check saved work in the full transcript</a></p>` : ''}
   ${item.momentsBounded || item.annotationsBounded ? '<p role="status">Preview limited. Open the dated transcript for more passages and annotations.</p>' : ''}</article>`
 }).join('')
 return consolePage('Transcript evidence search', styles + notice + form +
  `<p id="results" role="status">${matches.length} permitted results. Searches inspect at most 50 currently granted recordings. Each preview shows up to five matching passages and ten annotations.</p>
  <p><a href="#filters">Edit search</a>${matches.length ? ' · <a href="#passages">Skip to transcript matches</a>' : ''}</p>
  ${matches.length ? workList(matches, url.search) + '<h2 id="passages">Transcript matches</h2>' + cards : `<p>No permitted matches. ${retry}</p>`}`)
}

const missing = (item: Evidence) => `<p role="status">Missing transcript: ${e(item.reason)}</p>`

export function detailPage(url: URL, detail: Detail, edit: (s: Moment) => string) {
 const item = { ...detail, segments: [...detail.segments].sort((a, b) => a.startMs - b.startMs) }
 const review = reviewContext(item, url)
 const hasWork = item.annotations.some(isWork)
 const segments = item.segments.map(s => {
  const original = item.original.find(raw => raw.id === s.id)!
  const history = item.corrections.filter(c => c.segment_id === s.id)
  const notes = item.annotations.filter(a => a.segment_id === s.id).map(a => isWork(a)
   ? `<p><a href="${e(taskAnchor(a))}">${a === review.task ? 'Return to comparison' : 'View cited ' + e(a.kind)} · ${e(a.text)}</a></p>`
   : `<p><strong>${e(a.kind)}</strong> · ${e(a.text)}</p>`).join('')
  const selected = review.passage === s ? review.task : undefined
  const back = selected && selected.segment_id !== s.id
   ? `<p><a href="${e(taskAnchor(selected))}">Return to comparison · ${e(selected.text)}</a></p>` : ''
  return `<article id="moment-${e(s.id)}" class="transcript-passage"><h2>${moment(s)}</h2>
   <p><strong>${s.correction ? 'Current text · Revision ' + s.correction.revision : 'Original supplied text'}</strong><br>${quote(s)}</p>
   ${notes}
   ${s.correction ? `<p><strong>Original supplied text</strong><br>${e(original.text)}</p>` : ''}
   ${s.correction && !history.length ? `<p>Latest correction · ${e(s.correction.createdBy)} · ${stamp(s.correction.createdAt)}</p>` : ''}
   ${history.length ? `<h3>Correction history</h3><ol>${history.map(c => `<li>Revision ${c.revision} · ${e(c.created_by)} · ${stamp(c.created_at)}<br>${e(c.replacement)}</li>`).join('')}</ol>` : ''}
   ${hasWork && !selected ? `<p><a href="${reviewLink(item, review.search, undefined, s)}">Compare with a saved task</a></p>` : back}
   ${edit(s)}</article>`
 }).join('')
 return consolePage('Transcript moments', `${styles}<p><a href="${e(base + review.search)}#results">Return to transcript search</a></p>
  ${notice}<p>${date(item.recordedAt)} · Recording ${e(item.recordingId)}</p>
  ${item.historyBounded ? '<p role="status">Showing the latest 200 corrections across this transcript.</p>' : ''}
  ${item.annotationsBounded ? '<p role="status">Showing the latest 200 annotations across this transcript. Earlier work may be omitted.</p>' : ''}
  ${item.state === 'missing' ? missing(item) + '<p>No commitments can be created from missing text.</p>'
   : workList([item], review.search, review) + `<h2>All passages (${item.segments.length})</h2>` + segments}`)
}
