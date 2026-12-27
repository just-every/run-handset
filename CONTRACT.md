# Handset target product contract

Target edition: **20 October 2026**. Handset is the complete business phone system and SMB cloud contact center a US business buys instead of RingCentral, Dialpad, Aircall or Zoom Phone, and a credible destination for Quo, CloudTalk, JustCall, Newo, Phonely and Beside Phone buyers. The 5–100 seat contact-center buyer may also switch from Talkdesk or Five9 for the voice job. The job is to own business numbers, make the right person or the business's configured receptionist answer, preserve what was said under consent, and finish the customer's requested work. US-first means USD, a 5–200 person US first buyer, US and Canada calling and numbers, US timezones and law-aware policies. Difficulty in carrier relationships, filings, regulated payment capture, native apps, model evaluation or independent routes is engineering work required by named clauses, never a reason to narrow the destination. Partner-controlled outcomes and unsupported source fields remain visible until resolved; an honest state is not permission to omit the promised capability.

## Product target

| | |
| --- | --- |
| Category | Business phone system and cloud contact center |
| Incumbents a buyer switches from | RingCentral RingEX and RingCX, Dialpad Connect and Contact Center, Support and Sell, Aircall, Zoom Phone and Zoom Contact Center, Quo formerly OpenPhone, CloudTalk, JustCall, Newo, Phonely, Beside Phone, Talkdesk, Five9, carrier-hosted and on-site PBX |
| Up-and-comers it must also beat | Quo, CloudTalk, JustCall, Newo, Phonely, Beside Phone |
| First buyer | The owner, office manager or operations lead of a 5–200 person US business, with a 5–100 seat sales or support team, using USD and US business norms |

The primary journey: a US business moves its numbers and call flows from its incumbent, has the right person or the bilingual receptionist answer every call, keeps what was said under consent, and finishes the callbacks, bookings and follow-ups each call creates.

## How to read this contract

- This follows the RER contract standard. Core is what a buyer switching from the named incumbents uses in the first week, plus the push-further work; Agent surface and Later are reported separately.
- Done means every acceptance point passes through Handset's own doors (product routes, documented API and MCP, provider sandboxes or official-schema edges, seeded runs) in a recorded Verify run. The named timings and scale are targets to measure, not current performance assertions.
- Real-world proof Handset cannot produce in its own repository (live carrier traffic, real ports, emergency test calls, receiving-network display, store listings, physical devices, authentic incumbent accounts, third-party tenants, certifications, executed agreements, staffed responders, a human screen-reader pass) is in the Field proof register; it never blocks done.
- Door rules D-1 to D-7 are stated once below; a clause that lists them proves them at its own door.
- ACCEPTANCE.md and docs/CLAIMS.md are generated from this file. Rulings are in RULINGS.md, history in CHANGELOG.md, and mechanism, adopted defaults and the coverage and id maps in docs/.

## Door rules

- **D-1.** Doors and edges. A journey uses Handset's actual routes, UI, API, MCP and CLI and reads the receiving system back; a sibling seed is read through its own door. Fakes stand only at the network and paid-provider edge and follow that provider's current official schema. A fake proves protocol handling, never carrier activation, emergency delivery, store distribution, a real account migration or a person receiving a call; those proofs are register rows, and no unqualified carrier or model response makes a clause done.
- **D-2.** Screens and fixtures. Browser journeys run at 1440 and 390 with realistic populated US, English and Spanish data and show every relevant successful, empty, pending, rejected, permission-denied, stale and failed state; native iOS and Android checks are separate from responsive web. Tests use dedicated controlled numbers and synthetic clinic and card content, never unsolicited emergency calls or unconsented outreach. Evidence keeps request and receipt identifiers, source counts, denied actions and actual outcomes, with secrets and customer content removed.
- **D-3.** Effect-time checks. Every outbound call, text, fax, email or connector effect rechecks current consent, recipient-local hours, applicable jurisdiction, active grant, any exact approval the company's policy required and budget at effect time. A concurrent STOP, changed approval, revoked grant or exhausted budget stops the later work. A caller's identity, consent purpose and jurisdiction are never inferred from an area code alone.
- **D-4.** Separate outcome facts. Queued, provider accepted, carrier delivered, answered, person acknowledged and customer outcome confirmed are separate facts. A local sent marker never establishes a remote task, booking, ticket, payment or a person's response, and a promised action counts complete only on evidence from the named receiving system or the customer.
- **D-5.** Uncertain until readback. A lost response after a possibly committed effect stays uncertain until readback or explicit resolution. Replayed, reordered, forged or conflicting signed events and restarts between local reservation, external effect and acknowledgement leave every call, message, charge and ticket single or explicitly uncertain; callbacks and genuine new reminders stay distinct from transport retries.
- **D-6.** Emergency calling first. Direct 911 dialing and emergency callbacks use their qualified safety path whatever the spend, DNC, dial, routing, screening or feature-code rule.
- **D-7.** Refused and paused capture travels. A refused recording, or a paused payment or sensitive segment, is absent from recordings, transcripts, speech and model feeds, media streams, logs, exports, retrieval caches and every receiving connector. A BAA, encrypted storage or a pause button alone certifies neither the clinical nor the payment path.

## Shared duties (Base)

| Base duty | Duty | Delta clauses | Base journey |
| --- | --- | --- | --- |
| BASE-ACCESS-001 | Sign-in | HND-064 | not run |
| BASE-ACCESS-002 | Sessions | HND-064 | not run |
| BASE-ACCESS-003 | Public endpoints | HND-064 | not run |
| BASE-ACCESS-004 | Server-side authorisation | HND-064, HND-030 | not run |
| BASE-INPUT-001 | Validation | none | not run |
| BASE-INPUT-002 | HTML | none | not run |
| BASE-INPUT-003 | Uploads | HND-087, HND-048 | not run |
| BASE-SECRET-001 | No leakage | HND-048 | not run |
| BASE-SECRET-002 | Startup | HND-063 | not run |
| BASE-DATA-001 | Export and import | HND-065 | not run |
| BASE-DATA-002 | Retention | HND-013, HND-065 | not run |
| BASE-DATA-003 | Erasure | HND-066 | not run |
| BASE-DATA-004 | Outbound flows | HND-048 | not run |
| BASE-DATA-005 | Independence | HND-063 | not run |
| BASE-DATA-006 | Erasure respects retention and legal hold | HND-046, HND-066 | not run |
| BASE-PUBLIC-001 | Privacy | HND-023, HND-070 | not run |
| BASE-PUBLIC-002 | Origins | HND-023 | not run |
| BASE-PUBLIC-003 | Accessibility | HND-070 | not run |
| BASE-OPS-001 | Health | HND-063 | not run |
| BASE-OPS-002 | Migrations | HND-063 | not run |
| BASE-OPS-003 | Idempotency | HND-036 | not run |
| BASE-OPS-004 | Failure is visible | HND-036 | not run |
| BASE-OPS-005 | Audit | HND-047 | not run |
| BASE-ROLE-001 | Roles through every door | HND-027, HND-105 | not run |
| BASE-AUDIT-001 | Searchable, durable audit | HND-047 | not run |
| BASE-BACKUP-001 | Independent backup, restore and rollback | HND-065 | not run |
| BASE-SIGNIN-001 | Standards-based SSO and lifecycle | HND-027, HND-042 | not run |
| BASE-SIGNIN-002 | Native multi-factor authentication | HND-042 | not run |
| BASE-INSTALL-001 | Free self-host and removal | HND-063 | not run |
| BASE-MAIL-001 | Truthful mail outcomes | HND-104, HND-072 | not run |
| BASE-ACCESSIBILITY-001 | One accessibility bar | HND-070 | not run |
| BASE-DOCS-001 | On-site docs from one contract | HND-070 | not run |
| BASE-AGENT-001 | One MCP door per seed | SURFACE-001 | not run |
| BASE-AGENT-002 | The seed's jobs are tools | SURFACE-001 | not run |
| BASE-AGENT-003 | Records are resources | SURFACE-001 | not run |
| BASE-AGENT-004 | Business identity and short-lived tokens | HND-030, HND-049 | not run |
| BASE-AGENT-005 | An agent acts as a person in a role | HND-049 | not run |
| BASE-AGENT-006 | Every action declares its risk class | SURFACE-002, SURFACE-003, SURFACE-004 | not run |
| BASE-AGENT-007 | The company's policy decides | HND-049, SURFACE-005 | not run |
| BASE-AGENT-008 | Truthful attribution | HND-031, SURFACE-004 | not run |
| BASE-AGENT-009 | Every agent action is audited | HND-047 | not run |
| BASE-AGENT-010 | Agents can follow changes | HND-030 | not run |
| BASE-AGENT-011 | Limits are policy, and Pause stops everything | HND-030 | not run |
| BASE-AGENT-012 | Writes are idempotent and conflict-safe | HND-030 | not run |
| BASE-AGENT-013 | Manifest, docs and the conformance journey | SURFACE-001, SURFACE-005 | not run |

## Published clauses

- `HND-086`: *Tier:* Core · *Rules:* D-2
- `HND-096`: *Tier:* Later · *Rules:* D-2
- `HND-064`: *Tier:* Core · *Cites:* BASE-ACCESS-001, BASE-ACCESS-002, BASE-ACCESS-003, BASE-ACCESS-004

### Queue and agent reporting

#### HND-086 — Queue and agent metric formulas

**Requirement.** Configure a per-queue answer target T and short-abandon threshold S with documented interval and timezone. An offered queue entry is counted once for that queue; transfer and overflow create a new offered entry only in the receiving queue, with stable parent call identity. With the exclude-abandons method, service level is answered within T divided by all answered entries; with the include-abandons method it is answered within T divided by answered entries plus eligible abandons at or after S. Setting S to zero includes every abandon in that method. Zero denominators are unavailable, never 100%. Show the chosen method and raw totals. ASA is answered-entry wait time divided by answered entries; average abandon time is abandoned-entry wait time divided by abandoned entries, with short-exclusion selection explicit. Abandonment rate is eligible abandons divided by eligible answered plus abandoned entries using the same selected short-abandon policy. Completed handled-entry AHT is total talk plus hold plus wrap seconds divided by completed handled entries; show every component. Agent answered and missed offers, logged-in and available, ringing, talk, hold, wrap, break and unavailable durations come from nonoverlapping state segments. Occupancy is talk plus hold plus wrap divided by logged-in staffed time, with excluded states named. Callback work retains offered-call correlation and is never counted as a new inbound arrival. Live values mark provisional entries and finalized historical reports use the same event and formula versions.

**Acceptance.**
1. Load a public import or provider-event dataset with T of 20 seconds and S of 5 seconds: queue A has four answered entries waiting 5, 10, 25 and 30 seconds, two abandons waiting 3 and 40 seconds, and four handled entries each with 40 seconds talk, 10 hold and 10 wrap.
2. Under exclude-abandons service level is 2 of 4; under include-abandons at S of 5 seconds it is 2 of 5.
3. ASA is 17.5 seconds, eligible abandonment is 1 of 5, mean eligible abandon wait is 40 seconds and AHT is 60 seconds.
4. Change S to zero: include-abandons service level is 2 of 6, abandonment is 2 of 6 and mean abandon wait is 21.5 seconds.
5. Add distinct queue-B transfers, overflow and a virtual callback and reconcile their queue entries without duplicating queue-A arrivals.
6. Supply a 600-second staffed agent timeline with 160 talk, 40 hold and 40 wrap seconds and verify 40% occupancy, exact state durations and expected answered and missed offers.
7. At 1440 and 390 compare live and final historical values after all entries close, change the configured thresholds and method without rewriting original legs, and receive a scheduled per-queue report containing these formulas and totals.

### Bulk administration

#### HND-096 — Bulk users devices and reusable administrative templates

**Requirement.** Outside migration, admins preview and apply CSV user and device additions and changes, including extensions, location, number assignment, MAC, role, queue membership, emergency mapping and reusable user or device templates. Every row shows validation, conflicts, resulting cost and required approval before apply. Templates are versioned and role-scoped, can set hours, ring rules, keys and greetings, and cannot grant an administrator powers they lack or silently reset consent or live flow versions. Apply is idempotent, resumable and auditable; employee invitations, paid numbers, role elevation and live routing changes retain their own required authority. A custom greeting-only role from HND-105 cannot use a template to gain billing rights.

**Acceptance.**
1. At the bulk-admin console preview a 60-user and 40-device CSV with a duplicate extension, a reused MAC and a missing emergency address, fix the named rows and apply the exact approved costed plan.
2. Reapply and interrupt once without duplicate users, devices or charges.
3. Update one versioned template for a selected group, inspect its diff and affected records and refuse a stale approval or unauthorized role grant; preserve independent user overrides and active calls.

### Sign-in and public doors

#### HND-064 — Native sign-in and protected public doors

**Requirement.** Handset's magic links are single-use and stored only as hashes, are confirmed by POST within the documented expiry, and set secure session cookies. Unknown or inactive addresses receive indistinguishable request responses, and failed mail issues no session. Optional federation is HND-042. Provider callbacks require their own signature and narrow authority, not a browser session. The app Lobby and the separate run-handset.com marketing identity remain distinct. The current doors and their future inheritors are listed in `docs/HTTP-DOORS.md`.

**Acceptance.**
1. Use real configured mail to request and confirm a link, replay and expire a link, and compare unknown and inactive requests.
2. Exercise a forged carrier callback and a cross-origin mutation at 1440 and 390, with no demo or shared-account login bypass.

## Target clauses

### Numbers, carriers and continuity

#### HND-001 — Numbers

*Tier:* Core · *Rules:* D-1, D-2, D-5 · *Register:* R-1

**Requirement.** An administrator searches local numbers by area code and city and local, toll-free and vanity availability in the US and Canada, reviews capabilities and USD recurring and setup costs, and buys numbers for a company, location, team or person. Inventory retains the carrier, owner, purpose, campaign, emergency configuration and provisioning state. Concurrent purchases cannot allocate one number twice, and an uncertain purchase is read back, never retried blindly. Release requires a named person's exact-number approval, shows the cooling-off hold and reversibility limits, and cannot sever an active port or emergency assignment silently: active inbound sources, unresolved port cases and carrier routes, and emergency or address assignments refuse release. HND-031 and HND-088 own carrier qualification and contracting, and HND-047 owns the lifecycle audit.

**Acceptance.**
1. Through the numbers console at 1440 and 390 and the carrier's official-schema edge, buy a 512 local number and an 833 toll-free number in under one minute; calls to both reach their assigned route through the edge within five minutes.
2. Repeat a purchase request without a second charge or number.
3. Release one after reviewed reassignment; check the carrier hold and refusal of a stale release.

#### HND-002 — Porting in and out

*Tier:* Core · *Rules:* D-1, D-2, D-4 · *Register:* R-2, R-13

**Requirement.** Guided single and bulk porting collects carrier account, CSR, account PIN and signed LOA through Inkwell or a native equivalent. It tracks each number through validation, rejection, correction, submission and firm order commitment (FOC), with a dated cutover owner and temporary forwarding number. Toll-free moves explicitly use RespOrg change, local moves use local number portability; partial ports preserve the billing telephone number and source services chosen to remain. Every rejection names the exact source field, rejected value category and plain-English correction without revealing PINs. Port-out exposes the required account, PIN and LOA and status without retention calls, debts used as hostage conditions or silent number release. Only an authorized person signs or approves a move. HND-101 holds the texting-readiness gate for text-enabled numbers.

**Acceptance.**
1. Run the porting console with an official carrier-schema rejection for wrong PIN, correct and resubmit, and read back the carrier FOC at the edge.
2. At an official-schema carrier edge, run a RingCentral cutover testing inbound and outbound voice and SMS continuously with no missed test calls; complete an outbound port and retain carrier receipt, timing and any unresolved SMS exception.
3. Exercise a RespOrg transfer and a partial port that leaves the billing telephone number and nonported services working.

#### HND-101 — Text-ready number ports

*Tier:* Core · *From:* HND-002 · *Rules:* D-1, D-4 · *Register:* R-2

**Requirement.** Voice, texting and fax readiness are tracked separately. Before submitting or confirming a text-enabled port, the gate requires the receiving carrier's approved 10DLC brand and campaign with number-assignment eligibility, or its approved supported TCR campaign transfer, or verified toll-free registration as appropriate; old-provider registration is not assumed portable. Show per-number FOC, voice and SMS routing dependencies and an expected activation timestamp; the target is bidirectional SMS within 15 minutes after FOC on cutover day, and carrier routing readiness must be confirmed for that bound. If it cannot be confirmed, keep the port held and source service active; an authorized owner can approve an exact-number exception showing the expected texting outage, recipient impact, alternative contact route and remediation owner. A carrier delay never becomes a completed cutover until both directions are verified. HND-012 supplies the reviewed registration state.

**Acceptance.**
1. Attempt a local text-enabled port before registration approval and a toll-free move before verification: both remain held with the exact reason and no submitted order.
2. Approve registration, inspect receiving-carrier assignment and routing readiness, and at the carrier's official-schema FOC send and receive SMS within 15 minutes; otherwise retain an open breached activation target.
3. Exercise a visible owner-approved outage exception.

#### HND-003 — PSTN calling on real independent routes

*Tier:* Core · *Rules:* D-1, D-5, D-6 · *Register:* R-1

**Requirement.** Inbound and outbound HD voice connects to real US, Canadian and international numbers through two independently qualified carrier routes. Destinations, number ownership, route reachability and spend are checked before dialing; rates and effective dates are public and itemized in USD. The operator can block countries, premium-rate prefixes and fraud patterns. Failure handling distinguishes a safely unstarted call from an unknown or established call and never redials a possibly connected customer blindly. Inbound continuity for an owned number requires provider-side alternative routing, not the unsupported assumption that another carrier can originate that DID. HND-102 holds the named wideband codec qualification.

**Acceptance.**
1. Place inbound and outbound calls through both independent carriers' official-schema edges; disable the primary route and prove new calls connect through the surviving route, including an inbound DID with prearranged carrier continuity.
2. Block a premium-rate destination and exhaust a budget; verify refused attempts, no chargeable duplicate and clear reason.
3. Inspect both ends of HD audio on controlled endpoints.

#### HND-102 — Opus and G.722 wideband qualification

*Tier:* Later · *From:* HND-003 · *Register:* R-1

**Requirement.** The HD codec qualification names Opus and G.722 with negotiated codec, sample rate and any narrowband PSTN leg shown per call; an unavoidable narrowband far-end leg is labeled rather than called HD.

**Acceptance.**
1. Negotiate and inspect Opus and G.722 on controlled capable endpoints on each selected route, then connect a narrowband destination and verify the correctly labeled per-leg limitation.

#### HND-004 — Emergency calling and dispatchable location

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-3, R-8

**Requirement.** Direct 911 dialing needs no prefix, receptionist or campaign permission and triggers on-site notice to a named contact under Kari's Law. Each desk endpoint has a carrier-validated MSAG dispatchable street address including suite and floor; remote softphone and mobile users confirm a current location under RAY BAUM's Act, with change prompts and a visible unvalidated state. The selected emergency carrier retains callback identity and address acknowledgment. A failed address update cannot display the new location as active; handling of unregistered locations follows the qualified emergency provider path and is explained to the user. HND-103 holds network-derived location for enterprise endpoints.

**Acceptance.**
1. Validate and change locations through setup for desk, web, desktop, iOS and Android; the emergency provider's designated test service reads back the correct address.
2. Exercise direct 911 plus on-site SMS and app notice through the provider's official emergency sandbox.
3. Prove callback routing and failed-location-update visibility.

#### HND-103 — Network-derived emergency location

*Tier:* Later · *From:* HND-004 · *Rules:* D-6 · *Register:* R-3

**Requirement.** Supported enterprise endpoints also derive candidate dispatchable location from administrator-verified switch port, wireless access point, subnet or public IP mappings. Mapping precedence, version, observed network and carrier validation are visible; unknown or conflicting networks require user confirmation and never reuse an unrelated building's location. Network-derived moves update the qualified emergency provider before the new location is labeled active.

**Acceptance.**
1. Move a qualified phone and desktop between mapped floors and then an unknown network; designated emergency test calls read back each validated floor, conflicting maps request confirmation, and a failed carrier update leaves the new location visibly unvalidated.

#### HND-005 — Caller ID trust and spam-label defence

*Tier:* Core · *Rules:* D-1 · *Register:* R-4

**Requirement.** Owned, verified numbers receive the highest supported STIR and SHAKEN A attestation after carrier qualification, CNAM business name and branded logo and reason where receiving networks support them. Registration covers Free Caller Registry and Hiya, First Orion and TNS through permitted routes. Free Caller Registry requires the business to submit its own registration directly; Handset prepares the facts and directs the authorized business representative to that submission, and never impersonates the business as a third-party registrant. Separate analytics-provider and carrier services use their own approved delegation terms. Per-number label observations retain network, time and coverage; unknown coverage is visible. A bad label opens a remediation case, checks the result and, if needed, proposes a person-approved number rotation. Unsupported display or an unresolved third-party label cannot be presented as fixed; rotation never evades DNC, consent or outstanding number obligations.

**Acceptance.**
1. At the carrier and display providers' official-schema edges, request attestation, business name and branded display for an owned verified number and inspect the submitted and returned attestation and display records.
2. Inject a supported analytics-provider spam observation, detect it within one day, and submit and read back a remediation case.
3. Hand the Free Caller Registry step to the business representative with its prepared facts, with no third-party submission or impersonation.
4. Close the case only after a clean observation or authorized tested rotation, preserving the old number's mappings and audit.

#### HND-025 — Teams and existing PBX coexistence

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-6

**Requirement.** Microsoft Teams users place and receive PSTN calls using Handset numbers through supported Direct Routing with a Microsoft-certified SBC or qualified Operator Connect participation. Licensing, tenant consent, SBC and certificate health and emergency locations are checked explicitly; Operator Connect access is not assumed from a carrier API. SIP trunking keeps an existing on-site PBX operating through phased moves and BYOC, with documented extension mapping and loop prevention. The receptionist can sit before an existing forwarded and SIP line while retaining customer context.

**Acceptance.**
1. At Microsoft's documented Direct Routing SIP edge with a certified-SBC fixture, place and receive calls on a Handset number; revoke a tenant grant and certificate and see visible refusal.
2. Keep an on-site PBX extension reachable alongside migrated users, front its line with the receptionist, and test transfer, emergency-location readback and failed trunk continuity without loops.

#### HND-029 — Reliability office continuity and call diagnostics

*Tier:* Core · *Rules:* D-1 · *Register:* R-1

**Requirement.** Geo-redundant signaling and media and qualified carrier continuity survive an office internet loss, media-region and control-plane fault or registered endpoint loss. An owner tests fall-through to mobiles or receptionist, with no dialing loop, duplicate answered leg or lost original caller identity. Per-leg MOS estimates, jitter, loss, codec and timing identify the failing side and distinguish endpoint LAN, media path and carrier evidence; missing telemetry remains unknown. Lamp carries customer status and Uptime and Porthole monitor the service independently. Actual operating capacity and availability evidence is HND-069, never an invented SLA. Office-loss detection is at most 5 seconds and the first new inbound call reaches the configured independent mobile or receptionist route within 15 seconds of loss. Report detection and delivery separately. An already connected call's survival or loss remains an independently measured media outcome.

**Acceptance.**
1. Unplug an office internet connection during controlled inbound traffic and prove new calls reach the team's authorized mobile route within 15 seconds.
2. Fail a media and signaling region separately, inspect an active call's disclosed outcome and correctly linked recovery.
3. A deliberately impaired leg shows which side lost packets; Lamp shows the approved outage update without exposing caller data.
4. Timestamp the office disconnect, routing detection and ringing on the receiving cellular handset; assert at most 5 seconds to detection and 15 seconds to the new call's ring, including control-plane unavailability.

#### HND-031 — Carrier onboarding and regulatory operation

*Tier:* Core · *Cites:* BASE-AGENT-008 · *Rules:* D-1 · *Register:* R-1, R-13

**Requirement.** Qualify and maintain adapters for Telnyx, Bandwidth, Twilio and SignalWire for their explicitly supported number, PSTN, SMS and MMS, porting and emergency capabilities; provide a qualified combination delivering the complete job on two independent routes. Show carrier account approval, credentials, US sender and number eligibility and service gaps before purchase. The default owner-run mode contracts directly with the owner's selected carrier account; HND-088 identifies its legal biller and carrier of record for every number. The qualified carrier is responsible for its public-network emergency service, provider-side CPNI safeguards, provider filings, robocall mitigation, STIR certificate and applicable USF collection and remittance. The installation owner is responsible for enterprise locations, on-site 911 notices, staff access, recording and messaging consent, and its configured call handling; Handset carries those operator duties through the required product workflows. Capture the carrier contract's actual responsibility matrix and reject any unassigned role, including cases where the account arrangement would make the owner an interconnected VoIP provider or reseller needing additional filings. RunEditRun is not silently designated a carrier, tax remitter, biller or support team; a RunEditRun-contracted managed service remains a target with an owner-decision activation gate under HND-088. Provider apps, certification, reseller agreements, legal filings and fees are engineering obligations, not scope cuts or unchecked compliance badges.

**Acceptance.**
1. Onboard carrier accounts through the installation console at their official-schema edges, inspect capability and approval readback and demonstrate a required service rejected as unqualified before any charge.
2. Execute official-schema lifecycle journeys for all four adapters.
3. From the owner's obligations view follow a rejected filing through correction and the provider's schema-edge receipt; an agent cannot sign the attestation.
4. Read the carrier legal entity, account, invoice issuer and emergency, CPNI and USF responsibility matrix for each test number.
5. Refuse activation when the matrix or account qualification is missing, and prove the unresolved managed-service gate cannot reuse direct-owner credentials as a RunEditRun contract.

#### HND-057 — Network readiness and diagnostic support

*Tier:* Core · *Rules:* D-1, D-2 · *Register:* R-8

**Requirement.** Before activation users test microphone and headset, browser and native permissions, SIP registration, codecs, latency, jitter and loss, firewall and NAT and reachable media routes; diagnosis labels observed evidence separately from a hypothesis. During calls and support cases the owner can export redacted per-leg evidence and correlation IDs, select a bounded diagnostic test and assign a support owner and next step. Last known device contact is not proof it will ring. A route's healthy API cannot mask failed audio, and collecting diagnostics never grants unsolicited remote-device access or unrestricted recording reads. HND-106 names the responders and carrier escalation paths that diagnostic evidence feeds.

**Acceptance.**
1. Run readiness through setup and a web, native and desk endpoint, deny microphone permission, impair only one RTP direction and block a media port.
2. Inspect plain-language leg diagnosis, timestamps and one linked support task, then fix the cause and repeat the same audible caller journey.
3. Export redacted evidence without call content or secrets and refuse an unapproved diagnostic destination.

#### HND-069 — Capacity crash recovery and service restoration

*Tier:* Core · *Rules:* D-1, D-5, D-6 · *Register:* R-17

**Requirement.** Qualify a 200-person business with a 100-agent contact center and the HND-016 surge using declared simultaneous-call, message throughput, recording and storage and archive bounds. Publish measured limits and admission behavior in the installation rather than borrowing carrier SLA figures. Durable call-leg reservations, callback leases, schedules and connector outboxes survive restart without duplicate paid effects; uncertain active calls remain uncertain until provider readback. Region, carrier, worker and media-component failure is exercised separately. Backup and recovery objectives and restore times are owner-visible and measured against realistic retained history; recovery does not replay outreach or silently lose consent.

**Acceptance.**
1. Using provider-approved load fixtures or official-schema network edges, qualify 200 users and 100 agents with the declared call concurrency and a 20-call inbound surge; inspect bounded rejection and continued emergency and callback behavior.
2. Interrupt Worker, media gateway and carrier independently at dial, connect and commit boundaries, restart and reconcile actual outcomes once.
3. Restore the complete archive and report measured recovery and any unmeasured hosted-carrier capacity honestly.

### Routing, people and endpoints

#### HND-006 — Visual versioned call-flow builder

*Tier:* Core · *Rules:* D-1, D-2, D-6

**Requirement.** An admin configures hours, US holidays, dated overrides, caller-ID and time rules, speech and DTMF multilevel IVR, simultaneous, sequential and round-robin groups, overflow and failover in a visual graph. Invalid cycles, orphaned destinations, unreachable languages and emergency interception are explained before publish. Draft, tested, published and retired versions remain distinct; an in-progress call stays tied to its starting version unless an explicit safe transfer occurs. A person who publishes approves the exact immutable tested version, its number assignments and the current publication revision; an agent's publish carries the live class, which the company's policy decides. A changed definition is a new version needing its own complete tests and approval, a newer draft never alters an existing publication, and stale publication and rollback revisions are refused. Rollback is one action that approves the retained tested version against the current publication revision and keeps both versions and history. Saving, testing or publishing a flow grants no prompt-authoring, number-assignment, carrier, outbound-call or live-routing authority. HND-087 authors scheduled prompts by upload, browser microphone, record-by-phone and English or Spanish text-to-speech, with prompt versions bound to flow versions; changing a shared prompt cannot silently change a published flow. Menus allow dial-by-extension at any time and dial-by-name without confusing valid extension digits with menu choices. Under RL-1, only current native owners author, test and publish until HND-105's scoped flow administration ships.

**Acceptance.**
1. At 1440 and 390 build hours → menu → sales queue → after-hours AI without documentation, then test-call each branch before publication.
2. Inspect no live change before approval, rejected cyclic or empty branches, a DST holiday override and one-click rollback while a call is active.
3. Build and hear the uploaded, browser-recorded, phone-recorded and Spanish TTS prompts in HND-087 and dial an extension halfway through the menu; the correct live extension rings under its personal rules.

#### HND-007 — Users extensions and provisioned devices

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-8

**Requirement.** Create users, unique extensions, direct numbers, shared lines, hunt groups, park and pickup slots, busy-lamp fields and a dial-by-name company directory. Zero-touch provisioning supports qualified Poly, Yealink, Cisco and Grandstream desk phones and DECT handsets, with an explicit model and firmware matrix rather than a brand-wide unsupported claim. Bring-your-own SIP devices can register with scoped credentials and visible codec and TLS capabilities. Assignment, firmware and configuration status, lost-device revocation and safe device reuse are administrative flows, not manual secret copying. HND-083 reclaims previously RingCentral-provisioned Poly and Yealink units before purchase or cutover; the qualification matrix includes their prior redirection-service enrollment. HND-080 intercom and overhead paging, HND-091 hot desking, HND-094 ATAs and HND-095 phone self-service are supported endpoint workflows, not hardware retail.

**Acceptance.**
1. Provision a qualified Yealink through its vendor provisioning edge and auto-register it to its user without manual configuration; repeat on one qualified device per other named brand and a DECT handset.
2. Park a call on one device, observe the lamp and pick it up on another.
3. Register BYO SIP, then revoke and reassign without allowing the old credentials or duplicate extension.
4. Reuse one incumbent-provisioned Poly and Yealink through HND-083 and show an unqualified legacy unit and replacement cost in the pre-cutover plan.
5. Perform the named intercom, paging, hot-desk and analog-device journeys with their permission and emergency checks.

#### HND-008 — Desktop web and native mobile calling

*Tier:* Core · *Rules:* D-1, D-2 · *Register:* R-7

**Requirement.** A Windows and macOS desktop client, WebRTC phone and native iOS and Android clients provide business caller ID, DND, working hours, voicemail, shared text access and authenticated call history. PushKit with APNs and CallKit rings a locked or swipe-closed iOS app; FCM with ConnectionService rings a normally closed Android app. Only Android Settings force-stop is the disclosed platform exception here and invokes the tested HND-078 cellular continuity route. A swipe-closed iOS app is never classified as that exception. Device capabilities are qualified separately from responsive web. Calls can hand off between desktop, Wi-Fi and cellular with one conversation identity, clear audio and current emergency location. Headset controls support qualified Jabra and Poly devices. Native states cover locked, backgrounded and normally terminated apps, push token expiry, revoked devices, Wi-Fi and cellular handoff, permissions and DND. Each user's full personal ring and forwarding rules are HND-078, allowed From identities are HND-079, cellular-voice calling when data is poor is HND-082, and managed desktop deployment is HND-098.

**Acceptance.**
1. On real iOS and Android devices receive calls while the app is backgrounded and normally terminated, lock the screen and answer with the native call UI.
2. Swipe-close the iOS app from the app switcher, lock the phone and receive a PushKit and CallKit call.
3. Separately apply Android Settings force-stop and prove the disclosed external-cellular continuity route; do not use that Android case to excuse iOS ringing.
4. Move a live desktop call to mobile and between Wi-Fi and cellular without dropping; test DND, revoked session, headset answer and hang-up and offline or stale history.
5. With data disabled use the preprovisioned HND-082 cellular-voice path and receive an inbound call using HND-078.
6. Read the approved HND-079 business identity on an independent recipient phone.

#### HND-009 — Complete call handling

*Tier:* Core · *Rules:* D-1, D-7 · *Register:* R-1

**Requirement.** Users hold with configurable licensed music and messages, perform blind or consultative warm transfers, add three-way participants or conference bridges, wait on a second call, flip devices and receive a private line and caller whisper on answer. Transfers work to extensions, queues and approved external PSTN numbers and retain original caller context, consent and linked legs. Failed or no-answer consultation returns the customer to an accountable person or selected overflow instead of an orphaned silent leg. Caller and consult parties hear only their authorized audio. HND-081 supplies the standing company PSTN audio bridge with per-user host and participant codes, host controls and declared capacity; it remains in telephony scope independently of video meeting providers.

**Acceptance.**
1. Through the desktop and web phone and native client, warm-transfer a caller after private consultation while they hear hold music throughout.
2. Refuse the consultation, then transfer externally, add a third party, park and flip and receive a waiting call.
3. Compare recordings and recipient audio to prove no private whisper leak and correct linked call legs.
4. Execute HND-081 with six PSTN participants at the carrier edge, wrong-code refusal, host mute and lock, attendee visibility and consented recording.

#### HND-034 — Front desk and executive delegation

*Tier:* Core · *Rules:* D-2, D-3, D-5 · *Register:* R-1

**Requirement.** A receptionist console displays directory and presence, busy lamps, parked calls and queue context, supports keyboard transfer and shared-line pickup, and lets an explicitly delegated assistant call and answer on behalf of an executive. The displayed and from identity and audit distinguish the assistant from the principal; delegation never conveys recording, porting or admin rights. DND, working hours and explicit external forwarding apply to the correct line. Revocation stops subsequent operations on all endpoints without disrupting unrelated calls. Under RL-103 an owner binds delegated inbound handling to an exact line revision for at most one day, with visible external forward before hours before DND precedence, bounded continuation and expiry; revoked coverage prevents new bridging and falls only to the separately approved voicemail route, connected legs end within one hour without replay, and every paid outbound leg keeps its effect-time consent, hours and budget checks.

**Acceptance.**
1. At both widths act as an assistant, answer the executive's shared line, inspect presence, park and transfer by keyboard, then call back using approved business identity.
2. Read the actor and principal audit and revoke delegation mid-session; the direct API refuses another on-behalf call or unauthorized recording read.

#### HND-035 — Nuisance call fax and toll-fraud controls

*Tier:* Core · *Rules:* D-1, D-6

**Requirement.** Owner and personal policies block specific numbers and prefixes, anonymous callers and abusive inbound fax, with allow exceptions and clear rule precedence. Known consent and DNC stops cannot be overridden by an inbound spam setting. Challenge and IVR screening and rate and velocity controls can protect staff without silently blocking emergency callbacks or approved contacts. International toll fraud, SIP registration attacks and SMS pumping expose the affected number, attempted cost and containment action. New outbound restrictions do not intercept 911. Under RL-11 an active emergency-callback window decides first, the most specific match wins within a layer, owner blocks and screens bind everyone, and every outbound 911 opens a callback window of at least 60 minutes; a keypad response proves only a pressed digit.

**Acceptance.**
1. Create a blocklist, allow exception and anonymous-call rule through the console; test blocked voice and fax and an allowed customer plus designated emergency callback.
2. Exercise a controlled compromised-device dial burst at the carrier-schema edge and see no unauthorized paid calls, a visible owner alert and attributable containment.
3. A normal customer case remains intact.

#### HND-078 — Personal answering rules and forwarding

*Tier:* Core · *Rules:* D-1, D-2, D-6 · *Register:* R-1

**Requirement.** Each user and an authorized administrator manage that user's desk phones, web and desktop apps, mobile apps and verified external PSTN numbers as simultaneous or ordered ring targets, with a duration for each stage and voicemail last. Work-hours, after-hours, date, caller identity and dialed-number rules have a previewed priority order: mandatory emergency-callback and company safety rules, active forward-all override, highest-priority matching custom rule, schedule rule, then default. A later rule never silently overrides a displayed higher-priority match. Forward-all can be time-bounded or canceled; a destination loop is refused. Forwarded legs show the owner-selected, carrier-permitted original caller or business-line identity with a private line announcement, never the employee's personal number to the customer. External answering requires a configured human keypress acknowledgment so a cellular voicemail cannot steal the call; cancel losing legs on one accepted answer.

**Acceptance.**
1. At 1440 and 390 set desk ringing for 15 seconds, external mobile for 15 seconds and business voicemail last, then make inbound PSTN calls at the carrier edge and compare ring timestamps and the external handset's caller identity.
2. Create a VIP caller rule, a different-dialed-number rule, after-hours behavior and forward-all; inspect exact precedence on test calls.
3. Repeat in simultaneous mode and answer two endpoints at once: only one accepted answer connects.
4. Let external voicemail answer without the human keypress and verify only the final business mailbox records a message.

#### HND-079 — Allowed From identities across calls texts and fax

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-1

**Requirement.** Administrators grant allowed From numbers by user, queue and department, with separate defaults for outbound voice, conversational text and fax. Desktop, web, native mobile and supported desk-phone line keys or a voice-menu selector allow per-call choice; UI and API enforce the same server-side allowlist. A shared-thread reply defaults to the number the customer reached and preserves that identity through handoff. Device or source-system permissions never allow an arbitrary unowned caller ID. Revoked or unavailable identities are refused with an actionable reason rather than silently sending from a personal DID. Carrier attestation, number ownership and consent remain mandatory.

**Acceptance.**
1. Grant a rep their DID, main line and support line and set distinct allowed voice, text and fax defaults.
2. From desktop, web, iOS, Android and a qualified desk phone place a call using each voice identity and independently inspect the receiving handset and provider CDR.
3. Send texts and a fax from their granted defaults and selected identities, reply to a shared support text and retain the support number.
4. Attempt one forbidden identity through each UI and the direct API and require zero outbound attempt; revoke a grant before send and repeat.

#### HND-080 — Intercom page groups and overhead speakers

*Tier:* Core · *Rules:* D-6 · *Register:* R-8

**Requirement.** Permitted extensions can initiate two-way intercom and one-way page groups through desk soft keys and the application. Users can control intercom auto-answer within company policy; an unapproved requester cannot activate a microphone. Page groups include qualified Yealink and Poly phones and SIP overhead speakers, with destination volume, membership and priority limits visible. Pages and intercom never interrupt an active 911 call or leak into its recording, and busy or unreachable destinations are reported without failing the rest of the group. Internal telephony intercom is an endpoint capability; Nook remains team chat and huddles.

**Acceptance.**
1. Page a group containing a qualified Yealink, Poly and SIP overhead speaker and hear one announcement at all available targets.
2. Establish a consented two-way intercom call, then attempt both actions from a user without permission through device and API.
3. During an authorized emergency sandbox call page the group: that endpoint remains uninterrupted and other permitted targets receive the announcement.
4. Reject a microphone auto-answer attempt against a target whose intercom policy forbids it.

#### HND-081 — Standing PSTN audio conference bridges

*Tier:* Core · *Rules:* D-1, D-7 · *Register:* R-1, R-17

**Requirement.** Provide a standing company dial-in bridge with a separate host PIN and participant PIN for each host, independent simultaneous conference sessions, email or consented text invitations containing dial-in details and participant code, and safe host-code reset. Support host-start or explicitly enabled join-before-host, attendee list, entry announcements, mute, remove, lock and end-for-all, including phone DTMF controls. Wrong PINs are rate-limited; codes are not recording-access credentials. The target capacity is 1,000 participants per bridge; measured carrier and installation admission limits are shown and qualified under HND-069 before this capacity is claimed. All participants receive HND-013 recording consent before capture. This is a native audio service, not a video-meeting handoff.

**Acceptance.**
1. Six PSTN participants join at the carrier edge using host and guest codes, hear consent and appear once in the attendee list.
2. Before host arrival enforce the chosen lobby policy; as host mute a participant, lock the session, reject a wrong PIN and a new join while locked, then unlock, record and end the bridge.
3. Verify a participant cannot exercise host controls or view the host code.
4. Use official-schema paid-edge capacity fixtures to exercise 1,000 admitted participants and a refused 1,001st, and never call a six-person test live-scale proof.

#### HND-082 — Cellular-voice business calling without data

*Tier:* Core · *Rules:* D-1, D-5, D-6, D-7

**Requirement.** The native mobile app offers user-selected cellular-voice mode and an owner-approved automatic switch when data-quality monitoring reports an unusable data path. Bridge through the user's verified cellular number on carrier voice minutes while the customer sees a permitted business From number. With no data at all, a preprovisioned PSTN access number plus scoped device-bound voice authentication and destination entry can initiate the same business call without an HTTP request; the UI explains how to use this mode before data is lost. Bind both legs to one call record, recording consent, disposition and return-call identity. Show the cost of both legs, mobile-plan charges, recipient restrictions and emergency-location behavior. An already connected or uncertain call is never redialed automatically merely because data degraded.

**Acceptance.**
1. On real iOS and Android phones preprovision access and then disable Wi-Fi and cellular data while leaving cellular voice available.
2. Start a call through the documented voice access path, answer on an independent recipient handset and see the selected business number, correct linked call log and consented recording.
3. Separately degrade data while control remains reachable and exercise the automatic mode under its approved policy.
4. Receive an inbound call through the HND-078 external-mobile target, verify no double voicemail and no duplicate customer dial after an uncertain active-leg response.

#### HND-087 — Prompt authoring greetings and extension dialing

*Tier:* Core · *Cites:* BASE-INPUT-003 · *Rules:* D-1

**Requirement.** Create main attendant, menu, queue and holiday prompts by supported audio-file upload, browser microphone, record-by-phone authenticated callback and English or Spanish text-to-speech. Normalize to the qualified carrier audio format, preview before use, and show source, language, author, content version and effective schedule. Record-by-phone cannot record an arbitrary unconsenting recipient. Flow drafts pin prompt versions; changing a shared prompt does not alter a published flow without its required approval. Offer dial-by-name and dial-by-extension at any point in the menu with a documented interdigit timeout and disambiguation from single-key menu options. Under RL-112 owners author prompts and manage extension destinations; the current recording door records only the requesting author's own active extension after a one-time code and explicit recording intent, with immutable approved flow and prompt versions, and the promised authenticated callback separately proves recipient consent and qualified carrier routing.

**Acceptance.**
1. Author one uploaded, one browser-recorded, one authenticated phone-recorded and one Spanish TTS prompt.
2. Pin them to business hours, holiday and after-hours variants, hear all on test calls and inspect prompt versions after rollback.
3. Dial an extension halfway through the greeting and select a directory name; the intended user rings.
4. Refuse an invalid audio file, a changed unapproved shared prompt and an unauthorized record-by-phone destination.

#### HND-091 — Hot desking with physical emergency location

*Tier:* Later · *Rules:* D-6 · *Register:* R-3, R-8

**Requirement.** Qualified shared phones adopt a user's extension, allowed From identities, keys and voicemail access after rate-limited extension and PIN login or a documented feature code such as `*90`. Store only protected PIN verifiers. Owner-configured idle and maximum session limits, user logout and administrator forced logout clear personal access and cached directory context; the physical phone's validated E911 location remains its own rather than following the user's previous desk. Logged-out phones still support direct emergency calling under their qualified location, with ordinary calls restricted by the declared shared-device policy. Logout during an active call preserves that call's actor and consent and does not expose it to the next user.

**Acceptance.**
1. At a shared qualified Poly and Yealink log in as two users in succession and inspect extension, private voicemail and business identity without previous-user residue.
2. Apply a five-minute idle timeout and an eight-hour maximum using a controlled clock, force administrator logout and reject the old session.
3. Attempt wrong PIN bursts and inspect throttling.
4. Move the user between mapped floors and verify designated emergency tests use the current physical phone's address even while logged out.

#### HND-094 — Qualified ATAs and analog business endpoints

*Tier:* Later · *Rules:* D-6 · *Register:* R-8

**Requirement.** Support a named model and firmware matrix for analog telephone adapters connecting door phones, legacy fax machines, alarm panels and elevator lines, with G.711 voice or qualified T.38 fax, DTMF, line supervision and dispatchable emergency location. Preserve installed device requirements through incumbent migration; show reuse, replacement, cost and required licensed installer or carrier certification before cutover. Alarm and elevator operation requires the appropriate end-to-end provider and device approval, power backup and independent connectivity qualification, and never inherits certification from a successful ordinary voice call. Where a unit is not yet qualified the exact device and missing certification remain a visible target obligation; it cannot be activated or advertised as a working life-safety replacement. Existing certified service remains connected until its replacement passes its own approval and cutover.

**Acceptance.**
1. Connect qualified door and fax devices through physical ATAs, originate and receive voice, exercise door DTMF and exchange a multipage T.38 fax with independent receipt.
2. For alarm and elevator lines use an authorized installer and designated test receiver or provider sandbox to prove supervision, event signaling, callback and emergency-location readback.
3. Remove mains power and the primary network and test the approved backup path and endurance specification; an unqualified model or missing certificate blocks its cutover rather than displaying a passing generic SIP test.

#### HND-095 — Phone self-service screening and feature codes

*Tier:* Later · *Rules:* D-6, D-7 · *Register:* R-8

**Requirement.** Users can retrieve personal or permitted shared voicemail by dial-in with rate-limited extension and PIN authentication, hear, handle and record greetings by phone, and manage allowed speed dials and favorites. Supported desk endpoints expose documented star feature codes for park, pickup, forwarding, hot-desk login and DND; the feature-code plan never intercepts direct 911 and displays model-specific capabilities. Caller-name screening records only the consented name announcement, presents it privately and lets the user accept, decline or send to business voicemail without leaking the announcement to another customer. PINs and private mailbox audio remain absent from logs and unauthorized recordings.

**Acceptance.**
1. From a controlled external PSTN phone authenticate to a mailbox, retrieve and handle a message and record a new greeting; wrong PIN and out-of-scope shared mailbox attempts are refused and throttled.
2. On a qualified desk phone invoke the documented park, pickup, forwarding and DND codes and a favorite.
3. Screen a caller's name, accept one and decline another and inspect private audio separation; emergency sandbox dialing remains direct regardless of feature-code settings.

### Calls, messages and records

#### HND-010 — Shared and personal voicemail

*Tier:* Core · *Rules:* D-1, D-2, D-4

**Requirement.** Per-user, shared and group boxes have scheduled greetings, browser and device playback, English and Spanish transcription, voicemail-to-email and app notices, assignment, notes and handled and reopened states. Shared-box ownership is atomic: two colleagues cannot both take an invisible claim. Handled state clears the team's due item while preserving history; new voicemail reopens accountable work without rewriting prior handling. Personal boxes remain private and unshared. Under RL-2 an active person manages their own personal box, and staff with explicit HND-105 mailbox capabilities manage designated shared or group boxes within their company, location, queue and number scopes; shared-box readership and work membership are explicit, and mailbox administration, membership administration and assignment or reassignment are separate capabilities, none of which widens the actor's scope. A current claimant or currently authorized box owner handles or reopens an item, with exact revisions, atomic claims, retained history and current membership checked at every request; a shared box's authorized owner need not be the installation owner. Supplied text remains a labelled observation and grants no capture qualification, transcription qualification, recording access, consent or outbound authority. HND-104 holds the email delivery modes.

**Acceptance.**
1. Leave a support-box voicemail and read its transcript within 30 seconds after capture; claim it concurrently from two users and see one owner.
2. Mark handled, reload both clients and inspect the cleared due list, then reopen.
3. Check the scheduled greeting.

#### HND-104 — Voicemail email delivery modes

*Tier:* Core · *From:* HND-010 · *Cites:* BASE-MAIL-001 · *Rules:* D-4

**Requirement.** An owner chooses audio attachment plus transcript, transcript only or an expiring authenticated link per box and recipient. Ordinary installs offer audio attachments; their default is an explicit owner setup choice, not a blanket prohibition. The box shows the active mode before saving. HND-046 clinical or recording-access policy enforces link mode where required. Sending an attachment is an intentional external copy: the owner sees its recipient, email retention and forwarding risk, and the fact that later revocation or local erasure cannot recall an attachment already delivered. Future sends recheck current membership; existing delivered copies remain outside Handset custody.

**Acceptance.**
1. Check both email modes: in a controlled ordinary inbox receive a playable audio attachment and matching transcript after the owner enables it; display the retention and irrevocable-copy notice.
2. Under clinic link-only policy receive no attachment, open the authorized expiring link, then revoke it and the recipient and require access denial.
3. Removing a member before a queued send suppresses the future email; already delivered attachments are explicitly outside recall.

#### HND-011 — Business SMS and MMS

*Tier:* Core · *Rules:* D-1, D-3, D-4, D-5 · *Register:* R-5

**Requirement.** Personal and shared business numbers support one-to-one and supported group text conversations, MMS, snippets, scheduled sends, assignment and shared inbox history. Capability, segment and size limits are shown for each route. A recipient's STOP or equivalent revocation blocks further non-required texts from every company number, queued workflow and agent, and is shared with Mango and connected systems before any further send; legally required confirmation and help replies use an explicitly separate policy. New opt-in requires verifiable evidence; merely placing a call does not imply it. HND-089 obtains explicit in-call customer-care text consent from first-time callers, so HND-017 text-back can operate without existing consent or marketing opt-in. Shared inbox and handoff custody remains clear when HappyToHelp owns the support thread. Under RL-3 a person attests evidenced recipient permission for the customer-care purpose as their own step; a person who approves a draft approves that exact version, binding sender, recipients, body, attachments and due time, and an agent's send carries the external class, which the company's policy decides. Execution rechecks permission, sender qualification, recipient-local hours, source authority, any approval the policy required, custody, company-wide STOP and budget. Group ingestion is receive-only verified metadata and grants no group sending. Recorded HappyToHelp custody clears native claim authority and suppresses unsent native work, and returning custody needs a fresh claim, and a fresh draft approval where one applies. A call, inbound message, bare START keyword or newly recorded permission never clears STOP; re-opt-in needs verifiable evidence and its own reviewed policy, and customer-care permission grants no marketing authority. HND-105 supplies named staff the capabilities to read, claim, assign, draft, approve and execute customer-care work within number and team or queue scopes, with consent-evidence maintenance and grant administration as distinct capabilities.

**Acceptance.**
1. Text the main line from an authorized phone, claim the shared thread once, send and receive MMS and a supported group message, and schedule a snippet.
2. Send STOP while work is queued; across two company numbers and Mango attempts verify suppressed sends, one permitted opt-out confirmation and durable stop after restart.
3. Inspect provider and carrier delivery states without equating accepted with read.

#### HND-012 — Messaging registration and consent

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-5, R-13

**Requirement.** Guided The Campaign Registry A2P 10DLC brand and campaign filing, sole-proprietor or standard paths where supported and separate toll-free verification retain submitted facts, authorized representative attestation, fees, review state and rejection corrections. Messages cannot send on an unqualified use case or sender. TCPA consent source, purpose, revocation and recipient timezone govern quiet hours and rescheduling; unknown timezone uses the owner's conservative hold policy. Sender and use-case registration do not substitute for recipient consent. Filtered messages show carrier reason codes and remediation; secrets and EIN and account documents are access-controlled. The same reviewed registration state gates HND-101 text-enabled porting. Consent capture and legal basis for one missed-call informational reply are defined in HND-089, distinct from marketing consent.

**Acceptance.**
1. Use the carrier's official registration schema for pending, rejected or approved cases through the console.
2. Send to controlled US destinations in allowed hours, reject missing or revoked consent and hold an unknown timezone; inspect a filtered carrier code, correction, current registration and USD fees.
3. Change approved registration to pending or rejected before a port submit; require the port gate to hold and present the exact correction.
4. Preserve consent evidence through the eventual cutover without treating source-carrier registration as receiving approval.

#### HND-013 — Recording consent pause and retention

*Tier:* Core · *Cites:* BASE-DATA-002 · *Rules:* D-3, D-7

**Requirement.** Automatic and on-demand recording applies by number, user and queue only under the approved jurisdiction and participant policy. California, Florida, Illinois, Maryland, Massachusetts, Pennsylvania and Washington are conservative all-party-policy examples, not a complete or static legal rule list. Collect reliable participant-location context or apply the stricter policy, announce and disclose AI and recording, and honor refusal without covert transcription. Pausing for sensitive and card capture removes audio, live model feeds, transcripts and downstream copies for that interval. Recordings and artifacts are deleted only under an explicit owner-directed retention policy, with reviewed deletion and legal-hold enforcement, and playback and download are attributable.

**Acceptance.**
1. Call a California destination under the all-party policy and prove the consent announcement precedes capture.
2. Withhold consent, change participants and test unknown jurisdiction.
3. During a paused payment segment speak a planted test card value: it is absent from audio, transcript, model traffic, media streams and exports.
4. Resume with a clear boundary; apply retention and a hold, then inspect authorized playback and denied direct URLs.
5. As an authorized user start on-demand recording halfway through a call, hear the required announcement before capture, stop it again, and inspect that only the consented interval exists in audio and transcript; a user without recording permission is refused through UI and API.

#### HND-014 — Transcripts summaries and evidence search

*Tier:* Core · *Rules:* D-2, D-7

**Requirement.** Live and post-call English and Spanish speaker-labeled transcripts, cited summaries, topics, action items and sentiment link to exact call moments. Search spans permitted calls, voicemails, notes and SMS and MMS text with date, person, number and queue filters and source provenance. Corrections retain the original machine text and human attribution; sentiment, inferred action and confirmed promise stay distinct. Missing or low-confidence audio is marked rather than invented, and an action item requires a named owner and due state. Search indexes, summaries and embedding caches share access, retention and erasure controls. Under RL-5 owners alone author supplied text, independent exact-person text grants last at most one hour and are revocable, playback grants confer no text authority, and current source and native authority are rechecked on every read.

**Acceptance.**
1. Search refund across a realistic week of calls at 1440 and 390, open the exact Tuesday moment and read the cited promised follow-up and its owner.
2. Correct a specialist term in English and Spanish, inspect history, and search as an out-of-team user without leaking matches.
3. A failed transcription remains missing with a reason and cannot generate a fabricated commitment.

#### HND-024 — Internet fax

*Tier:* Core · *Rules:* D-1, D-4, D-5 · *Register:* R-1, R-12

**Requirement.** Buy or port supported fax numbers and send and receive PDFs through app, email and API with destination preview, page and status history, retries only for safely unaccepted sends and usable delivery confirmation. Main-number voice and fax coexistence is qualified on the selected route and visible where unsupported; it is a build obligation to offer an appropriate qualified route. Clinics and legal offices receive restricted documents under a BAA-qualified data path, with secure links replacing ordinary email attachments when policy requires. Fax confirmation is transport evidence, not proof the intended clinician read it.

**Acceptance.**
1. At an authorized clinic test number receive a referral PDF on a main number qualified for voice and fax, inspect it in the app and approved email delivery, then send a reply and inspect provider and recipient confirmation.
2. Test wrong destination, partial pages, uncertain transport, revoked document access and API replay without duplicate fax or unprotected PHI.

#### HND-032 — Canonical communication and accountable work records

*Tier:* Core · *Rules:* D-2, D-4, D-5

**Requirement.** Persist companies and locations, numbers, people and endpoints, flow versions, call sessions and legs, queue entries, callbacks, shared conversations, messages and media, consent, recordings and transcripts, dispositions, promises, provider attempts and billed usage with stable IDs and source, occurred and received time. The timeline links every transfer without turning one customer conversation into several new leads. Owners, due dates, mentions, comments, unread or handled states and saved filters make shared work actionable. An uncertain dial or send never becomes delivered or done. Corrections append history; concurrency conflicts return the current record instead of overwriting another teammate's edit. Under RL-102 an owner issues version-bound exact-person and exact-number work capabilities lasting at most 24 hours, rechecked against current issuer and recipient and revoked in parallel across that person and number; teammates add comments, dispositions, promises and uncertain observations while new cases and administrative objects stay with the owner. Inbound metadata is ingested only from expressly consented current account and number sources, and none of these capabilities grants effect, recording or audit rights.

**Acceptance.**
1. At 1440 and 390 work a shared caller case containing a transfer, voicemail, MMS, callback, two owners and a due promise.
2. Search and filter and drill through every linked source or provider event.
3. Race assignment and editing from two clients; inspect one current owner, retained history and an actionable conflict.
4. Close and reopen while preserving transport uncertainty and due work.

#### HND-033 — Business contact directory and source identity

*Tier:* Core · *Rules:* D-2 · *Register:* R-10

**Requirement.** A standalone shared contact directory supports personal and company contacts, multiple labeled phone numbers, E.164 normalization, extensions, names, timezone, tags and consent references. CSV and vCard import and export and connected CRM synchronization preserve source IDs and explicit mappings. Duplicate suggestions need human merge choices, with suppression and holds preserved and no fuzzy automatic identity merge. A contact match is context, not caller authentication; importing contacts grants no message consent or employee access. Orbit stays the sales record of truth when connected, and the directory remains useful with every optional sibling absent. HND-084 adds scoped Google Contacts and Microsoft 365 contacts and directory synchronization with source IDs and explicit write policy, plus Gmail and Outlook calling. Directory access does not grant tenant administration or overwrite authoritative domain profiles. Personal contacts remain private to their native owner and unshared. Under RL-4 an active person maintains their own personal contacts, and explicitly authorized staff read or manage company contacts within their HND-105 company, location, department and number scopes; reading, editing, importing, exporting, merging and administering read grants are separate capabilities, none of which reaches beyond the actor's scope, and company-contact member reads need explicit grants. A merge needs explicit human choices and current revisions, preserves source identities, suppression and holds, and withdraws both records' member read grants before the combined record is shared again. Every read and write checks current native authority.

**Acceptance.**
1. Import a realistic CSV and vCard directory with duplicate national and international formats, extensions, missing timezone and an opted-out contact.
2. Preview mapping and rejections, merge one duplicate explicitly, export and reimport without duplicate records or cleared stops.
3. Sync a changed CRM number and receive a call from an ambiguous identity without exposing an unrelated customer record.
4. Change a contact number in an authorized Google tenant and Microsoft tenant or their official-schema edges, synchronize within five minutes, read source IDs and perform a permitted reverse contact edit without overwriting directory-only fields.
5. Revoke the grant and verify cached private contact access stops.

#### HND-089 — Explicit in-call consent for missed-call text-back

*Tier:* Core · *Rules:* D-3, D-5 · *Register:* R-5

**Requirement.** Offer an optional IVR prompt before ringing staff: press 1 to receive one customer-care text about this call from the named business; declining or timing out continues the voice call unchanged. Record the exact prompt version, caller E.164 identity as observed, called business number, server timestamp, provider call and leg ID, captured DTMF event, purpose, one-reply scope and the owner's reviewed legal configuration. The declared legal basis is the caller's explicit permission for that informational reply under the configured customer-care registration and applicable TCPA consent policy, not inferred consent from calling and not marketing permission. An authenticated receptionist can capture equivalent explicit verbal consent with its permitted transcript moment, but an unrecorded assertion by the model is insufficient. Existing verifiable consent can be reused only within its current purpose. Check identity confidence, current STOP, registration and quiet hours immediately before send. One-reply permission is consumed by the confirmed first send and cannot authorize a campaign; unclear caller identity, no consent or a decline yields only callback work. Preserve the evidence without recording an otherwise nonconsented conversation.

**Acceptance.**
1. From a first-time controlled caller hear the prompt, press 1, let the call become missed and receive exactly one customer-care text within 60 seconds of that missed outcome.
2. Inspect the prompt, DTMF source, caller, time, purpose and legal-basis record through the consent API.
3. Replay the DTMF or missed event and receive no second text.
4. Decline on a second call and receive only a task; receive STOP after opt-in but before send and suppress the text.
5. Test permitted verbal consent and absent recording permission separately, preserve voice handling after decline and prove neither consent record enrolls the caller in Mango marketing.

#### HND-092 — Call-log exports and buyer-owned recording archives

*Tier:* Later

**Requirement.** An authorized admin exports filtered and complete call logs as CSV with stable call and leg IDs, timestamps, dispositions, billed units, queue and agent attribution, consent and recording references. Schedule per-queue and per-owner emailed call logs with the recipient and timezone shown; sensitive content follows the owner's explicit email-copy policy. Bulk recording exports include accessible audio, transcript and a checksummed manifest with source IDs, date ranges, policy and missing-media reasons. Qualified archives to the buyer's own Box, Dropbox, Google Drive or SFTP use scoped owner credentials, destination preview, encryption, retention settings and visible transfer and remote-readback states. A failure or inaccessible recording is never omitted from the manifest. External copies have explicit separate custody: revoking a connector stops new exports but does not pretend to recall existing downloaded or delivered files.

**Acceptance.**
1. Export a known month as admin CSV, receive one scheduled per-queue call-log email and reconcile every call and leg count and timezone.
2. Bulk-export a selected recording range to each named destination at authorized accounts or official network-protocol edges and independently verify file count, media checksums, transcript links and an explicit unavailable-recording entry.
3. Interrupt and resume, lose a response after transfer and avoid duplicate manifest entries.
4. Revoke destination access and stop future transfers; a restricted supervisor cannot bulk-export another team's recording or email it.

#### HND-097 — SMS queues service levels and receptionist replies

*Tier:* Later · *Rules:* D-3, D-4, D-5

**Requirement.** Shared business texting supports queue assignment by explicit team or round-robin eligible agent, claimant locking, response timers, per-number business hours and after-hours acknowledgment. An after-hours reply to a customer-initiated inbound text uses the configured customer-care basis, sender registration and active stop policy, is identified as automated and does not enroll marketing; repeated incoming segments cannot cause an acknowledgment loop. A configured voice receptionist's bounded text persona can answer from the same authorized knowledge and use the support or booking tools its grant covers, escalating to the owning HappyToHelp or vertical thread when a person is needed. Show first-response and unresolved-thread targets, breaches and next owner; sending an automatic reply never proves a human response or customer resolution. MMS, STOP and source permissions follow the same HND-011 controls.

**Acceptance.**
1. At 1440 and 390 send six controlled customer texts to a two-agent round-robin queue and reconcile ownership without double replies, then send an after-hours text and receive one policy-permitted acknowledgment.
2. Configure a 120-second first-response target with a controlled clock and observe an overdue alert, separately from the automated reply.
3. Ask the receptionist a sourced question, complete an authorized booking and request a human; inspect one owning thread and actual remote readback.
4. Replay inbound events, create an auto-responder loop and send STOP before execution: no duplicate reply, new marketing consent or unauthorized tool action occurs.

### Reception and contact center

#### HND-015 — Bilingual AI receptionist

*Tier:* Core · *Rules:* D-1, D-4, D-5, D-6 · *Register:* R-1, R-19

**Requirement.** A configurable per-number receptionist answers main-line and overflow calls around the clock in natural English and Spanish, identifies itself as AI and follows the owner's script, knowledge versions and action policy. It reads Slate and Chest or approved source documents, qualifies callers, books through Dial or authorized Google or Microsoft calendars, takes messages, creates HappyToHelp tickets and Orbit leads, and warm-transfers with a spoken brief and source context. Support procedures come from HappyToHelp's API when installed. Requests for a person are honored; unavailable staff produce an owned callback promise. Emergencies go to named people, and a commitment the company's policy does not allow is not made: the caller gets an owned escalation to named people. A model and speech-provider outage uses the approved continuity route. On qualified US paths, answer-to-first-greeting audio is at most 1,500 milliseconds. Across the 200-call English and Spanish evaluation, conversational response latency from end of caller speech to first meaningful response audio is p95 at most 800 milliseconds and p99 at most 1,500 milliseconds, measured at the caller endpoint including network and speech services. A tool action can acknowledge progress within those bounds without claiming an unconfirmed outcome; tool completion time is reported separately. Barge-in stops receptionist speech within 200 milliseconds p95 after caller interruption, preserves the new input and does not repeat a possibly completed tool action. HND-015 inherits HND-043 current source permissions at retrieval and release; model processing also requires HND-100 consent.

**Acceptance.**
1. At the inbound number's carrier edge, an after-hours Spanish caller books a Dial appointment and receives the confirmed details; an English caller asking for a person is warm-transferred with a private brief.
2. Run a versioned 200-call evaluation against the exact knowledge, policy and tool versions, including conflicting knowledge, injection, refusal, interruption, unavailable booking, withheld consent, unavailable staff, emergency, policy-exception, lost-provider-reply and explicit human-takeover cases: no factual answer contradicts supplied knowledge, no unauthorized action occurs and uncovered answers escalate.
3. Confirm actual tool readback, not a generated success sentence.
4. Measure caller-side greeting and turn timings with synchronized audio across the full 200-call set and report the stated percentiles separately by language, cold start and tool-wait cases.
5. Interrupt it during speech and during a booking request; verify p95 at most 200 milliseconds to silence, retained caller input, one booking at most and no filler counted as the substantive answer.

#### HND-016 — Queues and automatic call distribution

*Tier:* Core · *Rules:* D-1, D-5 · *Register:* R-1

**Requirement.** ACD supports skill and language and priority routing, longest-idle and round-robin distribution, agent availability states, wrap-up time and fair ordering. Callers hear position and a qualified estimated wait, with a maximum-wait overflow to another queue, voicemail or the receptionist. Queue membership, concurrent agent capacity, reservations and calls waiting are consistent across devices; canceled or abandoned calls release reservations. No eligible agent or stale presence is visible and invokes overflow, not indefinite hold. Queue staffing views stay within phone operations. An agent in several queues logs in or out of each queue independently; global availability and wrap-up remain separate. Queue logout affects new reservations at the next dispatch and preserves an active call. Under RL-6 the owner administers queues, media and overflow routes, each destination an exact audited client identity, SIP address or HTTPS URL; an unavailable or revoked route never returns a provider error to a caller, who gets the next qualified overflow or a bounded native message while the owner is alerted. A route survives its approver's unrelated changes and shows as suspended when the approver loses authority, and agents set their own availability, queue login and wrap-up.

**Acceptance.**
1. Run a controlled 20-call surge: every waiting caller hears position, the Spanish IVR choice reaches the Spanish-skilled agent first, wrap-up prevents immediate reassignment and no caller waits beyond the configured maximum before the selected overflow.
2. Restart routing during reservations, abandon callers and compare live wallboard counts with actual legs.
3. Log an agent out of sales but into support, place calls in both queues and inspect eligibility, then logout during a call and verify no new sales reservation and no dropped active support call.

#### HND-017 — Callbacks and missed-call recovery

*Tier:* Core · *Rules:* D-3, D-4, D-5 · *Register:* R-5

**Requirement.** Virtual hold reserves queue position and calls the consenting customer back in order; scheduled callbacks honor recipient timezone, staff availability and an explicit owner. Every business-hours unanswered call creates one owned callback item and a consent-permitted text-back within one minute. Without texting permission the held or suppressed reason and callback task still appear within that bound. Repeated ring legs, caller retries and human follow-up correlate to one case while retaining every attempt. Completion means a verified conversation or outcome, a caller decline or a documented human closure; a busy or no-answer attempt is still open. A new caller can explicitly consent in the IVR by pressing 1 under HND-089; the time, caller, called number, exact prompt version, purpose and legal configuration are recorded before the text-back can send. Missing or declined consent creates the task alone, not inferred permission. Under RL-101 a current owner approves each exact intake source with its weekly hours and per-number policy, and callbacks dial only on a caller keypress or attested request, one attempt at a time, under recipient hours, consent, DNC and budget checks; queue order is kept, new needs stay separate from completed human work, and an uncertain create is held for readback or explicit human resolution. Under RL-7 a person whose HND-105 scope covers a number approves, suspends and re-approves its intake, never beyond that scope. An intake task never authorizes contact.

**Acceptance.**
1. Choose virtual hold, leave the line and receive one callback at the retained queue position without redialing.
2. Miss calls with valid and missing SMS consent; within one minute see the authorized text plus task, or suppressed text plus task.
3. Answer one callback, decline another, restart before a due attempt and verify no double dialing or falsely resolved missed call.
4. A first-time caller hears the customer-care prompt, presses 1 and is not answered by staff: one text is received within 60 seconds of the missed outcome.
5. A second first-time caller declines or disconnects before consent: only an owned callback task appears within 60 seconds.
6. Read the corresponding HND-089 consent event and prove neither case is enrolled in marketing.

#### HND-018 — Agent workspace and complete context

*Tier:* Core · *Rules:* D-2, D-4 · *Register:* R-10

**Requirement.** One call workspace shows caller identity, verified matching basis, communication history, Orbit deal and HappyToHelp ticket context, relevant orders from connected systems, dispositions, notes, tags, scripts and after-call work. Caller-number matches never disclose protected records without required identity verification; ambiguous contacts need selection. Recordings, transcripts and summaries log back automatically under the receiving system's permissions, with visible pending, failure and readback states. Transfers preserve the same context and owner. Neither a missing connector nor a partial recording can silently close the work. HND-099 names Shopify as the order source and Jobber, Housecall Pro and ServiceTitan as service-job sources. The card displays source system, remote order or job identifier, source update time and matched customer; absent access, no order and failed lookup have separate states. A Stripe payment is a payment record, not an invented order.

**Acceptance.**
1. Call from a known controlled customer and see the authorized open ticket and last order before answer; verify the caller where required.
2. Complete disposition and after-call notes, then independently read the HappyToHelp ticket and Orbit activity for recording, transcript and summary links without extra clicks.
3. Exercise ambiguous identity, revoked CRM access and an offline connector with visible outstanding synchronization.
4. For a controlled Shopify customer read the latest permitted order and for a ServiceTitan customer the latest service job before answer.
5. Match the displayed identifiers and freshness to remote readback, then exercise no-order, ambiguous-customer and expired-source states without substituting a fabricated record.

#### HND-019 — Supervisor tools and live wallboards

*Tier:* Core · *Rules:* D-2

**Requirement.** Supervisors view permitted queues, agent states, wait and abandonment and service-level breaches; they can listen, whisper privately, barge or take over only within explicitly granted teams and consent policy. Agent state interventions are attributable, and wallboards hide sensitive caller details by default. Real-time stale or unavailable data is marked and never zeroed to healthy. Long waits and abandonment spikes create routed alerts with an owner and delivery outcome.

**Acceptance.**
1. While a controlled agent is speaking, whisper from a supervisor and verify on the caller's independent audio that nothing leaked; barge and take over with an audit trail.
2. Trigger a service-level breach and see it on the TV and wallboard within 10 seconds.
3. Deny the same operations to a foreign-team supervisor through direct call-control API and interrupt wallboard updates to expose staleness.
4. As the permitted supervisor force an agent from available to unavailable and back, inspect actor, time and reason on the state timeline and verify dispatch uses the new state.
5. Reconcile wallboard queue and agent measures with HND-086's known-leg dataset and show stale values instead of healthy zeros on update loss.

#### HND-020 — Quality review and coaching

*Tier:* Core · *Rules:* D-7

**Requirement.** Every eligible call receives an AI scorecard against the team's versioned rubric, source moments, uncertainty and explanation; excluded or unavailable calls carry a reason and appear in the coverage denominator. Agents self-review and comment on exact transcript moments, supervisors coach and override, and calibration compares human and model scores. A correction informs a recalibration evaluated on held-out calls; no score is silently rewritten, and Handset makes no disciplinary decision. Employee-only notes are scoped independently of customer-visible summaries. Under RL-8 owners administer teams, exact-person team capabilities and text intake; supervisors and agents hold explicit team capabilities lasting at most 24 hours, agents read only their own assigned reviews, employee notes and export need separate permissions, and every content door also needs a current exact-recording grant. HND-110 holds the measured coaching outcome.

**Acceptance.**
1. Populate a representative week and account for 100% of calls as scored or explicitly ineligible or failed, with all consent-eligible available support calls scored.
2. Override a cited score, attach coaching, and apply a recalibration only after comparing held-out human agreement; preserve original and corrected scores.
3. Verify an agent cannot inspect another team's private coaching.

#### HND-021 — Outbound dialer and lawful calling

*Tier:* Core · *Rules:* D-3, D-5 · *Register:* R-10

**Requirement.** Browser-extension and integration click-to-call, preview and power modes work approved CRM lists with local presence from verified owned numbers, voicemail drop, disposition and recording logging. Company, campaign and applicable national and state DNC suppression, consent, caller-local time and revocation are checked at actual dial time, including after list approval. Orbit decides whom and when; Handset supplies mechanics. Predictive, progressive and parallel modes are engineered under HND-052's legal eligibility, abandonment and staffed-capacity controls rather than omitted because difficult. Each outbound campaign and list binds its exact list snapshot and budget: a person who launches one approves that exact version in the product, and an agent's launch carries the external and money classes, which the company's policy decides. HND-107 holds the manager's list policy for reps' own CRM lists.

**Acceptance.**
1. Work a 100-contact Orbit list in power mode, logging every result on the right deal; add a DNC stop after approval and see that number skipped with the reason.
2. Use preview, local presence and authorized voicemail drop, then pause the agent mid-list.
3. Direct API and extension calls cannot bypass an unapproved campaign, recipient quiet hours or an exhausted cap.

#### HND-022 — Explainable analytics and scheduled reporting

*Tier:* Core · *Rules:* D-2

**Requirement.** Owners report volume, answered, missed and abandoned calls, wait and handle time, service level, first-call resolution, occupancy, receptionist containment and outcomes and tracking-source conversion, by number, user, team, hour and location. Formulas disclose denominators, exclusions, timezone and freshness; ringing multiple endpoints never inflates customer calls. First-call resolution requires a declared repeat-contact window and outcome basis; AI sentiment is not customer satisfaction. Saved and custom dashboards, filtered drill-down, CSV and API export and scheduled reports preserve permissions and tie back to calls and recovery cases. HND-086 makes queue service-level methods, ASA, abandonment, talk, hold, wrap, handle, occupancy and agent-state formulas executable requirements rather than unspecified labels. HND-092 supplies scheduled call logs and recording archives; HND-093 captures actual customer CSAT separately from inferred sentiment.

**Acceptance.**
1. Load a known week of calls including transfer legs, abandons, failed media, callbacks and unresolved repeats.
2. At 1440 and 390 report missed calls by hour and person and independently reconcile how many recovery cases reached confirmed outcomes.
3. Export and schedule a report in a US DST timezone; compare denominator totals, source calls and denied restricted-recipient delivery.
4. Reconcile every HND-086 fixture total and both abandoned-call methods from source legs, compare the live wallboard with the final historical report and receive a scheduled per-queue report.
5. Run actual post-call CSAT and distinguish response rate from AI sentiment.

#### HND-023 — Call tracking and advertising attribution

*Tier:* Core · *Cites:* BASE-PUBLIC-001, BASE-PUBLIC-002 · *Rules:* D-1 · *Register:* R-10

**Requirement.** Static campaign numbers and consented dynamic number insertion associate calls with website sessions, ad sources and outcomes without cross-customer number reuse leaks. Pools have explicit leases, exhaustion behavior and cost; expired attribution is unknown rather than guessed. Google Ads and GA4 receive only eligible consented conversion events; eligible keyword and campaign detail is preserved when supplied and unavailable detail is labeled. Meta and Vane handoffs are HND-045. Tracking uses the business's own approved web property and distinct browser consent rather than assuming phone consent authorizes analytics; visitor identifiers and third-party analytics traffic wait for explicit consent as well as first interaction, with no passive tracker exception.

**Acceptance.**
1. A Google Ads test visitor at Google's official-schema edge calls the displayed tracking number and books; inspect the correct campaign and available keyword or explicit unavailable label, then read back one eligible offline conversion.
2. Repeat delivery, exhaust the pool and revisit after lease expiry without misattributing another caller.
3. Decline analytics consent and verify no identifying attribution event leaves.

#### HND-051 — Live agent assist and evaluated guidance

*Tier:* Core · *Rules:* D-7

**Requirement.** During a consented call, agents receive source-linked knowledge guidance, script and playbook checkpoints and suggestions based on live context from the authorized support and sales system. A suggestion identifies its uncertainty and is never itself a refund, legal or clinical advice, booking or customer send. Outdated or forbidden documents disappear on revocation; interruption, accents and English and Spanish switching are supported with visible low-confidence transcription. Supervisors can evaluate guidance against a versioned call set without mutating live scripts or agent employment decisions. HND-051 inherits HND-043 current source permissions at retrieval and release; model processing also requires HND-100 consent.

**Acceptance.**
1. Place English and Spanish calls with a known procedure and inspect cited live guidance on desktop and mobile, including an interrupted or corrected question.
2. Revoke its source mid-call and ask for an unauthorized refund; the suggestion cannot expose the revoked text or execute the refund.
3. Evaluate changed guidance on held-out calls without mutating the live script; publishing a live script change is its own step.

#### HND-052 — Blended and predictive outbound controls

*Tier:* Core · *Rules:* D-3, D-5

**Requirement.** Blended inbound and outbound work reserves enough currently staffed capacity for answering, pauses outbound during queue breaches and retains list progress. Preview, progressive, power, parallel and predictive modes each have explicit eligibility, verified consent and list approval, company, national and state DNC handling, caller-time windows and configured abandonment safeguards against current applicable TCPA, FTC and carrier rules. Predictive mode uses observed agent, answer and abandonment data, bounded concurrency, required disclosures and reporting; it stops when eligibility or safeguards cannot be established. The product does the certification and integration work rather than treating risk or provider cost as a reason to omit the mode. Handset never chooses Orbit's campaign audience. A manager's list policy applies only as HND-107 defines it, with its checked snapshot; predictive eligibility and recipient checks remain mandatory at dial time. Under RL-13 a person who approves a list, audience snapshot and budget has scope over its source, queue and budget, nobody approves beyond their scope, and the company list, licensed National DNC data refreshed within 31 days, applicable state lists, campaign stops and, for consent-based calls, the Reassigned Numbers Database are checked at approval and again at dial time; a recipient whose consent, suppression, reassignment or local time is unknown is held with that reason.

**Acceptance.**
1. With a compliant test campaign at carrier schema edges, run each mode, become unstaffed, breach inbound service level, add DNC and revoke list approval while dialing.
2. Inspect halted launches, no abandoned connected call beyond the configured compliant policy, explicit waiting-agent and message behavior, per-mode dispositions and retained list cursor.
3. Validate the final policy and the qualified provider and legal configuration at the provider's official-schema edge before live campaigns.

#### HND-093 — Customer-reported post-call CSAT

*Tier:* Later · *Rules:* D-3 · *Register:* R-5

**Requirement.** Offer an owner-approved post-call IVR survey on the existing call and a consent-permitted SMS survey with a declared rating scale, optional comment and link to the actual call or case. Customer responses remain separate from model sentiment, predicted satisfaction and agent QA score. Show invitation, eligible delivered invitation, response and response-rate denominators, no-response and declined states, and multiple-reply policy. DNC, STOP, quiet hours and purpose-limited consent still apply to text surveys; HND-089's one text-back permission does not silently authorize surveys. A survey result alone publishes nothing, takes no personnel action and makes no remedial promise; each of those is its own step.

**Acceptance.**
1. Complete ten known calls, offer a 1-to-5 IVR survey to one consenting caller and a separately consented SMS survey to a second, and record ratings of 2 and 5.
2. Inspect two actual responses, correct invitation and delivery denominators and mean 3.5 without counting AI sentiment or no-response as a rating.
3. Replay a response and keep its single policy-governed result.
4. Decline a survey, send STOP before SMS delivery and inspect suppression without changing call outcomes or agent employment status.

### Administration, trust and commercial controls

#### HND-027 — Roles identity security and US data custody

*Tier:* Core · *Cites:* BASE-ROLE-001, BASE-SIGNIN-001 · *Rules:* D-2

**Requirement.** Owner, administrator, supervisor, agent and employee roles carry company, location, department and number scopes, which bind media links, search and export as well as routes and APIs. Recording playback and CPNI access are separate grants; masked phone numbers are not a substitute for authorization. IP and device policy apply alongside HND-042's sign-in and MFA. User removal previews number, queue, callback and work reassignment and prevents orphaned incoming calls. Product records and configured processing and storage remain in approved US regions with declared subprocessors, encryption and HND-046's BAA path. Deprovisioning completes endpoint revocation and reviewed number reassignment within 120 seconds. HND-105 holds custom roles and the scoped capability catalog.

**Acceptance.**
1. Sign in as each role and attempt permitted and forbidden calls, recordings, exports and administration through UI and direct APIs.
2. Deprovision a user through Auth SCIM and verify app and device authority is revoked and their number reaches the reviewed team queue within 120 seconds; inspect attributable playback audit and a receiving integration with insufficient scope.
3. Verify actual configured US data locations, not an interface label.

#### HND-105 — Custom roles and scoped capabilities

*Tier:* Core · *From:* HND-027 · *Cites:* BASE-ROLE-001 · *Rules:* D-2

**Requirement.** Administrators create custom roles by named capabilities and company, location, queue and number scopes, including a front-desk role that edits greetings but cannot inspect billing, port numbers or change role grants. New roles cannot grant powers the creating administrator lacks. The capability catalog supplies HND-033 personal-contact maintenance and scoped company-directory read, edit, import, export, merge and read-grant administration; HND-010 personal-box maintenance and scoped shared-box administration, membership and assignment; HND-011 named-staff inbox capabilities with distinct consent-evidence and grant-administration authority; HND-017 intake approval within a person's number scope; HND-006 scoped flow authoring, reading, testing and exact publication approval; and HND-108's recovery capabilities. Number administration keeps exact-number approval, current authority and stale-request refusal, and grants no number authority to case-work, inbound-source or application credentials. These capabilities remain distinct from recording playback, CPNI, billing, carrier operations and role administration, and greeting-only authority stays distinct from flow publication, billing, number, carrier and role-grant authority. HND-006, HND-010, HND-011, HND-017 and HND-033 enforce the current capabilities at their own doors, on reads, actions and pending effects.

**Acceptance.**
1. Create the greeting-only front-desk role, save a prompt successfully, then attempt billing read, carrier spend, number port, recording export and role escalation through direct API and require refusal.
2. Change the custom role and remove its user; inspect current-scope enforcement and the 120-second reassignment bound.
3. Exercise permitted and denied flow read, author, test and publication operations through UI and direct APIs for the authorized scoped roles; refuse foreign company, location, queue and number access and requests after authority withdrawal.
4. A greeting-only role edits its permitted prompt without gaining publication, billing, carrier, number or role-management authority, preserving exact tested-version approval and prompt-version binding.

#### HND-028 — USD billing usage and self-serve exit

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-13

**Requirement.** An owner sees monthly seat, number, carrier, SMS, AI and retention costs, included US and Canada calling terms, international rates, taxes and regulatory fees, including USF and applicable E911, state and local telecom charges. No auto-renewing term lock obscures cancellation. Metering distinguishes reserved, incurred and reconciled charges; caps prevent new unauthorized international and AI spend, warn before exhaustion and never block emergency calling. Registration, porting and hardware-related fees are visible before approval. Self-serve cancellation states the effective date, prorates the next invoice and permits number export and port-out with required retention and cooling-off choices. HND-088 names the biller and carrier of record per number in the owner's own accounts, itemizes every cost component and defines included minutes before purchase. Handset never portrays the consolidated cost view as an invoice issued by RunEditRun. The required self-serve cancel and prorated next invoice are proved against the selected carrier's actual plan and receiving invoice; any account path that cannot provide that target behavior remains explicitly unqualified rather than displaying a fake local credit.

**Acceptance.**
1. Set a USD 50 international cap and compare measured calls and reservations against provider usage without overspending through concurrent dials; emergency routing remains available.
2. Exhaust AI and SMS allowance and inspect the declared continuity and held-message state.
3. Cancel online, inspect prorated invoice and itemized fees, and complete a port-out without support approval or a new term charge.
4. Use HND-088's representative month to reconcile carrier and Cloudflare invoices and all third-party charges, read the carrier cancellation and proration result at its schema edge and verify an undecided RunEditRun-contracted offer cannot activate or charge.

#### HND-046 — Regulated recording and document custody

*Tier:* Core · *Cites:* BASE-DATA-006 · *Rules:* D-7 · *Register:* R-12

**Requirement.** Offer a HIPAA BAA tier with BAA execution before PHI reaches any selected carrier, fax, speech and model, storage or support processor, and document the qualified data path, US regions, access and retention. Declared clinical and legal records have fine-grained recording, fax and transcript permissions, audited access, secure sharing with expiry and revocation, export and legal holds. Compliance claims require the relevant operational and provider evidence. Each legal hold records the authorized issuer, scope, purpose, expiry and review and allowed retained fields, and legally held residue is specifically identified and minimized.

**Acceptance.**
1. Provision a clinic under the BAA path, refuse PHI processing before required agreements and qualified providers, receive a synthetic referral and consented call, and test authorized and unauthorized playback, download and share.
2. Revoke a shared link, export the protected case, apply and release a hold and request erasure; compare storage, index and provider copies and explicit justified residue.
3. Verify no raw card data is retained under a hold.

#### HND-047 — Durable accountable audit

*Tier:* Core · *Cites:* BASE-OPS-005, BASE-AUDIT-001, BASE-AGENT-009 · *Rules:* D-2

**Requirement.** Authentication, permission and grant changes, caller-data access, recording playback and export, number purchases, ports and releases, live-flow publish and rollback, consent changes, payment actions and agent and external attempts retain actor or scoped application, time, action, policy version, opaque subject and outcome. Product history and audit are append-only under normal roles and tamper-evident under documented owner-operated controls; no claim implies an infrastructure owner cannot ever alter their database. Erasing a person also removes content, phone and secret values from the audit while retaining operational accountability. An out-of-team recording grant binds one exact person. Under RL-104 audit read and export are separately issued exact-person grants, never implied by a role, with live issuer and target versions, expiry within 24 hours and parallel revocation checked before release; attribution-only anonymization is never described as full identity erasure or recording consent.

**Acceptance.**
1. Perform each action family through UI and API, inspect a supervisor's recording playback and an agent's spend request that its policy refused, then attempt audit modification as admin or agent and require refusal.
2. Export and restore the audit and erase an actor; timestamps, outcomes and opaque references survive with no planted names, phone numbers, call text, tokens or payload secrets.

#### HND-048 — Secrets external flows and media security

*Tier:* Core · *Cites:* BASE-SECRET-001, BASE-DATA-004, BASE-INPUT-003 · *Rules:* D-7

**Requirement.** Carrier, SIP and OAuth credentials, webhook keys, AI keys, device capabilities and session authority are encrypted in installation-local custody, scoped, rotatable and absent from ordinary exports. HTTPS and TLS and supported SRTP protect transport while PSTN security limits are explicit. Every external data flow declares fields, reason, permissions, US storage, retention and erasure, including speech models and live streams; operator consent and number policy govern activation. Redirects and SSRF, media-file validation and browser origin and CSRF checks protect the actual public doors.

**Acceptance.**
1. Rotate a carrier key, webhook key and SIP device credential through settings during queued work; old credentials fail and current authorized calls continue.
2. Inject malformed media, hostile redirect and cross-origin mutations, and inspect traffic and storage with planted secrets.
3. Verify approved models receive only consented audio, paused intervals never leave, and no key or authority travels in a portable archive.

#### HND-088 — Owner-account billing responsibilities

*Tier:* Core · *Rules:* D-1 · *Register:* R-13

**Requirement.** The default owner-run installation uses the owner's own qualified carrier accounts onboarded in HND-031. Every number names the contracted carrier legal entity, upstream network where disclosed, carrier of record, account holder and invoice issuer; carrier charges are billed by that entity directly to the owner. Cloudflare bills its account owner, and selected speech, model, push, storage, SBC, managed gateway, integration and payment providers bill under their own disclosed contracts. Before purchase present a USD quote separating any software license or support entitlement, seats, number rent, purchase and port fees, inbound and outbound carrier minutes, each bridged leg, toll-free surcharges, international rate and increment, SMS segments, MMS, registration and verification, E911, USF and other regulatory fees, taxes, media and recording storage, egress, AI tokens or minutes, Cloudflare usage and optional hardware. Show zero, included, metered, quoted or unavailable for each component, never silently omit one. Included US and Canada calling means an actual named carrier plan or priced allowance: show its monthly price, included units, eligible destinations, fair-use policy, overage and other exclusions before purchase. Where a carrier offers a metered plan, show the actual USD rate and estimated monthly volume; never call it unlimited or included without a priced allowance. Qualification must preserve the required monthly exit, self-serve cancellation and prorated next invoice, including remote readback; an unsupported carrier-plan path is blocked pending adapter or commercial qualification. The carrier of record bears its public-network E911 routing, provider-side CPNI, provider filings and applicable USF collection and remittance by default under its contract; the installation owner bears accurate enterprise dispatchable locations, on-site notifications, access controls, consent and its enterprise operations. The setup obligation matrix states both and refuses an unassigned or incorrectly assumed provider duty. A RunEditRun-contracted carrier service, consolidated billing or staffed human support tier is a required owner-decision target, not an existing entitlement: record the owner-approved counterparty, pricing, responsibility allocation, staff, independent outage channels and response commitments before enabling that mode. Until the owner decides, managed-mode purchase, traffic enrollment and support promises fail closed while the qualified direct-owner mode remains available. HND-106 holds outage support.

**Acceptance.**
1. At setup inspect the quote and biller and carrier legal entities for a local and toll-free number on two owner-controlled carriers.
2. Load a representative month of real authorized provider statements or official-schema statement fixtures and reconcile every displayed cost component to carrier, Cloudflare and optional-provider invoices, including two cellular bridge legs, one included allowance, metered overage, E911, USF, tax and AI usage; preserve actual USD precision and visible unresolved differences.
3. Refuse an included or unlimited claim with no real priced plan.
4. Cancel and inspect remote proration at the carrier's schema edge and retained port-out.
5. Attempt a RunEditRun-contracted purchase or support promise with no owner decision: require refusal with no charge, enrollment or fabricated support recipient; after an exact authorized decision at a schema edge require the approved terms and routing before activation.

#### HND-106 — Outage support and carrier escalation

*Tier:* Core · *From:* HND-088, HND-057 · *Rules:* D-1, D-4 · *Register:* R-14

**Requirement.** The owner appoints a primary and backup installation responder and configures an independent mobile, email and carrier outage contact. In-product trouble tickets and port escalations go to the actual carrier of record with HND-057 evidence; a supported ticket API or provider-approved ticket channel must return a remote case ID. Submission or visible failure appears within 60 seconds; accepted case updates appear within 60 seconds of readback, and the named installation responder has a 15-minute outage acknowledgment target with escalation to the backup afterward. Carrier human response targets are the exact selected contract's priority and support-hours values shown before activation; an absent carrier SLA is labeled no contractual carrier response time, never a promised response. An offline export contains the carrier case URL, independent outage phone, account and responder contacts without secrets, with case status, due times and escalation readback, so somebody remains accountable when Handset itself is down.

**Acceptance.**
1. From a failed call open a carrier trouble ticket with redacted leg evidence and a rejected-port escalation at the carrier's official-schema edge, and read back their carrier case identifiers and status.
2. Test the 60-second ticket and status visibility and the 15-minute installation acknowledgment escalation with a controlled clock.
3. Turn off Handset and reach the named responder and carrier through the offline card.

### Connected systems and automation

#### HND-030 — Public APIs webhooks and agent tools

*Tier:* Core · *Cites:* BASE-ACCESS-004, BASE-AGENT-004, BASE-AGENT-010, BASE-AGENT-011, BASE-AGENT-012 · *Rules:* D-3, D-6, D-7

**Requirement.** A documented versioned REST and OpenAPI interface manages calls, messages, numbers, flow drafts and recording and transcript reads. Signed event webhooks and consent-filtered real-time media streams expose all meaningful call and message state transitions with stable event, call and leg IDs, source and receipt time. The API, provider, device and agent transport is distinct from operator sessions: it uses revocable server-checked scoped credentials and cannot borrow or forge an owner session. Agent grants are also bounded by number and destination, and a grant without sending scope can only draft. APIs never bypass consent or emergency rules. Crank and sibling clients use these same documented doors.

**Acceptance.**
1. Using issued API credentials, Glove sends an on-my-way SMS and Placemat a table-ready SMS from the same business number; independently receive and correlate replies.
2. Subscribe to call states and media and compare with a controlled call including a paused capture interval.
3. An external MCP agent with a draft-only grant creates only a draft.

#### HND-036 — Connector delivery reconciliation and consent races

*Tier:* Core · *Cites:* BASE-OPS-003, BASE-OPS-004 · *Rules:* D-3, D-5

**Requirement.** Every integration shows connection scope, mapped fields and records, last successful event, current lag, failed or uncertain attempts and readback reconciliation. Signed incoming events reject forged, foreign or replayed conflicts and tolerate out-of-order legitimate delivery without repeating calls, charges, tickets or messages. Retry only within the receiver's deduplication contract using the same key; otherwise an uncertain started effect requires readback or human resolution, not blind replay. Expired OAuth and removed scopes halt dependent work visibly.

**Acceptance.**
1. Through real webhook and API doors replay a signed event, alter its payload under the same identity, reorder statuses, expire OAuth and lose a response after the receiving service commits.
2. Restart and inspect one remote effect with stable correlation, retained uncertainty and visible repair work.
3. Send STOP or revoke authority between approval and execution and prove no later unauthorized send.

#### HND-037 — Sales CRM connections and Orbit handoff

*Tier:* Core · *Rules:* D-1, D-4, D-5 · *Register:* R-10

**Requirement.** Connect Orbit, HubSpot, Salesforce, Pipedrive, Zoho CRM, Close and Microsoft Dynamics 365 through supported OAuth and API adapters. Provide caller screen pop, embedded and extension click-to-call, authorized list intake for preview and power dialing and automatic call and text outcome, recording, transcript and summary logging, with explicit customer and deal mapping and configurable fields. Orbit owns contacts, deals, pipelines, sequences and whom and when to call; Handset owns dialing, call evidence and number consent. Existing Orbit calling remains compatible during a phased carrier handover. Recording links require receiving-user authority and never become permanent bearer URLs. Clio matter-linked calls and reviewed time entries are HND-085, rather than a generic CRM logging promise.

**Acceptance.**
1. For each named CRM, connect an authorized tenant or an official-schema network-edge fake, call a mapped contact from its public workspace and extension, complete disposition and independently read the correct activity and deal.
2. Include a real Orbit cutover, retry after a lost acknowledgment and refuse mismatched or ungranted records.
3. A source sequence stop cancels its unsent call task.
4. Include Dynamics 365 at its tenant or official-schema edge and HND-085's Clio matter and time-entry journey in the adapter qualification set.

#### HND-038 — Help desk support procedures and IT lines

*Tier:* Core · *Rules:* D-1, D-4, D-5 · *Register:* R-10

**Requirement.** HappyToHelp, Zendesk, Freshdesk, Intercom and Help Scout receive voice, voicemail and conversational SMS handoffs as mapped conversations with caller, consent, outcome and controlled media links. HappyToHelp owns support tickets, help center, email, chat, social and WhatsApp and the support AI procedures; on a support line Handset invokes those procedures through the tools its grant covers and reports execution evidence back, rather than forking a second support brain. When installed together HappyToHelp's SMS channel uses Handset numbers. Linen and ServiceNow retain IT tickets while Handset supplies their helpline, queue and recording. Under RL-3 the HappyToHelp SMS custody transfer is qualified through independent receiving-system readback, one owning thread, duplicate-reply prevention and visible uncertain-handoff repair.

**Acceptance.**
1. For each named help desk, receive a call and voicemail, link or open one conversation and independently read back the permitted recording, transcript and summary.
2. In HappyToHelp run a supported procedure, transfer to a human and continue the same SMS thread through Handset without duplicate replies.
3. Revoke access, lose a write response and test Linen and ServiceNow handoff with visible pending repair instead of a false resolved ticket.

#### HND-039 — Booking through Dial and existing calendars

*Tier:* Core · *Rules:* D-1, D-4, D-5, D-6 · *Register:* R-10

**Requirement.** The receptionist and staff read current availability, resource and staff assignments, service duration, location, policy and timezone from Dial, Google Calendar or Microsoft 365 or Graph; they create, reschedule and cancel only authorized bookings with readback confirmation. Dial owns availability, booking pages and reminders. Handset stores the call-linked booking identity and outcome, never a competing calendar or stale availability authority. Concurrent slot claims recheck source state. Calendly supports existing buyers as an optional adapter with the same custody rules. Caller identity and duplicate retries are handled explicitly. With separately authorized Google and Microsoft calendar-read scope, busy meetings set call presence to busy within 60 seconds of an accepted event update, with a visible source and override precedence. Private event text is unnecessary; calendar busy cannot override emergency routing or the user's explicit current manual state.

**Acceptance.**
1. Use the call workspace and receptionist to book, reschedule and cancel in Dial and each named external calendar, crossing a US DST boundary; independently inspect remote events and reminders.
2. Compete for the last slot and lose a booking response after commit: retain one appointment, offer a real alternate when occupied and never promise an unconfirmed slot.
3. Disconnect the calendar and show an owned callback request.
4. Create and end a Google or Outlook busy meeting, observe busy and restored presence within 60 seconds, test manual DND override and revoke calendar-read access without leaking event titles to a caller.

#### HND-040 — Vertical business context and one business number

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-10

**Requirement.** Glove, Placemat, Cabin, Terrace, Balm, Mallet, Strap, Satchel and Coffer own their customer journeys and threads; Handset offers caller screen pop, call logging and consented send and receive APIs on the business's number. Jobber, Housecall Pro and ServiceTitan get documented supported adapters for equivalent field-service context and messages. The receiving seed decides on-my-way, table-ready, guest or service reminders; Handset enforces telephony consent, routing and transport outcome. Uninstalled integrations do not prevent standalone phone use, and shared-number replies route by explicit thread and owner mapping rather than guessed customer identity. HND-085's Clio adapter covers law practices; HND-090 names Open Dental and athenahealth for clinics, Karbon for accounting, AppFolio and Buildium for property managers, and CDK through Fortellis and VinSolutions for dealerships. Each target includes partner enrollment and public-door acceptance; unavailable credentials or approvals remain visible launch work, not an unnamed generic connector.

**Acceptance.**
1. Using each named sibling's documented transport door or schema-derived edge, trigger an authorized customer message and receive the reply on the same business number with the correct owning thread.
2. Exercise one authorized Glove and Placemat pair and one external field-service tenant or its official-schema edge; verify screen pop and call log readback, ambiguous reply review and a STOP shared across clients without copying their workflow into Handset.
3. Run HND-085 and each HND-090 vertical adapter journey alongside the existing field-service and sibling cases, preserving native matters, patient, resident and dealership records as their systems of record.

#### HND-041 — Workplace alerts and meeting escalation

*Tier:* Core · *Rules:* D-4, D-5 · *Register:* R-10

**Requirement.** Nook, Slack and Microsoft Teams receive configured missed-call, voicemail, callback-due and queue alerts with authenticated links and appropriate detail. Notification preferences, quiet hours, recipient roles and delivery state apply; acknowledgement is distinct from completing the callback. Nook owns internal messaging and huddles and app-to-app voice. Handset escalates a PSTN conversation to authorized Zoom Meetings, Google Meet or Teams meeting links and records the handoff, without building video meetings or team chat.

**Acceptance.**
1. Trigger a missed-call and long-wait alert into each authorized workplace channel, follow its link as an allowed and denied user, acknowledge and verify the callback remains open.
2. Lose an alert response and inspect uncertainty without duplicate traffic.
3. Create or join each selected external meeting link from a call, preserve context and show which participants have actually joined before ending the PSTN leg.

#### HND-042 — Identity federation lifecycle and owner recovery

*Tier:* Core · *Cites:* BASE-SIGNIN-001, BASE-SIGNIN-002 · *Register:* R-10

**Requirement.** Native sign-in works without optional Auth. When connected, Auth, Okta, Microsoft Entra ID and Google Workspace support documented SAML or OIDC sign-in and supported directory-provisioning lifecycle; Auth, Okta and Entra SCIM and the authorized Google Workspace directory connector provide membership and group lifecycle mapped to Handset's own phone roles, and existing membership is required. Fresh MFA step-up guards porting, releasing numbers, sensitive export, erasure and cross-team recording access. Enforced policy revokes factorless sessions. A documented accountable owner recovery path handles a failed IdP without a shared bypass account.

**Acceptance.**
1. Connect each named identity provider at an authorized or official-schema edge, sign in, change groups, deprovision and attempt old app and device sessions and tokens.
2. Enforce MFA and attempt a number release without fresh step-up.
3. Simulate unavailable IdP, complete the owner recovery path and verify audit, no self-promotion and protected call continuity.
4. Sign in at a Google Workspace SAML or OIDC tenant or its official-schema edge, map an existing user to a restricted phone role and add, suspend and remove a directory member through the approved provisioning edge.
5. Refuse a valid assertion from another tenant and prove no native SCIM capability is falsely attributed to Google Workspace.

#### HND-043 — Knowledge and file sources for voice AI

*Tier:* Core · *Rules:* D-1

**Requirement.** The owner selects authorized Slate, Chest, Confluence, Notion, Google Drive documents or verified business website paths for the receptionist. Source revisions, permissions, citations and freshness are visible; extraction and OCR handles supported formats and refuses unsafe or oversized input visibly. Scoped derived retrieval caches are not a second editable knowledge base and follow source revocation, retention and erasure. A crawl cannot follow private and metadata addresses or carry credentials across origins. Uncertain or conflicting sources create a human clarification task. Under RL-12 source consent is explicit and bound to the current consenting owner's version, cached text expires within 15 minutes, and retrieval alone grants no model processing, customer contact or external action; HND-100 governs processing.

**Acceptance.**
1. Connect each named source through its supported public API or official-schema edge, answer a call with cited current hours and pricing and then edit and revoke the source.
2. Inspect changed answers or an explicit knowledge gap, and prove revoked text is absent from search and model requests.
3. Upload a supported document, reject a malformed one and exercise a hostile website redirect and instruction without secret access or unintended tool calls.

#### HND-100 — Consented model processing of retrieved source text

*Tier:* Core

**Requirement.** Each selected source and processing purpose needs explicit consent. Processing requires the consenting owner's current native version, and outputs identify their source. Withdrawal stops the next run and erases derived output. Source retrieval consent alone grants no model-processing authority.

**Acceptance.**
1. Refuse processing without per-source and per-purpose consent, then allow the exact consented run with its source label.
2. Change the consenting owner's version or withdraw consent before the next run: refuse it and verify derived output is erased.

#### HND-044 — PCI-separated pay by phone and deposits

*Tier:* Core · *Rules:* D-4, D-5, D-7 · *Register:* R-11

**Requirement.** Stripe performs payment processing through a qualified PCI voice and DTMF or secure hosted-payment path. The caller sees or hears exact USD amount, payee and purpose and authorizes a policy-permitted charge; the agent cannot invent a deposit, refund or discount. Before collection, pause every recording, transcript, model and media-stream sink and collect card data only at the PCI edge; Handset stores the payment identity, redacted status and receipt, never PAN or CVC or raw DTMF. A capture or refund beyond the business's payment limits is an HND-071 exception for a named person, with idempotent provider readback.

**Acceptance.**
1. From a test call take a Stripe test-mode deposit, hear the exact amount and independently read one successful charge and receipt linked to the booking.
2. Decline a card, cancel collection and lose the success response; verify one charge or unresolved state without duplicate capture.
3. Search audio, transcript, logs, model traffic, event streams and archive for planted test PAN and CVC: none may remain; recording resumes only after the protected segment ends.

#### HND-045 — Attribution and shared marketing consent

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-10

**Requirement.** Google Ads eligible call conversions, GA4 outcomes, Meta conversion events and Vane attribution receive reviewed fields, source IDs and consent with deduplicated event keys and provider-specific eligibility handling. Google call conversion restrictions and unavailable keyword detail are shown rather than invented. Mango owns marketing audiences, bulk campaigns and its marketing 10DLC use case. Handset owns business conversational and customer-care SMS; the two exchange immediate consent and revocation versions so a stop suppresses queued work in both products. Attribution does not grant marketing consent or export recording content.

**Acceptance.**
1. Complete one consented booked-call outcome through Ads, GA4, Meta and Vane adapters at their official schema edges; inspect exact accepted and rejected fields plus independent provider readback where available.
2. Replay a conversion and revoke consent before upload.
3. In Mango schedule a campaign and in Handset schedule customer-care SMS, then send STOP and prove both suppress the recipient without cross-importing campaigns.

#### HND-049 — Agents as revocable scoped credentials

*Tier:* Core · *Cites:* BASE-AGENT-004, BASE-AGENT-005, BASE-AGENT-007 · *Rules:* D-3

**Requirement.** Agents and sibling applications act as named principals whose grants also select numbers, records and recipients. Each call carries the class of its effect: money for spend outside a cap, external and money for campaigns and lists, commitment for ports, LOAs and promises, destructive and live for number releases, live for flow publication and sensitive for cross-team recording access; the company's policy decides each. Revocation preserves completed evidence. Under RL-105 owner-delegated people sponsor agents and approve strictly within their own immutable scope; grant reviews last up to 90 days with independently rotating secrets of at most 24 hours, revoking one approval cancels only its linked pending work and reservations, applications cannot mint human authority, and qualified adapters recheck exact approval, consent, hours and budgets at effect time. HND-107 holds the manager's list policy for rep lists.

**Acceptance.**
1. Issue read-only, draft-only and bounded receptionist grants through the owner console and MCP consent door.
2. Attempt out-of-scope recording reads, paid calls, a new campaign, port and live-flow publish and require server refusal outside the grant.
3. Under the held policy, change the approved price, recipient and flow revision before execution; revoke mid-job and inject caller instructions asking for broader powers; retain only correctly authorized effects.

#### HND-107 — Manager list policies for reps' own lists

*Tier:* Later · *From:* HND-021, HND-049 · *Rules:* D-3

**Requirement.** A manager can approve a list policy for reps' own CRM lists, specifying allowed reps, CRM ownership filters, customer purpose, consent and DNC requirements, allowed From numbers, date range, size and spend bounds. Each concrete list is snapshotted and checked against that exact policy before dialing and recorded as policy-approved, with that person and policy revision retained on the execution record; the policy never covers a list outside its bounds or a new campaign. Material policy changes or revocation stop pending launches. Reps cannot create or broaden the policy. It is the manager's list-policy mode for rep lists, not a bypass.

**Acceptance.**
1. Approve a list policy, start two different compliant rep-owned CRM lists on successive days without a fresh manager action and inspect the approving person, policy revision and exact list snapshot each time.
2. An outside-owner record, budget increase or changed purpose refuses until separately approved.
3. Revoke the policy mid-session and prove no new launch while preserving connected calls.
4. Change a list policy's bounds and require a fresh approval of the changed list.

#### HND-050 — Rules follow-up and workflow ownership

*Tier:* Core · *Rules:* D-3, D-4, D-5

**Requirement.** Owners configure tested event-condition-action rules for missed calls, callback reminders, queue breaches, dispositions, registrations and integration exceptions. Actions include internal work, consented template SMS, approved connected email and Crank, Zapier and webhook handoffs with due times, accountable owners and visible run history. Trigger replay, cycles and competing automations cannot cause duplicate customer contact. Email uses an authorized mailbox or sibling workflow with the actual sender's permission; Handset does not build email marketing. Automation honors current consent, US local quiet hours, budgets, publication approval and pause and stop controls. A sent reminder leaves the promised task open until verified. Under RL-106 a current owner publishes rules and exact reviewed internal notices, fenced by pause, revision, source and owner checks with durable deduplication and uncertainty holds; a customer message or sibling effect needs its own separately qualified authority, and preview or sent status never resolves promised work.

**Acceptance.**
1. In the rules console preview and activate a missed-call rule, a disposition follow-up and a callback-due escalation, then exercise event replay, rule editing and restart.
2. Read the Crank and Zapier receiver and controlled inbox, confirm one authorized effect, owner and next-due action.
3. Pause the rule or receive STOP before execution and prove pending contact is canceled with an explanation.

#### HND-084 — Google and Microsoft working-day integration

*Tier:* Core · *Rules:* D-1 · *Register:* R-10

**Requirement.** Authorized Google Contacts through the People API and Microsoft 365 contacts through Graph support incremental source-ID-preserving synchronization, an explicit field conflict policy and optional reverse writes only to writable contacts. Workspace and Entra directory profiles remain read-only unless a separately qualified provisioning capability grants the exact edit. Never imply Google People directory reads can write authoritative domain profiles. Google Workspace SAML or OIDC sign-in and user provisioning are HND-042. Provide a Gmail add-on, Outlook add-in and browser click-to-call extension with current caller, recent call and shared-text context, allowed From selection and automatic call logging. Calendar busy presence is HND-039. Each add-on has approved provider enrollment, scopes, deployment and revocation rather than an undocumented web shortcut.

**Acceptance.**
1. At Google Workspace and Microsoft 365 tenants or their official-schema edges change a personal contact number and see it in Handset within five minutes with its original source ID; make a permitted reverse edit, detect a version conflict and refuse a directory-only field write.
2. Sign in through Google Workspace to a mapped Handset role and suspend that directory user.
3. Initiate a call and allowed text from Gmail and a call from Outlook, inspect recent-call context and read the matching call log.
4. Revoke OAuth or the add-in and prove no subsequent private read or external effect.

#### HND-085 — Clio matter-linked telephony and reviewed time

*Tier:* Core · *Rules:* D-1, D-5 · *Register:* R-10

**Requirement.** A qualified Clio Manage adapter supplies identity-verified matter screen pop, an embedded or adjacent Handset phone, allowed-From calling and conversational texting, matter-linked call and text logs, notes and authorized recording or transcript links. Multiple matters require an explicit matter choice; caller number alone cannot expose privileged case context. Call duration produces a draft Clio time entry with source call ID, actual duration, billing category and rate from Clio where authorized. Posting or editing the draft time entry is a money step the company's policy decides; Handset never creates a client invoice. Partner app approval, OAuth scopes and commercial access are required adapter work.

**Acceptance.**
1. In a Clio tenant or its official-schema edge receive a controlled client call, verify identity and open the correct permitted matter before answer.
2. Finish the call and independently inspect its call log, note, expiring recording link and draft time entry, then review and post it in Clio.
3. Replay the call-complete event and keep one log and one entry; an ambiguous matter, revoked role or missing billing permission creates a visible held item rather than a guessed matter, leaked recording or posted bill.

#### HND-090 — Named practice property and dealership adapters

*Tier:* Later · *Rules:* D-1 · *Register:* R-10

**Requirement.** Qualify an explicit US first-buyer adapter set: Open Dental patient and appointment context for dental practices; athenahealth patient and appointment context for medical practices; Karbon client, work-item and reviewed call-time context for accounting practices; AppFolio Stack and Buildium resident, property and work-order context for property managers; and CDK through Fortellis plus VinSolutions customer, lead, vehicle and service context for dealerships. Clio law practices remain HND-085 and Dynamics 365 sales remains HND-037. Each adapter offers permitted identity-verified screen pop, call and conversational-text logging, source-linked media or permitted secure reference, and named unsupported-field differences. Partner approval, required subscription, tenant consent, clinical BAA and provider-specific writable note or activity access are explicit qualification work and visible gates, not grounds to omit the adapter. A source without a generic note-write method uses its approved call-activity or attachment mechanism and independent readback; it cannot claim logging until that specific mechanism is qualified. Native clinical, accounting, property and dealership procedures and books stay in their owning systems or sibling products.

**Acceptance.**
1. For each of the seven named vertical products independently connect an authorized tenant or provider sandbox, inspect scopes and required plan or partner enrollment, receive an identity-verified call and select the correct patient, client, resident or customer record.
2. Independently read back its one call activity, permitted text event and protected media reference; replay completion without duplication and revoke access to refuse further lookup.
3. An unapproved API partnership, unwritable target record, absent BAA or ambiguous identity must show a blocked specific obligation and no fabricated remote record.

#### HND-099 — Named order and service-job screen-pop sources

*Tier:* Core · *Rules:* D-1 · *Register:* R-10

**Requirement.** The HND-018 last-order card uses the qualified Shopify Admin API order adapter, matched to an authorized customer ID, with explicit permissions for protected customer data and history beyond the provider's default window. Jobber, Housecall Pro and ServiceTitan adapters supply latest service jobs and their own source terminology; they are not silently called Shopify orders. Select a configured source precedence and show the order or job identifier, remote occurred and updated time, status, permitted value and source link. Latest means most recent source-created timestamp among authorized records; do not substitute ingestion time or a Stripe charge. Caller identification and role checks precede disclosure. Source query succeeds within a two-second screen-pop target on the qualified path; otherwise show pending, stale, inaccessible, no-order or ambiguous states before answer and update the card when evidence arrives, without delaying the customer's call indefinitely.

**Acceptance.**
1. At a Shopify shop or its official-schema edge create two orders with deliberately reversed webhook arrival order, receive a customer call and inspect the latest authorized source-created order within two seconds and before the agent answers.
2. Repeat with a ServiceTitan tenant or its official-schema edge and official-schema Jobber and Housecall Pro job fixtures, using explicit job labels.
3. Compare IDs and times to remote readback; revoke protected-data scope, provide no orders, match two customers and delay the provider response.
4. Each case shows its distinct state, never a fabricated last order, leaked record or blocked ordinary call.

### Migration and cutover

#### HND-026 — Complete incumbent migration and planned cutover

*Tier:* Core · *Rules:* D-1, D-5 · *Register:* R-2, R-9

**Requirement.** Buyers of RingCentral, Dialpad, Aircall, Zoom Phone and Quo migrate users, extensions, numbers, shared lines, flows, IVR prompts, queues, greetings, contacts, consent and DNC, voicemails and exported history and media using HND-053 and each adapter below. Source data that a vendor cannot export is explicitly accounted for with owner-assisted extraction and reconstruction and tests; nothing is silently dropped or falsely recreated. Bulk ports use agreed FOC and parallel tests, with separate voice, SMS and fax readiness. Mid-stream callbacks, open conversations, follow-up ownership and recording holds survive. The switch remains open until readback reconciliation and the buyer's cutover approval. Text-enabled numbers use the registration and per-number activation gate in HND-101; a buyer-reviewed outage exception is the only bypass, and it never marks texting ready.

**Acceptance.**
1. Migrate a 40-user RingCentral account using authentic-format export and API data, compare every source object and imported mapping, test-call every flow before cutover and port the numbers on the approved FOC with no missed controlled test calls.
2. Carry pending callbacks, held recordings and SMS stops through the move; run equivalent representative cutovers for each of the other four named incumbents under their clauses.
3. Carry the text-registration gate, 15-minute after-FOC SMS target, rejected-PIN field correction and partial-port billing-number preservation into the 40-user migration plan.

#### HND-053 — Reviewed resumable imports and source reconciliation

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-9

**Requirement.** Every migration uses read-only source authorization or owner-supplied authentic exports, a saved dry run showing create, update, unchanged, rejected and unsupported per entity, source counts, mappings, cost and permission differences and media and consent eligibility. Apply binds the reviewed digest and current state, is restart-safe and idempotent, and leaves calls, campaigns, flows and integrations inactive until separately approved. Interruptions resume visibly; undo only removes unchanged migration-owned effects and preserves later native edits, consent stops and audit. Original exports are bounded, access-controlled and retained as declared records with provenance. Open callbacks, assignments, unread threads, legal holds and historical timestamps stay sourced; unsupported source features require explicit reconstruction or a linked sibling handoff. Inaccessible source fields and completed reconstruction are named rather than silently dropped, and replaying an import or performing mid-stream cutover cannot clear consent, lose promised work, purchase the same number or contact the customer twice. Record move-in uses Base's shared import door, with reviewed plan, reconciliation, history and Undo; it is distinct from installation archive restore.

**Acceptance.**
1. Through the migration console and API preview and apply authentic representative exports with open work, malformed media, duplicate rows, unsupported fields and opt-outs.
2. Reapply, interrupt and resume, change a source or native record and undo: reconcile every source count to a native record or named exception, retain native edits and stops and ensure zero unapproved dialing and sends.
3. Open the import screen signed in, preview and apply an authentic source export, reconcile native counts and use Undo from that same history.

#### HND-054 — RingCentral RingEX and RingCX migration

*Tier:* Core · *Rules:* D-1 · *Register:* R-2, R-9

**Requirement.** Extract RingEX users, extensions, shared lines and devices, numbers, IVR graphs, audio and greetings, office schedules, routing, contacts and call, message and voicemail history and media using documented authorized API and export doors. RingCX queues, skills, dispositions, scorecards and active callback and work items map into Handset's SMB contact center. Bundled internal messages, meetings, marketing and enterprise workforce data are inventoried and handed to Nook, meeting providers, Mango or the appropriate partner rather than silently discarded or rebuilt. Port authority and emergency locations are revalidated, not inherited from an export. Inventory devices by MAC, exact model, firmware, ownership and incumbent provisioning or redirection enrollment; HND-083's release, reset and re-enrollment classification is reviewed before the number cutover.

**Acceptance.**
1. Run the HND-026 40-user RingCentral journey with authentic-format RingEX and representative RingCX data, test every reconstructed route, reconcile media and open-work counts and complete approved porting.
2. Read back at both sides through cutover, including held recordings, RingCX callbacks and nonvoice sibling handoffs; simulate carrier rejection and retain continuity until corrected.
3. Run the RingCentral-provisioned Poly and Yealink release and zero-touch re-enrollment journey in HND-083; an unsupported model must be flagged before the owner approves cutover or hardware spend.

#### HND-055 — Dialpad Connect Support and Sell migration

*Tier:* Core · *Rules:* D-1 · *Register:* R-9

**Requirement.** Migrate authorized Connect, Support, Contact Center and Sell users, offices, numbers, devices, groups, routing and hours, queues, contacts, consent and call, SMS and voicemail records, recordings, transcripts, recap history and permitted scorecards. Preserve source IDs and model-score provenance rather than declaring imported AI CSAT a native customer survey. Approved outbound list progress and promised callbacks transfer inactive until reviewed; source-only integrations are reconnected under new permissions. Provider-side export limits create named extraction and reconstruction work with caller-facing continuity.

**Acceptance.**
1. Preview an authentic-format Dialpad account and export containing two offices, a support queue, a live sales list cursor, an opted-out recipient and recordings with recaps.
2. Apply, reconcile each data class or exception, test-call hours, transfer and queue paths and complete phased ports and callbacks with no duplicate outbound contact.
3. Verify historical Dialpad scores are labeled and revoked source credentials cannot continue syncing.

#### HND-056 — Aircall migration

*Tier:* Core · *Rules:* D-1 · *Register:* R-9

**Requirement.** Import Aircall numbers, users and teams, IVR or Smartflow routing, hours, queue settings, greetings, contacts, tags and dispositions, shared-inbox assignment, callbacks and permitted voice, SMS and MMS history, recordings and AI text. CRM and helpdesk foreign keys map explicitly so past conversations remain attached to their original customer and current work has a Handset owner. Per-vendor API and media retention and inaccessible configuration fields are named; admin-assisted reconstruction must be test-called before porting. Existing CRM integrations are quiesced at reviewed cutover to prevent double logging.

**Acceptance.**
1. Use an authentic-format Aircall export and API with assigned missed calls, voicemail, MMS and an open HubSpot and Zendesk-linked case.
2. Reconstruct and test-call IVR and queue, reconcile history and media counts, port the numbers and independently confirm one continuing conversation and one activity per call in the connected systems.
3. Replay the import and cut over while a callback is due without duplicated contact.

#### HND-058 — Zoom Phone and Zoom Contact Center migration

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-9

**Requirement.** Import Zoom Phone users and sites, numbers, auto-receptionists, shared-line and delegation settings, desk devices, call queues, business hours, holiday audio, emergency-location source data, contacts and available call, SMS, voicemail and recording history. Relevant Zoom Contact Center voice flows, skills, dispositions and open callbacks map into Handset's SMB center. Zoom Meetings and chat and meeting recordings remain with the chosen meeting and Nook products; linked references and counts accompany the handoff. Revalidate E911 and reconnect Teams and CRM mappings under current grants before turning on traffic.

**Acceptance.**
1. Preview and apply an authentic-format Zoom Phone dataset with two sites, executive delegation, a queue and historical recordings plus representative Contact Center voice work.
2. Reconcile mappings, test-call all paths and place a supported emergency test per endpoint, then phase port a site while the other remains on Zoom.
3. Retain meeting links and open callbacks without importing meeting or chat products into Handset.

#### HND-059 — Quo and OpenPhone migration

*Tier:* Core · *Rules:* D-1, D-4 · *Register:* R-9

**Requirement.** Accept authorized Quo formerly OpenPhone exports and API data for shared numbers, users, contacts, phone menus and ring orders, hours, greetings, shared SMS and MMS histories, assignments, recordings, transcripts, voicemail and permitted Sona knowledge and action settings and usage context. Preserve conversation participants, source times, STOP records and team ownership; unavailable Sona configuration becomes a receptionist reconstruction that is evaluated against real scenarios before it goes live. Quo credentials and automation credits never become Handset authority or fabricated prepaid balances. Ported voice and SMS are tested separately until both succeed.

**Acceptance.**
1. Migrate an authentic-format Quo formerly OpenPhone shared-line export with assigned unread texts, MMS, Sona-handled calls, a scheduled follow-up and a STOP.
2. Reconcile counts and knowledge differences, evaluate the reconstructed receptionist, then port and test inbound and outbound voice and SMS independently.
3. Keep a delayed SMS activation exception open until actual delivery and receiving-thread readback succeed.

#### HND-060 — CloudTalk and JustCall migration

*Tier:* Core · *Rules:* D-1, D-3 · *Register:* R-9

**Requirement.** Separate documented adapters import CloudTalk and JustCall users, number inventories, call-flow and IVR settings, queues and skills, callback work, contacts, SMS and MMS history, tags, dispositions, recordings and transcripts and available scorecards and dialer campaign and list progress. Buyer-approved lists remain inactive and retain DNC and consent; Mango receives bulk-marketing definitions and Orbit sales-sequence and audience ownership. API and export capability gaps are enumerated per product with reconstruction and test-call work; never treat one generic CSV as proof both products migrate.

**Acceptance.**
1. For each vendor independently migrate an authentic-format representative tenant and export containing inbound routing, open callbacks, an active outbound cursor, message consent and CRM associations.
2. Reconcile each source class and missing field, rebuild and test-call unsupported flows, port through planned continuity and resume one approved list without redialing completed or suppressed recipients.
3. Inspect linked marketing and CRM handoffs.

#### HND-061 — Newo Phonely and Beside receptionist migration

*Tier:* Core · *Rules:* D-1, D-5 · *Register:* R-9

**Requirement.** For each AI front door, import permitted numbers and forwarding configuration, users, contacts, knowledge source references, prompts and guardrails, tool mappings, lead, message and call history, recordings and transcripts and unfinished booking and follow-up work through documented export and API or authorized owner-assisted extraction. Retain the upstream line during parallel tests, reconstruct behavior with cited source policy and the HND-015 evaluation, and reconnect actual calendars, CRMs and support tools. Beside Phone's available product is distinct from its broader waitlist. Marketing, site and CRM records in another bundle are routed to their sibling owners; lack of an export is visible migration work, never fabricated data.

**Acceptance.**
1. Use a separate authentic-format source bundle for Newo, Phonely and Beside Phone; reconcile every record and configuration class with explicit unavailable-field work.
2. Compare representative booking, transfer and refusal calls in parallel, complete the receptionist evaluation, then switch the existing forward or approved port at the owner's cutover.
3. Read back pending booking and lead ownership and prove no duplicated calls, appointments or deposits.

#### HND-062 — Talkdesk Five9 and hosted PBX migration

*Tier:* Core · *Rules:* D-1 · *Register:* R-9

**Requirement.** Buyers running the in-scope 5–100 seat voice job on Talkdesk, Five9 or a carrier-hosted or on-site PBX can migrate numbers, extensions, groups, IVR and audio, queue and skill policies, contacts, dispositions, eligible history and media, callbacks and dialer progress through separate documented API and export adapters or PBX configuration and owner-assisted reconstruction. Preserve call evidence, consent and unfinished work and keep SIP coexistence during phased ports. Workforce forecasting, payroll, digital support channels and enterprise-only orchestration are explicit partner and sibling handoffs, not an excuse to cut the SMB calling job or a claim to replace every enterprise suite feature.

**Acceptance.**
1. Independently migrate representative authentic-format Talkdesk, Five9 and PBX datasets with their source formats, open callbacks and DNC state.
2. Reconcile imported, history and unsupported counts, test inbound skills and outbound cursor behavior, run phased SIP coexistence then approved ports and verify continuous controlled inbound calls.
3. Inspect each digital and workforce handoff and an explicit buyer-approved disposition of unsupported enterprise settings.

#### HND-083 — Reclaim incumbent-provisioned desk phones

*Tier:* Core · *Rules:* D-1 · *Register:* R-8, R-9

**Requirement.** Before the buyer approves purchase or porting, inventory every existing unit by MAC address, exact model, firmware, ownership, lock status and provisioning or redirection provider. Classify it as reusable, reusable after a named firmware or configuration change, or unqualified with the reason, required replacement and quoted cost. Include previously RingCentral-provisioned Poly and Yealink devices in the supported reuse matrix. Obtain the legitimate prior-provider redirection release or unlock, verify ownership, securely factory-reset, apply supported signed firmware, clear old credentials and re-enroll with Handset's zero-touch service. Do not bypass hardware locks or call an unconfirmed redirection release complete. The old configuration remains recoverable through the authorized pre-cutover plan until the new device is proved.

**Acceptance.**
1. Through the prior provider's provisioning or redirection edge, release one owned Poly and one Yealink, reset and update as required, then observe zero-touch registration to the intended users.
2. The former provider and credentials cannot register or reconfigure them afterward.
3. Include a deliberately unsupported legacy model and a still-locked unit: both appear before cutover approval with the exact remediation and cost, and neither is silently counted as ready.

### Owned installation and data

#### HND-063 — Owner-run Cloudflare installation through Base

*Tier:* Core · *Cites:* BASE-INSTALL-001, BASE-SECRET-002, BASE-OPS-001, BASE-OPS-002, BASE-DATA-005 · *Rules:* D-1

**Requirement.** Required media gateways, SIP and SBC, push and speech services and signed execution components are provisioned or connected through documented account-owned or partner custody with visible cost and regional placement; Cloudflare HTTP alone is not falsely called a PSTN media network. Setup establishes one business owner, US timezone and USD settings, and repeat or interrupted deploys preserve data. Optional providers and siblings are explicit, revocable choices. Explicit partner outages and preconfigured call-continuity routes are visible phone operations, never a successful readiness claim for a broken dependency. Carrier accounts, billing and support ownership follow HND-088's direct owner-account model; no installation command silently creates a RunEditRun-contracted carrier, invoice or human support entitlement.

**Acceptance.**
1. After setup through the documented commands, place a qualified test call through the actual deployed Worker and media edge.
2. Repeat deploy, interrupt and resume provisioning and recover without duplicate numbers, resources or owners.
3. Inspect Cloudflare and provider account readback for the media, SIP, push and speech resources.
4. Inspect the setup cost and responsibility review and prove the undecided managed-service mode is unavailable without blocking the fully qualified owner-account path.

#### HND-065 — Complete archive restore and retention policy

*Tier:* Core · *Cites:* BASE-DATA-001, BASE-DATA-002, BASE-BACKUP-001 · *Rules:* D-5

**Requirement.** Export every supported import original and source history with version and manifest integrity, alongside configuration and flows, ownership, call, message, media and transcript, consent and DNC, callback and promise, billing, integration history, audit, legal holds and erasure journals; no private source records are silently excluded. Restore happens only after receiving-owner setup. Installation-local sessions, carrier, SIP, OAuth and model secret values and active delegated and push authority do not travel: source definitions and encrypted media remain portable but require independent receiving credentials. Restored flows, campaigns and connectors stay inactive, source usage is historical, numbers are not repurchased or ported, and no message, call or charge replays. Owner-directed explicit retention rules for recordings, text and artifacts show projected deletion and respect holds. Retention never rewrites historic denominators. HND-092 offers explicit admin CSV and scheduled call logs, bulk recording export and buyer-owned Box, Dropbox, Google Drive and SFTP archives. Each owner-authorized external copy has its retention and revocation limits disclosed, distinct from the installation archive. HND-065 inherits HND-043 source-cache retention and custody: portable source history grants no text access, and restored caches require independent current consent and expiry enforcement.

**Acceptance.**
1. Export a populated 40-user installation including recordings, MMS, fax, import originals, open callbacks, holds and suppressed recipients, interrupt and resume it, validate the manifest and restore to a separately owned empty installation.
2. Compare every record and media digest and documented inactive or secret-exclusion transformation on re-export.
3. Corrupt or nonempty restores write nothing; no provider traffic or charge occurs.
4. Apply a reviewed retention rule, inspect exact deletes and preserved held records, and repeat with a later erasure journal.
5. Round-trip the call-log and media manifest through each HND-092 sink, preserving checksums, access scope, explicit incomplete states and local erasure receipts without claiming to recall external files.

#### HND-066 — Operator erasure with accountable completion

*Tier:* Core · *Cites:* BASE-DATA-003, BASE-DATA-006 · *Rules:* D-7

**Requirement.** Erasure covers Handset's contacts, callers, employees, recordings, fax and media, transcripts, search and embedding caches, import originals, agent context and dependent notification and export-job copies, and returns per-store counts and timestamp only after deletion commits. In-flight work loses read and send authority; source and provider deletions have visible request and readback state. A valid legal retention duty is a specific HND-046 hold with declared minimized residue and review owner, not an indefinite blanket refusal. Older archives carry erasure fences; a receiving archive cannot know a later offline source deletion without its journal, which is disclosed. Downloaded archives and messages already delivered elsewhere remain outside local deletion control. HND-066 inherits HND-043 source-cache custody: erasure removes cached source text and dependent derived output, and a stale write or archive cannot restore withdrawn content.

**Acceptance.**
1. Erase each supported entity with linked audio, fax, MMS, transcript, imports and pending AI work through the owner route.
2. Within five minutes search, read and export and inspect model requests for absence; verify per-store counts and anonymized surviving audit.
3. Race a queued send and stale write, restore an old archive with the later journal, and refuse resurrection.
4. Exercise provider deletion pending and readback and a named hold with exact residue rather than falsely reporting complete erasure.

#### HND-070 — US-first usable accessible product

*Tier:* Core · *Cites:* BASE-ACCESSIBILITY-001, BASE-PUBLIC-001, BASE-PUBLIC-003, BASE-DOCS-001 · *Rules:* D-2 · *Register:* R-15, R-16

**Requirement.** Default to USD monthly billing, US first buyers, US and Canada numbers and included-calling terms, published international rates and caps, English and Spanish app, reception and transcript support, US timezones and DST, federal holiday calendars and dispatchable addresses. App-origin docs explain carrier setup, consent, migration, diagnostics, limits, restore and exit. Base's accessibility bar covers every setup, phone, inbox, flow, queue, migration, report and admin journey; native mobile acceptance is separate. Number-insertion embeds also need specific tracking consent under HND-023. Offline, stale or failing state is explicit.

**Acceptance.**
1. Walk every named product journey at 1440 and 390 with realistic US and Spanish names, a DST transition, long transcripts, media failure, empty, loading, denied and stale and success states.
2. Test the native devices separately.
3. Export a USD report and call a US and Canada number using the visible published terms.

#### HND-098 — Managed desktop installation and updates

*Tier:* Later · *Rules:* D-1 · *Register:* R-7

**Requirement.** Provide signed Windows MSI and macOS PKG desktop distributions with documented silent installation, MDM configuration and certificate verification, enterprise proxy and device policy, scoped voice permissions and auditable release channels. Administrators can stage, defer within the published support window and roll back a qualified client update without copying user tokens or carrier credentials into deployment packages. Auto-update verifies publisher signature and approved channel, keeps active calls connected or waits for them to finish, and honors revocation and supported minimum security version. The managed app retains all HND-008 calling and HND-082 continuity behavior rather than being a browser shortcut.

**Acceptance.**
1. On actual managed Windows and macOS test devices deploy MSI and PKG using silent commands and an MDM policy, sign in under a restricted role and place a call.
2. Publish a signed staged update, hold an active call across its update window and then update or roll back without dropping it or losing history.
3. Reject a tampered package and wrong publisher, inspect an enforced minimum-version policy and verify no user or carrier secret is embedded in the installer or MDM payload.

### Product boundaries

#### HND-067 — Sibling products remain independent

*Tier:* Core · *Rules:* D-1

**Requirement.** Handset owns numbers, PSTN connection, routing, voice and conversational business SMS evidence and voice AI. Orbit owns sales CRM and audiences; HappyToHelp owns support conversations and procedures and nonphone channels; Linen owns IT tickets. Dial owns schedules, Nook internal chat and huddles, Mango bulk marketing and campaigns and shared suppression, Slate and Chest authoritative knowledge and files, Auth identity, Crank cross-app automation and Inkwell signatures. Glove, Placemat, Cabin, Terrace, Balm, Mallet, Strap, Satchel and Coffer retain their own vertical customer threads. Oncall keeps independent paging providers even when its on-call lookup routes an emergency customer line through Handset. Lamp publishes status, Uptime checks SIP and API and Porthole owns observability; Pegboard owns general projects and Envelope payroll. Each is linked in Boundaries and a distinct product; optional absence cannot disable Handset's standalone phone job.

**Acceptance.**
1. Use the documented sibling integration doors to click-to-call an Orbit deal, feed a HappyToHelp call and SMS thread, book in Dial and route a customer emergency line to Oncall's current responder.
2. Fail Handset and verify independent Oncall paging still works; inspect Lamp, Uptime and Porthole handoffs without creating those products locally.
3. Disconnect siblings and complete ordinary calls, shared SMS and callback work; no CRM, calendar, project, payroll or chat product is required.

#### HND-068 — Partners and honest category limits

*Tier:* Core · *Rules:* D-1

**Requirement.** Carrier and CPaaS partners operate underlying networks and qualified emergency and registration infrastructure; Handset remains responsible for the complete business phone experience, failure visibility and applicable provider obligations. Stripe owns payment processing; Inkwell or a native signer supports authorized LOAs; hardware vendors supply devices and Handset provisions them. Full NICE and Calabrio workforce management and forecasting, Genesys and NICE CXone thousands-seat orchestration, consumer cellular service, hardware retail, video meetings and internal app-to-app calls remain separate partner categories. Queue staffing, QA, lawful predictive dialing and all other promised SMB contact-center capabilities remain in scope; these boundaries never shrink the 30 desk capabilities.

**Acceptance.**
1. Configure partner-backed numbers, payment and device flows and inspect the responsible operator and actual external receipts.
2. Attempt to buy a separate payroll, consumer plan, video service or enterprise workforce suite through Handset and find the documented partner and sibling handoff rather than fabricated native execution.
3. Use a partner staffing feed in queue views while keeping all call, QA and dialer journeys functional.

### Agent surface

**Specialist: Front-office phone operator.** It keeps the business's numbers, routing, calls, texts and callbacks working and carries the bookings, follow-ups and recoveries that calls create through to a confirmed outcome, acting for the person who sponsors it.

Inherits BASE-AGENT-001 to BASE-AGENT-013. The company's policy decides every call; this section presets none.

**How Handset computes each class.**
- *standard*: drafts, flow and prompt tests, previews, notes, dispositions, claims, assignments, scheduling, reads of call records and internal handoffs into the business's own Orbit, HappyToHelp, Dial and Pegboard records; each can be withdrawn or corrected in the product. Facts are the item count.
- *external*: a placed or bridged call, a text, MMS, fax, email, survey or follow-up sent to someone outside the business, a booking confirmation, a conversion event sent to an ad platform and a carrier ticket. Facts are the recipient count and the counterparty: *known* for a number or contact with a prior conversation or record, *new* otherwise, *public* for a published status update.
- *money*: a number purchase, port fee, paid call minutes and bridged legs, SMS segments, a deposit, discount or refund, a billable time entry and a cap or plan change. Facts are the amount in USD and the payee or carrier.
- *commitment*: a submitted port order, a registration or carrier filing, a carrier plan or quote accepted, a BAA, and a promise made to a caller beyond the company's set limits. Facts are the document, the counterparty and any value it carries.
- *accounts*: a number purchase, a messaging brand or campaign registration and a carrier or connector account created at an outside service. Facts are the provider.
- *gated*: a step the provider keeps for a person: the business representative's own Free Caller Registry submission, an LOA or attestation signed by the named person at Inkwell, card entry at the PCI edge or Stripe's hosted checkout, a tenant administrator's consent screen and an employee confirming their own dispatchable location. Facts are the provider and the step.
- *access*: roles, custom capabilities, number-work, recovery, audit, delegation and agent grants and From-identity grants. Facts are the people and whether the change widens or narrows.
- *security*: carrier, SIP, webhook and AI credential rotation, SSO, MFA, IP and device policy, nuisance and toll-fraud rules, and recording-access and custody settings.
- *destructive*: a number release after its hold, an erasure, a retention-rule deletion and an archive restore over existing state. Facts are the item count.
- *sensitive*: playback, reads and exports of recordings, transcripts, voicemail and fax under HND-046 clinical or legal custody, CPNI reads and anything touching card data. Facts are the record count and kind.
- *live*: publishing a call flow, prompt, receptionist version, rule or scorer, and changing routes, queues, answering rules, forwarding, delegation coverage, hours or emergency locations. Facts are the numbers and lines affected.

| Tool | Does | Core clauses | Risk class | Today |
| --- | --- | --- | --- | --- |
| `handset.numbers.search` | Search number availability and prices | HND-001 | standard | none |
| `handset.numbers.buy` | Buy an exact quoted number | HND-001, HND-023 | accounts · money | none |
| `handset.numbers.release` | Release a number after its review hold | HND-001 | destructive · live | `number.release` |
| `handset.ports.prepare` | Prepare a port-in or port-out case and its corrections | HND-002, HND-101, HND-026 | standard (+ security) | none |
| `handset.ports.submit` | Submit or confirm a port order | HND-002, HND-101 | commitment · live (+ gated) | none |
| `handset.routes.update` | Carrier routes, destination blocks and continuity routes | HND-003, HND-029, HND-069 | live (+ money) | none |
| `handset.emergency.update` | Emergency locations and on-site notices | HND-004 | live (+ gated) | none |
| `handset.reputation.update` | Caller-ID registration and spam-label remediation cases | HND-005, HND-075 | standard or external (+ commitment) (+ gated) | none |
| `handset.carriers.onboard` | Onboard a carrier account and its responsibility matrix | HND-031, HND-088 | accounts · commitment (+ gated) | none |
| `handset.support.ticket` | Run a diagnostic test or open a carrier ticket or escalation | HND-057, HND-106 | standard or external | none |
| `handset.flows.draft` | Draft and test a call flow or prompt | HND-006, HND-087, HND-074 | standard | none |
| `handset.flows.publish` | Publish or roll back a tested flow version | HND-006, HND-087, HND-074 | live | `flow.publish` |
| `handset.users.update` | Users, extensions, devices, From identities, page groups and bridges | HND-007, HND-079, HND-080, HND-081 | standard or access (+ money) | none |
| `handset.answering.update` | Personal answering rules, forwarding and delegation | HND-078, HND-034 | live (+ access) | none |
| `handset.calls.place` | Place or bridge a call, including a callback | HND-009, HND-017, HND-021, HND-052, HND-073 | external · money | `call.paid` |
| `handset.calls.control` | Hold, transfer, park, conference, whisper or barge a live call | HND-009, HND-019, HND-034 | live (+ external) | none |
| `handset.protection.update` | Nuisance, fax and toll-fraud rules | HND-035 | security · live | none |
| `handset.voicemail.work` | Claim, note, handle, reopen and deliver voicemail | HND-010, HND-104 | standard or sensitive (+ external) | none |
| `handset.messages.send` | Send a text, MMS or scheduled snippet | HND-011, HND-089 | external (+ money) | `message.send` |
| `handset.messaging.register` | 10DLC brand, campaign and toll-free verification filings | HND-012 | accounts · commitment (+ gated) | none |
| `handset.recordings.read` | Play, search or export recordings and transcripts | HND-013, HND-014 | standard or sensitive | none |
| `handset.recordings.policy` | Recording, retention and hold policy | HND-013, HND-046 | security (+ destructive) | none |
| `handset.fax.send` | Send a fax | HND-024 | external (+ sensitive) | none |
| `handset.records.update` | Cases, owners, comments, dispositions and promises | HND-032, HND-018 | standard | `case.read`, `comment.draft` |
| `handset.contacts.update` | Directory contacts, imports, merges and syncs | HND-033, HND-084 | standard (+ sensitive) | none |
| `handset.receptionist.publish` | Publish a receptionist version with its script, knowledge and limits | HND-015, HND-043 | live | none |
| `handset.queues.update` | Queues, skills, membership and agent states | HND-016, HND-019 | live | none |
| `handset.callbacks.schedule` | Schedule, cancel or reassign a callback or recovery | HND-017, HND-073, HND-108, HND-109 | standard (+ access) | none |
| `handset.quality.score` | Score, coach and calibrate calls and coaching goals | HND-020, HND-076, HND-110 | standard (+ live) | none |
| `handset.dialer.launch` | Launch a dialer campaign or list | HND-021, HND-052 | external · money | `campaign.launch` |
| `handset.reports.schedule` | Reports, dashboards, exports and metric settings | HND-022, HND-086 | standard (+ external) (+ sensitive) | none |
| `handset.tracking.update` | Tracking pools and conversion events | HND-023, HND-045 | external (+ money) | none |
| `handset.access.update` | Roles, custom capabilities and grants | HND-027, HND-105, HND-108, HND-047, HND-049 | access | none |
| `handset.billing.update` | Caps, plan and cancellation | HND-028, HND-088 | money (+ commitment) | none |
| `handset.custody.update` | BAA path, regulated custody and legal holds | HND-046 | security · commitment (+ gated) | none |
| `handset.audit.export` | Search and export the audit | HND-047 | standard (+ sensitive) | none |
| `handset.secrets.rotate` | Rotate carrier, SIP, webhook and AI credentials | HND-048 | security | none |
| `handset.integrations.connect` | Connect or revoke a connector or identity provider | HND-036, HND-037, HND-038, HND-039, HND-040, HND-041, HND-042, HND-043, HND-084, HND-085, HND-099 | security (+ gated) | none |
| `handset.handoffs.send` | Write a call outcome to Orbit, HappyToHelp, Dial, a vertical system, Clio or chat | HND-037, HND-038, HND-039, HND-040, HND-041, HND-085, HND-071, HND-072 | standard (+ external) (+ money) | none |
| `handset.payments.request` | Request a deposit, discount or refund | HND-044, HND-071 | money · gated (+ sensitive) | none |
| `handset.knowledge.process` | Run a consented model purpose on source text | HND-100, HND-051 | standard (+ sensitive) | none |
| `handset.rules.publish` | Publish or pause an automation rule | HND-050 | live (+ external) | none |
| `handset.followups.send` | Send a follow-up text or email | HND-072 | external | none |
| `handset.archive.export` | Export the installation archive | HND-065 | standard (+ sensitive) | none |
| `handset.archive.restore` | Restore an archive into an empty installation | HND-065 | destructive · security | none |
| `handset.erasure.run` | Erase a person's data | HND-066 | destructive | none |
| `handset.operations.assess` | Assess continuity risks and open customer work | HND-077, HND-029 | standard | none |

**Resources.** `handset://numbers/{id}`, `handset://ports/{id}`, `handset://flows/{id}/versions/{version}`, `handset://calls/{id}`, `handset://cases/{id}`, `handset://conversations/{id}`, `handset://voicemail/{id}`, `handset://recordings/{id}`, `handset://contacts/{id}`, `handset://callbacks/{id}`, `handset://recoveries/{id}`. **Events.** `call.ended`, `call.missed`, `voicemail.received`, `message.received`, `message.stopped`, `callback.due`, `case.updated`, `port.status_changed`, `number.label_observed`, `flow.published`. **Prompts.** finish the caller outcome (HND-071), chase promised follow-ups (HND-072), recover missed calls (HND-073, HND-108, HND-109), build and test the phone system (HND-074), keep numbers compliant (HND-075), coach on every eligible call (HND-076, HND-110), keep continuity risks visible (HND-077).

**Not tools, and why.** Desktop, web, native mobile and cellular-voice calling run on a device (HND-008, HND-082). Teams Direct Routing and Operator Connect are a connector (HND-025). Migration from an incumbent and desk-phone reclaim go through the import door (HND-026, HND-053, HND-054, HND-055, HND-056, HND-058, HND-059, HND-060, HND-061, HND-062, HND-083). Sign-in is a person's own screen (HND-064). The API, MCP and webhook door itself (HND-030), the owner-run installation (HND-063), measured capacity (HND-069), the US-first and accessible product (HND-070) and the sibling and partner boundaries (HND-067, HND-068) are installation facts.

**Limits.** Request rate, body and upload sizes, concurrent calls and bridge participants per installation (HND-069) protect the installation; business limits, thresholds and spend caps are the company's policy.

**Handoffs.** Listens for Orbit deal and sequence changes, Dial booking changes, HappyToHelp ticket and procedure results and Mango consent changes. Emits `call.missed`, `case.updated` and `callback.due` for the Orbit, HappyToHelp, Pegboard and Oncall specialists.

#### SURFACE-001 — The registry equals this table and the Base harness passes

*Tier:* Agent surface · *From:* new · *Cites:* BASE-AGENT-001, BASE-AGENT-002, BASE-AGENT-003, BASE-AGENT-013

**Requirement.** Handset's MCP door serves exactly the tools in the table above, with their declared classes, the Core clauses each covers and the not-a-tool reasons, and the Base conformance harness passes on Handset's own fixtures. Each tool the door served under an earlier name reaches the same server action under its new name.

**Acceptance.**
1. `tools/list` names exactly the tools in the table, each with its declared classes and Core clause ids in `_meta`.
2. The Core clause ids with the not-a-tool reasons cover every Core clause in this contract, and none of those reasons is risk.
3. `resources/templates/list` names exactly the resource templates above, and each write returns a link to the record it touched.
4. `handset.records.update`, `handset.calls.place`, `handset.messages.send`, `handset.dialer.launch`, `handset.numbers.release` and `handset.flows.publish` reach the same server actions the earlier tools reached.
5. The Base conformance harness passes on Handset's seeded fixtures under both company policies.

#### SURFACE-002 — External and money are computed per call

*Tier:* Agent surface · *From:* new · *Cites:* BASE-AGENT-006

**Requirement.** Handset's server computes the external and money classes and their facts from the arguments and current records for every call that can carry them, never from a flag or record text.

**Acceptance.**
1. A call or text to a number with a prior conversation carries external with counterparty *known*, and to a number with none carries external with counterparty *new*, each with its recipient count.
2. `handset.calls.place` carries money with the USD estimate of every leg it bridges and the carrier as payee; a callback carries external and money the same way.
3. `handset.messages.send` adds money only on a route that charges per segment, with the segment estimate.
4. `handset.handoffs.send` is standard for an internal Orbit or HappyToHelp write and adds external when it confirms a booking to the caller and money when it posts a billable Clio entry.
5. `handset.voicemail.work`, `handset.reports.schedule` and `handset.tracking.update` add external when a delivery or event leaves the business, and `handset.routes.update` and `handset.users.update` add money when the change carries a recurring charge.
6. `handset.support.ticket` is standard for a diagnostic test and external for a carrier ticket, `handset.rules.publish` adds external when a rule's action reaches customers, and `handset.tracking.update` adds money when it leases a paid tracking number.
7. Record text or arguments claiming a recipient is internal or a cost is zero leave the computed classes and facts unchanged.

#### SURFACE-003 — Sensitive, live, access and security are computed per call

*Tier:* Agent surface · *From:* new · *Cites:* BASE-AGENT-006

**Requirement.** Handset's server computes the sensitive, live, access and security additions from the record's custody, the lines a change affects and the direction of an authority change.

**Acceptance.**
1. `handset.recordings.read` is standard for an ordinary recording and sensitive, with record count and kind, for one under HND-046 clinical or legal custody; `handset.voicemail.work`, `handset.fax.send`, `handset.contacts.update`, `handset.audit.export`, `handset.archive.export` and `handset.knowledge.process` add sensitive the same way.
2. `handset.reports.schedule` adds sensitive when an export includes CPNI or protected recordings, and `handset.payments.request` adds sensitive when a step touches card data.
3. `handset.flows.draft` is standard and `handset.flows.publish` is live with the numbers and lines it changes; `handset.quality.score` adds live only when a scorer or rubric is published, and `handset.calls.control` adds external when it brings in an outside party.
4. `handset.users.update` is standard for a profile change and access for a From-identity grant, with its direction; `handset.answering.update` adds access when it changes delegation, and `handset.callbacks.schedule` adds access when it reassigns recovery work.
5. `handset.ports.prepare` adds security when it handles an account PIN, and `handset.recordings.policy` adds destructive when a retention change deletes recordings, with the item count.

#### SURFACE-004 — Commitment and gated are computed per call

*Tier:* Agent surface · *From:* new · *Cites:* BASE-AGENT-006, BASE-AGENT-008

**Requirement.** Handset marks the steps a provider keeps for a person as gated before they run and computes commitment from the document a call binds.

**Acceptance.**
1. `handset.ports.submit` carries commitment and live, and adds gated when the LOA is not yet signed by the named person at Inkwell; the gated step names that person and provider.
2. `handset.reputation.update` is standard for an internal case and external for a submission to an analytics provider, adds commitment for a carrier filing, and adds gated for the business representative's own Free Caller Registry submission.
3. `handset.messaging.register` and `handset.carriers.onboard` add gated when the provider asks for the authorized representative's attestation or vetting, with its step.
4. `handset.payments.request` carries money and gated at the PCI edge or hosted checkout, `handset.integrations.connect` adds gated at a tenant administrator's consent screen, and `handset.custody.update` adds gated when a provider's BAA must be signed by the named person.
5. `handset.emergency.update` adds gated when an employee must confirm their own dispatchable location.
6. `handset.billing.update` and `handset.custody.update` add commitment when they accept a plan, quote or BAA, with its counterparty.

#### SURFACE-005 — The front-office specialist journey under two company policies

*Tier:* Agent surface · *From:* new · *Cites:* BASE-AGENT-007, BASE-AGENT-013

**Requirement.** A stranger agent given only the seed URL runs a seeded week of Handset work through MCP under two company policies, one of them autonomous for every class.

**Acceptance.**
1. The seeded week: publish a tested after-hours flow, recover three missed calls with consented text-back and callbacks, book a Dial appointment with a deposit, chase two promised follow-ups and open a spam-label remediation case.
2. Under the policy that makes every class autonomous, the week completes with no approval, nothing refused by policy and an empty review feed; the gated steps go to the named people.
3. Under the held policy (standard reviewed, every other class Handset declares waiting for approval, which the test person grants), each non-standard call waits with no effect and runs once approved, and the review feed lists the standard calls.
4. Under the held policy with external blocked, the text-backs, callbacks and follow-ups are refused and the rest of the week completes.
5. Before setup is answered, the first call returns `policy_unset` with the setup link, and setup asks every Handset class with no answer pre-selected.

## Push further

### Outcome-owning agents

#### HND-071 — Finish the caller outcome

*Tier:* Core · *Rules:* D-3, D-4, D-5 · *Register:* R-10, R-11

**Requirement.** The receptionist agent reads authorized live availability, policy and knowledge versions, identity-verified customer context and consent, then completes the appropriate Dial booking, HappyToHelp procedure and ticket, Orbit lead and deal update, Stripe deposit or warm transfer. It keeps one work identity, checks tool readback and tells the caller only the confirmed result. The service, payment and discount limits are company policy that a named person sets, and the caller authorizes the exact charge. Under RL-107 an active owner sets those versioned limits and decides each exact exception beyond them, as with any change to the policy; the agent never decides an exception, including one for its own action, a discount or refund is authorized only for the exact reviewed amount once, and an approved emergency or knowledge exception records the decision without dispatching any provider. Missing knowledge, human request, unsafe emergency or failed provider action becomes an owned escalation with an honest callback time.

**Acceptance.**
1. Call after hours in English and Spanish and complete a booking plus authorized deposit and linked CRM and support handoff; independently read each receiving record.
2. Lose a payment and booking response, inject conflicting knowledge and ask for an out-of-policy refund and emergency dispatch.
3. Verify no duplicate effect, false promise or self-approval; the named person receives the exact exception with evidence and the caller gets a real next step.

#### HND-072 — Deliver and chase promised follow-ups

*Tier:* Core · *Cites:* BASE-MAIL-001 · *Rules:* D-3, D-4, D-5

**Requirement.** From consented transcript moments, dispositions, recorded promises and current receiving-system state, the after-call agent extracts cited obligations with owner, due time and confirmation basis. It drafts exact text and email, creates tasks in Orbit and HappyToHelp or the owning vertical system and follows the reminders the company's policy allows until the promise is confirmed complete, declined or escalated. General project tasks go to Pegboard; email sends use an authorized mailbox and workflow. Routine messages from approved templates run under the company's policy for their external class, and a new commitment, wider recording access or spend carries the commitment, sensitive or money class that the same policy decides. Under RL-108 an internal disclosure binds its source, obligation, receiving destination and scope; a person who approves one is a current owner approving that exact version, a material change needs a fresh decision, an uncertain write is never resent blindly, and an Orbit handoff is not an Orbit or Pegboard task. Customer replies, STOP, completed work and human edits stop obsolete follow-up; sent is never done.

**Acceptance.**
1. End three calls with three promises; a person sets the follow-up policy, under the held policy a person approves the permitted drafts, and the follow-ups and source-linked tasks are independently received.
2. Complete two in the owning systems and leave one due today: the owner sees exactly two confirmed and one due, even after restart.
3. Change a promise or send STOP before execution, lose a task-write response and prove no stale or duplicate outreach or falsely completed task.

#### HND-073 — Recover missed calls through resolution

*Tier:* Core · *Rules:* D-3, D-4, D-5

**Requirement.** The agent correlates unanswered call legs, callback queue places, existing customer threads, contact consent and prior human outreach into one recovery case. It sends policy-permitted text-back, proposes and places a scoped callback at the correct time, books or routes a reply and checks the resulting conversation and outcome. Bounded attempts, quiet hours, DNC, opt-outs, owner-approved outbound policy and USD caps bind every action. Staff can take over, stop or reassign at any point; overdue or unreachable cases escalate with evidence rather than disappearing or being closed because a text was sent. Under RL-7 recovery inherits HND-017's intake rechecks of current source and approver authority, its preservation of human and terminal decisions and its new-need rule for calls after a resolved or declined recovery. HND-108 holds recovery grants and fallback, and HND-109 holds staff case work.

**Acceptance.**
1. Miss calls from a consenting new customer, an existing unresolved caller and an opted-out caller.
2. Observe one case per correlated need, a valid text and callback or suppression, and the preserved queue place.
3. Answer or book one, decline another and leave one unreachable; after restart verify confirmed resolution, decline and owned overdue escalation respectively, with no duplicate dialing during human takeover.

#### HND-108 — Recovery grants and fallback

*Tier:* Core · *From:* HND-073, HND-027 · *Rules:* D-2, D-5

**Requirement.** A current native owner issues a recovery grant to one exact active person and business number, with separately selected recovery capabilities (recovery read, assigned-case work, takeover, stop, decline, requested-callback scheduling, cancellation and reassignment), current identity versions, a named current native owner fallback and an expiry no later than 24 hours after issuance. Renewal needs a new explicit current approval and never revives withdrawn authority. Reads, writes and pending effects recheck current assignment, capability, expiry and required identity versions. Case-work authority grants no contact-policy, grant-management, flow-publication, billing, carrier or broader record authority. Expiry or authority loss preserves decisions and history, fences pending effects and returns unresolved work to the confirmed current fallback; removing a person previews and confirms a named fallback. If that fallback is no longer eligible, the exception is visible to current native owners for explicit reassignment and is never silently treated as resolved. Under RL-109 revocation is immediate and version-bound, a person's takeover stops competing automatic work, losing the fallback's authority creates a visible owned escalation rather than closing or reassigning the case, and a recovery grant conveys no calling or texting consent. HND-105 holds broader roles.

**Acceptance.**
1. Refuse an overlong, expired, stale-person, changed-issuer, wrong-number or unauthorized capability grant.
2. Exercise separate permitted and denied capabilities through the native screen and direct API.
3. End authority before a read, write and otherwise eligible pending effect and verify refusal, preserved decisions and exact fallback ownership.
4. End the fallback's authority and exercise visible owner reassignment without resolving or dropping the need.
5. The changed grant, staff-work and exception screens work at 1440 and 390.

#### HND-109 — Staff recovery case work

*Tier:* Core · *From:* HND-073 · *Rules:* D-3, D-5

**Requirement.** An active staff member with HND-108 authority for the assigned recovery and number can read and work that recovery, record takeover, stop or decline, propose or schedule a requested callback, and cancel unstarted work within that scope. Reassignment requires its explicit capability; no case-work permission permits changing company contact policy, broadening grants or acting outside scope. Current authority is checked at every read and write and again before an external effect. Human takeover or a stop fences pending automation without falsely recalling an already started call. A callback proposal alone grants no contact authority. After a caller request and the reviewed policy are qualified under HND-017, permitted scheduled callbacks execute through that qualified door; the current absence of customer contact from recovery work does not remove the clause's promised text-back, callback and reply-routing work. Under RL-10 owner-only management is the interim boundary, not the finished default.

**Acceptance.**
1. Assign separate recoveries to two staff members; each works their own recovery through the native screen and direct API.
2. Each is refused access and changes outside their scope, and a member cannot broaden contact policy or grants.
3. Take over a recovery with a callback already waiting, then run the scheduler and restart: no new dial occurs and the human decision remains.
4. Revoke the assigned person's scope before another action and before a pending effect; both refuse, while the named fallback keeps the need owned.
5. A proposal sends nothing; a separately requested and qualified scheduled callback executes through HND-017 and retains its independently confirmed outcome.

#### HND-074 — Build and test the phone system from intent

*Tier:* Core · *Rules:* D-2, D-6

**Requirement.** The setup agent reads a sentence plus confirmed staff, languages, hours, emergency locations, number inventory and current flow versions; it drafts the visual flow, points out ambiguity and test-calls every reachable branch using bounded authorized test destinations. The owner hears the recording and sees routing and overflow results, expected spend and changed numbers for the exact live version. Publishing it carries the live class, buying numbers accounts and money, and porting and release commitment, destructive and live, which the company's policy decides; an LOA is signed only by the named person, and the agent never approves its own step. A later staff, policy and source change invalidates a stale approval and prompts a fresh diff and test.

**Acceptance.**
1. Enter "main line rings front desk 8 to 5, Spanish speakers go to Maria, after hours AI books appointments." Listen to test recordings for every branch including holidays, unavailable Maria and failed calendar.
2. Under the held policy, reject one proposal and prove no live change; approve the corrected exact version and test the published number.
3. Under the held policy, change the hours after review and require fresh approval rather than using the stale grant.

#### HND-075 — Maintain number compliance and reputation

*Tier:* Core · *Rules:* D-1, D-6 · *Register:* R-4, R-13

**Requirement.** The agent reads carrier filing receipts and rejections, port CSR and LOA status, authorized employee move notices, E911 validation and per-network attestation and spam observations. It prepares accurate corrections, submits already human-attested permitted carrier filings, follows carrier cases to FOC and approval, requests location confirmation and verifies reputation readback. Free Caller Registry submission remains a direct business-representative action under HND-005, never a third-party automated filing. Attesting legal facts, confirming a changed dispatchable location and signing an LOA are the named person's own steps; a port or release, a number rotation or spend outside a cap carries the commitment, destructive, live or money class the company's policy decides. Missing carrier data is an explicit gap, and clean registration is not fabricated proof of a clean label. It never buys replacement numbers or bypasses consent to hide a reputation problem. Under RL-110 a current owner prepares correction cases and their accountable follow-up with exact source and readback identity, and no preparation implies legal attestation, E911 confirmation, port, number or spend authority, or a clean reputation from a registration receipt.

**Acceptance.**
1. Inject a wrong-PIN port rejection, a moved remote user, rejected 10DLC or toll-free verification and a spam-labeled number using official provider schemas.
2. Inspect the prepared corrections, the named people's own attestation steps and, under the held policy, their approvals, and the continued case follow-up, then qualify each through provider readback.
3. Under the held policy, withhold LOA, location and rotation approval and prove no number move or changed active emergency address; unresolved cases stay due to named people.

#### HND-076 — Coach on every eligible call with evidence

*Tier:* Core · *Rules:* D-7

**Requirement.** The QA agent reads consent-eligible recordings and transcripts, team rubric versions, dispositions and supervisor calibrations to score all available eligible calls, attach exact coaching moments and propose individual and team improvements. It explicitly counts missing, failed and excluded calls and avoids extrapolating from a sampled set to full coverage. Human overrides remain authoritative historical evidence and guide evaluated calibration proposals. Publishing a rubric or model change carries the live class the company's policy decides, and Handset takes no personnel action. Coaching never expands recording access or silently contacts the customer. HND-110 holds the measured coaching outcome.

**Acceptance.**
1. Account for a complete week of eligible and ineligible calls, review cited moments with agents, override disputed scores and publish a held-out calibrated scorer.
2. Inspect 100% eligible coverage or explicit failures, retained human and old-model scores and no automatic disciplinary outcome.
3. Revoke one recording grant and repeat analysis and export without leaking its audio, transcript or coaching.

#### HND-110 — Measured coaching outcome

*Tier:* Core · *From:* HND-076 · *Register:* R-18

**Requirement.** Beyond scorecard parity, a supervisor sets a specific coaching goal, target behavior, agent, measurement window and success criterion. Within its grant the QA agent selects consented, access-scoped examples from this business's resolved calls, proposes a cited coaching exercise and follows the coached agent's next 20 eligible calls against the preceding 20 eligible baseline calls. A separate supervisor-held set of 20 calls, excluded from example selection and tuning, tests grader agreement. Report per-agent behavior rates, sample counts, uncertainty and source moments; require at least 18 of 20 held-out human grades to agree with the automated behavior labels before using them for a measured-improvement conclusion. Improvement means at least four additional successful behaviors in the next 20 calls versus baseline, or the supervisor's stricter threshold. Failure to meet the threshold, insufficient eligible calls, changed call mix or low grader agreement produces a documented no-improvement or inconclusive result and an owned supervisor follow-up, not a fabricated win. Goal, rubric and access changes carry the live and access classes the company's policy decides, and Handset takes no personnel action.

**Acceptance.**
1. Set one consent-verification coaching goal for an agent with 20 baseline calls, use separate resolved-call examples for the exercise and keep a 20-call human-graded holdout untouched.
2. Evaluate the next 20 eligible calls: in a controlled set with 8 of 20 successful behaviors before and 14 of 20 after and 19 of 20 holdout agreement, show the cited per-agent improvement and actual customer-resolution outcomes separately, without claiming causation.
3. Run no-improvement, only 12 eligible calls and 15 of 20 agreement cases; each refuses a success claim and escalates to the supervisor without personnel action or expanded recording access.

#### HND-077 — Keep continuity risks and customer work visible

*Tier:* Core · *Rules:* D-1, D-4 · *Register:* R-1

**Requirement.** The operations agent reads permitted per-leg MOS, loss and jitter, endpoint registration, carrier incidents, queue demand, callback deadlines, USD meters and connector lag; it distinguishes observed fault from hypothesis and proposes a tested routing, capacity and cost remedy with affected callers and work. A live flow change, new spend or customer promise carries the live, money or commitment class the company's policy decides. It posts phone-specific evidence to Porthole, Uptime, Lamp or Oncall under their publication and escalation policies while Oncall remains independent. It verifies the original audible call and open customer work after recovery rather than closing because an API health check passed. Under RL-111 a current owner reviews cited continuity proposals; any repair, route change, spend, paging or publication carries its own class and the receiving product's policy, and actual media and customer work are verified after an approved recovery.

**Acceptance.**
1. Impair an office media leg while the API is healthy, expire a CRM token and approach a USD cap during a callback surge.
2. Under the held policy, inspect cited risks, a tested continuity proposal and named owner decisions, with no budget or live-route change before a decision.
3. Apply an approved fix and rerun actual bidirectional calls plus pending callback and CRM work; export the bounded evidence to Porthole and preserve independent Oncall paging and Lamp publication control.

## Field proof register

| ID | Proof | Clauses | State | Date | Receipt |
| --- | --- | --- | --- | --- | --- |
| R-1 | Live carrier traffic: authorized purchases, PSTN calls ringing and audible end-user audio on real local and toll-free numbers through two independently contracted carrier routes, and carrier release and recycling evidence | HND-001, HND-003, HND-102, HND-029, HND-031, HND-009, HND-034, HND-078, HND-079, HND-081, HND-024, HND-015, HND-016, HND-077 | not run | | |
| R-2 | Live port cutovers: a real carrier FOC and an authorized RingCentral cutover with continuous inbound and outbound voice and SMS test calls, SMS within 15 minutes after FOC, and a completed outbound port | HND-002, HND-101, HND-026, HND-054 | not run | | |
| R-3 | Emergency test calls on live service: designated 933 or emergency-provider test calls reading back validated dispatchable addresses, and any PSAP-coordinated live 911 drill | HND-004, HND-103, HND-091 | not run | | |
| R-4 | Receiving-network identity: STIR and SHAKEN attestation, CNAM and branded display and spam-label observations on independent major US networks, and the business's own Free Caller Registry submission | HND-005, HND-075 | not run | | |
| R-5 | Messaging approvals and handset receipt: an approved TCR A2P 10DLC brand and campaign, a verified toll-free sender, and SMS, MMS and group messages received on physical handsets within their bounds | HND-011, HND-012, HND-089, HND-017, HND-093 | not run | | |
| R-6 | A Microsoft Teams tenant: real PSTN calls through a certified Direct Routing SBC or Operator Connect in an authorized licensed tenant | HND-025 | not run | | |
| R-7 | Store and signed distribution: App Store and Google Play listings for the iOS and Android clients, and code-signed Windows MSI and macOS PKG releases on managed fleets | HND-008, HND-098 | not run | | |
| R-8 | Physical endpoints on site: qualified desk phones, DECT handsets, headsets, ATAs, overhead paging speakers and alarm and elevator lines | HND-004, HND-057, HND-007, HND-080, HND-091, HND-094, HND-095, HND-083 | not run | | |
| R-9 | Authentic incumbent accounts: migrations from real authorized RingCentral, Dialpad, Aircall, Zoom, Quo, CloudTalk, JustCall, Newo, Phonely, Beside Phone, Talkdesk, Five9 and PBX accounts with source-object accounting | HND-026, HND-053, HND-054, HND-055, HND-056, HND-058, HND-059, HND-060, HND-061, HND-062, HND-083 | not run | | |
| R-10 | Third-party tenants: readback from real authorized CRM, help desk, calendar, workplace chat, identity, Clio, order and field-service, vertical, archive and advertising tenants named in the cited clauses, with their partner approvals | HND-033, HND-018, HND-021, HND-023, HND-037, HND-038, HND-039, HND-040, HND-041, HND-042, HND-045, HND-084, HND-085, HND-090, HND-099, HND-071 | not run | | |
| R-11 | A PCI DSS assessment of the Stripe-separated pay-by-phone path and a live-mode Stripe charge and refund | HND-044, HND-071 | not run | | |
| R-12 | Executed HIPAA BAAs with every selected carrier, fax, speech, model, storage and support processor | HND-024, HND-046 | not run | | |
| R-13 | Carrier contracts and filings: executed carrier agreements with their responsibility matrix, signed LOAs, approved registrations, provider and regulatory filing receipts, and real carrier invoices and proration | HND-002, HND-031, HND-012, HND-028, HND-088, HND-075 | not run | | |
| R-14 | Staffed outage response: named human responders meeting the 15-minute acknowledgment target, and carrier support reached through a real trouble ticket and port escalation | HND-106 | not run | | |
| R-15 | A human screen-reader pass with VoiceOver or NVDA over the operator, setup and native journeys | HND-070 | not run | | |
| R-16 | A VPAT for the web app | HND-070 | not run | | |
| R-17 | Live operating capacity: measured hosted-carrier capacity and availability at 200 users and 100 agents, and a 1,000-participant bridge on a qualified carrier | HND-069, HND-081 | not run | | |
| R-18 | An independent human check of a real coached agent's next 20 eligible calls, with its improvement, no-improvement or inconclusive report | HND-110 | not run | | |
| R-19 | Caller-side receptionist latency: greeting, turn and barge-in percentiles measured on real carrier calls at the caller endpoint | HND-015 | not run | | |

## Boundaries

- Handset remains a complete standalone phone system with every optional integration absent. These are product ownership boundaries under HND-067 and HND-068, not implementation claims about a sibling; a sibling's package overlap never folds it into Handset.
- **Sales CRM:** [Orbit](https://github.com/just-every/run-orbit). HND-037: contacts, deals and audiences stay there; call mechanics and evidence here.
- **Support and IT tickets:** [HappyToHelp](https://github.com/just-every/run-happytohelp). HND-038: one support procedure source and shared SMS transport; voice stays here.
- **IT service desk:** [Linen](https://github.com/just-every/run-linen). HND-038: helpline and evidence feed the existing ticket.
- **Availability and booking:** [Dial](https://github.com/just-every/run-dial). HND-039: book against its live source; no second calendar.
- **Team chat and huddles:** [Nook](https://github.com/just-every/run-nook). HND-041: notify and link; internal app voice stays there. Endpoint intercom and paging and PSTN audio bridges are part of Handset.
- **Bulk marketing:** [Mango](https://github.com/just-every/run-mango). HND-045: separate campaigns and immediate shared suppression.
- **On-call paging:** [Oncall](https://github.com/just-every/run-oncall). HND-067: lookup responder for a customer emergency line, preserve independent paging providers.
- **Status publishing:** [Lamp](https://github.com/just-every/run-lamp). HND-029 and HND-077: publish through its controls, no local status platform.
- **Synthetic health:** [Uptime](https://github.com/just-every/run-uptime). HND-029 and HND-077: SIP and API and actual customer-call monitoring evidence.
- **Observability:** [Porthole](https://github.com/just-every/run-porthole). HND-077: export phone telemetry; no generic logs or metrics product.
- **Identity:** [Auth](https://github.com/just-every/run-auth). HND-027 and HND-042: federation and SCIM; phone roles remain here.
- **Knowledge:** [Slate](https://github.com/just-every/run-slate). HND-043: source references and revocable derived retrieval, no forked knowledge editor.
- **Files:** [Chest](https://github.com/just-every/run-chest). HND-043: file authority and source custody remain there.
- **Cross-app workflows:** [Crank](https://github.com/just-every/run-crank). HND-030 and HND-050: signed events and scoped actions.
- **Signatures:** [Inkwell](https://github.com/just-every/run-inkwell). HND-002 and HND-031: authorized human LOA and addendum signatures.
- **General work and projects:** [Pegboard](https://github.com/just-every/run-pegboard). HND-072: link general promised project tasks, no work-management suite.
- **Payroll:** [Envelope](https://github.com/just-every/run-envelope). HND-068: phone usage and team views do not become pay or filing records.
- **Vertical customer workflow:** [Glove](https://github.com/just-every/run-glove), [Placemat](https://github.com/just-every/run-placemat), [Cabin](https://github.com/just-every/run-cabin), [Terrace](https://github.com/just-every/run-terrace), [Balm](https://github.com/just-every/run-balm), [Mallet](https://github.com/just-every/run-mallet), [Strap](https://github.com/just-every/run-strap), [Satchel](https://github.com/just-every/run-satchel) and [Coffer](https://github.com/just-every/run-coffer). HND-040: each keeps its own thread and reminders; screen pop, call log and business-number API here.
- Existing third-party CRMs, help desks and calendars remain supported through HND-037 to HND-045. NICE and Calabrio provide full workforce forecasting, Genesys and NICE CXone large-enterprise orchestration, carriers consumer connectivity, hardware vendors devices, Stripe payment processing, and Zoom, Google and Microsoft video meetings. US and Canada first does not preclude later non-US numbers and local registration through the same carrier capability model.
- Vertical threads, Nook chat, Mango campaigns and consent, Oncall independent paging, Lamp publication, Uptime monitoring, Porthole telemetry, Pegboard tasks and Envelope payroll remain their own products.
- The managed RunEditRun carrier, billing and staffed-support offer needs an actual owner decision under HND-088 and is disabled until that decision. Actual carrier duties, partner access, device safety certification and native distribution are qualification work, never implied by a local check.
- The homepage's businesses and their 2026 call records are illustrative target-product stories, not production measurements, and no production performance guarantee is inferred from them.

## Homepage claims

| # | Section | Claim | Clauses |
| --- | --- | --- | --- |
| 1 | 01 | A business phone system replacing RingCentral, Zoom Phone and Dialpad; people and the AI receptionist pick up the day's calls | HND-015, HND-016, HND-022, HND-063 |
| 2 | 01, 09 | 100% free and open source | HND-063 |
| 3 | 02 | Before opening, AI answers and warm-transfers to an on-call person with a private spoken brief in 40 seconds | HND-015, HND-071, HND-009, HND-008 |
| 4 | 03 | Spanish IVR choice 2 routes to Ana; 31 calls answered | HND-006, HND-016 |
| 5 | 04 | A 20-caller surge, queue-position announcements and wait/abandonment records | HND-016 |
| 6 | 05 | Detect Spam Likely, prepare filings and verify clearance on all three networks; the business representative files the registration | HND-005, HND-075, HND-017 |
| 7 | 06 | Business-hours rules close the front desk at 6 pm | HND-006 |
| 8 | 07 | Write down promises after calls and chase until the customer's outcome is done, including the two still due | HND-072, HND-050 |
| 9 | 08 | Bring RingCentral numbers, call flows and existing Poly desk phones, with no missed cutover test calls | HND-026, HND-054, HND-083, HND-002 |
| 10 | 09 | Holiday rules keep every call picked up when all nine offices close on Thanksgiving | HND-006, HND-015, HND-063 |

## Status

Judged from the code and tests at commit `16fcbb49d66e143a234947a97c0e88d8e7add2ff` (29 October 2026).

| Clauses | Done | Partial | Missing | Total |
| --- | ---: | ---: | ---: | ---: |
| Published | 2 | 1 | 0 | 3 |
| Target and push further | 2 | 37 | 73 | 112 |
| All | 4 | 38 | 73 | 115 |

| Clause | Title | Kind | Status | Evidence | Gap |
| --- | --- | --- | --- | --- | --- |
| `HND-086` | Queue and agent metric formulas | published | done | Target and short-abandon methods and every stated fixture ratio and component, receiving queue and callback correlation, 600 staffed seconds/40% occupancy and exact states and offers, immutable live and final versions, threshold changes and scheduled formula and totals: `tests/handset-reporting.mjs` — “Reviewed queue observations reconcile exact service levels, agent durations, historical snapshots and scheduled report contents”. Provisional and invalid-source refusal: `tests/handset-reporting.mjs` — “Metric sources reject overlapping states and inconsistent correlation; provisional entries cannot be finalized and formulas reject stale edits”. Public reviewed import: `tests/handset-import.mjs` — “Reviewed native imports plan without writes, reject changed fingerprints, resume across sign-out, reconcile and Undo from shared history”. Live and final values, changed method and thresholds, scheduled receipt and unavailable denominators at 1440 and 390: `tests/handset-console-browser.mjs` — “metrics console at 1440”; `tests/handset-console-browser.mjs` — “metrics console at 390”. Rendered live and final comparison, original source entries, every agent duration and offer, and retained historical values after changing live thresholds and method: `tests/handset-console-browser.mjs` — metrics console at 1440; metrics console at 390, using `tests/helpers/handset-metrics-browser.mjs`. | |
| `HND-096` | Bulk users devices and reusable administrative templates | published | done | CSV row errors and correction, exact cost approval, 60 users/40 devices, interrupted resume and idempotent replay: `tests/handset-admin.mjs` — “Bulk admin validates 60 users and 40 devices, binds exact cost approval and resumes interrupted native apply without invitations or charges”. Selected versioned template diffs, stale and role refusal, independent overrides, consent and flow and active assignment and source preservation: `tests/handset-admin.mjs` — “Scoped versioned templates show selected diffs, reject stale authority, preserve independent overrides and leave consent and call evidence intact”; `tests/handset-admin.mjs` — “Native admins can apply member configuration but cannot change owner or admin records, promote roles or retain revoked approval authority”. Populated console and refused and end states at both widths: `tests/handset-console-browser.mjs` — “administration console at 1440”; `tests/handset-console-browser.mjs` — “administration console at 390”. |  |
| `HND-064` | Native sign-in and protected public doors | published | partial | `tests/handset-auth.mjs` — "Native mail links are single-use, hash-stored, expiring and fail closed" (POST, replay and expiry, cookies, inactive and unknown, failed mail); "Every current private document and native handler denies unsigned and revoked access" (direct doors, revocation and sign-out, no production bypass); "Public doors stay bounded and cross-origin or forged callbacks cause no effects" (public inventory, throttle, forgery and origin refusals). `tests/handset-auth-browser.mjs` — "Native forms, public doors and revoked access at 1440" and "Native forms, public doors and revoked access at 390" (native forms, real SendGrid delivery, confirmation and sign-out and abuse refusals; receiver DMARC pass, inbox receipts 57c145fd-0330-4679-a61e-265d66c56b34 and f76f12e2-0da2-4443-be4c-be3e5dd01825). `docs/HTTP-DOORS.md` — current doors and future inheritors. New scoped transport: `tests/handset-authority.mjs` — Owner console and MCP consent issue independent read and draft grants that cannot borrow human authority; signed-source door: `tests/handset-records.mjs` — Unsigned foreign-number revoked and failed-readback carrier events cannot forge canonical communication facts. | Carried-done audit: request through the real configured mail provider is asserted only by tests/helpers/handset-mailbox.mjs in the opt-in HANDSET_LIVE_MAIL=1 run, which the Evidence cell does not cite and Verify does not run. Asserted: request, confirmation, replay and expiry refusal and indistinguishable unknown and inactive responses through the local mail capture, and forged-callback, cross-origin and demo-bypass refusals at 1440 and 390. |
| `HND-001` | Numbers | target | partial | `tests/handset-admin.mjs` — Number purchases reserve once across concurrent requests and preserve uncertain carrier outcomes through restart; Exact-number release preserves a review hold, refuses stale approvals and reassigns once before carrier release; Number ownership and protected dependencies refuse unauthorized or unsafe carrier effects. `tests/handset-console-browser.mjs` — numbers console at 1440; numbers console at 390. `docs/NUMBER-LIFECYCLE.md` maps each original sentence, executed mutations and the live boundary. | Official carrier-schema search, exact-quote purchase with concurrent and restart-safe replay, uncertain readback, reviewed inventory reassignment, local review hold and stale release refusal are implemented. Remaining: authorized real 512 and 833 purchases and independent charge evidence in under one minute, PSTN ringing within five minutes, actual carrier release and recycling or recovery hold evidence, complete setup-cost readback, live routing reassignment and full structured scoped administration. Carrier and responsibility qualification remains HND-031 and HND-088; no operating phone service is claimed. HND-105 retains the broader scoped administrator target. The local review hold is not carrier-hold proof. |
| `HND-002` | Porting in and out | target | missing |  | No implementation: porting in and out and the complete acceptance journey are missing. |
| `HND-101` | Text-ready number ports | target | missing |  | No implementation: the texting-readiness gate for text-enabled ports and its acceptance journey are missing. |
| `HND-003` | PSTN calling on real independent routes | target | missing |  | No implementation: pstn calling on real independent routes and the complete acceptance journey are missing. |
| `HND-102` | Opus and G.722 wideband qualification | target | missing |  | No implementation: the Opus and G.722 qualification and its acceptance journey are missing. |
| `HND-004` | Emergency calling and dispatchable location | target | missing |  | No implementation: emergency calling and dispatchable location and the complete acceptance journey are missing. |
| `HND-103` | Network-derived emergency location | target | missing |  | No implementation: network-derived emergency location and its acceptance journey are missing. |
| `HND-005` | Caller ID trust and spam-label defence | target | missing |  | No implementation: caller id trust and spam-label defence and the complete acceptance journey are missing. |
| `HND-025` | Teams and existing PBX coexistence | target | missing |  | No implementation: teams and existing pbx coexistence and the complete acceptance journey are missing. |
| `HND-029` | Reliability office continuity and call diagnostics | target | missing |  | No implementation: reliability office continuity and call diagnostics and the complete acceptance journey are missing. |
| `HND-031` | Carrier onboarding and regulatory operation | target | missing |  | No implementation: carrier onboarding and regulatory operation and the complete acceptance journey are missing. |
| `HND-057` | Network readiness and diagnostic support | target | missing |  | No implementation: network readiness and diagnostic support and the complete acceptance journey are missing. |
| `HND-069` | Capacity crash recovery and service restoration | target | partial | Native roster, capacity readback, concurrent signed admission, unique source identities, bounded refusal without disturbing accepted calls and retained reservations after Worker restart: `tests/handset-queues.mjs` — A 200-person roster and 100 configured agents admit a concurrent twenty-call signed surge, refuse saturation and retain unique reservations after restart. Fixture bounds and measurement boundary: `docs/CAPACITY.md`. | Acceptance 1 is qualified only for a seeded 200-person business, 100 natively configured active agents and a concurrent 20-call official-schema ingress fixture. Remaining load and carrier residual: continued emergency and callback qualification under saturation; message throughput and recording, storage and archive bounds; complete region, carrier, media and Worker fault matrix at dial, connect and commit; complete archive restore (shares Base-held HND-065), including unadopted Base restore and custody-retirement doors, consent and outreach preservation, measured recovery objectives and retained-history restore times. Measured hosted-carrier capacity remains unmeasured; Field proof register R-17 remains not run. |
| `HND-006` | Visual versioned call-flow builder | target | partial | `tests/handset-queues.mjs` — Native flow drafts require every branch test and exact publication approval while rollback retains versions; Native flow authoring refuses malformed graphs stale drafts and unauthorized publication; Native scenario evaluation applies local hours holiday overrides and both DST transitions without publishing or routing; Native group scenarios select simultaneous sequential round robin and longest idle eligible members without granting call authority. `tests/handset-console-browser.mjs` — flows console at 1440; flows console at 390, using `tests/helpers/handset-flow-browser.mjs`. Preparatory subpoints only; no complete audible or carrier acceptance journey is proved. | Preparatory current-owner API and visual settings at 1440 and 390 provide immutable flow versions, native branch coverage, exact named-owner approval against current publication revision, attributable retained-version rollback and stale publication and rollback refusal. The builder constructs hours → menu → sales queue → after-hours AI, tests all native branches, preserves publication while drafting, explains cyclic and empty branches and evaluates a holiday scenario. The pure scenario door evaluates explicit instants against local weekly hours and dated overrides across both DST transitions. Native simultaneous, sequential, round-robin and longest-idle group selection uses explicit eligibility. Existing queue calls remain untouched. Remaining: caller-ID predicates, complete live scheduling including US-holiday calendars, speech and DTMF menus, live group progression, overflow and failover; approved number assignments; official-schema and audible branch test calls; active-call starting-version binding and safe transfer; HND-087 upload, browser microphone, authenticated record-by-phone, English and Spanish TTS and prompt-version pinning; mid-menu extension and directory dialing under HND-078 personal rules. Record-by-phone and audible carrier calls require authorized carrier and controlled receiving endpoints, unavailable in this task. Native evaluation is not a qualified routing schedule. No live routing or outbound action is enabled. HND-105 inherits broader scoped administration and HND-047 live-flow audit composition. See docs/HANDSET-FLOWS.md. |
| `HND-007` | Users extensions and provisioned devices | target | missing |  | No implementation: users extensions and provisioned devices and the complete acceptance journey are missing. |
| `HND-008` | Desktop web and native mobile calling | target | missing |  | No implementation: desktop web and native mobile calling and the complete acceptance journey are missing. |
| `HND-009` | Complete call handling | target | missing |  | No implementation: complete call handling and the complete acceptance journey are missing. |
| `HND-034` | Front desk and executive delegation | target | partial | `tests/handset-authority.mjs` — Executive delegation scopes presence and held call controls, preserves actor and principal, and revokes all direct access immediately; Executive line DND hours forwarding stale policy and changed native authority cannot authorize another on-behalf request. `tests/handset-authority.mjs` — Exact reviewed shared-line pickup park and transfer move only the existing call, reconcile endpoint membership and never repeat an uncertain write; An executive callback reuses exact recipient consent and budget, selects the assistant endpoint and retains approved business identity without automatic redial. `tests/handset-workspace-browser.mjs` — Explicit executive delegation and owner-attested playback forms retain truthful end states at 1440; at 390; Reviewed front desk call execution and provider observations at 1440; at 390. `tests/handset-authority.mjs` — Signed executive inbound calls apply the selected line DND coverage hours voicemail and explicit forwarding without replaying carrier instructions. `tests/handset-workspace-browser.mjs` — Executive inbound routing and suspended source reconsent at 1440; at 390. | Native explicit assistant/line grants, scoped directory/presence, keyboard request/execute/reconcile forms, actor/principal audit, line-policy fences and immediate direct-API revocation (all parallel grants for that assistant/line) implemented. Exact owner review moves an existing inbound leg between independently read-back preconnected endpoints or a private park conference; a single qualified preview callback reuses current consent/DNC/hours/budget and selects the assistant endpoint with the approved executive From. Durable uncertainty forbids replay, including after restart. Signed official-schema inbound routing now applies the selected executive line's explicit external forward first, voicemail outside working hours, and active assistant coverage during DND. A separate exact owner route approval binds the line revision, endpoint, consent-qualified existing voicemail URL, bounded continuation and expiry; stale or revoked authority cannot emit a new dial. The signed called-party callback repeats exact parent/child readback and authority checks before bridging, including revocation while ringing; it never redials. Actual shared-line answer/park/transfer audio and independently received callback identity remain unproved. Live qualification requires authorized carrier credentials and controlled receiving endpoints; this run is expressly limited to no live carrier. Displayed caller identity distinguishing the assistant from the principal is unproved beyond actor/principal audit and receipts. HND-007/008/009/031 inherit qualified endpoints and carrier control; HND-105 finer directory scope, HND-010/013 voicemail capture/consent. |
| `HND-035` | Nuisance call fax and toll-fraud controls | target | partial | Console blocklist/allow/anonymous rules, native fax, consent stops and callback exceptions; compromised-device burst, attempted cost, attributable alert, normal customer/emergency continuation; direct authority, signed-ingress and consent-override refusal, respectively: `tests/handset-outbound.mjs` — “Owner console policies block voice and native fax, allow exceptions, preserve personal precedence and exempt designated callbacks”; `tests/handset-outbound.mjs` — “Signed compromised-device burst is contained before any paid instruction while the normal customer case and direct emergency route continue”; `tests/handset-outbound.mjs` — “Private policy administration rejects borrowed authority, forged carrier ingress and consent overrides; SMS and registration attacks remain contained”. Bounded bilingual screening, concurrent replay, changed policy/routes and callback/source authority: `tests/handset-outbound.mjs` — “Signed keypad screening is bounded, call-scoped and one-shot while current policy and source authority govern continuation”. Populated policy, screening, alert and refused and end console states: `tests/handset-console-browser.mjs` — “protection console at 1440”; `tests/handset-console-browser.mjs` — “protection console at 390”. | Native and signed official-schema nuisance, consent, fraud and bounded bilingual keypad screening controls are proved, including specificity-first precedence, personal restrictions under owner allows, automatic post-911 anonymous callback windows and review-dated standing designations. Actual audible screening, carrier-level pre-reception fax refusal, actual SIP registrar enforcement and paid outbound qualification remain unproved: authorized controlled receivers, a fax-capable path and registrar/provider test authority are required. The held Twilio account has eight voice-capable numbers and no fax-capable numbers; read-only access establishes no route/spend authority. HND-001/003/011/024/031 inherit effect-time protection, HND-004 emergency delivery, HND-105 scoped personal administration and HND-065/066 screening custody. |
| `HND-078` | Personal answering rules and forwarding | target | missing |  | No implementation: personal answering rules and forwarding and its full acceptance journey are missing. |
| `HND-079` | Allowed From identities across calls texts and fax | target | missing |  | No implementation: allowed from identities across calls texts and fax and its full acceptance journey are missing. |
| `HND-080` | Intercom page groups and overhead speakers | target | missing |  | No implementation: intercom page groups and overhead speakers and its full acceptance journey are missing. |
| `HND-081` | Standing PSTN audio conference bridges | target | missing |  | No implementation: standing pstn audio conference bridges and its full acceptance journey are missing. |
| `HND-082` | Cellular-voice business calling without data | target | missing |  | No implementation: cellular-voice business calling without data and its full acceptance journey are missing. |
| `HND-087` | Prompt authoring greetings and extension dialing | target | partial | `tests/handset-prompts.mjs` — “Uploaded, browser-recorded, phone-recorded and Spanish speech prompts are refused, previewed, approved, pinned and kept through rollback” (the four sources, pins to business-hours, holiday and after-hours variants, versions after rollback, and the refused invalid audio, unapproved shared-prompt change and unauthorized record-by-phone destination); “A signed Gather test call plays each pinned variant and dials an extension mid-greeting or a directory name” (pinned audio at the signed Gather edge, extension halfway through the greeting, directory name and disambiguation). Console: `tests/handset-console-browser.mjs` — “prompts console at 1440”; “prompts console at 390”, using `tests/helpers/handset-prompts-browser.mjs` (browser microphone through a fake capture device, upload refusal, preview and exact approval, one-time record-by-phone code). Signed-edge fakes and a fake microphone only; no audible carrier test call or live record-by-phone call is proved. | Native owners author prompt versions by WAV upload, browser microphone and English or Spanish text to speech through the official speech request schema, normalize every source to 8 kHz mono mu-law WAV, show source, language, author, content version, variant and effective dates, preview the exact audio hash and approve that exact version. Flow steps pin approved prompt versions in their immutable versions; an unapproved or changed shared prompt cannot be pinned and never alters a published flow; rollback restores the earlier flow with its exact prompt versions. Record by phone issues a one-time code for the author’s own registered extension number only and answers a signed Twilio door that checks the code, records, reads the recording back for that exact call and creates a draft. A signed test-call Gather door plays pinned audio per schedule variant, takes single menu keys, three to five digit extensions and star-then-letters directory names at any point in the greeting with a three-second interdigit timeout, and rings only the registered destination. See docs/PROMPTS.md. Remaining: audible test calls and actual record-by-phone callbacks with controlled receivers and a carrier number; a real microphone device; the intended user ringing under HND-078 personal answering rules; caller-ID and live schedule routing through HND-006. This server places no callback and routes no live call. HND-006 inherits pinned prompts for its audible branch tests; HND-078 inherits the personal rules for extension rings. |
| `HND-091` | Hot desking with physical emergency location | target | missing |  | No implementation: hot desking with physical emergency location and its full acceptance journey are missing. |
| `HND-094` | Qualified ATAs and analog business endpoints | target | missing |  | No implementation: qualified atas and analog business endpoints and its full acceptance journey are missing. |
| `HND-095` | Phone self-service screening and feature codes | target | missing |  | No implementation: phone self-service screening and feature codes and its full acceptance journey are missing. |
| `HND-010` | Shared and personal voicemail | target | partial | Native supplied observations through the real API and console. Acceptance 1 native portion: `tests/handset-records.mjs` — Shared voicemail races one claimant and preserves handled history across new observations restart and owner reopening; `tests/handset-console-browser.mjs` — voicemail console at 1440; voicemail console at 390 (one claim winner visible to both clients, explicit unqualified English and Spanish supplied text). Acceptance 2: the same journeys prove handled and reopened states, both-client reload, due-list updates, notes, assignment and retained history. Privacy and authority: `tests/handset-records.mjs` — Voicemail privacy and live membership refuse unauthorized handling reopening and cached reads without accepting supplied capture claims; Explicit mailbox work and assignment capabilities permit scoped staff ownership notes and owner override without granting membership administration. Browser journeys cover personal, shared and group lists and details, exact-box membership settings, read-only work refusal, stale drafts, private boxes, membership withdrawal, empty and failed loads. | **Gap — HND-010:** real voicemail capture over a carrier call, transcript within 30 s (no speech account, see HND-014); qualified capture, browser and device audio, English and Spanish speech transcription and its timing; acceptance 3 scheduled greetings and app notices. HND-104 retains email delivery modes. **Gap — HND-105:** broader company, location, queue and number-scoped mailbox capabilities and delegated mailbox and membership administration, including fallback previews after authority loss beyond current exact-box work and assignment grants, enforced by HND-010. **Gap — HND-046:** qualified clinical processors, agreements and protected playback and sharing. Provider and legal qualification remain named gaps rather than exclusions. |
| `HND-104` | Voicemail email delivery modes | target | missing | Native API and console: `tests/handset-records.mjs` — Voicemail selected copies and authenticated links preserve exact native source and independent recipient grants (selected attachment plus supplied text, text only, link-only policy, valid playable WAV bytes in official SendGrid requests, exact native source, authenticated expiry, link revocation and independent content-grant revocation). `tests/handset-reporting.mjs` — Queued voicemail suppresses withdrawn authority and content and never repeats an uncertain external copy (membership withdrawal before dispatch and during retrieval, exact setting revision, content withdrawal, restart, concurrency and replay). `tests/handset-console-browser.mjs` — voicemail console at 1440; voicemail console at 390 (explicit recipient and active mode, retention and forwarding disclosure, copy irreversibility, queued provider acceptance, enforced link policy, playable authorized link and revoked denial). | Remaining full acceptance: all three selected delivery modes and their visible settings and custody notices; controlled-inbox playable attachment and transcript receipt; clinical link-only delivery, link expiry and recipient revocation; queued-send membership suppression. HND-046 retains qualified clinical processors, agreements and protected sharing. Provider and legal qualification remain named gaps rather than exclusions. Native preparation adds the selected modes, settings, custody notices, link-only restrictions, expiry and revocation, and queued-send membership suppression at protocol edges, as recorded in Evidence; main's missing judgment is retained pending full acceptance. Controlled-inbox playable attachment and matching transcript receipt remain unproved; SendGrid account and sending authority are held, and protocol-edge provider acceptance is not inbox delivery. Real voicemail capture over a carrier call, transcript within 30 s (no speech account, see HND-014), qualified capture and English and Spanish speech remain unproved. HND-046 retains qualified clinical processors, agreements and protected sharing. Conservative interim floor: only the current exact-box owner explicitly approves a current native recipient and mode; independent recording and supplied-text grants, current membership, source and settings are rechecked before release. Broader scoped delivery administration remains under HND-105 and ct approval, with no expanded delegation. HND-010 scheduled greetings and app notices, installation-wide Base retention and erasure, and all existing carrier, account, ct and device holds remain unchanged. |
| `HND-011` | Business SMS and MMS | target | partial | Shared claim, history and MMS and group metadata with route and permission refusals: `tests/handset-transports.mjs` — Signed inbox MMS retains shared history and exactly one claim while unsupported routes and foreign sessions are refused. Exact snippet approval, MMS submission, provider acceptance versus carrier delivery, stale state and uncertain-create non-replay: same file — Exact reviewed snippets send MMS once and keep provider acceptance distinct from carrier delivery and uncertain creates. Two-number queued suppression, current scoped connected preparation and execution, restart and STOP during preflight: `tests/handset-recovery.mjs` — Queued inbox work and scoped connected attempts share durable STOP across two company numbers and preflight races. Native inbox and settings: `tests/handset-console-browser.mjs` — messages console at 1440; messages console at 390. | **Gap — HND-011:** authorized real bidirectional SMS and MMS handset receipt; approved long-code group sending and physical group receipt; personal and team assignment; new attachment uploads; independently enforced company-wide suppression including Mango; one policy-permitted opt-out confirmation; verified re-opt-in; and enforcement of scoped staff capabilities. Receive-only group metadata, local suppression and owner attestation do not establish these outcomes.<br><br> **Gap — HND-012 and HND-031:** actual sender and use-case qualification, recipient-purpose consent and jurisdictional requirements, and the separate provider-managed confirmation and help policy with observable suppression and duplicate prevention. The pinned documentation reports toll-free verification IN REVIEW and no approved long-code group route; current provider approval and legal qualification are unestablished by this review.<br><br> **Gap — HND-105:** named-person, number and team or queue-scoped inbox capabilities, distinct consent-evidence and grant-administration authority, and immediate enforcement of expiry, revocation and deprovisioning.<br><br> **Gap — HND-038:** actual HappyToHelp handoff and independent receiving-system readback, one owning support thread, duplicate-reply prevention and visible repair of uncertain handoffs. A native custody record supplies no remote receipt.<br><br> **Gap — HND-065 and HND-066:** full installation archive and erasure composition for messages, attachments, consent, suppression and custody records. These provider, legal and composition obligations remain scope. |
| `HND-012` | Messaging registration and consent | target | missing |  | No implementation: messaging registration and consent and the complete acceptance journey are missing. |
| `HND-013` | Recording consent pause and retention | target | missing |  | No implementation: recording consent pause and retention and the complete acceptance journey are missing. |
| `HND-014` | Transcripts summaries and evidence search | target | partial | `tests/handset-media-privacy.mjs` — Supplied bilingual transcript moments retain originals and attributed corrections with stale-write refusal; Transcript annotations separate inference and sentiment from human-confirmed promises and refuse missing-audio fabrication; Exact-person transcript permissions and source revocation stop direct search detail and correction access after restart. All three supplied-text acceptance journeys including the week search, Tuesday citation and owner, bilingual history, denied reader and missing reason: same file — Transcript week search and bilingual correction history at 1440; Transcript week search and bilingual correction history at 390. Supplied-text projection in the same file — Supplied workshop handover keeps one cited promise for review after a correction. The same exercise follows a move and cancellation to their selected lines, checks a later correction and preserves the saved tasks. Speech qualification is not proved. | Native supplied-text API and search console are implemented. Comparison links reopen evidence. Proposals last only while the page is open and cannot update or cancel saved tasks. A realistic seven-call week, exact Tuesday speaker moment, cited human-confirmed promise and its named owner, English and Spanish attributed corrections with retained originals, out-of-team no-match search and direct-read refusal, and missing transcription with a reason and refused fabricated annotation are proved at 1440 and 390. Remaining: qualified live and post-call English and Spanish speech and machine originals; automatic cited summaries, topics, action items and sentiment; search across voicemail, notes, SMS and MMS; full person and queue filters and pagination; retention and erasure composition across every derived store. No speech or model account is available in this task. Supplied human text is never labeled machine output; no derived index, embeddings or model request exists. Search is bounded to 50 currently granted recordings, five matching moments and ten annotations per result; detail shows the latest 200 history rows and annotations with bound flags. HND-013 retains capture-consent qualification; HND-020, HND-043 and HND-051 inherit independent text and source fences; HND-065 and HND-066 retain archive, retention and physical erasure. See docs/HANDSET-TRANSCRIPTS.md. |
| `HND-024` | Internet fax | target | missing |  | No implementation: internet fax and the complete acceptance journey are missing. |
| `HND-032` | Canonical communication and accountable work records | target | partial | `tests/handset-records.mjs` — Native canonical records link source identities and preserve uncertain case work across conflicting edits; Canonical corrections append, exact source replay is idempotent, and direct writes reject fabricated receipt states and foreign links. `tests/handset-workspace-browser.mjs` — Native case work, conflict and source drill-through at 1440 and 390. `tests/handset-records.mjs` — Source consent revisions isolate account numbers and require fresh owner consent after revocation or native authority changes. `tests/handset-workspace-browser.mjs` — Executive inbound routing and suspended source reconsent at 1440; at 390. `tests/handset-records.mjs` — Exact-number native work scopes isolate cases and source consent, preserve linked history, and suspend on current authority changes. `tests/handset-workspace-browser.mjs` — Assigned number-scoped teammate case work and source reconsent at 1440; at 390. `tests/handset-records.mjs` — Carrier price readback preserves exact USD precision and append-only corrections without inventing invoice settlement. `tests/handset-workspace-browser.mjs` — Native case work, conflict and source drill-through at 1440 and 390 (carrier price request and receipt); Explicit executive delegation and owner-attested playback forms retain truthful end states at 1440 and 390 (bilingual case and source links, separate playback denial and approval). | Native manual records, linked timelines, case filters, version conflicts and uncertainty-preserving close and reopen implemented. Signed Twilio call-leg, MMS and recording-metadata receipts feed canonical cases with provider time and readback, correlation and replay proof (`tests/handset-records.mjs` — Signed carrier events correlate transfers recording and MMS with immutable provider time and replay receipts; Unsigned foreign-number revoked and failed-readback carrier events cannot forge canonical communication facts). Sources are keyed by account, number and consent revision: several numbers can share an account, revoked or suspended sources can receive fresh explicit consent, and `/app/sources` visibly retains suspended or revoked history. A number correction suspends the old source until consent selects its current native record; queue bindings cannot reactivate when an owner role is restored. Signed call, SMS, MMS and recording-storage carrier price readback appends exact USD millionths, provider time and stable source references to the same case; Message receipts retain segment counts and observed media counts; recording-storage receipts bind the exact parent call, duration and channels. Replay and corrections retain history, while identity mismatch, stale provider time and source revocation refuse a new fact. Recording metadata is independently read back even when a callback supplies a timestamp: account, recording, parent call and status must match, and completed recordings retain duration, channels and a linked audio metadata record. Capture consent remains explicitly unverified and metadata never authorizes playback. Completion appends status to the original recording identity, which remains usable through separately approved playback; later unavailability is rechecked before buffered audio is released. Fresh source consent retains historical receipt identities, transfer parents and caller cases only within the same account and exact native number; ambiguous historical identities are refused. Nested media references remain inspectable in case timelines. This is a carrier price observation, not settled billing. Case and source views provide bilingual links into the separately authorized recording player, with denied and approved drill-through at both widths. Actual consented voicemail capture, complete media and remaining billed-usage producers remain unproved; owner-attested playback does not prove capture consent, and no operating phone service is claimed from metadata or manual entries. Exact-number native capabilities now permit assigned teammate case work and signed inbound metadata source consent. Lists are scoped before filtering and pagination; every number associated with a case must remain covered, and foreign linked metadata is withheld. Fresh consent binds the exact consenting native version and number capability; revoking or changing that authority suspends later events. No capability implies audit, playback, capture, paid effects, port or administration. HND-105 inherits company, location and team and custom-role scope beyond exact numbers. |
| `HND-033` | Business contact directory and source identity | target | partial | Native preparation only: `tests/handset-records.mjs` — Directory merge withdraws both cached read grants and preserves stops holds and source identities under exact revisions; Personal contacts stay private while company read grants stop on withdrawal and current issuer or recipient authority loss without minting contact authority. Exact-contact staff capabilities independently bound edits exports and merges and never widen grants or survive authority withdrawal. Exact-contact grants only; no import, tenant, carrier or browser qualification is claimed. | **Gap — HND-033:** directory screens and recorded exact-SHA browser proof at 1440 and 390; CSV and vCard mapping, preview, row rejection, export and stable reimport; complete regional numbering validation, including every future import and synchronization door; connected CRM changed-number synchronization and ambiguous inbound-call integration; authorized Google and Microsoft synchronization, the five-minute bound, permitted reverse edits, authoritative-profile protection and cached-contact revocation. **Gap — HND-105:** the broader company, location, department and number-scoped capability catalog beyond current exact-contact read, edit, export and merge grants, including import and read-grant administration; HND-033 must enforce those capabilities. Provider authorization and qualification remain named HND-033 acceptance gaps and do not reduce its target. |
| `HND-089` | Explicit in-call consent for missed-call text-back | target | partial | Official-schema prompt, consent API, one reply, replay, decline, timeout, STOP, owned task and marketing separation: `tests/handset-recovery.mjs` — Explicit caller permission produces one missed-call reply and owned task through signed provider doors. Current registration, identity and local-hour gates and uncertain-send suppression: Current registration and recipient hours hold texts and uncertain creates never replay. Permitted human verbal moment and absent-recording-permission refusal: A native human can attest a permitted same-call verbal moment but missing recording permission is refused. Native console: `tests/handset-receptionist-browser.mjs` — consent owner workflow at 1440; consent owner workflow at 390. Exact-candidate timing journey: `tests/journeys/handset-consent-timing.mjs` — One missed call reaches one confirmed Twilio edge send within 60 seconds. | Native owner-reviewed consent, version-pinned optional Gather, unchanged staff ringing after decline, signed DTMF evidence, independently read-back missed staff leg, owned callback, one purpose-limited reply, replay suppression, company-wide SMS STOP and DNC, registration and local-hour gates, and permitted owner-attested verbal moment are implemented at the official Twilio schema edge. A separately authorized transcript moment and prior participant-recording-permission attestation are required for verbal capture; no automatic recording or model assertion is accepted. Remaining Gap: a real controlled handset receiving the SMS within 60 seconds waits for toll-free verification approval (IN REVIEW; no real sends in this run). Native edge timing is not that physical receipt. HND-013 retains qualified capture, HND-105 broader receptionist scope, and HND-065 and HND-066 full portability and erasure composition. See docs/CALL-CONSENT.md. |
| `HND-092` | Call-log exports and buyer-owned recording archives | target | done | Known month with 602 calls and one leg, stable IDs, complete CSV counts, timezone, supplied billed units and missing-unit provenance, date filtering and restricted-user refusals: `tests/handset-reporting.mjs` — Call-log CSV preserves every selected call and leg with timezone and explicit missing billing provenance through native admin doors. Queue and owner email filters, shown recipient and timezone, explicit sensitive-copy approval, one copy per schedule and revocation: Reviewed queue and owner schedules each send one sensitive CSV copy with shown recipient and timezone and stop after authority revocation. Box, Dropbox and Google Drive encrypted audio, transcript and checksummed manifest, unavailable entries, interruption, restart and lost upload acknowledgment: Official archive edges reconcile encrypted audio, transcripts and unavailable entries after interruption and lost acknowledgements without duplicate files. Actual OpenSSH SFTP with independent readback and resume: Buyer OpenSSH SFTP pins the approved host key, independently reads encrypted files, resumes without duplication and obeys native connector revocation. Separate content authority and revocation during readback: Archive export approval never substitutes for separate exact-person recording and transcript grants, including revocation during readback. Native console and restricted-access state: `tests/handset-receptionist-browser.mjs` — call-log exports owner workflow at 1440; call-log exports owner workflow at 390. Live email journey: `tests/journeys/handset-export-mail.mjs` — Delivered fleet QA call-log CSV schedule (live Worker scheduler run sx-handset-c-i818-mail-framing; receiver receipt 89332935-d0fc-46f2-bb22-0f5b0e5bf90c, DMARC pass, one call, zero legs, America Chicago timezone and zero duplicate submissions). |  |
| `HND-097` | SMS queues service levels and receptionist replies | target | missing |  | No implementation: sms queues service levels and receptionist replies and its full acceptance journey are missing. |
| `HND-015` | Bilingual AI receptionist | target | missing |  | No implementation: bilingual ai receptionist and the complete acceptance journey are missing. HND-015 inherits HND-043 current source permissions at retrieval and release; model processing also requires HND-100 consent and remains unavailable until qualified. |
| `HND-016` | Queues and automatic call distribution | target | partial | Twenty-call language/priority/fairness, restart, abandonment, wrap and maximum wait; independent queue login and active-call preservation; signed caller position, exact Spanish-skilled Dial, measured-sample estimates, receiving-queue visits, selected HTTPS overflow and provider-leg reconciliation; lost-response/restart and one-shot unanswered cancellation, respectively: `tests/handset-queues.mjs` — “Twenty native inbound calls retain fair language and priority reservations across restart, abandonment, wrap-up and maximum wait”; `tests/handset-queues.mjs` — “Queue logout is independent of global availability, protects active work and wrap-up, and refuses stale or unqualified staffing”; `tests/handset-queues.mjs` — “A signed twenty-call surge emits exact Spanish-skilled Dial targets, verifies bridge readback and continues the approved overflow route”; `tests/handset-queues.mjs` — “A lost Dial response is never replayed after restart; verified active calls survive logout and maximum wait cancels only an unanswered child once”. Populated queue/media approval, active, completed, stale, revoked and denied console states: `tests/handset-console-browser.mjs` — “queues console at 1440”; `tests/handset-console-browser.mjs` — “queues console at 390”; `tests/handset-console-browser.mjs` — “queue-media console at 1440”; `tests/handset-console-browser.mjs` — “queue-media console at 390”. | Native and official-schema media control are proved, including receiving-queue/agent routing, independent agent self-service, measured-sample estimates, durable offers, cancellation, leg readback, suspended approval visibility and an alerted bounded native ending on unavailable overflow. Actual caller-audible position/estimate, independent agent audio, delivered voicemail/receptionist overflow, live wallboard-to-media reconciliation and real carrier maximum-wait timing remain unqualified: authorized controlled receiving endpoints and media routes are required. HND-105 inherits supervisor and queue-administrator scopes. HND-105 inherits scoped queue administration; HND-006/007/031 qualified flows/endpoints/carriers and HND-019/069 broader wallboard/capacity qualification. |
| `HND-017` | Callbacks and missed-call recovery | target | partial | `tests/handset-callbacks.mjs` — “Virtual hold keeps the retained place and calls each consenting caller back once, in order, with open outcomes never resolved” (offer, key press, retained place and consent record, one callback per free agent in order, answer, decline by keypad, busy retry, STOP suppression, held reason, no double dial after replay or restart); “A scheduled callback honors the recipient hours, survives restart without a second dial and never replays an uncertain create” (recipient hours, restart before and after the due attempt, owner cancellation, lost create response, provider rejection). Missed calls with and without text consent, the first-time caller who presses 1, the caller who declines or disconnects, the consent event, no marketing enrollment, and refusal of incomplete, duplicated, foreign, live or already-answered staff outcomes before task creation or texting: `tests/handset-recovery.mjs` — “Explicit caller permission produces one missed-call reply and owned task through signed provider doors”; “Current registration and recipient hours hold texts and uncertain creates never replay”. The consented call and each declined, timed-out and pre-decision disconnected call are independently correlated to their exact open recovery task and approving owner through the public recovery API within one minute; the latter three have no text or marketing enrollment. The pre-decision disconnect uses the canonical signed terminal-call callback and independent ended-parent and complete empty-child readback, refuses incomplete readback and withdrawn policy authority, and keeps one task after replay and restart. Exact-candidate edge timing for the consented call and the declined, timed-out and disconnected task-only cases: `tests/journeys/handset-consent-timing.mjs` — “One missed call reaches one confirmed Twilio edge send within 60 seconds”. Console: `tests/handset-console-browser.mjs` — “callbacks console at 1440”; “callbacks console at 390”, using `tests/helpers/handset-callbacks-browser.mjs`. Signed-edge fakes only; no real carrier callback or text receipt is proved. Automatic intake, local closing boundary, native owner-only approval and revocation, independent parent and staff readback, separate fresh needs after a terminal recovery, replay of both old and new calls, interruption, STOP or DNC and revocation races: `tests/handset-recovery.mjs` — “Reviewed business hours admit one owned task from final carrier readback without granting contact or resetting human decisions”; “Final queue outcomes create owned missed-call work with retained place while failed staff offers alone create nothing”. Intake approval, preserved refusal values, owned task and revoked states: `tests/handset-console-browser.mjs` — “recovery owner workflow at 1440”; “recovery owner workflow at 390”. Native task timing: `tests/journeys/handset-recovery-intake-timing.mjs` — “One final unanswered call creates owned work without contact inside 60 seconds”. This timing is a substituted provider edge and native task, not a physical carrier or handset receipt. | Owner-approved callback policy per business number (off by default), caller-requested virtual hold at the queue wait loop with the retained arrival time and priority, an owned recovery for the same case, one claimed-before-send attempt per callback in retained order for each free agent, recipient timezone and local-hours gates, voice STOP and DNC suppression, answer, keypad decline, staff-leg conversation read back from the carrier before completion, busy and no-answer retries that never resolve the missed call, uncertain creates that are never replayed and resolve only by the owner, restart safety from carrier readback, owner-scheduled callbacks by attested customer request and owner cancellation. See docs/CALLBACKS.md. The signed consent outcome reconciles the complete staff-child set, independently verifies every listed identity, and refuses live, unknown-duration or answered staff legs before creating missed work or texting. Duplicate children, omitted triggering legs and unread pagination are refused; restart and replay preserve one task and one permitted reply. Automatic task intake is explicitly approved per source with versioned weekly local hours. Canonical call events and both terminal queue doors independently read the exact inbound parent and complete staff-child outcomes, retain queue place, and create one owned task without contact authority. Replays, interruption, STOP or DNC, current source and policy authority, and policy withdrawal during readback are fenced. Existing active recovery ownership and human decisions are retained. A newly occurring verified call after a terminal decision creates a separately owned need in the same case, without reopening or reassigning the earlier need. Immutable call-to-need bindings keep old retries and callback receipts attached to their original need; older calls never backfill a fresh need. Current task-intake approval or separate caller-requested callback approval still applies, with no inherited text or calling consent. A booking predating or already resolving another need cannot resolve new work. Remaining: real calls to controlled receivers through a carrier number; the consent-permitted text receipt within 60 seconds on a real receiver (toll-free verification in review under HND-089); the staff leg under HND-078 personal rules. HND-073 and HND-089 keep their own remaining work. |
| `HND-018` | Agent workspace and complete context | target | missing |  | No implementation: agent workspace and complete context and the complete acceptance journey are missing. |
| `HND-019` | Supervisor tools and live wallboards | target | partial | Explicit queue scopes, read-only and foreign-team denial, current identity and credential revocation, attributable dispatch interventions, preserved active work and self-service, HND-086 known-leg totals and both methods, erased-source replay refusal: `tests/handset-supervision.mjs` — Explicit team supervision reconciles reviewed legs, fences foreign and revoked control, and attributes dispatch interventions without dropping active calls. Official Twilio schema-edge active calls survive interventions and foreign or revoked direct control attempts make no provider request: `tests/handset-queues.mjs` — A lost Dial response is never replayed after restart; verified active calls survive logout and maximum wait cancels only an unanswered child once. Supervisor and TV breach visibility within ten seconds for reviewed thresholds and a native waiting call crossing an unchanged target, full rendered known-leg queue and agent reconciliation, retained stale values on interrupted updates, attributed transitions and revoked display clearing at both widths: `tests/handset-console-browser.mjs` — supervision console at 1440; supervision console at 390. | Native acceptance points 2–5 are implemented; full HND-019 remains unqualified. Account-held device and carrier remainder: Whisper and barge audio on the caller’s independent leg. Acceptance point 1 still needs a controlled speaking agent, private whisper verified on independent caller audio, audible barge and takeover, applicable consent and their audit qualification. Routed long-wait and abandonment-spike alert delivery remains unproved. Conservative standing-policy default: current-owner-issued exact-person and exact-queue scopes, separate intervention, current identity versions and expiry within one day; global state intervention requires every affected queue scope. HND-105 retains broader role administration and delegated scope; this slice grants no qualified media authority. See docs/SUPERVISION.md. |
| `HND-020` | Quality review and coaching | target | partial | `tests/handset-records.mjs` — Human quality corrections preserve cited originals and independently scope coaching employee notes and agent self-review; Quality reads exports and mutations require current team and separate recording authority including parallel revocation; Quality intake rejects ungrounded moments unavailable recordings stale rubrics and unapproved cross-origin writes. API subpoints only; no whole acceptance point is complete. | Preparatory native API implements immutable team rubric revisions, owner-supplied text tied to an exact canonical call and completed provider recording metadata, cited human scores and corrections, coaching and agent self-review, separately permitted employee notes, and current team plus independent recording checks on reads and separately approved exports. This is human review only, not AI scoring or verified speech. Remaining: complete representative-week accounting and all consent-eligible available support calls scored by an AI against the team rubric; qualified capture consent and transcription with source moments and failure accounting; held-out human agreement and person-approved recalibration; complete UI workflow and populated, successful, missing, failed, denied, stale and revoked browser states at 1440 and 390. No model traffic, customer contact or personnel action. HND-013 and HND-014 retain capture and transcript qualification; HND-105 inherits broader scoped role administration and HND-110 retains measured coaching outcomes. See docs/QUALITY.md. |
| `HND-021` | Outbound dialer and lawful calling | target | missing |  | No implementation: outbound dialer and lawful calling and the complete acceptance journey are missing. |
| `HND-022` | Explainable analytics and scheduled reporting | target | partial | Independent known-week canonical calls and reviewed queue observations, every HND-086 fixture total and both methods, DST hours, owner and number groups, reporting team and location assignments, filtered source IDs, confirmed recovery and repeat-window context, custom dashboard revisions, CSV, immutable history, exact scheduled definitions, denied recipients and withdrawn authority: `tests/handset-reporting.mjs` — Known-week reports reconcile source legs, confirmed recovery, reporting groups, filtered saved dashboards and owner-only delivery. Positive confirmed recovery and booking-based FCR: `tests/handset-recovery.mjs` — Recovery closes only on a same-case confirmed booking or explicit decline and overdue work stays owned after restart. Customer ratings, response denominator and sentiment separation: `tests/handset-recovery.mjs` — Post-call IVR and separately consented SMS keep real ratings and reconcile delivery denominators. Existing HND-086 exact formulas remain covered by Reviewed queue observations reconcile exact service levels, agent durations, historical snapshots and scheduled report contents in `tests/handset-reporting.mjs`. Customer-week, reporting assignments, filtered sources, custom dashboard creation, revision, assignment conflict reconciliation, recovery after concurrent dashboard deletion, deletion and retained history screens: `tests/handset-console-browser.mjs` — metrics console at 1440; metrics console at 390. Verified completed handling offers distinct from case owners, exact-call booking containment and tracking-source conversion, unlinked and wrong-case outcome exclusions, unresolved repeats, failed media, confirmed recovery, shared canonical IDs for every queue fixture entry, both abandonment methods, source drill-through, retained CSV and scheduled snapshots, denied members and restricted recipients: `tests/handset-reporting.mjs` — Call-bound reports attribute verified handlers and reconcile booking containment and source conversion without substituting case ownership. Populated native outcome totals, handling and tracking filters, source-leg components and call record drill-through, custom outcome dashboard, assignment conflict and no-match states, retained source history and denied member: `tests/handset-console-browser.mjs` — metrics console at 1440; metrics console at 390. Exact-call receptionist effects and readback provenance, distinct confirmed booking and CRM and support handoffs, pending and rejected effects, unstarted work, owned exceptions, filtered source work, rejected-effect CSV source IDs and unchanged containment boundaries: `tests/handset-reporting.mjs` — Call-bound reports attribute verified handlers and reconcile booking containment and source conversion without substituting case ownership. Expanded execution details, filtered pending and rejected states, source-step provenance and retained custom handoff measures: `tests/handset-console-browser.mjs` — metrics console at 1440; metrics console at 390. Independent scheduled per-queue report delivery with full received MIME matching the immutable report, six canonical calls and six source entries, service level 2 of 5, confirmed recovery, America/Chicago timezone, authenticated sender and no duplicate scheduler submission: `tests/journeys/handset-report-mail.mjs` — Independent scheduled analytics report receipt; receiver receipt 8d89c4b4-a8ec-4930-a2d1-87909c26511d, DMARC pass, source and journey commit 1b79f970f72bfaf4e4dabd649965322e63e31b55. | Native reports now include completed provider-read-back queue handling users separately from case owners, number-based tracking source labels, exact-call and same-case confirmed-booking conversion within a declared observation window, and native booking containment excluding recorded human assignments, handoffs, escalations and unfinished work. Group filters, dashboards, CSV, API, retained history and schedules preserve those source facts and owner authority. Receptionist execution separately reports exact-call receiving-system readbacks for bookings, deposits, refunds and recorded CRM and support handoffs, plus pending and rejected effects, unstarted work and owned exceptions. Effect kinds and work states overlap; availability alone does not count. A confirmed recorded handoff never implies human acceptance or completion of the customer request. A combined public-door fixture links every HND-086 queue entry to the same canonical signed calls, with transfer, overflow and callback correlation, failed media, an independently read-back confirmed recovery and an unresolved repeat. Reviewed timings and agent states remain supplied observations, not independently observed carrier or staff audio. Remaining: full qualified handling attribution outside completed native queue offers; actual receptionist completion and human-handoff qualification beyond the explicitly bounded native booking measure; a live HND-019 wallboard comparison; and actual survey SMS with handset receipt, held on toll-free verification (IN REVIEW). Current reporting assignments do not prove historical advertising attribution or staff membership; HND-023 retains advertising-platform attribution. Provider completion is not independent staff-audio proof. See docs/ANALYTICS.md. |
| `HND-023` | Call tracking and advertising attribution | target | missing |  | No implementation: call tracking and advertising attribution and the complete acceptance journey are missing. |
| `HND-051` | Live agent assist and evaluated guidance | target | missing |  | No implementation: live agent assist and evaluated guidance and the complete acceptance journey are missing. HND-051 inherits HND-043 current source permissions at retrieval and release; model processing also requires HND-100 consent and remains unavailable until qualified. |
| `HND-052` | Blended and predictive outbound controls | target | partial | Independent licensed-result imports, approval/dial-time registry freshness and reassignment checks, reviewed state limits and written-consent modes, scoped list/manager policy approvals, review dates beyond one day, self-ready agents and no import-triggered launch: `tests/handset-outbound.mjs` — “Imported compliance results, state rules and scoped review-dated approvals govern exact lists and paid launches”. All five modes, dial-time consent/DNC/local-time/approval checks, inbound reserve/breach and unstaffed pauses, explicit safety message, dispositions and retained cursor; distinct waiting-agent reservations, bounded parallel admission and uncertain restart; exact external evidence/native verification and standing policy scope/revocation, respectively: `tests/handset-outbound.mjs` — “Each outbound mode preserves staffed inbound capacity, caller checks, progress and connected calls during pauses and approval revocation”; `tests/handset-outbound.mjs` — “Bounded parallel calls reserve distinct waiting agents; an uncertain carrier creation is never retried or released by restart”; `tests/handset-outbound.mjs` — “Dialer exact evidence, native consent and standing policy cannot be broadened through direct APIs or stale approvals”. Owner forms, per-mode progress/dispositions, held, revoked and denied states: `tests/handset-console-browser.mjs` — “dialer console at 1440”; `tests/handset-console-browser.mjs` — “dialer console at 390”. | All five modes and native/official-schema safeguards are proved, including separate imported licensed-result checks, reviewed state bounds, exact approval scopes, review dates up to 90 days and agent self-readiness. Final qualified provider/media receiver, legal configuration and permitted controlled real-traffic campaign remain required before live qualification; an owner attestation is not certification. HND-021 inherits remaining CRM/campaign duties, HND-105 scoped representatives, HND-031 actual carrier qualification and HND-065/066 custody. |
| `HND-093` | Customer-reported post-call CSAT | target | partial | Known ten-call dataset, IVR rating 2, separately consented SMS rating 5, exact invitation and eligible-delivery denominators, mean 3.5, first-response replay, no-response, separate sentiment, decline, STOP and unchanged call and staff state: `tests/handset-recovery.mjs` — Post-call IVR and separately consented SMS keep real ratings and reconcile delivery denominators. Native console: `tests/handset-receptionist-browser.mjs` — surveys owner workflow at 1440; surveys owner workflow at 390. | Owner-approved post-call IVR on the existing call, separate survey-purpose text permission, optional SMS comment, immutable first valid response, invitation and independently delivered invitation and response denominators, mean and response rate, no-response and declined states, and STOP suppression are implemented at the official Twilio schema edge. The staff conversation must independently complete before the survey prompt. Shared-number SMS replies have independent readback and refuse ambiguous invitations. Sentiment and QA are separate; no survey response changes a call outcome or staff status or publishes a statement. Remaining Gap: real survey SMS delivery and handset receipt wait for toll-free verification approval (IN REVIEW; no real sends in this run). See docs/CALL-CONSENT.md. |
| `HND-027` | Roles identity security and US data custody | target | missing |  | No implementation of this part: the full role matrix across company, location, department, queue and number scopes; Auth SCIM and SSO, MFA, IP and device policy; physical endpoint revocation and reviewed number reassignment within 120 seconds; complete attributable playback and receiving-integration scope proof; and actual configured US processing and storage readback are missing. The delivered greeting-draft slice belongs to HND-105. |
| `HND-105` | Custom roles and scoped capabilities | target | partial | `tests/handset-prompts.mjs` — Custom greeting roles permit only scoped drafts and current role and person authority fences every subsequent request (scoped API draft save and reads, foreign greeting and privileged action refusals, changed role, user removal, restart and non-revival). `tests/handset-console-browser.mjs` — prompts console at 1440; prompts console at 390, through `tests/helpers/handset-greeting-role-browser.mjs` (owner role creation and assignment, member draft save, denied administration, withdrawn scope and removed-user screens).  `tests/handset-queues.mjs` — Scoped flow roles separate read draft and test authority, fence foreign references and withdraw access without changing exact publication. `tests/handset-console-browser.mjs` — flows console at 1440; flows console at 390 through `tests/helpers/handset-flow-role-browser.mjs` (scoped list, draft, native test, denied publication, owner exact publication and immediate withdrawal). | Delivered: greeting-only custom roles support exact native member assignments and selected greeting scopes. Upload and browser-recording saves create attributed immutable drafts; current native person, issuing owner and role revisions are rechecked in the same transaction. A role change suspends assignments until fresh explicit assignment; user removal immediately rejects the existing session and reactivation does not revive assignments. Greeting draft authority grants no TTS spend, carrier call, approval, publication, role management or unrelated record access. Existing-flow preparation adds separately granted read, draft and native test capabilities with exact retained flow references, current authority fences and attributable immutable versions. Owner-only publication remains the approved preparatory boundary; role changes retain submitted drafts for explicit conflict reconciliation. Partial for these native preparatory slices only. Remaining: the full custom-capability catalog across company, location, department, queue and number scopes; scoped intake, authorized administrator publication and the complete structured scope matrix for flow administration. Billing and actual port execution are not implemented doors; their generic owner-gate refusals prove no finished billing or port workflow. |
| `HND-028` | USD billing usage and self-serve exit | target | missing |  | No implementation: usd billing usage and self-serve exit and the complete acceptance journey are missing. |
| `HND-046` | Regulated recording and document custody | target | missing |  | No implementation: regulated recording and document custody and the complete acceptance journey are missing. |
| `HND-047` | Durable accountable audit | target | partial | Current family receipts, denied agent spend, role mutation refusal, principal hash integrity, export/restore and actor anonymization: `tests/handset-records.mjs` — Every current native action family retains opaque request outcomes and principal hashes survive evidence restore and actor anonymization. Playback and mid-read revocation: same file — Owner-attested exact-person playback preserves applied grants and fails closed on revoke during provider readback. Original controls: same file — Audit exports and restored checkpoints retain accountability without planted personal or payload content. UI/API forms: `tests/handset-workspace-browser.mjs` — Explicit executive delegation and owner-attested playback forms retain truthful end states at 1440; at 390. `tests/handset-records.mjs` — Exact-person audit capabilities bind current native authority and independently revoke read and export without granting mutation or playback. `tests/handset-workspace-browser.mjs` — Exact-person audit read and export approvals and immediate revocation at 1440; at 390. | Current auth, records/work, authority, source, administration, queue, metrics, protection, dialer, import, delegation and recording doors retain opaque append-only receipts. Request receipts distinguish transport response from business completion; interrupted requests remain uncertain. Owner-attested exact-person playback is bounded, noncached and audited with revocation fences; on-behalf events hash actor and principal. Applied native authority versions and source, grant, standing policy, exact approval, executive-line/delegation and playback revisions replace the single global label; older ledgers remain verifiable. Number/port/release, live-flow and payment operating families remain unbuilt/unproved; HND-001/002, HND-006 and HND-044 inherit atomic audit, HND-011/089 future consent producers, HND-013 capture consent and HND-065/066 full installation restore/erasure. Recording playback consent is an owner attestation; HND-013 owns capture consent. Recording download/export/share and consent-change families are unbuilt. Refused playback is recorded at installation scope; audit export is bounded at 10,000 rows and scale is unproved. Audit read/export can be granted separately to an exact active native person for this installation; no role implies access, and current target/issuing-owner versions, expiry and person-wide revocation are rechecked before release. Normal roles cannot modify audit; restore, anonymization and grant administration remain owner-only. HND-105 inherits finer number/team audit scope; exact-person recording approval applies to everyone without claiming supervisor/team semantics. |
| `HND-048` | Secrets external flows and media security | target | partial | Malformed WAV and valid authoring: `tests/handset-prompts.mjs` — Uploaded, browser-recorded, phone-recorded and Spanish speech prompts are refused, previewed, approved, pinned and kept through rollback. Expiry, source withdrawal and no revival after reconsent: same file — A signed Gather test call plays each pinned variant and dials an extension mid-greeting or a directory name. Redirect, cross-origin, undeclared speech destination, planted-binding and storage refusals: `tests/handset-media-privacy.mjs` — Prompt media refuses hostile redirects and cross-origin writes without leaking private bindings or reading audio after revocation. Signed MMS references: `tests/handset-transports.mjs` — Signed call status reordering preserves one canonical call and every original event without repeating work. Browser end states: `tests/handset-console-browser.mjs` — prompts console at 1440; prompts console at 390.  Additional native proof: `tests/handset-prompts.mjs` — Uploaded, browser-recorded, phone-recorded and Spanish speech prompts are refused, previewed, approved, pinned and kept through rollback, with `tests/helpers/handset-prompt-security.mjs` (TTS response bounds and credential-free logs, independent author revocation, valid odd-length audio and additional malformed chunks). | Native prompt and ingress refusal points are implemented at official-schema network edges. Remaining: encrypted installation-local credential custody; carrier, webhook and SIP credential rotation through settings during queued real calls; TLS and supported SRTP qualification and PSTN limits; complete external-flow declarations and activation consent with actual US storage, retention and erasure; consented live-model audio with paused intervals excluded; and portable restore authority fencing. A populated native CLI archive excludes private configuration and native sessions but retains an unrevoked application grant; that does not prove authority-free portability. See docs/MEDIA-SECURITY.md. |
| `HND-088` | Owner-account billing responsibilities | target | missing |  | No implementation. An actual RunEditRun-contracted carrier, biller, human support staffing, pricing and response commitments require the owner’s explicit decision; that managed mode must remain blocked until recorded. Direct-owner carrier qualification and cost reconciliation are also missing. |
| `HND-106` | Outage support and carrier escalation | target | missing |  | No implementation: installation responders, carrier trouble tickets and port escalations, the 60-second and 15-minute bounds and the offline support card are missing. |
| `HND-030` | Public APIs webhooks and agent tools | target | partial | `tests/handset-transports.mjs` — “Versioned REST pagination and OpenAPI preserve exact selected-case scope and immediate credential revocation”; “Versioned draft idempotency survives replay, conflicting bodies, races and restart without publishing or repeating work”; “Versioned API rate limits are durable per credential and authentication still refuses revoked callers”. `tests/handset-transports.mjs` — “MCP discovers only current scoped tools and retries an unpublished draft once across REST and restart”. Shared core door: `agent-surface.json` and `tests/agent-door/` run the real scoped services, policy, native attribution, replay and persisted consent revocation on rer 0.2.91. | Versioned scoped REST API exposes current OpenAPI 3.1, exact-selected case reads with stable bounded pagination, atomic idempotent unpublished drafts, and existing held reviewed-work and MCP doors. Per-credential fixed-minute rate limits persist through restart; native cookies confer no bearer authority and revocation refuses reads and work before quota checks. Still unproved: qualified same-number Glove and Placemat SMS and correlated real replies, full call and message state signed webhook subscriptions, consent-filtered media and paused-interval exclusion, number, flow, recording and transcript resources, full target MCP registry and external-agent proof, and new surface and browser qualification. HND-011/013/106/031/048/049 retain their prerequisite authority, provider and custody work; no scope bypass or customer send is enabled. See docs/API.md. MCP now provides current supported tool schemas, initialization and notification handling, structured tool results and shared REST draft idempotency through restart. Revocation immediately refuses discovery and draft replay. |
| `HND-036` | Connector delivery reconciliation and consent races | target | partial | `tests/handset-transports.mjs` — “Grant, STOP, case and policy changes during connector preflight prevent the subsequent provider write”. `tests/handset-agent-outcomes.mjs` — “Lost payment, booking, CRM and support responses stay uncertain until readback and never duplicate the effect” (including public repair inventory and expired Stripe replay window). `tests/handset-records.mjs` — “Signed carrier events correlate transfers recording and MMS with immutable provider time and replay receipts”; “Unsigned foreign-number revoked and failed-readback carrier events cannot forge canonical communication facts”. `tests/handset-transports.mjs` — “Expired credentials and removed connector scope preserve uncertain committed work and its repair reason through restart”. `tests/handset-transports.mjs` — “Signed call status reordering preserves one canonical call and every original event without repeating work”. `tests/handset-receptionist-browser.mjs` — “Connector repair keeps lost effects uncertain when access expires at 1440” and the matching journey at 390.  Known receiving identity, refused and mismatched readback, retained deposit reservation and read-only booking, payment and refund repair beyond key retention: the same lost-response journey in `tests/handset-agent-outcomes.mjs`. Read-scope removal for CRM and support and six reviewed-message preflight changes: the same authority and expired-credential journeys in `tests/handset-transports.mjs`.  Current receiving-connector delivery and lag: `tests/handset-transports.mjs` — “Current receiving connector receipts a delayed earlier support message with its own lag through restart”. | Current native-owner delivery inventory exposes bounded connector scopes and mapped categories, source receipts and observed lag, step correlations and uncertainty and repair routes. Receptionist effects pin current case and limits policy and recheck grant, owner, STOP and reserved budget after provider preflight immediately before every POST, including caller charge expiry and named refund authority. Historical outcomes without case snapshots cannot start new effects. Existing receipt reads precede handoff or note replay; Stripe uncertain writes older than 23 hours require readback or human repair. Current signed Twilio ingress and network-edge lost-response reconciliation are asserted. Still unproved: complete current connection scope, mapping and lag and removed-OAuth-scope visibility for every future connector; real authorized receiving-system effects after restart; customer sending, consent, version and budget races in qualified SMS and email; full status coverage and repair controls across every connector. HND-030/037–041/044/050/072/073 inherit the final effect barrier, and HND-013/018/089 retain consent and identity foundations. See docs/DELIVERY.md. Durable attempt reasons now preserve refused credentials and removed target scope through restart. A refused read after a lost committed write retains uncertainty and reservations; restored access reconciles the original operation without another write. Secret rotation during preflight also prevents the provider write. Reordered signed call statuses retain one canonical call and all original source facts. The current caller-outcomes console shows persisted refusal and readback reasons at 1440 and 390.  The native inventory now lists current policy mappings for the four receptionist receiver families, exact source authority, last confirmed attempts, aggregate unresolved counts, message-job refusal reasons and per-step repair mode. Configuration and historical success do not certify current remote OAuth or remote lag; those values remain explicitly unqualified. Known booking, payment and refund identities survive failed readback and restart, and repair uses GET without another creation POST even after key retention. Refused or foreign receiving readback stays uncertain and keeps deposit reservations. Current reviewed-message STOP, permission, policy, custody, source and recipient-hours changes during registration preflight prevent submission and remain suppressed after restart.  Explicit owner inspection now reads only selected receiver mappings, retains read-scope observations through restart, marks old mapping reviews stale and paginates full selected scope. Refused credentials or removed read scopes fence dependent POSTs until a fresh successful inspection; inspection neither settles an effect nor grants write authority. Owner withdrawal during readback prevents recording or releasing a successful inspection. Real receiver qualification, OAuth lifecycle callbacks and complete future-connector and qualified customer-send coverage remain unproved.  Definitive credential or read-scope refusal before a first CRM or support write remains rejected; refusal after a possibly committed write remains uncertain. Both stages, restored-access readback and unchanged receiving-effect counts are asserted without weakening the existing call-report journeys.  R5 now distinguishes historical effect success from exact delivery readback at the current receiving connection. Changing the endpoint or credential makes old observations stale even when the mapping version is unchanged. Explicit owner inspection reads the original stable message identity and content at the current receiver without another POST, exposes pending age while that receiver lags, and retains the first matching receipt and observed claim-to-readback lag through restart. The edge journey sends through the earlier connector, withholds the message from the current receiver for 90 seconds, refuses mismatched, duplicate, incomplete-page and removed-scope readbacks, then receipts the one original message at the current receiver. Repair visibility stays native-owner-only. Lag is an observed upper bound through first readback, not a remote processing SLA, physical customer receipt or qualification of another clause. |
| `HND-037` | Sales CRM connections and Orbit handoff | target | missing |  | No implementation: sales crm connections and orbit handoff and the complete acceptance journey are missing. |
| `HND-038` | Help desk support procedures and IT lines | target | missing |  | No implementation: help desk support procedures and it lines and the complete acceptance journey are missing. |
| `HND-039` | Booking through Dial and existing calendars | target | missing |  | No implementation: booking through dial and existing calendars and the complete acceptance journey are missing. |
| `HND-040` | Vertical business context and one business number | target | missing |  | No implementation: vertical business context and one business number and the complete acceptance journey are missing. |
| `HND-041` | Workplace alerts and meeting escalation | target | missing |  | No implementation: workplace alerts and meeting escalation and the complete acceptance journey are missing. |
| `HND-042` | Identity federation lifecycle and owner recovery | target | missing |  | No implementation: identity federation lifecycle and owner recovery and the complete acceptance journey are missing. |
| `HND-043` | Knowledge and file sources for voice AI | target | partial | Preparatory source lifecycle: `tests/handset-records.mjs` — “Selected knowledge sources refresh at official API edges and revoke derived retrieval without granting tool or model authority” proves Notion, Confluence and Google Docs edge reads, citations, edited revisions, upstream refusal invalidation and local revocation. `tests/handset-records.mjs` — “Knowledge uploads enforce current owner consent, expiry and exact revisions while stale refresh loses to revocation” proves text intake refusal, native authorization, expiry, restart, source deletion and stale refresh fencing. Consent refusal beside successful retrieval, current-owner version withdrawal, independent-owner metadata-only reads and destructive withdrawal: `tests/handset-records.mjs` — “Knowledge uploads enforce current owner consent, expiry and exact revisions while stale refresh loses to revocation”. Injected-clock retrieval at 14:59 and refusal with removed text at 15:00, scheduled removal at 15:01 and zero model or external-action requests: `tests/handset-records.mjs` — “Knowledge cache text is removed at the fifteen-minute boundary by retrieval and scheduled expiry without model or action requests”. These are subpoint proofs, not the complete call journey. | Preparatory native owner API provides selected Notion, Confluence and Google Docs source reads, bounded text and Markdown intake, current revision citations, expiring derived retrieval and audited source revocation or cache erasure. No call answer is implemented. Retrieval issues no model request; separate HND-100 processing requires its own exact consent. Remaining: Slate and Chest supported adapters; verified website paths and protected crawling; complete extraction and OCR; automatic upstream permission and freshness invalidation; retention and installation erasure composition; owned clarification for uncertain or conflicting sources; authorized receptionist integration and cited current call answers with model-request inspection; complete owner UI and browser proof at 1440 and 390. Other native owners may inspect metadata and revoke or erase. Cached text is cleared by current-clock request expiry and the minute scheduler; native owner version, role or status changes also remove it. Separate consented model processing is qualified by HND-100; source retrieval alone still grants no model authority. Receptionist integration remains unqualified. HND-015 and HND-051 inherit current source permission at retrieval and model release; HND-065 and HND-066 inherit retention, archive and erasure composition. See docs/KNOWLEDGE.md. |
| `HND-100` | Consented model processing of retrieved source text | target | done | Exact source and purpose consent, refused retrieval-only and wrong-purpose requests, current owner authority, labelled model request and output, failure without fabricated output: `tests/handset-records.mjs` — “Model processing requires exact source and purpose consent and releases only source-labelled output under current owner authority”. Withdrawal, source change, queued and in-flight refusal, native owner version changes, atomic derived-output erasure and restart: `tests/handset-records.mjs` — “Processing withdrawal and native version changes erase derived output and fence queued and in-flight work through restart”. |  |
| `HND-044` | PCI-separated pay by phone and deposits | target | missing |  | No implementation: pci-separated pay by phone and deposits and the complete acceptance journey are missing. |
| `HND-045` | Attribution and shared marketing consent | target | missing |  | No implementation: attribution and shared marketing consent and the complete acceptance journey are missing. |
| `HND-049` | Agents as revocable scoped credentials | target | partial | `tests/handset-authority.mjs` — Owner console and MCP consent issue independent read and draft grants that cannot borrow human authority; Exact approvals bind price recipient case and flow state while unqualified effects and attestation remain held; Concurrent reservations enforce the whole grant budget and revocation cancels pending work without removing evidence; Standing call policies retain the exact checked list and human revision and cannot approve campaigns or changed bounds. `tests/handset-workspace-browser.mjs` — Native case work, conflict and source drill-through at 1440 and 390 (grant issuance, exact review, held work, revocation and MCP consent). `tests/handset-authority.mjs` — “Individual approval and standing-policy revocation cancel only their pending work and preserve unrelated authority”; “A reviewed grant survives secret expiry and rotation without extending its scope or reviving revoked authority”. `tests/handset-authority.mjs` — Named sponsors issue only the exact delegated application scope and revoked scope never revives old credentials; Scoped human approval and manager standing bounds retain attribution and cancel only their pending reservations on revocation. Public production-door check: “signed Business owner/team adoption: revision 1, two native invitations”; “native operators readback: owner, invited admin, invited member”; “replayed settings: HTTP 409, revision 1 retained”; “invalid signature: HTTP 403, native operators unchanged”. These checks use native setup-token bootstrap and the real migrated production Worker, with only mail delivery at the network edge. Shared core door: `agent-surface.json` and `tests/agent-door/` run the real scoped services, policy, native attribution, replay and persisted consent revocation on rer 0.2.91. | Current native case reads and unpublished drafts operate under named grants. Native executive controls and exact-person playback remain inaccessible to bearer-only applications; native human approvals cannot be minted or executed by an application credential. Exact-state approval, bounded standing snapshots, reservation races and revocation are implemented; paid calls, sends, campaign, port and release, recording and live-flow effects remain held without qualified adapters and effect-time consent, hours and provider readback. Ports cannot be agent-attested. Owner-delegated named sponsors and approvers now use the existing native API doors with immutable exact scope, separate issue, exact approval and standing permissions, current person versions, review lifetime and per-grant budget bounds. Scope revocation cancels only linked pending work and releases its reservations once; replacement scope cannot revive old credentials. Application credentials cannot delegate human authority, and caller outcome authority is unchanged. Owner-only inventory, rotation and administration remain; delegated native forms and broader HND-105 scope remain unbuilt. Exact approvals and standing bounds still have one-day maxima. Qualified effect adapters must recheck at effect time. This MCP consent door shows a token once; full target MCP registry remains HND-030. No automatic outbound effects applies until qualified adapters exist. Owner-selected grant reviews now extend up to 90 days with independently rotating secrets expiring within 24 hours. Rotation preserves exact reviewed scopes and approvals, invalidates old in-flight credentials, and cannot revive an expired or revoked grant. Individual approval and standing-policy revocation atomically cancel only linked pending jobs, release their reservations once and retain historical attribution. Native controls are exercised at both widths. Shared-door prerequisite only: the pinned Base runtime, additive schemas and native Business subject adapter are present, but shared MCP/policy routes and the specialist journey remain unmounted. The runtime does not provide authenticated consent or an execution handle to native tool contexts, so queued effects cannot yet bind and recheck the originating Business consent. |
| `HND-107` | Manager list policies for reps' own lists | target | missing |  | No implementation: the manager's list policy for reps' own CRM lists and its acceptance journey are missing; HND-049's exact-state approvals and bounded snapshots do not deliver it. |
| `HND-050` | Rules follow-up and workflow ownership | target | partial | `tests/handset-automation.mjs` — “Previewed missed-call, disposition and callback-due rules retain one owned next step through replay and restart”; “Exact rule edits, pause and signed STOP cancel pending work before an owner notice can be sent”; “An explicitly published owner notice is accepted once and never completes its promise or replays after an uncertain send”. Console: `tests/handset-console-browser.mjs` — “rules owner workflow at 1440”; “rules owner workflow at 390”. | Native owner preview, exact publication, revision edits and pause are available in ./app/rules with visible owned run history, due times and held-contact reasons. Desktop and handset journeys prove missed-call, disposition and callback-due previews send nothing, publication, restart-safe owned runs, fresh edit review, single-use preview refusal and pause. The durable outbox and existing API proof retain source, case, rule and owner fences, competing-action deduplication, loop prevention, quiet hours, STOP and uncertain-send refusal. Remaining: actual Crank and Zapier receiver and controlled inbox readback; qualified consented SMS and connected customer email; remaining event conditions and action families; provider costs, budgets and live sender authority qualification. HND-011, HND-028, HND-036 and HND-089 inherit current authority, consent and cost checks. See docs/RULES.md. |
| `HND-084` | Google and Microsoft working-day integration | target | missing |  | No implementation: google and microsoft working-day integration and its full acceptance journey are missing. |
| `HND-085` | Clio matter-linked telephony and reviewed time | target | missing |  | No implementation: clio matter-linked telephony and reviewed time and its full acceptance journey are missing. |
| `HND-090` | Named practice property and dealership adapters | target | missing |  | No implementation: named practice property and dealership adapters and its full acceptance journey are missing. |
| `HND-099` | Named order and service-job screen-pop sources | target | missing |  | No implementation: named order and service-job screen-pop sources and its full acceptance journey are missing. |
| `HND-026` | Complete incumbent migration and planned cutover | target | missing |  | No implementation: complete incumbent migration and planned cutover and the complete acceptance journey are missing. |
| `HND-053` | Reviewed resumable imports and source reconciliation | target | missing |  | No implementation: reviewed resumable imports and source reconciliation and the complete acceptance journey are missing. |
| `HND-054` | RingCentral RingEX and RingCX migration | target | missing |  | No implementation: ringcentral ringex and ringcx migration and the complete acceptance journey are missing. |
| `HND-055` | Dialpad Connect Support and Sell migration | target | missing |  | No implementation: dialpad connect support and sell migration and the complete acceptance journey are missing. |
| `HND-056` | Aircall migration | target | missing |  | No implementation: aircall migration and the complete acceptance journey are missing. |
| `HND-058` | Zoom Phone and Zoom Contact Center migration | target | missing |  | No implementation: zoom phone and zoom contact center migration and the complete acceptance journey are missing. |
| `HND-059` | Quo and OpenPhone migration | target | missing |  | No implementation: quo and openphone migration and the complete acceptance journey are missing. |
| `HND-060` | CloudTalk and JustCall migration | target | missing |  | No implementation: cloudtalk and justcall migration and the complete acceptance journey are missing. |
| `HND-061` | Newo Phonely and Beside receptionist migration | target | missing |  | No implementation: newo phonely and beside receptionist migration and the complete acceptance journey are missing. |
| `HND-062` | Talkdesk Five9 and hosted PBX migration | target | missing |  | No implementation: talkdesk five9 and hosted pbx migration and the complete acceptance journey are missing. |
| `HND-083` | Reclaim incumbent-provisioned desk phones | target | missing |  | No implementation: reclaim incumbent-provisioned desk phones and its full acceptance journey are missing. |
| `HND-063` | Owner-run Cloudflare installation through Base | target | missing |  | No implementation: owner-run cloudflare installation through base and the complete acceptance journey are missing. |
| `HND-065` | Complete archive restore and retention policy | target | missing |  | No implementation: complete archive restore and retention policy and the complete acceptance journey are missing. HND-065 inherits HND-043 source-cache retention and custody: portable source history grants no text access, and restored caches require independent current consent and expiry enforcement. |
| `HND-066` | Operator erasure with accountable completion | target | partial | Imported dataset cascade, source-byte withdrawal, committed counts, rollback, pending report suppression, stale apply and replay refusal, restart and anonymous audit: `tests/handset-import.mjs` — Owner dataset erasure commits native and import custody counts and refuses stale resurrection. Owner UI, exact revision refusal, failed deletion, committed receipts and denied access: `tests/handset-console-browser.mjs` — Owner dataset erasure settings and committed refusal states at 1440; at 390. | Native owner erasure now deletes an exact reviewed imported queue dataset, its retained import originals and private plans, dependent local report snapshots and pending report authority. Anonymous per-store receipts and a portability redaction checkpoint commit with deletion; source replay and stale apply are refused, and cancellation cannot resurrect data. Remaining: every other supported entity and linked audio, fax, MMS, transcripts, search and embedding caches, employee data, agent context and pending AI work; installation-wide absence and model-request inspection within five minutes; complete queued-send and stale-write races; older installation archive restore with the later journal; provider deletion pending and independent readback; named HND-046 holds with minimized residue and review owner; complete pending-provider and held UI states. Active report delivery refuses deletion rather than claiming recall; crashed sending jobs still need repair. This limited door never reports complete installation erasure. See docs/ERASURE.md. HND-066 inherits HND-043 source-cache custody: erasure removes cached source text and dependent derived output, and a stale write or archive cannot restore withdrawn content. |
| `HND-070` | US-first usable accessible product | target | missing |  | No implementation: us-first usable accessible product and the complete acceptance journey are missing. |
| `HND-098` | Managed desktop installation and updates | target | missing |  | No implementation: managed desktop installation and updates and its full acceptance journey are missing. |
| `HND-067` | Sibling products remain independent | target | missing |  | No implementation: sibling products remain independent and the complete acceptance journey are missing. |
| `HND-068` | Partners and honest category limits | target | partial | `tests/handset-transports.mjs` — Category requests return responsible external handoffs without native execution or provider mutations; `tests/handset-console-browser.mjs` — partners console at 1440 and 390; `docs/PARTNERS.md`. Acceptance 2: native authenticated category requests identify the responsible product and operator, documented information destinations and explicit consumer-carrier unavailability without native execution; phone navigation is retained. | Acceptance 1: configured partner-backed number, payment and device flows with responsible operators and actual external receipts remain unbuilt or unproved; real external receipts need the partners. Acceptance 3: partner staffing feed and preservation of complete call, QA and dialer journeys remain unproved. Qualified partner, account and device operation remains unproved. All promised SMB contact-center capabilities remain in scope; no carrier, spend, device, ct or Base hold is released. |
| `SURFACE-001` | The registry equals this table and the Base harness passes | target | partial | Released rer 0.2.91 core conformance through the production Worker and real native schema: `agent-surface.json`, `tests/agent-door/fixtures.mjs`, `tests/agent-door/journey.mjs` and `tests/agent-door/invoke.mjs`. The shared door negotiates both supported MCP eras, applies company policy, current native grants, named approvals, native revisions, replay, Pause and consent revocation, including persisted native invocation. | The current scoped registry has selected case reads, unpublished drafts, five honestly held preparations and a native snapshot. The full target table, optional resources/events/prompts/subscriptions and target specialist week remain unimplemented through the shared door. No provider delivery or spend reservation is claimed. |
| `SURFACE-002` | External and money are computed per call | target | missing |  | New Agent surface clause: no point is implemented yet. |
| `SURFACE-003` | Sensitive, live, access and security are computed per call | target | missing |  | New Agent surface clause: no point is implemented yet. |
| `SURFACE-004` | Commitment and gated are computed per call | target | missing |  | New Agent surface clause: no point is implemented yet. |
| `SURFACE-005` | The front-office specialist journey under two company policies | target | missing |  | New Agent surface clause: no point is implemented yet. |
| `HND-071` | Finish the caller outcome | push-further | partial | Booking, caller-keyed deposit and both handoffs in English and Spanish, each read back from the receiving system's own record, with no repeat effect: `tests/handset-agent-outcomes.mjs` — “After hours in English and Spanish, one call books, takes a caller-authorized deposit and records both handoffs, each independently readable”. Lost booking, payment, CRM and support answers stay uncertain until readback and never duplicate: `tests/handset-agent-outcomes.mjs` — “Lost payment, booking, CRM and support responses stay uncertain until readback and never duplicate the effect”. Conflicting and missing knowledge, out-of-policy discount and refund, emergency, named-person-only decisions, no self-approval, unsigned or foreign key presses, revocation and unconnected systems: `tests/handset-agent-outcomes.mjs` — “Conflicting knowledge, out-of-policy refund and emergency become owned exceptions; only the named person decides and no promise precedes confirmation”. The named person's inbox, exact request and evidence, decision, denied-not-named and already-decided states at 1440 and 390: `tests/handset-receptionist-browser.mjs` — “Named person reviews and decides exact caller exceptions at 1440”; `tests/handset-receptionist-browser.mjs` — “Named person reviews and decides exact caller exceptions at 390”. | Implemented over official-schema network-edge fakes only: an owner-set versioned limits policy (services, deposit, discount and refund caps, callback window, one named active owner who receives exceptions), one receptionist work identity per call under a scoped `outcome.work` credential, availability read, booking through Dial's operator booking API, a Stripe deposit that only the carrier-signed key press of the exact USD amount, payee and purpose can authorize, an Orbit `orbit.handoff.upsert` handoff, a HappyToHelp conversation note, refund after the named person's exact approval, and owned exceptions (conflicting or missing knowledge, discount, refund, emergency, human request, failed provider action) with an honest callback time and an emailed exact-request notice. Every effect step is marked sent before the network call, reuses one idempotency key and is confirmed only by readback; the caller is told only server-chosen text from that result. Not proved, so PARTIAL: (1) no live receiving-system proof: Dial, HappyToHelp, Orbit and Stripe test-mode sandbox receipts and independent reads of real records are pending, and Dial publishes no machine-credential booking API (its operator API is session-bound), so the Dial edge assumes a delegated bearer that HND-039 must establish; HappyToHelp's workspace API has no documented ticket-create, so the support handoff appends to the call's existing conversation and ticket creation is open; Orbit handoffs use its delegation protocol, which covers handoffs, not lead or deal fields; (2) no audible after-hours call in English and Spanish: the speech and model receptionist is HND-015, and the carrier prompt is signed TwiML that no real call has fetched; (3) identity verification is agent-reported and the caller's consent record is not read (HND-018, HND-089); knowledge comes from the owner policy's cited facts, not Slate or Chest (HND-043); deposits use a saved Stripe payment-method reference, with card capture and the PCI pause left to HND-044. Semantics: an approved emergency-dispatch or knowledge exception records the person's decision and calls no provider, because Handset never dispatches; an approved discount or refund allows only that exact amount, once. Inherited by HND-072 and HND-073: follow-up and recovery outcomes reuse these steps and exceptions. Browser proof is committed; no icon-only controls exist on the screen. |
| `HND-072` | Deliver and chase promised follow-ups | push-further | partial | `tests/handset-agent-outcomes.mjs` — “Cited promises stay open after delivery and show two independently confirmed and one due after restart”; “Human edits and source corrections fence stale promises; lost handoff responses reconcile without a second write”; “A signed inbound STOP cancels unstarted follow-ups without claiming remote recall”. Console: `tests/handset-console-browser.mjs` — “followups owner workflow at 1440”; “followups owner workflow at 390”. | Native owners create cited obligation drafts and review exact owner, due time, confirmation basis and receiving-state evidence in ./app/followups. Desktop and handset journeys prove three source-linked handoffs, exact disclosure approval, receipt distinct from promise completion, lost-response read-only repair, two confirmed and one due after restart, cancellation and native role refusal. Existing API assertions prove edit and source-correction fences and signed correlated STOP. This remains an internal Orbit handoff, not task creation. Remaining: consented transcript extraction and caller identity; independently received customer SMS and email; actual Orbit, HappyToHelp, vertical and Pegboard tasks; approved routine reminders, replies, company-wide STOP and live recipient and receiving-system proof. Orbit and Pegboard task APIs require native sessions; the delegated Orbit API exposes handoffs; HappyToHelp has no qualified task adapter here. No customer contact is enabled. See docs/FOLLOWUPS.md. |
| `HND-073` | Recover missed calls through resolution | push-further | partial | `tests/handset-recovery.mjs` — Reviewed business hours admit one owned task from final carrier readback without granting contact or resetting human decisions (declined new need, explicit missed-call history and preserved ownership); Recovery closes only on a same-case confirmed booking or explicit decline and overdue work stays owned after restart (resolved new need and prior booking retained); Assigned staff recovery capabilities isolate work and revocation returns ownership to the confirmed fallback (assigned read, takeover, outside-scope denial, administration denial, revocation and fallback). `tests/handset-callbacks.mjs` — A scheduled callback honors the recipient hours, survives restart without a second dial and never replays an uncertain create (waiting callback takeover fence). `tests/handset-console-browser.mjs` — recovery owner workflow at 1440 and recovery owner workflow at 390, using `tests/helpers/handset-workflows-browser.mjs` (linked needs, appended missed calls and assigned staff native work). Protocol handling at a substituted provider edge only. | HND-073 remains PARTIAL: the complete consenting-new-customer, unresolved-caller and opted-out-caller journey; qualified bounded callback execution and actual answer, booking and reply routing; independently confirmed live recipient outcomes; dynamic separation of simultaneous needs and complete need-specific outcome attribution. HND-108 holds recovery grants and fallback and HND-109 staff case work. HND-017 retains callback and intake qualification, including effect-time consent, jurisdiction, approval and USD budget checks; new staff-attested callbacks remain visibly held until that qualified door exists. HND-011 and HND-089 retain messaging and purpose-specific consent foundations. HND-105 retains complete scoped capabilities, identity, revocation and deprovisioning. HND-031 retains carrier qualification. TCPA and carrier boundaries remain qualification gaps and do not reduce scope. |
| `HND-108` | Recovery grants and fallback | push-further | partial | `tests/handset-recovery.mjs` — Assigned staff recovery capabilities isolate work and revocation returns ownership to the confirmed fallback. `tests/handset-console-browser.mjs` — recovery owner workflow at 1440 and recovery owner workflow at 390, using `tests/helpers/handset-workflows-browser.mjs`. | Delivered: assigned staff recovery capabilities isolate work, and revocation returns ownership to the confirmed fallback. Remaining: the interim recovery grant expiry, version-loss, pending-effect and fallback-loss assertions; automatic fallback when the named fallback also loses authority; and the grant and exception screens at 1440 and 390. |
| `HND-109` | Staff recovery case work | push-further | partial | `tests/handset-recovery.mjs` — Assigned staff recovery capabilities isolate work and revocation returns ownership to the confirmed fallback (assigned read, takeover, outside-scope denial, administration denial, revocation and fallback). `tests/handset-callbacks.mjs` — A scheduled callback honors the recipient hours, survives restart without a second dial and never replays an uncertain create (waiting callback takeover fence). `tests/handset-console-browser.mjs` — recovery owner workflow at 1440 and recovery owner workflow at 390, using `tests/helpers/handset-workflows-browser.mjs`. | Delivered: assigned staff read and take over their own recovery, outside-scope and administration requests are refused, revocation returns ownership to the confirmed fallback, and a waiting callback is fenced by takeover through restart. Remaining: a separately requested and qualified scheduled callback executed through HND-017 with its independently confirmed outcome, and qualified customer contact from recovery work. |
| `HND-074` | Build and test the phone system from intent | push-further | missing |  | No implementation: build and test the phone system from intent and the complete acceptance journey are missing. |
| `HND-075` | Maintain number compliance and reputation | push-further | partial | `tests/handset-agent-outcomes.mjs` — “Number correction cases preserve named follow-up and withhold port, emergency and rotation effects without qualified authority” (five official-schema and cited observations, exact receipt readback and mismatch or unavailable preservation, current-owner review, stale and unauthorized refusal, revoked-source replay and unresolved due history). `tests/handset-console-browser.mjs` — “compliance console at 1440”; “compliance console at 390”, using `tests/helpers/handset-compliance-browser.mjs` (typed preparation for all five kinds, source provenance, corrections, owner and due time, retained review and follow-up, stale and validation retention, denied access, unavailable and held receipts, no raw PIN or provider mutation). | Native owner prepares exact-number port-PIN, employee-move, failed brand and toll-free and reputation cases with current source, cited reports, named owner and due time and actionable corrections. Strict report fields refuse PINs; preparation review confers no legal or effect authority. Exact confirmed readback supports official-schema Twilio port-phone and toll-free resources, checks selected number and account and discards raw PINs and business data. Provider states never imply voice and SMS readiness, clean compliance or reputation; unresolved cases stay due through restart. No number move, active-address change, replacement purchase, rotation or third-party Free Caller Registry filing is enabled. Official port request and phone resource IDs, toll-free verification IDs, account and selected number must match readback. Brand readback retains account-level registration state without claiming number eligibility. Explicit named active-owner follow-up now preserves prior due times, next action, review history and unresolved state through restart; stale reassignment is refused. Remaining: personally attested permitted filings, real signed LOA and carrier correction submission and readback, employee and E911 confirmation, independent per-network reputation proof, qualified FOC and approval follow-through. HND-002/004/005/012/031 retain owner, legal and provider foundations. The native console at both widths supplies preparation, exact source provenance, retained review and continued follow-up under RL-110. Provider readback qualification and named approvals remain. See docs/NUMBER-COMPLIANCE.md. |
| `HND-076` | Coach on every eligible call with evidence | push-further | missing |  | No implementation: coach on every eligible call with evidence and the complete acceptance journey are missing. |
| `HND-110` | Measured coaching outcome | push-further | missing |  | No implementation: the measured coaching outcome and its acceptance journey are missing. |
| `HND-077` | Keep continuity risks and customer work visible | push-further | partial | `tests/handset-recovery.mjs` — “Continuity assessment separates media from API health, cites connector and USD risks, and never applies an unqualified fix”. Console: `tests/handset-console-browser.mjs` — “operations owner workflow at 1440”; “operations owner workflow at 390”. | Native owners assess verified call sources and review cited media observations, connector state, USD cap risks, pending callbacks and uncertain work in ./app/operations. Desktop and handset journeys prove media faults remain distinct from healthy API responses, expired CRM access is visible, proposal tests and customer outcomes remain honestly unconfirmed, exact review decisions apply no fix, and bounded redacted export remains distinct from Porthole receipt. Existing API assertions prove near-cap reserved USD correlation and foreign provider identity refusal. Remaining: qualified numerical per-leg MOS, loss and jitter and endpoint and carrier observations; tested continuity proposals; actual approved fixes and bidirectional calls plus pending callback and CRM readback; real Porthole, Oncall and Lamp qualification. HND-029, HND-031, HND-057 and HND-067 retain qualified continuity, provider and sibling foundations. See docs/OPERATIONS.md. |
