export interface Segment {
 id: string
 speaker: string
 language: 'en' | 'es'
 startMs: number
 endMs: number
 text: string
 confidence: number
}
export interface Correction {
 revision: number
 segment_id: string
 replacement: string
 created_by: string
 created_at: number
}
export interface Annotation {
 id: string
 transcript_id: string
 segment_id: string
 kind: string
 text: string
 owner_id: string | null
 due_at: number | null
 due_state: string | null
 created_by: string
 created_at: number
}

// The latest correction per segment is independent of the bounded history list.
export function effectiveSegments(original: Segment[], latest: Correction[], recordingId: string) {
 const bySegment = new Map(latest.map(c => [c.segment_id, c]))
 return original.map(segment => {
  const correction = bySegment.get(segment.id)
  return {
   ...segment,
   text: correction?.replacement ?? segment.text,
   lowConfidence: segment.confidence < 0.8,
   moment: { recordingId, startMs: segment.startMs, endMs: segment.endMs },
   correction: correction && {
    revision: correction.revision, createdAt: correction.created_at, createdBy: correction.created_by,
   },
  }
 })
}

export type Moment = ReturnType<typeof effectiveSegments>[number]
export interface Evidence {
 id: string
 recordingId: string
 recordedAt: number
 callId: string | null
 numberId: string | null
 sourceId: string
 sourceRevision: number
 state: string
 reason: string | null
 provenance: string
 segments: Moment[]
 annotations: Annotation[]
 annotationsBounded: boolean
}
export interface Detail extends Evidence {
 revision: number
 original: Segment[]
 corrections: Correction[]
 historyBounded: boolean
}
export const isWork = (a: Annotation) => a.kind === 'action' || a.kind === 'promise'
const searchable = (text: string) => text.normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim()

// Keep the existing display limits. Prefer work over incidental mentions when
// there is contention, and never show a note without its matching passage.
function preview<T>(rows: T[], limit: number, priority: (row: T) => boolean) {
 if (rows.length <= limit) return rows
 return rows.sort((a, b) => Number(priority(b)) - Number(priority(a))).slice(0, limit)
}

export function searchMatch(item: Evidence, query: string, ownerId: string | null) {
 const phrase = searchable(query)
 const notes = ownerId === null ? item.annotations : item.annotations.filter(a => isWork(a) && a.owner_id === ownerId)
 const cited = new Set(notes.filter(isWork).map(a => a.segment_id))
 const moments = item.segments.filter(s =>
  (ownerId === null || cited.has(s.id)) && (!phrase || searchable(s.text).includes(phrase)))
 if (!moments.length && (phrase || ownerId !== null)) return

 const hits = new Set(moments.map(s => s.id))
 const matchingNotes = notes.filter(a => hits.has(a.segment_id))
 const segments = preview(moments, 5, s => cited.has(s.id))
 const shown = new Set(segments.map(s => s.id))
 const annotations = preview(matchingNotes.filter(a => shown.has(a.segment_id)), 10, isWork)
 const { id, recordingId, recordedAt, callId, numberId, sourceId, sourceRevision, state, reason, provenance } = item
 return {
  id, recordingId, recordedAt, callId, numberId, sourceId, sourceRevision, state, reason, provenance,
  segments, momentsBounded: moments.length > segments.length,
  annotations, annotationsBounded: item.annotationsBounded || annotations.length < matchingNotes.length,
 }
}

export type Match = NonNullable<ReturnType<typeof searchMatch>>
