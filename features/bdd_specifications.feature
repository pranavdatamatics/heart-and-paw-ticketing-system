

@ui @core @intake
Feature: Multi-Channel Intake and Manual Ticket Creation
  As a service desk agent or clinic employee
  I want to create new support tickets via email or the manual intake modal
  So that issues are captured with sequential identifiers and routed to the appropriate department

  Background:
    Given the user is authenticated as "sarah.agent@heartandpaw.com"
    And the user is on the "screen-ticket-queues" page

  @ui @happy-path
  Scenario: Successfully create a new ticket via the manual creation modal
    Given the user clicks the "Create New Ticket" action button
    And the "screen-ticket-create" modal is visible on screen
    When the user searches and selects requester "Dr. Emily Stone (Clinic 104 - Center City)"
    And the user selects "Operations Support" from the "Department / Clinic Center Dropdown"
    And the user selects "IT Support" from the "Assignment Group Selector"
    And the user selects category "Hardware" and subcategory "Workstation Terminal"
    And the user sets priority to "High"
    And the user enters subject "Exam Room 3 terminal fails to boot"
    And the user enters description "The primary monitor and workstation remain unresponsive after morning startup sequence."
    And the user uploads attachment "system_error_log.txt"
    And the user clicks "Submit & Open Ticket"
    Then the creation modal dismisses
    And the user is redirected to "screen-ticket-detail"
    And the Ticket Header displays sequential identifier "TKT-1082"
    And the Ticket Header displays status "Open" and workflow state "New"
    And the Ticket Header timestamp reflects current Eastern Time (ET)
    And the requester profile card displays "Dr. Emily Stone" with clinic location "Clinic 104 - Center City"

  @ui @validation
  Scenario: Validate mandatory fields on ticket creation modal
    Given the user clicks the "Create New Ticket" action button
    And the "screen-ticket-create" modal is visible on screen
    When the user leaves the requester, subject, and department fields blank
    And the user clicks "Submit & Open Ticket"
    Then the modal remains open
    And an inline validation error "Requester is required" appears under the Requester Typeahead Picker
    And an inline validation error "Subject is required" appears under the Subject Field
    And an inline validation error "Department / Clinic Center is required" appears under the Department Dropdown
    And no ticket record is created in the database

  @ui @validation @accessibility
  Scenario: Reject oversized file attachment during ticket submission
    Given the user opens the "screen-ticket-create" modal
    When the user attaches file "corrupted_dump_archive.zip" of size "55MB" exceeding the 25MB limit
    Then the File Attachment Zone displays an error badge "File exceeds maximum allowed size of 25MB"
    And the "Submit & Open Ticket" button is disabled
    And the accessibility screen reader announces "Attachment upload failed: file size exceeds 25 megabytes"

#------------------------------------------------------------------------

@ui @workspace @communication
Feature: Three-Column Workspace and Conversation Management
  As a service desk agent
  I want an interactive three-column workspace with conversation controls and property inspectors
  So that I can diagnose issues, record private notes, and resolve tickets accurately

  Background:
    Given the user is logged in as an authorized Tier 2 Agent
    And the user navigates to ticket detail for "TKT-1082" on "screen-ticket-detail"

  @ui @happy-path
  Scenario: Post a public reply and verify workflow state progression
    Given the ticket workflow state is "Requester Responded"
    And the ticket status is "Open"
    When the user toggles the composer mode to "Public Reply"
    And the user types "We have dispatched a replacement power supply to Clinic 104."
    And the user clicks "Send Public Reply"
    Then the message appears in the Chronological Conversation Timeline with an external reply badge
    And an automated notification email is dispatched to the clinic requester
    And the workflow state badge updates to "Awaiting Requester Response"
    And the lifecycle status remains "Open"
    And the audit activity trail logs "Public reply sent by Sarah Agent"

  @ui @happy-path
  Scenario: Add an internal private note with confidentiality safeguard
    When the user toggles the composer mode to "Internal Note"
    And the user drafts "Vendor diagnosed faulty internal capacitor on batch #9482"
    And the user clicks "Add Internal Private Note"
    Then the note is inserted into the timeline with high-contrast amber background and a lock icon
    And the note is marked as non-visible to requester
    And no email notification is sent to the requester
    And the audit activity trail records "Private note added by Sarah Agent"

  @ui @validation
  Scenario: Resolve ticket requires mandatory resolution code and summary
    When the user selects "Resolve Ticket" from the primary action bar
    And the resolution dialog modal opens
    And the user leaves the "Resolution Summary" text area empty
    And the user clicks "Confirm Resolution"
    Then the dialog highlights "Resolution Summary is required before closing" in red
    And the ticket status remains "Open"
    When the user selects resolution code "Hardware Replaced"
    And the user enters resolution summary "Replaced faulty terminal PSU unit and confirmed OS boot"
    And the user clicks "Confirm Resolution"
    Then the dialog closes
    And the ticket status badge updates to "Resolved"
    And the SLA countdown timer is halted with status "Met"

#------------------------------------------------------------------------

@ui @queues @triage
Feature: Queue Views, Inline Triage, and CSV Export
  As a service desk agent
  I want to filter tickets into queues, update records inline, and export results
  So that I can prioritize urgent clinic issues without navigating back and forth

  Background:
    Given the user is authenticated as an active Service Desk Agent
    And the user views the "screen-ticket-queues" workspace

  @ui @happy-path
  Scenario: Apply multi-condition filter and perform inline agent assignment
    Given the user selects preset queue "All Unassigned Tickets"
    When the user opens the Advanced Filter panel
    And the user adds filter condition "Priority equals Urgent"
    And the user adds filter condition "Department equals Veterinary Surgery"
    And the user clicks "Apply Filters"
    Then the queue table updates to display "8 matching records"
    When the user clicks the assignee field inline on ticket row "TKT-1077"
    And the user chooses "Marcus Vance" from the agent dropdown list
    Then the assignee cell updates immediately with Marcus Vance's avatar
    And a success toast displays "TKT-1077 assigned to Marcus Vance"
    And the record remains visible until the queue view is refreshed

  @ui @happy-path
  Scenario: Bulk reassign tickets and export filtered dataset to CSV
    Given the user filters the queue by status "Open" and SLA due within "2 hours"
    When the user selects the header checkbox to select all 15 visible tickets
    And the user clicks the "Bulk Actions" dropdown and selects "Assign to Group"
    And the user chooses group "Tier 2 Escalations" in the bulk modal
    And the user confirms "Update 15 Tickets"
    Then all 15 ticket rows display "Tier 2 Escalations" under the Assigned Group column
    When the user clicks "Export Filtered List to CSV"
    Then a CSV file named "tickets_export_tier2_escalations.csv" downloads automatically
    And the CSV file contains exactly 15 rows with sanitized column headers

  @ui @responsive
  Scenario: Responsive queue view collapses secondary columns on tablet viewports
    Given the browser viewport is resized to width "768px" and height "1024px"
    When the user views "screen-ticket-queues"
    Then the table collapses "Department/Location" and "Last Modified Timestamp" into an expandable chevron drawer
    And "Ticket ID", "Subject", "Priority", and "SLA Due Countdown Badge" remain prominently visible in the primary row

#------------------------------------------------------------------------

@ui @security @privacy
Feature: Restricted Group Isolation and Privacy Governance
  As a restricted group specialist or system administrator
  I want confidential groups like HR and Payroll to be strictly hidden from general agents
  So that sensitive personnel matters, grievances, and compensation data are protected

  @ui @happy-path
  Scenario: Restricted Group specialist accesses confidential HR queue
    Given the user is authenticated as "claire.hr@heartandpaw.com"
    And user Claire possesses confirmed membership in "Human Resources (Restricted)"
    When the user navigates to "screen-ticket-queues"
    And the user selects queue "Human Resources Confidential"
    Then the queue loads displaying tickets including "TKT-1055: FMLA Leave Request"
    When the user opens ticket "TKT-1055"
    Then the user is granted access to "screen-ticket-detail"
    And the header displays "Restricted Group: Human Resources" with a red confidentiality banner

  @ui @security @validation
  Scenario: General agent is blocked from viewing restricted tickets via direct URL and global search
    Given the user is authenticated as general agent "dan.support@heartandpaw.com"
    And Dan is NOT a member or observer of group "Human Resources (Restricted)"
    When the user attempts to load direct URL "/tickets/TKT-1055"
    Then access is denied and "screen-ticket-detail" is not rendered
    And an "Access Restricted: 403 Forbidden" screen is displayed with message "You lack permission to view confidential tickets for this department"
    When the user searches for "FMLA Leave" in the global header search bar on "screen-ticket-queues"
    Then the search results return "0 tickets found matching query"
    And no metadata, snippet, or subject for "TKT-1055" is exposed

#------------------------------------------------------------------------

@ui @sla @escalation
Feature: SLA Tracking, Business Calendars, and Escalation Alerts
  As a service desk agent and team lead
  I want tickets to compute SLA targets based on business hours and display live countdowns
  So that breaches are prevented and urgent clinic issues receive timely resolution

  @ui @happy-path
  Scenario: Display SLA countdown badges dynamically according to operational hours
    Given ticket "TKT-1090" is assigned to "IT Support"
    And "IT Support" operates under "Standard Clinic Business Hours (8:00 AM - 6:00 PM ET, Mon-Fri)"
    And the ticket priority is "Urgent" with a 2-hour First Response policy
    When the ticket is created at 5:30 PM ET on Friday
    Then the initial SLA countdown calculates exactly 30 minutes remaining on Friday
    And the remaining 1 hour and 30 minutes rolls over to 9:30 AM ET Monday morning
    And the SLA Due Countdown Badge on "screen-ticket-queues" displays "Due Monday 9:30 AM ET (Active)" in neutral slate

  @ui @validation
  Scenario: Trigger SLA breach visual warning when target deadline is exceeded
    Given ticket "TKT-1040" has an unresolved First Response deadline of 10:00 AM ET
    When the system clock reaches 10:01 AM ET without any public agent reply
    Then the SLA Due Countdown Badge on "screen-ticket-detail" transitions to "Breached by 1m" with a pulsing red outline
    And an escalation banner appears across the top of "screen-ticket-detail" stating "SLA Response Breached: Escalation alert sent to Group Lead"
    And the breach incident is permanently recorded in the ticket audit activity trail

#------------------------------------------------------------------------

@ui @admin @routing
Feature: Administration Console: Group Settings and Automatic Routing
  As a service desk administrator
  I want to configure support groups, restricted flags, and round-robin routing rules
  So that incoming tickets are distributed fairly without manual overhead

  Background:
    Given the user is authenticated as "admin.elena@heartandpaw.com" with role "Service Desk Administrator"
    And the user navigates to the "screen-admin-groups-routing" console

  @ui @happy-path
  Scenario: Configure a restricted group with dedicated round-robin routing
    When the user selects "Payroll Inquiries" from the Group List
    And the user toggles "Confidentiality & Access Restriction Settings" to ON
    And the user selects auto-assignment mode "Round-Robin Across Active Full-Time Members"
    And the user assigns agents "Paul Payroll" and "Nina Benefits" to the Member Assignment Matrix
    And the user assigns "Elena Admin" as a designated "Group Observer (Read-Only)"
    And the user clicks "Save Group Configuration"
    Then a success notification confirms "Group 'Payroll Inquiries' updated successfully"
    And subsequent tickets routed to "Payroll Inquiries" alternate assignment between Paul and Nina
    And restricted privacy safeguards are instantly activated across all queue views

  @ui @validation
  Scenario: Prevent removing all members from an active auto-assigned group
    When the user selects group "Veterinary Software Support" from the Group List
    And auto-assignment mode is enabled
    And the user unchecks all members from the Member Assignment Matrix
    And the user clicks "Save Group Configuration"
    Then the configuration save is rejected
    And an alert modal warns "Cannot save group: Active auto-assignment requires at least one assigned agent"
    And the existing agent membership remains untouched
