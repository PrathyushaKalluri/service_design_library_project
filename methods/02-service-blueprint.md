# Service blueprint method — use the lecture format

## Reference photograph (SRC-04)
The classroom slide is titled Telemedicine & Diagnostics Service Blueprint (Monsoon 2026, PD1.402 Service Design). Columns in the example: discovery and booking, virtual consultation, home sample collection, lab processing/testing, report delivery/follow-up. Its structure is what matters; none of its healthcare activities belong in our campus blueprint.

Visible row order: Physical Evidence → Customer Actions → Line of Interaction → Frontstage Actions (Visible) → Line of Visibility → Backstage Actions (Invisible) → Line of Internal Interaction → Support Processes. These are the required baseline layers for this starter; check lecture PDF for exact additions/terminology. Include digital evidence in Physical Evidence as applicable. The separation lines are actual boundaries, not decorative rows: interaction separates customer and visible provider, visibility separates visible from invisible provider, internal interaction separates backstage work from enabling support. A stage may have no direct frontstage interaction; say so explicitly instead of inventing one.

## Build sequence
1. Confirm service boundary, actor and scenario; use same stages as validated journey. Build shared macro blueprint and branch-specific sheets rather than mixing mutually exclusive paths as one timeline. For branch routes use shared IDs and entry/exit connectors.
2. Write customer actions as observable verbs. Add physical/digital artifacts experienced (catalogue page, signage, desk, confirmation, room policy, email, book, error message); do not confuse physical evidence row with research evidence references.
3. Map frontstage staff/technology responses visible to users; backstage actions that enable responses; support processes and systems/rules that sustain them. Differentiate who does what, system of record, trigger and outcome.
4. Draw labelled arrows along lanes for sequence and across lines for handoffs. Include asynchronous operations, wait, queues, timing (measured or unknown), decision, dependencies, owner and failure/exception paths. Check that each promise has an enabling operation and every operational step serves a user or legitimate control.
5. Annotate FR IDs at actual failure locations, research evidence IDs, owner, wait/failure recovery, unknowns and conditions. Verify with relevant staff; show unverified nodes with dashed or grey styling. Preserve as-is even if poor.
6. To-be blueprint: keep baseline IDs where unchanged, add proposed node IDs and delta. For every revised step specify state, ownership, fallback, access, exception, monitoring and remaining risk. No unsupported claim of zero failure.

## Blueprint grid template — stage titles illustrative only
| Layer | Need/discover | Check eligibility/availability | Request/access | Use | Release/return/recovery |
|---|---|---|---|---|---|
| Physical evidence | TBD | TBD | TBD | TBD | TBD |
| Customer actions | TBD | TBD | TBD | TBD | TBD |
| **LINE OF INTERACTION** | — | — | — | — | — |
| Frontstage actions (visible) | TBD | TBD | TBD | TBD | TBD |
| **LINE OF VISIBILITY** | — | — | — | — | — |
| Backstage actions (invisible) | TBD | TBD | TBD | TBD | TBD |
| **LINE OF INTERNAL INTERACTION** | — | — | — | — | — |
| Support processes | TBD | TBD | TBD | TBD | TBD |

## Node and handoff registers
| Node ID | Version | Stage / lane | Actor/owner | Trigger/input | Action | Output/state | System/policy | Timing | Evidence ID/status | Failure/recovery |
|---|---|---|---|---|---|---|---|---|---|---|

| Arrow ID | From node | To node | Data/resource/responsibility passed | Condition | Expected time | What if failed | Owner | Evidence/status |
|---|---|---|---|---|---|---|---|---|

## Blueprint QA
Trace one real scenario left-to-right and across all layers; then alternate and exception scenarios. Check start/end, handoff responsibility, data continuity, policy/eligibility, service switching, state change, feedback loops, fallback, front/back alignment and no unsupported backstage claims. Show gaps rather than concealing them. A poster excerpt must link to full blueprint; use wide landscape pages or SVG with readable text. Include accessible color plus labels/line styles. Validate diagrams locally and check exported text at actual print size. Full blueprint is an explicit final deliverable, not an optional poster decoration.
