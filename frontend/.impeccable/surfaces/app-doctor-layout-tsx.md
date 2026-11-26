---
version: 1
slug: "app-doctor-layout-tsx"
primary_target: "app/doctor/layout.tsx"
related_targets: ["app/admin/layout.tsx"]
---

# Signed-in app (doctor and admin)

Mode: Operate. Task: run consultations all day: start a consultation, record, review and send, find a patient or note; admin manages accounts and reads the audit log. Constraints: keep API contracts, hooks, handlers, validation and routing unchanged; keep information density; statuses keep text labels.

## Direction contract

THESIS: A calm clinical workspace where the navy identity lives in the shell and the type, never in the working area.
OWN-WORLD: Navy #10243A side rail with porcelain text; porcelain #F7F8F6 ground; white panels with 1px rules; teal #176D70 for selection, links and focus; Inter throughout with tabular numerals for dates, times and durations; status chips with a dot and a text label in distinct hues (ready, processing, recording, failed, suspended).
STORY: The doctor sees what needs attention, starts a new consultation in one click, and reads statuses at a glance on any screen size.
FIRST VIEWPORT: Navy rail on the left with the mark, area name and five destinations; top bar with the current page title, theme and account menu; content on porcelain with the page's own working area.
FORM: Code-led product shell. Signature move: the navy rail with a teal active marker and the persistent "New consultation" action. seed: none (pinned): "make the signed-in web app clear, comfortable, and efficient for daily use. Carry one recognizable navy-led visual identity across both."
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
