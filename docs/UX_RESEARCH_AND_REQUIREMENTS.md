# Heart and Paw Custom Ticketing System — Requirements & UX Research

**Domain:** Veterinary Healthcare / IT Service Desk

## Executive Summary
A purpose-built ticketing and service desk platform tailored for Heart and Paw to replace Freshservice. The system provides core ticket intake, queue triage, multi-channel communication, SLA tracking, and administrative governance while enforcing strict data confidentiality for restricted groups such as Human Resources and Payroll.

## Functional Requirements
- **FR-01 (Must Have) — Multi-Channel Ticket Intake and Sequential Identification**: Capture tickets via configured email inboxes (preserving headers, sender, body, and attachments) and manual agent creation. Assign every record a unique sequential identifier with configurable prefixes and enforce anti-collision locks.
- **FR-02 (Must Have) — Three-Column Ticket Workspace & Conversation Management**: Provide a comprehensive ticket detail workspace featuring customer context, editable ticket properties, chronological conversation history (public replies, forwards, and private internal notes), and related ticket linking.
- **FR-03 (Must Have) — Custom Queue Views, Inline Triage, and Advanced Filtering**: Deliver customizable ticket list views, saved queue presets, global keyword search, column customizations, inline status/assignment updates, and CSV export capabilities.
- **FR-04 (Must Have) — Restricted Group Isolation & Privacy Governance**: Enforce strict visibility boundaries for confidential groups (e.g. Human Resources, Payroll, Executive). Tickets belonging to restricted groups must be entirely concealed from unauthorized agents in queue views, global search, reports, exports, and notifications.
- **FR-05 (Must Have) — SLA Tracking, Business Calendars, and Escalations**: Calculate first-response and resolution deadlines dynamically using group-specific business hours, holidays, and ticket priorities. Display real-time countdown badges and dispatch breach warnings.
- **FR-06 (Must Have) — Administration: Agents, Groups, Routing & Operational Reporting**: Provide administrative consoles to manage full-time and occasional agents, role-based access control, group routing rules (including round-robin distribution), department/location structures, and operational metric dashboards.

## UX Heuristics & Guidelines Applied
- **Visibility of System Status** (*Nielsen Heuristic #1*): Display dual status pill badges separating orthogonal state (e.g., 'Open' in solid teal vs. 'Requester Responded' in bold cyan). SLA timers render dynamic color-coded countdown badges (Slate > Amber > Pulsing Red Breached) computed strictly against business calendar hours with explicit Eastern Time tooltips.
- **Error Prevention & Guardrails** (*Nielsen Heuristic #5*): Pre-validate resolution summaries and resolution categorization codes before enabling 'Confirm Resolution'. Implement a lock icon and amber tinting on the message composer to prevent sending private notes as public replies. Disable submission triggers and display real-time file size counters if attachments exceed 25MB.
- **Recognition Over Recall & Privacy Cloaking** (*Nielsen Heuristic #6*): The three-column ticket detail displays clinic location, direct phone, and recent history cards in the left rail. For non-authorized agents querying restricted groups (HR/Payroll), search inputs silently return 0 results and direct URL navigation triggers a stylized 'Access Restricted: 403' landmark view with clear resolution steps instead of broken UI artifacts.
- **Fitts's Law & Inline Accelerator Efficiency** (*Laws of UX (Fitts's Law / Hick's Law)*): Queue table cells for Priority, Assignee, and Status act as direct click-to-edit targets with popover selectors, allowing agents to claim or reassign tickets (e.g., TKT-1077 to Marcus Vance) in 2 clicks without leaving the view.
- **Doherty Threshold & Immediate Feedback** (*Laws of UX (Doherty Threshold)*): Bulk group reassignment updates all 15 selected rows optimistically with animated check states and triggers an automated CSV download within 350ms, complemented by an actionable undo toast.
