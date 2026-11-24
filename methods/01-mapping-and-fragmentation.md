# Process-first mapping and fragmentation

## Ecosystem and stakeholder map
Map the service boundary from a student's learning need to resource/space use and closure, including alternatives and external providers. Draw nodes for confirmed roles, systems and facilities, arrows for resource, information, responsibility and access flows; label unknown connections dashed. Use a stakeholder onion (core users/delivery/enablers/governance) and a network map showing actual dependencies. Include user/provider interests and potential conflicts. Record role rather than individual name. Do not assume every area is managed by library staff.

## Service inventory and PPPT matrix
For each branch: intended value, entry channels, eligibility, service owner, end condition, hours, capacity, policy, current status, alternatives, failure and source. For each process step document people (actor, responsibility, user needs), process (trigger, action, sequence, decision, handoff, timing, exceptions), product (desk/chair/book/room/portal/forms or artifacts), technology (catalogue, systems, identity, notifications, network, databases), and policy/environment (rules, space/noise/lighting/ventilation, accessibility). Show which dimension constrains another. Use RACI only for actual or proposed roles with status labelled; do not assign approvals by guess.

## Journey map
Columns are stages; rows: goal/need, action and decision, touchpoint/channel, evidence seen, time/effort, emotion (only if reported/observed with caution), obstacle, workaround, provider dependency, evidence ID. Create a shared macro journey and branch mini-journeys for books, archives/ILL, digital access, individual study, group room and overflow. Compare normal vs peak and novice vs frequent where evidence warrants. Follow failures to resolution or abandonment; show switching between places/channels.

```mermaid
flowchart LR
 A[Learning need] --> B[Discover options]
 B --> C{Eligible and suitable?}
 C -->|Yes| D[Request or access]
 C -->|No or unknown| E[Seek alternative or support]
 E --> B
 D --> F[Use resource or space]
 F --> G[Release return or complete]
 F -->|Disruption| E
```
This is an illustrative analytical scaffold, not the validated campus journey.

## Fragmentation types
- Frontstage-to-frontstage: conflicting signage, inconsistent channels, repeat requests or different room rules without explanation.
- Backstage-to-backstage: disconnected scheduling, stale inventories, unclear owner, delayed approval, mismatched access states, no shared incident record.
- Frontstage-to-backstage: promised availability not synchronized to actual state; user must carry information between teams; visible complaint lacks operational response.
- Cross-service/time/physical-digital: closing a space without a communicated alternative, no recovery route for inaccessible article, inconsistent room handoff or resource pickup.

For each FR: stage/node IDs; observed incident and evidence; expected vs actual; fragmentation boundary; missing state/info/resource/ownership; user/provider impact; current workaround; recurrence or unknown; root cause(s) and alternatives; severity and confidence; test to verify; upstream/downstream dependencies. Distinguish symptom (student cannot sit) from mechanism (perhaps claimed-seat status is not visible and no fair release process exists); these are hypotheses until corroborated.

## Systems thinking and causal loops
Construct causal maps only for plausible mechanisms, mark every unverified edge. A reinforcing loop candidate: perceived scarcity (+) → incentive to claim a seat (+) → empty seats with claims (+) → perceived scarcity. A balancing response candidate: visible overflow demand (+) → approved extra capacity (+) → unmet demand (-), possibly delayed by scheduling/communication. Test with evidence and counterexamples; do not confuse correlation with causal proof. Label +/- polarity, delays, R/B loop and boundaries. Show conflict as competing needs (legitimate breaks vs fair access; quiet vs discussion; capacity vs staff workload).

## HMW pattern
Given [evidence-backed mechanism], how might we help [actor] achieve [service outcome] in [context], while protecting [provider/user constraint]? Avoid embedding seat booking, QR or AI in question. One HMW per distinct mechanism plus overarching HMW; map each to FR and evidence. If evidence missing, label provisional.
