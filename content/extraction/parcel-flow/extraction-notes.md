# ParcelFlow integration evidence

Integrated 2026-10-24. Source repository was read only; no ParcelFlow files were
modified. Public repository: https://github.com/jevoncloanda/parcel-flow.

## Sources and claims

Source baseline recorded by the export: `55f7032368dc1ec1f09b1470cc0789bd6462dcda`.
Paths below are relative to `C:/Jevon/Code/parcel-flow`.

- `portfolio-export/SCREENSHOT_MANIFEST.md`, `EXTRACTION_NOTES.md`, and
  `evidence/asset-index.json`: screenshot provenance, dates, dimensions, synthetic
  data, exact hashes, recommended sequence, and interpretation limits.
- `docs/PROJECT_BRIEF.md`: product workflow, engineering purpose, non-goals.
- `docs/ARCHITECTURE.md`, `docs/EVENTS.md`: ownership, isolated service databases,
  authoritative Shipment state, ordered Tracking projection, simulated selective
  Notification effects, Redpanda compatibility, transactional outbox, publication
  uncertainty, atomic consumer idempotency, concurrency and offset ordering.
- `docs/OPERATIONS.md`: four attempts, durable rejection/DLQ acknowledgement,
  operator prerequisite repair and single-rejection replay, retention boundaries,
  tracing, simulator, Helm/probes/storage and local deployment limitations.
- `docs/VERIFICATION.md`, `.tools/final-technical-report.md`, and
  `.tools/phases4-7-report.md`: completed engineering scope and verified results.
  These are source evidence, not checks rerun during portfolio integration.
- `portfolio-export/evidence/PERFORMANCE.md` and original copied
  `phase7-normal-verification.json`, `phase7-normal-k6-summary.json`,
  `phase7-recovery-verification.json`, `phase7-recovery-k6-summary.json`, and
  `phase7-environment.json`: original mixed workload and hardware caveats.
- `portfolio-export/evidence/kubernetes-proof.json` and
  `kubernetes-partition-assignment.json`: separate eight-shipment replacement and
  two-consumer participation evidence. The export reports 10.577 seconds; the
  older 40-shipment technical regression reports 10.713 seconds. The published
  case study uses the requested export experiment and does not mix the two.

The Phase 7 reference is 1,000 shipments / 10 VUs / 10,000 HTTP operations,
1,426.26 requests/s, P95 12.452 ms, zero unexpected failures, and 1,000 separately
counted pending Tracking 404s. The stopped-Tracking experiment accumulated 8,000
events, counted 1,000 expected 502s, and recovered in 31.898 seconds with matched
8,000 event / 3,000 notification ID sets. Grafana shows a later paced
100-shipment / two-VU / 1,000-operation run. Kubernetes replacement used eight
shipments and matched 64 event / 24 notification IDs. Scaling participation is
functionally verified; there is no measured throughput improvement.

## Asset selection

All 14 curated PNGs were visually inspected together; the seven selected assets
were also inspected individually at native resolution. Files below retain the
original PNG bytes. Combined size is 555,217 bytes (about 542 KiB). `next/image` supplies the
existing responsive optimization pipeline. Full-size links expose exact source
evidence without a new client-side lightbox dependency.

| Export source | Portfolio filename | Placement / capture |
| --- | --- | --- |
| `screenshots/product/01-shipment-overview.png` | `shipment-overview.png` | Hero/card; 1440x876, overview of synthetic shipments |
| `screenshots/product/02-in-transit-detail.png` | `shipment-detail.png` | Workflow; 1440x1356, actual synthetic shipment detail |
| `screenshots/product/06-eight-stage-timeline.png` | `tracking-timeline.png` | Complete persisted history; 910x633, actual timeline element |
| `architecture/parcelflow-architecture.png` | `architecture.png` | Service boundaries; 1600x1050, source-grounded diagram |
| `screenshots/observability/04-jaeger-distributed-trace.png` | `distributed-trace.png` | Trace; 1440x1036, real four-service / 28-span capture |
| `screenshots/observability/02-grafana-paced-load.png` | `grafana-paced-load.png` | Metrics; 1440x1000, separate paced capture workload |
| `screenshots/kubernetes/02-tracking-recovery-scaling.png` | `kubernetes-recovery-scaling.png` | Orchestration; 1600x900, labeled rendering of real saved CLI output |

The manifest records product browser viewports of 1440x900, with natural
full-page heights or a focused element crop. Captions and alt text are in the
published MDX. No screenshot is synthesized or edited by this integration.

Intentionally omitted:

- `03-delivered-lifecycle.png`: redundant full-page detail; the focused timeline
  keeps all eight stages readable without repeating the entire product shell.
- `04-create-shipment.png`: creation is explained in prose; the detail image
  communicates the more important authoritative-state/projection distinction.
- `05-lifecycle-action.png`: next allowed action is already shown in detail.
- `01-grafana-system-overview.png`: very tall, with retained historical evidence
  requiring more explanation; the paced capture is a clearer metrics overview.
- `03-jaeger-search.png`: search adds little beyond the complete trace.
- `05-jaeger-retry-trace.png`: useful deeper evidence, but duplicates the trace
  layout; the bounded retry/rejection behavior is explained in prose.
- `01-ready-release.png`: recovery/scaling transcript provides stronger evidence
  than an additional static readiness transcript.
- SVG/Mermaid alternatives: original PNG architecture is already compact and
  uses the portfolio's existing optimized image path.

## Content and privacy review

No invented role, personal contribution, duration, users, commercial impact, or
production deployment claim. The 2026 year is supported by dated reports and
the capture manifest. Role and period remain omitted rather than inferred.
Synthetic contacts appear only in omitted form imagery. Selected images contain
synthetic shipment identifiers, local trace IDs, and temporary pod names, not
customer data or credentials. Raw exports, runtime logs, and transcripts are not
copied into public assets. Architecture wording explicitly identifies Redpanda
as Kafka-compatible; the source diagram's `Redpanda / Kafka` label is qualified
by its caption.

The current checkout contains TAYO, PadelPrice and three professional studies;
no KarbonKU MDX or asset set is present to compare. Existing MDX/components and
the established navy/orange identity were reused. ParcelFlow is order 0 in 2026
and featuredOrder 4, preserving all existing projects' relative order.

## Remaining editorial review

No blocking content gaps. Optional owner review: confirm whether to add a
verified personal role or project period, and review the published narrative.
There is no public live URL because the evidence establishes local operation.
See `integration-verification.md` for the executed portfolio checks.
