# CaseReview — Dispute Case-File Components

The review pattern behind vendor fine disputes, rebuilt as an open component.

At Lowe's I designed **Vendor Compliance — Fines & Rebuttals**, where a vendor disputes a fine and a reviewer decides. The interface problem is trust: the vendor must believe the decision was made on the evidence, and the reviewer must be able to prove it later. CaseReview extracts the layout that carries that trust. The original tool is internal; this demo runs on **sample data**.

**Live demo:** https://alex2830.github.io/casereview-components/examples/

## The pattern

| Element | Why it is ordered this way |
|---|---|
| **Evidence first** | PO lines and documents sit at the top of the record. A decision panel placed before the evidence invites deciding on instinct. |
| **The thread is the argument** | Vendor rebuttal and reviewer replies in one chronological thread — no side channels, no email archaeology. |
| **Decision last, and sticky** | The panel stays visible while the reviewer reads, but its submit writes a permanent entry into the thread: outcome, amount, rationale, name, time. |
| **Rationale is required** | The form will not submit without plain-words reasoning. "Denied" is not a reason. |
| **One record for both sides** | The vendor sees the same record the reviewer does — the design's answer to "nobody told me why." |

Vanilla JS in `components/casereview.js` (+ `casereview.css`); a React implementation of the same contract in `react/casereview-react.jsx`.

## Use it

```html
<link rel="stylesheet" href="components/casereview.css">
<div class="case" id="c">…evidence, thread, and a <form data-decision>…</div>
<script src="components/casereview.js"></script>
<script>CaseReview.CaseReview(document.getElementById('c'));</script>
```

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.
