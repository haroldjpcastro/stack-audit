# StackAudit — SaaS Stack & Kill-or-Replace Audit Calculator

Zero-login, 100% client-side SaaS stack auditor that surfaces zombie seats, category overlaps, and rental software you can replace with owned, \$0-infrastructure Google Apps Script & Google Workspace systems.

## Features
- **Zero-Trust Local CSV Parser (PapaParse):** Parses bank/credit card CSV exports in browser memory with local PII scrubbing (card numbers, account tokens, emails, street addresses) and 60+ vendor regex normalizers.
- **Quick Stack Builder (42 Pre-Mapped Tools):** Real-time seat & monthly cost overrides across Project Management, Automation, CRM & Intake, Scheduling, Communication, and Analytics & Ops.
- **Integrated Presets:**
  - *Preset A:* 2-Person Agency (~\$1,050/mo)
  - *Preset B:* 12-Person Ops Team (~\$4,100/mo)
- **Deterministic Verdict & \$0 Owned Blueprints:** Classifies tools into **Retain**, **Kill**, or **Replace (\$0 Owned)** with concrete Google Apps Script / Workspace / GitHub Pages migration blueprints.
- **30-Day Execution Roadmap & PDF Export:** Phased Week 1–4 plan with instant in-browser PDF generation (`jsPDF` + `AutoTable`) and Markdown copy.

## Links & Documentation
- **Live App:** https://haroldjpcastro.github.io/stack-audit/
- **Canonical Guide & Agency Example:** https://haroldjpcastro.github.io/tools/stack-audit/
- **Portfolio:** https://haroldjpcastro.github.io/

## Limitations & Modeling Assumptions
- A bank or credit card CSV shows recurring charges and potential category overlap, **not** whether an individual seat is actively used—always confirm against admin/usage logs before canceling tools.
- Modeled savings for Keep / Cut / Replace plans exclude internal migration labor, ongoing maintenance, and optional Google Workspace licensing costs; treat results as planning estimates rather than guaranteed `` total cost of ownership.