# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: doctors in outpatient clinics in Pakistan who see patients all day and write notes by hand or not at all. They use MediAssist AI in the browser, on a desktop at the consulting desk or on a phone, between and during consultations.

Secondary: the platform admin, who manages doctor and patient accounts and reads the audit log but cannot open medical documents.

Patients are a planned audience (Phase 4). Their area is a placeholder today.

## Product Purpose

MediAssist AI records the consultation, turns it into a structured SOAP note and a draft prescription, and lets the doctor review, edit and send it. Success means the doctor spends the visit facing the patient and leaves with a complete, reviewed record.

## Positioning

Consultations in Pakistan mix English, Urdu and Punjabi in one conversation. MediAssist AI transcribes that mix, matches the medicines a doctor names against a local medicines list (Dawaai and DVAGO, about 28,400 products), and never finalises anything without the doctor's approval.

## Operating Context

The doctor's working journey, as built:

1. Sign up as a doctor (name, email, phone, PMDC registration number, CNIC, password), verify the email, log in.
2. Start a new consultation: enter or look up the patient by phone number (name, age, gender, phone, optional email).
3. Record the visit in the browser, up to 30 minutes, in 10-second parts that are uploaded as they are recorded.
4. Wait on the processing screen while the transcript and SOAP note are prepared (live updates over SSE).
5. Review and edit the SOAP note (auto-saved every 30 seconds) and the prescription; AI suggestions are labelled and need the doctor's acceptance; medicines with no close match are marked for review.
6. Send the prescription PDF by email (delivery status shown), download the PDF, set a follow-up date (reminder emails).
7. Later: open a patient's history, search notes by patient name or phone, edit the profile.

Admin: dashboard, user list with search and suspend/activate, user detail, audit log with date filters.

## Capabilities and Constraints

Built: doctor sign-up, login, email verification, password reset, consultations, recording, transcription, SOAP notes, prescriptions, email delivery, PDF download, follow-up reminders, patient history, search, admin users and audit log.

Planned, not built (label as "coming soon" wherever shown): WhatsApp delivery of prescriptions (the button exists but is disabled); the patient area (report and prescription explanations, symptom checker, saved chat history).

Technical: Next.js 16 app router, Tailwind 4, shadcn/ui on Radix, React Query, react-hook-form with zod, Firebase Auth then backend tokens through the API gateway. Public routes: `/`, `/login`, `/signup/doctor`, `/verify-email`, `/forgot-password`, `/auth/action`. Signed-in routes: `/doctor/**`, `/admin/**`, `/patient`.

## Brand Commitments

Name: MediAssist AI. Voice: plain, specific, doctor-to-doctor; short sentences; no slogans. Binding visual direction from the user (Nov 2026): one navy-led identity across the public site and the app.

## Evidence on Hand

- Design report D3 (FYP, University of the Punjab) with requirements, architecture and security design.
- Security facts from the design: AES-256 for CNIC numbers, audio and documents; HTTPS with TLS 1.2+; 15-minute access tokens, 7-day hashed rotating refresh tokens; suspension blocked at the gateway; private storage with short-lived links; append-only audit log kept for a year.
- No customers, testimonials, usage statistics or measured benchmarks exist. Do not invent them. Timing figures in the design report are targets, not measurements.

## Product Principles

- The doctor approves everything that becomes part of a record.
- Show what the product does with real interface details and fictional patients, never claims without a source.
- Keep clinical screens calm and dense enough for daily use; expression belongs to the public site.
- Unbuilt features are named as planned, never implied as available.

## Accessibility & Inclusion

WCAG 2.1 AA contrast and keyboard access; visible focus; reduced-motion support; touch targets usable on phones in a clinic. Statuses carry text labels, not colour alone.
