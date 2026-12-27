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

function workList(items: Evidence[], search: string, detail: boolean) {
 const rows = items.flatMap(item => {
  const moments = new Map(item.segments.map(s => [s.id, s]))
  return item.annotations.filter(isWork).map(a => {
   const s = moments.get(a.segment_id)!
   const href = (detail ? '' : `${base}/${item.id}${search}`) + anchor(s.id)
   // A correction changes the evidence, never the saved assertion or schedule.
   // Equal timestamps do not establish which was written first.
   const review = s.correction && s.correction.createdAt >= a.created_at
   const prior = s.correction && s.correction.createdAt > a.created_at
   const label = review ? `${prior ? 'Earlier' : 'Saved'} ${workTitle(a).toLowerCase()}` : `Saved ${a.kind}`
   const due = a.due_at === null ? '' : ` · ${stamp(a.due_at)}`
   return `<li id="follow-up-${e(a.id)}">
    <h3>${review ? 'Review needed after correction' : workTitle(a)}</h3>
    <p>${detail ? '' : date(item.recordedAt) + ' · '}<a href="${e(href)}">Cited passage · ${moment(s)}</a></p>
    <p>${confidence(s)}<strong>Current text${s.correction ? ' · Revision ' + s.correction.revision : ''}</strong><br><q>${e(s.text)}</q></p>
    <p><strong>${e(label)}</strong> · ${stamp(a.created_at)}<br>${e(a.text)}<br>Owner ${e(a.owner_id)} · ${e(a.due_state)}${due}</p>
    ${review ? '<p>The correction did not update this task. Verify the details and deadline before acting.</p>' : ''}
   </li>`
  })
 })
 return `<section id="follow-ups"><h2>Cited follow-ups (${rows.length})</h2>
  <p>${detail ? 'Work from the full transcript.' : 'Work linked to the matching passages.'} Check whether the work is still open.</p>
  ${rows.length ? `<ol>${rows.join('')}</ol>` : '<p>No cited actions or promises shown.</p>'}</section>`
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
  const passages = item.segments.map(s => `<p><a href="${e(path + anchor(s.id))}">${moment(s)}</a>
   ${s.correction ? ' · Corrected' : ''}<br>${confidence(s)}${e(s.text)}</p>`).join('')
  return `<article><h2><a href="${e(path)}">${date(item.recordedAt)}</a></h2>
   <p>${e(item.provenance)}</p>${item.state === 'missing' ? missing(item) : passages}
   <p>${item.annotations.length} cited annotations shown</p>
   ${item.momentsBounded || item.annotationsBounded ? '<p role="status">Preview limited. Open the dated transcript for more passages and annotations.</p>' : ''}</article>`
 }).join('')
 return consolePage('Transcript evidence search', notice + form +
  `<p id="results" role="status">${matches.length} permitted results. Searches inspect at most 50 currently granted recordings. Each preview shows up to five matching passages and ten annotations.</p>
  <p><a href="#filters">Edit search</a>${matches.length ? ' · <a href="#passages">Skip to transcript matches</a>' : ''}</p>
  ${matches.length ? workList(matches, url.search, false) + '<h2 id="passages">Transcript matches</h2>' + cards : `<p>No permitted matches. ${retry}</p>`}`)
}

const missing = (item: Evidence) => `<p role="status">Missing transcript: ${e(item.reason)}</p>`

export function detailPage(url: URL, item: Detail, edit: (s: Moment) => string) {
 const segments = item.segments.map(s => {
  const original = item.original.find(raw => raw.id === s.id)!
  const history = item.corrections.filter(c => c.segment_id === s.id)
  const notes = item.annotations.filter(a => a.segment_id === s.id).map(a => isWork(a)
   ? `<p><a href="#follow-up-${e(a.id)}">View cited ${e(a.kind)}</a></p>`
   : `<p><strong>${e(a.kind)}</strong> · ${e(a.text)}</p>`).join('')
  return `<article id="moment-${e(s.id)}"><h2>${moment(s)}</h2>
   <p>${confidence(s)}<strong>${s.correction ? 'Current text · Revision ' + s.correction.revision : 'Original supplied text'}</strong><br>${e(s.text)}</p>
   ${notes}
   ${s.correction ? `<p><strong>Original supplied text</strong><br>${e(original.text)}</p>` : ''}
   ${s.correction && !history.length ? `<p>Latest correction · ${e(s.correction.createdBy)} · ${stamp(s.correction.createdAt)}</p>` : ''}
   ${history.length ? `<h3>Correction history</h3><ol>${history.map(c => `<li>Revision ${c.revision} · ${e(c.created_by)} · ${stamp(c.created_at)}<br>${e(c.replacement)}</li>`).join('')}</ol>` : ''}
   ${edit(s)}</article>`
 }).join('')
 return consolePage('Transcript moments', `<p><a href="${e(base + url.search)}#results">Return to transcript search</a></p>
  ${notice}<p>${date(item.recordedAt)} · Recording ${e(item.recordingId)}</p>
  ${item.historyBounded ? '<p role="status">Showing the latest 200 corrections across this transcript.</p>' : ''}
  ${item.annotationsBounded ? '<p role="status">Showing the latest 200 annotations across this transcript. Earlier work may be omitted.</p>' : ''}
  ${item.state === 'missing' ? missing(item) + '<p>No commitments can be created from missing text.</p>' : workList([item], '', true) + segments}`)
}
