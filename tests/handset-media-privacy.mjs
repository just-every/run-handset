import assert from 'node:assert/strict'
import { test } from 'node:test'
import { transcriptFixture } from './helpers/handset-transcripts.mjs'
import { post, signIn } from './helpers/handset-auth.mjs'
import { mediaSecurity } from './helpers/handset-media-security.mjs'

test('Prompt media refuses hostile redirects and cross-origin writes without leaking private bindings or reading audio after revocation', mediaSecurity)


test('Supplied bilingual transcript moments retain originals and attributed corrections with stale-write refusal',async()=>{
 const f=await transcriptFixture()
 try{
  const week=[];for(let day=0;day<7;day++)week.push(await f.create(day))
  const tuesday=week[1],path='/'+tuesday.transcriptId
  assert.equal((await f.get('?q=refund')).matches.length,7)
  const filtered=await f.get('?q=refund&from='+Date.parse('2026-10-20T00:00:00Z')+'&to='+Date.parse('2026-10-20T23:59:59Z')+'&numberId='+f.numberId)
  assert.equal(filtered.matches.length,1);assert.equal(filtered.matches[0].id,tuesday.transcriptId)
  const result=await f.get(path)
  assert.deepEqual(result.segments[0].moment,{recordingId:tuesday.recordingId,startMs:32000,endMs:37000})
  assert.equal(result.segments[1].lowConfidence,true)
  assert.match(result.provenance,/owner-supplied/)
  for(const [index,value] of [[0,'I will call about the refund on Tuesday. Check the condenser.'],[1,'El condensador no funciona; necesito el reembolso.']])await f.write(path+'/corrections',{segmentId:tuesday.input.segments[index].id,text:value,revision:index})
  const corrected=await f.get(path)
  assert.match(corrected.original[0].text,/condensor/);assert.match(corrected.original[1].text,/condensor/)
  assert.match(corrected.segments[0].text,/condenser/);assert.match(corrected.segments[1].text,/condensador/)
  assert.deepEqual(corrected.corrections.map(c=>c.created_by),['synthetic-handset-1','synthetic-handset-1'])
  await f.write(path+'/corrections',{segmentId:tuesday.input.segments[0].id,text:'Stale correction',revision:0},409)
  await f.runtime.restart()
  assert.equal((await f.get(path)).revision,2)
  assert.equal((await f.get('?q=condensador')).matches.length,1)
  const corrections=await Promise.all(['First concurrent correction','Second concurrent correction'].map(value=>post(f.runtime,f.base+path+'/corrections',{segmentId:tuesday.input.segments[0].id,text:value,revision:2},f.headers)))
  assert.deepEqual(corrections.map(r=>r.status).sort(),[201,409])
  assert.equal((await f.get(path)).revision,3)
 }finally{await f.runtime.close()}
})

test('Transcript annotations separate inference and sentiment from human-confirmed promises and refuse missing-audio fabrication',async()=>{
 const f=await transcriptFixture()
 try{
  const created=await f.create(),path='/'+created.transcriptId,citation={segmentId:'synthetic-handset-850'}
  await f.write(path+'/annotations',{...citation,kind:'sentiment',text:'Possibly frustrated; supplied human judgment'})
  await f.write(path+'/annotations',{...citation,kind:'action',text:'Review the refund',ownerId:'synthetic-handset-1',dueState:'pending'})
  await f.write(path+'/annotations',{...citation,kind:'promise',text:'Call Tuesday',ownerId:'synthetic-handset-1',dueState:'scheduled',dueAt:Date.parse('2026-10-27T16:00:00Z')},403)
  await f.write(path+'/annotations',{...citation,kind:'promise',text:'Call Tuesday',ownerId:'synthetic-handset-1',dueState:'scheduled',dueAt:Date.parse('2026-10-27T16:00:00Z'),confirm:'I confirm this exact cited promise'})
  await f.write(path+'/annotations',{...citation,kind:'action',text:'No accountable owner',dueState:'pending'},400)
  await f.write(path+'/annotations',{...citation,kind:'action',text:'Ambiguous due state',ownerId:'synthetic-handset-1',dueState:'scheduled'},400)
  await f.write(path+'/annotations',{segmentId:'synthetic-handset-absent',kind:'summary',text:'An invented moment'},400)
  const result=await f.get(path)
  assert.deepEqual(result.annotations.map(a=>a.kind).sort(),['action','promise','sentiment'])
  assert.equal((await f.get('?ownerId=synthetic-handset-1')).matches.length,1)
  assert.equal((await f.get('?ownerId=synthetic-handset-2')).matches.length,0)
  const promise=result.annotations.find(a=>a.kind==='promise');assert.equal(promise.owner_id,'synthetic-handset-1');assert.equal(promise.created_by,'synthetic-handset-1')
  const missing=await f.create(1,'missing'),empty=await f.get('/'+missing.transcriptId)
  assert.equal(empty.state,'missing');assert.match(empty.reason,/Audio unavailable/);assert.deepEqual(empty.segments,[]);assert.deepEqual(empty.annotations,[])
  await f.write('/'+missing.transcriptId+'/annotations',{...citation,kind:'promise',text:'Fabrication',ownerId:'synthetic-handset-1',dueState:'pending',confirm:'I confirm this exact cited promise'},409)
 }finally{await f.runtime.close()}
})

test('Exact-person transcript permissions and source revocation stop direct search detail and correction access after restart',async()=>{
 const f=await transcriptFixture()
 try{
  const created=await f.create(),path='/'+created.transcriptId
  await f.runtime.sql("UPDATE oa_operators SET status='active' WHERE id='synthetic-handset-2'")
  const member=await signIn({...f.runtime,ownerEmail:'synthetic-handset-2@example.test'}),headers={cookie:member.cookie}
  const playback=await post(f.runtime,'/api/handset/recordings/grants',{recordingId:created.recordingId,personId:'synthetic-handset-2',expiresAt:Date.now()+1200000,confirm:'approve consented recording for this exact person'},f.headers)
  assert.equal(playback.status,201,'playback is independently approved before transcript read is refused')
  assert.deepEqual((await f.get('?q=refund',headers)).matches,[])
  assert.equal((await f.runtime.request(f.base+path,{headers})).status,403)
  assert.equal((await f.runtime.request(f.base+path)).status,401)
  const allowed=await f.write(path+'/grants',{personId:'synthetic-handset-2',expiresAt:Date.now()+1200000,confirm:'approve this exact person to read transcript text'})
  await f.write(path+'/revoke',{personId:'synthetic-handset-1'},200)
  assert.equal((await f.runtime.request(f.base+path,{headers:f.headers})).status,403,'owner administration alone never returns text')
  await f.write(path+'/grants',{personId:'synthetic-handset-1',expiresAt:Date.now()+1200000,confirm:'approve this exact person to read transcript text'})
  assert.equal((await f.get(path)).id,created.transcriptId,'a fresh explicit approval restores text access')
  assert.equal(allowed.personId,'synthetic-handset-2');assert.equal((await f.get('?q=refund',headers)).matches.length,1)
  await f.write(path+'/corrections',{segmentId:'synthetic-handset-850',text:'Unauthorized edit',revision:0},403,headers)
  await f.write(path+'/grants',{personId:'synthetic-handset-2',expiresAt:Date.now()+1200000,confirm:'approve this exact person to read transcript text'})
  await f.write(path+'/revoke',{personId:'synthetic-handset-2'},200)
  await f.runtime.restart()
  assert.equal((await f.runtime.request(f.base+path,{headers})).status,403)
  assert.deepEqual((await f.get('?q=refund',headers)).matches,[])
  const revoked=await post(f.runtime,'/api/handset/sources/revoke',{sourceId:f.source.id},f.headers);assert.equal(revoked.status,200)
  assert.deepEqual((await f.get('?q=refund')).matches,[])
  assert.equal((await f.runtime.request(f.base+path,{headers:f.headers})).status,403)
  await f.write(path+'/revoke',{personId:'synthetic-handset-1'},200)
  await f.write(path+'/corrections',{segmentId:'synthetic-handset-850',text:'Forbidden stale write',revision:0},403)
  assert.equal((await post(f.runtime,f.base,{...created.input,confirm:'not consent'},f.headers)).status,403)
  const foreign=await f.runtime.request(f.base,{method:'POST',headers:{cookie:f.cookie,origin:'https://synthetic-handset-foreign.example.test','content-type':['application','json'].join('/')},body:JSON.stringify(created.input)})
  assert.equal(foreign.status,403)
  const events=await f.runtime.sql("SELECT action FROM hnd_audit WHERE action LIKE 'transcript.%'");assert.ok(events.results.some(e=>e.action==='transcript.revoke'))
 }finally{await f.runtime.close()}
})

for(const width of [1440,390])test(`Transcript week search and bilingual correction history at ${width}`,async()=>{
 const {chromium}=await import('@playwright/test'),{mkdir}=await import('node:fs/promises')
 const f=await transcriptFixture(),browser=await chromium.launch({headless:true,args:['--use-mock-keychain','--password-store=basic']})
 const context=await browser.newContext({viewport:{width,height:960},ignoreHTTPSErrors:true}),page=await context.newPage()
 const directory=process.env.HANDSET_EVIDENCE_DIR??'.cache/handset-transcripts';await mkdir(directory,{recursive:true})
 async function proof(name){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:`${directory}/${width}-${name}.png`,fullPage:true})}
 try{
  const week=[];for(let day=0;day<7;day++)week.push(await f.create(day))
  const tuesday=week[1],path='/'+tuesday.transcriptId
  await f.write(path+'/annotations',{segmentId:'synthetic-handset-850',kind:'promise',text:'Call Tuesday about the refund',ownerId:'synthetic-handset-1',dueState:'scheduled',dueAt:Date.parse('2026-10-27T16:00:00Z'),confirm:'I confirm this exact cited promise'})
  const [name,...rest]=f.cookie.split('=');await context.addCookies([{name,value:rest.join('='),url:f.runtime.origin,secure:true,httpOnly:true,sameSite:'Lax'}])
  await page.goto(f.runtime.origin+'/app/recordings');await proof('recordings-entry');await page.getByRole('link',{name:'Search permitted transcript text'}).click();await page.getByLabel('Search permitted text').fill('refund');await page.getByRole('button',{name:'Search transcripts'}).click()
  assert.match(await page.locator('main').innerText(),/7 permitted results/);await proof('week-search')
  await page.getByLabel('From (UTC)').fill('2026-10-20T00:00');await page.getByLabel('Through (UTC)').fill('2026-10-20T23:59');await page.getByRole('button',{name:'Search transcripts'}).click();assert.match(await page.locator('main').innerText(),/1 permitted results/);await proof('tuesday-filter');await page.getByRole('link',{name:/2026-10-20T16:00/}).click();assert.ok(await page.locator('#moment-synthetic-handset-850').count())
  assert.match(await page.locator('main').innerText(),/32.0–37.0 seconds/);assert.match(await page.locator('main').innerText(),/Owner synthetic-handset-1 · scheduled/);await proof('tuesday-moment')
  await page.getByLabel('Correct en text').fill('I will call about the refund on Tuesday. Check the condenser.');await page.getByRole('button',{name:'Save en correction'}).click()
  await page.getByLabel('Correct es text').fill('El condensador no funciona; necesito el reembolso.');await page.getByRole('button',{name:'Save es correction'}).click()
  const history=await page.locator('main').innerText();assert.match(history,/Revision 1 · synthetic-handset-1/);assert.match(history,/Revision 2 · synthetic-handset-1/);assert.match(history,/condensor/);assert.match(history,/condensador/);await proof('bilingual-history')
  const missing=await f.create(8,'missing');await page.goto(f.runtime.origin+'/app/transcripts/'+missing.transcriptId);assert.match(await page.locator('main').innerText(),/Missing transcript: Audio unavailable/);assert.equal(await page.getByRole('button',{name:/Save .* correction/}).count(),0);await proof('missing-reason')
  await f.runtime.sql("UPDATE oa_operators SET status='active' WHERE id='synthetic-handset-2'")
  const outsider=await signIn({...f.runtime,ownerEmail:'synthetic-handset-2@example.test'}),[otherName,...otherValue]=outsider.cookie.split('=')
  await context.clearCookies();await context.addCookies([{name:otherName,value:otherValue.join('='),url:f.runtime.origin,secure:true,httpOnly:true,sameSite:'Lax'}])
  await page.goto(f.runtime.origin+'/app/transcripts?q=refund');assert.match(await page.locator('main').innerText(),/No permitted matches/);assert.doesNotMatch(await page.locator('main').innerText(),/Maria Torres|condensor|Call Tuesday/);await proof('outside-team')
  const denied=await page.goto(f.runtime.origin+'/app/transcripts/'+tuesday.transcriptId);assert.equal(denied.status(),403);await proof('denied-detail')
 }finally{await context.close();await browser.close();await f.runtime.close()}
})

test('Supplied workshop handover keeps one cited promise for review after a correction', async () => {
 const { workshopWeek, revision } = await import('./helpers/handset-transcript-week.mjs')
 const { effectiveSegments, searchMatch } = await import('../src/handset/transcripts/evidence.ts')
 const { runnerImport } = await import('vite')
 const { module: { searchParams, searchPage, detailPage, reviewContext } } =
  await runnerImport('./src/handset/transcripts/console.ts', { configFile: false })
 const week = workshopWeek()
 const project = row => ({ ...row, segments: effectiveSegments(row.original, row.corrections, row.recordingId) })
 const url = new URL('http://127.0.0.1/app/transcripts?q=Workshop+booking&day=2026-10-20')
 const params = searchParams(url.searchParams)
 const range = searchParams(new URLSearchParams({ from: '2026-10-20T00:00', to: '2026-10-20T23:59' }))
 assert.equal(Number(params.get('from')), Date.parse('2026-10-20T00:00:00Z'))
 assert.equal(Number(params.get('to')), Date.parse('2026-10-20T23:59:59.999Z'))
 assert.equal(range.get('to'), params.get('to'))
 const phrase = params.get('q')
 const hits = week.map(row => searchMatch(project(row), phrase, null)).filter(Boolean)
 assert.deepEqual(hits.map(hit => hit.recordingId), ['source-2', 'source-5'])
 const day = hits.filter(hit => hit.recordedAt >= Number(params.get('from')) && hit.recordedAt <= Number(params.get('to')))
 assert.deepEqual(day.map(hit => hit.recordingId), ['source-2'])
 const saved = week.find(row => row.id === day[0].id)
 const original = await (await searchPage(url, day)).text()
 assert.match(original, /Human-confirmed promise/)
 assert.doesNotMatch(original, /Review needed|cabinet hinges/)

 const corrected = { ...saved, revision: 1, corrections: [revision] }
 const replay = async row => {
  const item = project(row)
  assert.equal(searchMatch(item, 'Oak', null), undefined)
  assert.equal(searchMatch(item, 'hinges', 'Desk'), undefined)
  const match = searchMatch(item, phrase, 'Desk')
  assert.deepEqual(match.segments.map(s => s.id), ['places'])
  const search = await (await searchPage(url, [searchMatch(item, phrase, null)])).text()
  assert.match(search, /Cited follow-ups \(1\)/)
  assert.match(search, /Cited passage · Speaker B · en · 32\.005–37\.049 seconds/)
  assert.match(search, /Review needed after correction[\s\S]*four places in Cedar[\s\S]*Earlier human-confirmed promise[\s\S]*six places in Oak/)
  assert.match(search, /Owner Desk · scheduled · 2026-10-21 10:00 UTC/)
  assert.doesNotMatch(search, /cabinet hinges/)
  const detail = await (await detailPage(url, item, () => '')).text()
  assert.ok(search.includes(item.id + '?q=Workshop+booking&amp;day=2026-10-20#moment-places'))
  assert.ok(detail.includes('/app/transcripts?q=Workshop+booking&amp;day=2026-10-20#results'))
  assert.match(detail, /id="moment-places"[\s\S]*Original supplied text[\s\S]*six places in Oak[\s\S]*Revision 1 · Editor/)
  assert.match(detail, /Owner Facilities · pending/)
  return [...detail.matchAll(/id="follow-up-([^"]+)"/g)].map(m => m[1])
 }
 assert.deepEqual(await replay(corrected), ['hold', 'hinges'])
 assert.deepEqual(await replay(structuredClone(corrected)), ['hold', 'hinges'])

 // Follow the rendered links. Neither later statement matches the initial
 // search, and a separate task has the same owner and due time as the first.
 const labels = new URL('/app/transcripts?q=Exhibit+labels', url)
 const wednesday = project(week[2])
 const [blue, green] = wednesday.annotations
 const match = searchMatch(wednesday, labels.searchParams.get('q'), null)
 assert.deepEqual(match.annotations, [blue, green])
 const links = async response => [...(await response.text()).matchAll(/href="([^"]+)"/g)]
  .map(m => new URL(m[1].replaceAll('&amp;', '&'), labels))
 const starts = await links(await searchPage(labels, [match]))
 const compare = async (task, segment) => {
  const start = starts.find(link => link.searchParams.get('review') === task.id)
  assert.ok(start)
  const options = await links(await detailPage(start, wednesday, () => ''))
  const selected = options.find(link => link.searchParams.get('review') === task.id && link.searchParams.get('passage') === segment.id)
  assert.ok(selected)
  const reopened = reviewContext(structuredClone(wednesday), selected)
  assert.deepEqual(reopened.task, task)
  assert.deepEqual(reopened.passage, segment)
  assert.equal(reopened.search, labels.search)
  assert.equal(reopened.changed.length, 0)
  return selected
 }
 const move = wednesday.segments.find(s => s.id === 'move')
 const cancel = wednesday.segments.find(s => s.id === 'cancel')
 const moved = await compare(blue, move)
 const cancelled = await compare(green, cancel)
 const change = { ...revision, segment_id: move.id, created_at: blue.created_at + 60000,
  replacement: 'Move the blue hall proof to Friday by 13:30 UTC.' }
 const updated = project({ ...week[2], corrections: [change], revision: change.revision })
 assert.deepEqual(reviewContext(updated, moved).changed.map(s => s.text), [change.replacement])
 const revisedLinks = await links(await detailPage(moved, updated, () => ''))
 const retry = revisedLinks.find(link => link.searchParams.get('review') === blue.id && link.searchParams.get('passage') === move.id)
 assert.ok(retry)
 const fresh = reviewContext(updated, retry)
 assert.deepEqual(fresh.task, blue)
 assert.equal(fresh.passage.text, change.replacement)
 assert.equal(fresh.changed.length, 0)
 assert.deepEqual(reviewContext(updated, cancelled).passage, cancel)
 assert.equal(reviewContext(updated, cancelled).changed.length, 0)
 const outsideWindow = { ...updated, annotations: updated.annotations.filter(a => a !== blue), annotationsBounded: true }
 assert.equal(reviewContext(outsideWindow, moved).task, undefined)
 assert.deepEqual(week, workshopWeek(), 'supplied references and saved tasks remain unchanged')
})
