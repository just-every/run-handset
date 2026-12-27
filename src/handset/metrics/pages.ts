import { escape as e, field, hidden, consolePage as page, id } from '../core'
import type { Config } from './model'
import type { liveReport } from './store'
import { nativeBody, reportQuery } from './native-pages'
import { dashboardEditor } from './dashboard-pages'
import { sourceEntriesBody } from './source-pages'
type Report=Awaited<ReturnType<typeof liveReport>>
const selection=(title:string,name:string,values:string[],selected:string)=>{const controlId=id();return `<label for="${controlId}">${e(title)}</label><select id="${controlId}" name="${e(name)}">${values.map(value=>`<option value="${e(value)}" ${value===selected?'selected':''}>${e(value)}</option>`).join('')}</select>`}
const numberField=(title:string,name:string,value:number)=>field(title,name,String(value),'number')
const value=(metric:{numerator:number;denominator:number;value:number|null},percent=false)=>metric.value===null?'Unavailable (zero denominator)':`${percent?(metric.value*100).toFixed(2)+'%':Number(metric.value.toFixed(4))} (${metric.numerator} / ${metric.denominator})`
const formatSeconds=(n:number)=>`${n} ${n===1?'second':'seconds'}`
function entryPeriod({startAt,endAt,timezone}:Config){
 // Formatting a single range can collapse the two occurrences of a repeated hour.
 const local=new Intl.DateTimeFormat('en-US',{timeZone:timezone,dateStyle:'medium',timeStyle:'long'})
 const start=e(new Date(startAt).toISOString()),end=e(new Date(endAt).toISOString())
 return `<p><strong>Queue entry period · ${e(timezone)}</strong><br>
 From <time datetime="${start}">${e(local.format(startAt))}</time> (included)<br>
 Until <time datetime="${end}">${e(local.format(endAt))}</time> (excluded)
 <span class="hs-row-meta">${start} to ${end}</span></p>`
}
function shortPolicy(c:Config,abandoned:number){
 if(abandoned===0)return 'No abandons were recorded in this period.'
 if(c.shortSeconds===0)return 'At a cutoff of 0 seconds, every abandon is eligible.'
 const cutoff=formatSeconds(c.shortSeconds)
 return c.excludeShort
  ? `Only waits under ${cutoff} are excluded. A wait of exactly ${cutoff} is eligible.`
  : `All abandons are eligible. This zero alone can’t tell you how many waits were under ${cutoff}.`
}
function serviceCounts({config:c,serviceLevel,totals}:Report){
 const {answered,abandoned,eligibleAbandons,shortAbandons}=totals
 const target=c.targetSeconds===0?'immediately':`in ${formatSeconds(c.targetSeconds)} or less`
 const counted=c.method==='include-abandons'
  ? `${serviceLevel.denominator} counted = ${answered} answered + ${eligibleAbandons} eligible ${eligibleAbandons===1?'abandon':'abandons'}.`
  : `${answered} answered in total. Abandons don’t affect service level.`
 return `<dt>Service level</dt><dd aria-describedby="service-counts abandon-counts">${e(value(serviceLevel,true))}</dd>
 <dt>How to read service level</dt><dd id="service-counts">${serviceLevel.numerator} answered ${e(target)}.
 <span class="hs-row-meta">${e(counted)}${answered?' Late answers count toward this total.':''}</span></dd>
 <dt>Short-abandon policy</dt><dd id="abandon-counts">${abandoned} abandoned − ${shortAbandons} excluded as short = ${eligibleAbandons} eligible.
 <span class="hs-row-meta">${e(shortPolicy(c,abandoned))}</span></dd>`
}
function answerWait(asa:Report['asaSeconds']){
 const {numerator:seconds,denominator:answered}=asa
 const [average,calculation]=asa.value===null
  ? ['Unavailable (no answered entries)','Total wait (seconds) ÷ answered entry count']
  : [value(asa),`${seconds} ${seconds===1?'second':'seconds'} of total wait ÷ ${answered} answered ${answered===1?'entry':'entries'}`]
 return `<dt>Average speed of answer (seconds)</dt><dd aria-describedby="answer-wait">${e(average)}</dd>
 <dt>How to read this average</dt><dd id="answer-wait">${e(calculation)}
 <span class="hs-row-meta">Wait runs from queue entry to answer, even past the target. Exclude abandoned entries and callbacks. A 0-second answer counts once. With no answers, there’s no average.</span></dd>`
}
function handledTime({ahtSeconds:aht,totals,finalized,provisional}:Report){
 const {numerator:seconds,denominator:completed}=aht
 const {talkSeconds:talk,holdSeconds:hold,wrapSeconds:wrap}=totals
 const [average,calculation]=aht.value===null
  ? ['Unavailable (no completed handling)','Total talk, hold and wrap seconds ÷ completed entries']
  : [value(aht),`${formatSeconds(seconds)} (${talk} talk + ${hold} hold + ${wrap} wrap) ÷ ${completed} completed ${completed===1?'entry':'entries'}`]
 const status=finalized?'Final.':`Provisional · ${provisional} open ${provisional===1?'entry':'entries'}.`
 return `<dt>Average handled time (seconds)</dt><dd aria-describedby="handled-time">${e(average)}</dd>
 <dt>How to read handling time</dt><dd id="handled-time">${e(calculation)}
 <span class="hs-row-meta"><strong>${e(status)}</strong> Queue entry time sets the period (start included, end excluded). Count only answered entries that have closed, including callbacks. Include all their handling, even past the end. A 0-second completion adds one entry and no time.</span></dd>`
}
export function reportBody(report:Report,interactive=false){
 const c=report.config
 return `<p>${report.finalized?'Finalized entries':'Provisional entries: '+report.provisional} · ${e(report.formulaVersion)} · Configuration ${c.revision}</p>
 ${entryPeriod(c)}
 <p>Service level: ${e(c.method)}; answer target T ${c.targetSeconds}s; short threshold S ${c.shortSeconds}s; short abandons ${c.excludeShort?'excluded':'included'}. Callback work keeps its parent and adds no inbound arrival.</p><dl>
 ${serviceCounts(report)}
 ${answerWait(report.asaSeconds)}
 <dt>Eligible abandonment</dt><dd>${e(value(report.abandonment,true))}</dd><dt>Mean eligible abandon wait (seconds)</dt><dd>${e(value(report.averageAbandonSeconds))}</dd>
 ${handledTime(report)}
 ${Object.entries(report.totals).map(([name,total])=>{
  if(name==='shortAbandons')return `<dt>Abandons excluded as short</dt><dd aria-describedby="abandon-counts">${total}</dd>`
  return `<dt>${e(name.replace(/([A-Z])/g,' $1'))}</dt><dd>${total}</dd>`
 }).join('')}</dl>${nativeBody(report,interactive)}<h2>Agent timelines</h2>${Object.entries(report.agents).map(([agent,metrics])=>`<h3>${e(agent)}</h3><dl><dt>Occupancy</dt><dd>${e(value(metrics.occupancy,true))}</dd><dt>Staffed seconds</dt><dd>${metrics.staffedSeconds}</dd><dt>Logged-in seconds</dt><dd>${metrics.loggedInSeconds}</dd><dt>Answered / missed offers</dt><dd>${metrics.answeredOffers} / ${metrics.missedOffers}</dd>${Object.entries(metrics.durations).map(([state,seconds])=>`<dt>${e(state)}</dt><dd>${seconds} seconds</dd>`).join('')}</dl><p>Excluded from staffed denominator: ${e(metrics.excludedStaffedStates.join(', '))}.</p>`).join('')||'<p>No supplied agent segments.</p>'}<h2>Source entries</h2><ul>${sourceEntriesBody(report)}</ul><p>Source revisions: ${e(report.sourceRevisions.map(s=>s.id+' v'+s.revision).join(', '))}. Source hash: ${e(report.sourceHash)}. ${e(report.source)}</p>`
}
export function configForm(c?:Config){
 const startAt=c?.startAt??Date.parse(new Date().toISOString().slice(0,10)+'T00:00:00Z'),endAt=c?.endAt??startAt+86400000
 return `<form method="post" action="/app/reports/queues/config">${field('Queue ID','queueId',c?.queueId??'*')}${hidden('revision',c?.revision??0)}${numberField('Repeat-contact window (hours)','repeatWindowHours',c?.repeatWindowHours??168)}${numberField('Answer target T (seconds)','targetSeconds',c?.targetSeconds??20)}${numberField('Short-abandon threshold S (seconds)','shortSeconds',c?.shortSeconds??5)}${selection('Service-level method','method',['exclude-abandons','include-abandons'],c?.method??'include-abandons')}${selection('Short-abandon policy','excludeShort',['exclude','include'],c?.excludeShort===false?'include':'exclude')}${field('Interval start (UTC)','startAt',new Date(startAt).toISOString().slice(0,19),'datetime-local',true,'1')}${field('Interval end (UTC, excluded)','endAt',new Date(endAt).toISOString().slice(0,19),'datetime-local',true,'1')}${field('Display timezone','timezone',c?.timezone??'America/Chicago')}<button>Save versioned formula</button></form>`
}
export function reportPage(report:Report,ownerEmail:string){
 const c=report.config
 return page(report.dashboard?.name??('Queue report · '+c.queueId),`<p><a href="/app/reports/queues">All queue reports</a> · <a href="/app/import">Move in queue dataset</a></p><p><a href="/app/reports/queues/csv?${e(reportQuery(report))}">Export customer call CSV</a></p>${reportBody(report,true)}${dashboardEditor(report)}<h2>Retain a final historical report</h2><form method="post" action="/app/reports/queues/finalize">${hidden('queueId',c.queueId)}${hidden('configRevision',c.revision)}${hidden('filters',JSON.stringify(report.native.filters))}${report.dashboard?hidden('dashboardId',report.dashboard.id)+hidden('dashboardRevision',report.dashboard.revision):''}<button ${report.finalized?'':'disabled'}>Save final report</button></form><h2>Change formula without changing source entries</h2>${configForm(c)}<h2>Schedule an owner report</h2><p>A single due report uses this formula revision. A saved dashboard also retains its current filters and selected groups. Delivery acceptance is shown separately from confirmed inbox receipt. An uncertain send is not retried automatically.</p><form method="post" action="/app/reports/queues/schedule">${hidden('queueId',c.queueId)}${hidden('configRevision',c.revision)}${report.dashboard?hidden('dashboardId',report.dashboard.id)+hidden('dashboardRevision',report.dashboard.revision):''}${hidden('filters',JSON.stringify(report.native.filters))}${field('Recipient (current owner only)','recipient',ownerEmail,'email')}${field('Send at (UTC)','dueAt',new Date(Date.now()+60000).toISOString().slice(0,19),'datetime-local',true,'1')}<label><input name="confirm" type="checkbox" value="schedule this owner report" required>I consent to this exact scheduled report and recipient</label><button>Schedule report</button></form>`)
}
