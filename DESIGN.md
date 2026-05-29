# Smart School Assistant - TypeScript Web Design

## Purpose

The TypeScript web app is the fast-iteration browser version of Smart School Assistant. It gives students one place to inspect their day, ask school-related questions, prioritize assignments, draft peer meetings, and manage notification preferences.

## Current Scope

This prototype is frontend-only and uses local mock data. The code is intentionally shaped around domain models and services so it can later connect to real APIs without rewriting the UI.

## Architecture Diagram

```mermaid
flowchart TD
    Student[Student]
    Browser[Browser]
    React[React UI]
    Domain[TypeScript Domain Models]
    MockData[Mock School Data]
    AssistantService[Assistant Service]
    FutureAPI[Future Assistant API]
    CalendarAPI[Calendar Connector]
    LMSAPI[LMS Connector]
    NotificationAPI[Notification Service]

    Student --> Browser
    Browser --> React
    React --> Domain
    React --> AssistantService
    React --> MockData
    AssistantService --> MockData

    React -. future .-> FutureAPI
    FutureAPI -.-> CalendarAPI
    FutureAPI -.-> LMSAPI
    FutureAPI -.-> NotificationAPI
```

## Code Structure

```text
src/
  App.tsx                     Main dashboard UI and interaction state
  App.css                     Dashboard styling
  index.css                   Global browser styles
  domain/school.ts            Shared frontend domain types
  data/mockSchoolData.ts      Mock student, calendar, assignments, peers, notifications
  services/assistant.ts       Assistant command, workload, and meeting helper logic
```

## Main User Workflow

```mermaid
sequenceDiagram
    participant Student
    participant UI as React Dashboard
    participant Assistant as Assistant Service
    participant Data as Mock School Data

    Student->>UI: Opens dashboard
    UI->>Data: Loads student, calendar, assignments, peers
    UI-->>Student: Shows day summary and workload
    Student->>UI: Enters assistant command
    UI->>Assistant: runAssistantCommand(message)
    Assistant->>Data: Reads assignments, calendar, peer availability
    Assistant-->>UI: Returns title, detail, recommended action
    UI-->>Student: Shows assistant answer
```

## Peer Meeting Workflow

```mermaid
flowchart TD
    SelectPeer[Student selects peer]
    ReadFreeSlots[Read peer free slots]
    CompareSchedule[Compare with student free slots]
    MatchFound{Mutual slot found?}
    DraftInvite[Create meeting draft]
    NoMatch[Show no match today]
    Reminder[Attach 30 minute reminder]

    SelectPeer --> ReadFreeSlots
    ReadFreeSlots --> CompareSchedule
    CompareSchedule --> MatchFound
    MatchFound -- yes --> DraftInvite
    DraftInvite --> Reminder
    MatchFound -- no --> NoMatch
```

## Assignment Prioritization Workflow

```mermaid
flowchart TD
    LoadAssignments[Load assignments]
    FilterSubmitted[Remove submitted work]
    SortPriority[Find high priority open work]
    EstimateEffort[Calculate remaining minutes]
    Recommend[Recommend next assignment]

    LoadAssignments --> FilterSubmitted
    FilterSubmitted --> SortPriority
    FilterSubmitted --> EstimateEffort
    SortPriority --> Recommend
    EstimateEffort --> Recommend
```

## Notification Workflow

The current app stores notification preferences in React state. A future backend should persist these settings per student and use a background worker to send reminders.

```mermaid
flowchart TD
    Toggle[Student toggles notification]
    UIState[Update local enabled list]
    FutureSave[Future save to API]
    Worker[Future background notification worker]
    Channel[Push, email, or SMS]

    Toggle --> UIState
    UIState -. future .-> FutureSave
    FutureSave -.-> Worker
    Worker -.-> Channel
```

## Detailed Local Test Flow

1. Open PowerShell.
2. Go to the TypeScript project:

```powershell
cd C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web
```

3. Install dependencies if needed:

```powershell
npm install
```

4. Run the dev server:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

5. Open the browser at:

```text
http://127.0.0.1:5173
```

6. Test dashboard loading:

- Confirm the student name appears in the header.
- Confirm the calendar count is visible.
- Confirm assignments render with priority labels.
- Confirm notification toggles are visible.

7. Test assistant commands:

Try these commands in the assistant input:

```text
What assignments are due soon?
Check my calendar conflicts today
Schedule a study meeting with Maya
Find a peer study time with Alex
```

Expected behavior:

- Assignment questions recommend a high-priority open assignment.
- Calendar questions summarize schedule and conflicts.
- Meeting questions return a peer meeting option.

8. Test peer meeting drafts:

- Select `Maya`, `Alex`, or `Jordan`.
- Click `Create invite draft`.
- Confirm the draft appears below the scheduler.

9. Test notification preferences:

- Toggle each notification checkbox.
- Confirm the enabled count changes.

10. Run a production build:

```powershell
npm run build
```

Expected result:

- Build succeeds.
- Output appears in `dist`.

## Future Backend Integration

Replace `mockSchoolData.ts` with API calls matching the shared API contract:

- `GET /api/students/{studentId}/dashboard`
- `POST /api/assistant/commands`
- `POST /api/meetings/drafts`
- `PUT /api/students/{studentId}/notification-preferences`

Recommended frontend additions:

- TanStack Query for server state
- Auth provider for student identity
- API client layer under `src/services/apiClient.ts`
- Error and loading states for each dashboard section
