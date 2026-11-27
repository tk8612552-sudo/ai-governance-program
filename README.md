# AI Governance Program

A responsive AI governance dashboard inspired by the reference image, with a dark navy interface and sections for monitoring AI systems, risk, bias, privacy, and compliance.

## Run locally

Open `index.html` in a modern browser. No build step, package installation, or server is required.

To share the project, send `AI-Governance-Project.zip`. The recipient can extract the ZIP and open `index.html`.

## What’s included

- Dashboard with AI system and compliance metrics, a stacked risk chart, risk-by-type visualization, recent activity, compliance status, and security/privacy metrics.
- Model inventory with search, risk/status filters, CSV export, and a model registration form.
- Risk assessment form for selecting a model, assessment type, risk tier, reviewer, due date, and notes; submitted assessments appear in the register and audit log.
- Policy creation form; new policies appear in the policy cards and audit log.
- Notifications panel with recent workspace updates and a mark-all-as-read action.
- Administrator account button opens a profile dialog showing the demo user's role and workspace.
- Policy cards with ownership and completion progress.
- Chronological audit log.
- Responsive layouts for desktop and mobile.

## Prototype notes

The dashboard uses illustrative sample metrics and in-memory demo data. New models, assessments, and policies are only kept for the current browser session; there is no backend, authentication, user administration, or persistent storage. The administrator profile is informational only. Metrics and sample records are for demonstration, not legal or regulatory advice. Add appropriate storage, access controls, audit retention, and review processes before using this as an operational governance system.
