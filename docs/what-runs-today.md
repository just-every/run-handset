Handset is being built into a complete business phone system and cloud contact center for US businesses of 5 to 200
people. Its foundation runs today, and parts of the phone system run in a first form. This page says which is which,
so you know what you can use now.

If you have a queue report open, [check the average wait for an answer](#average-speed-of-answer-in-queue-reports).

## What you can use today

- **Your own installation.** One line starts Handset on your computer, with its own database. See
  [Getting started](/docs/getting-started).
- **Owner sign-in.** Native email sign-in with single-use links, sessions that end after seven days, and sign-out
  that ends the session everywhere. See [Sign in and sign out](/docs/sign-in).
- **First-run setup and the Lobby.** The owner confirms the installation before using it; the front page shows only
  whether setup is finished.
- **Back up and restore.** The whole installation saves to one archive and restores into an empty one. See
  [Back up and restore](/docs/backup).

## Average speed of answer in Queue reports

In **Settings → Queue reports**, choose a configured queue. **Average speed of answer** (ASA) measures the
wait from joining this queue until answer. Add up the seconds waited by answered entries and divide by the
number of answered entries. Include answers past the target. Leave out abandoned entries and callbacks.

To check a correction, compare the same queue and period. **16 (64 / 4)** means 64 seconds of waiting
across 4 answered entries. If the corrected worksheet shows 50 seconds across 3 answered entries, the
report reads **16.6667 (50 / 3)**. The total wait fell, but the average rose.

An immediate answer adds one entry and 0 seconds. If it was the only answer, **0 ÷ 1 = 0 seconds**.
If that entry was abandoned instead, there are no answers and the average is **unavailable**.

## What is being built

The phone system is being built clause by clause. Parts of it run in the code already, in a first form: queues that
keep callers in fair order and route them to agents, nuisance-call screening, safeguards for outbound calling,
front-desk delegation, call records with an audit trail, queue metrics, and bulk setup of users and devices. None of
it has been proved on real calls yet: the parts that control calls are tested against the carrier's official message
formats. Numbers and porting, calling over the phone network, caller ID, the call-flow builder, desk phone
provisioning and calling apps, voicemail, texting, consent and retention for call recording, callbacks to missed
callers and the AI receptionist are clauses still marked missing.

The [contract page](/contract) lists every clause, groups them by area and shows how many are done, partial and
missing. It is judged from the code and tests, not from plans, and changes as the code does.

## Where the homepage fits

The homepage at run-handset.com shows the product Handset is being built into, on one Monday at nine US businesses.
The businesses, people and numbers on it are an example, and the contract page is the record of what runs today.
