// The seven days and supplied segment shape from the transcript journey, at the
// read projection boundary. No recordings, people or services are provisioned.
const at = value => Date.parse('2026-10-' + value + 'Z')
const line = (id, speaker, text, startMs = 32000, endMs = 37000) =>
 ({ id, speaker, language: 'en', startMs, endMs, text, confidence: 0.96 })

export function workshopWeek() {
 const days = [
  ['19T16:00:00', line('agenda', 'Speaker A', 'The weekend workshop needs an agenda.')],
  ['20T23:59:32.500',
   line('sheet', 'Speaker A', 'Is the workshop booking sheet in the folder?', 8000, 9400),
   line('places', 'Speaker B', 'For the workshop booking I will hold six places in Oak for Wednesday.', 32005, 37049),
   line('supplies', 'Speaker A', 'I need to check the cabinet hinges.', 41000, 47000)],
  ['21T16:00:00',
   line('blue', 'Speaker A', 'Exhibit labels for the blue hall need a proof on Thursday 22 October by 10:00 UTC.', 2005, 5546),
   line('green', 'Speaker B', 'Exhibit labels for the green hall need a proof on Thursday 22 October by 11:00 UTC.', 8045, 11586),
   line('west', 'Speaker A', 'The west annex labels still need a proof on Thursday 22 October by 10:00 UTC.', 17123, 20664),
   line('map', 'Speaker B', 'The aisle map is folded in half.', 22000, 25541),
   line('move', 'Speaker B', 'Move the blue hall proof to Friday 23 October by 15:30 UTC instead.', 28095, 31636),
   line('agenda', 'Speaker B', 'The agenda is ready for review.'),
   line('cancel', 'Speaker A', 'Cancel the green hall proof. That exhibit has been removed.', 41000, 45000)],
  ['22T16:00:00', line('form', 'Speaker A', 'Is there a booking form?')],
  ['23T16:00:00', line('places', 'Speaker A', 'For the workshop booking I will hold three places in Elm on Saturday.')],
  ['24T16:00:00', line('poster', 'Speaker B', 'The sign on the door is in place.')],
  ['25T16:00:00', line('clock', 'Speaker A', 'The clock is running a few minutes fast.')],
 ]
 const week = days.map(([time, ...original], index) => ({
  id: '00000000-0000-4000-8000-00000000000' + (index + 1), recordingId: 'source-' + (index + 1),
  recordedAt: at(time), state: 'supplied', reason: null, provenance: 'owner-supplied text',
  original, annotations: [], corrections: [], historyBounded: false, annotationsBounded: false, revision: 0,
 }))
 const tuesday = week[1]
 const saved = { transcript_id: tuesday.id, created_by: 'Desk', created_at: at('20T23:59:50') }
 tuesday.annotations.push(
  { ...saved, id: 'sheet-note', segment_id: 'sheet', kind: 'topic', text: 'Workshop supplies',
   owner_id: null, due_state: null, due_at: null },
  { ...saved, id: 'hold', segment_id: 'places', kind: 'promise', text: 'Hold six places in Oak for Wednesday.',
   owner_id: 'Desk', due_state: 'scheduled', due_at: at('21T10:00:00') },
  { ...saved, id: 'hinges', segment_id: 'supplies', kind: 'action', text: 'Check the cabinet hinges.',
   owner_id: 'Facilities', due_state: 'pending', due_at: null },
 )
 const wednesday = week[2]
 const proof = { transcript_id: wednesday.id, created_by: 'Desk', created_at: at('21T16:05:00'),
  kind: 'action', owner_id: 'Setup', due_state: 'scheduled', due_at: at('22T10:00:00') }
 wednesday.annotations.push(
  { ...proof, id: 'blue-proof', segment_id: 'blue', text: 'Proof the blue hall labels.' },
  { ...proof, id: 'green-proof', segment_id: 'green', text: 'Proof the green hall labels.', due_at: at('22T11:00:00') },
  { ...proof, id: 'west-proof', segment_id: 'west', text: 'Proof the west annex labels.' },
 )
 return week
}

export const revision = {
 segment_id: 'places', revision: 1, created_by: 'Editor', created_at: at('21T07:02:00'),
 replacement: 'For the workshop\nbooking I will hold four places in Cedar for Thursday by 12:00 UTC on 22 October.',
}
