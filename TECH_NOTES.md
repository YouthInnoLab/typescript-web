# Smart School Assistant TypeScript Web App - Beginner Technical Notes

This document explains the TypeScript frontend project from the ground up. It assumes you are new to frontend development with TypeScript, React, and Vite.

## 1. What This Project Is

This project is the **React + TypeScript web app** version of Smart School Assistant.

That means:

- It is a frontend web app.
- It runs in the browser.
- It is written with TypeScript and React.
- It is built and served locally by Vite.
- It currently uses mock local data instead of a real backend API.

The project is located here:

```text
C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web
```

## 2. What Is Frontend Development?

Frontend development means building the part of an application that users see and interact with in the browser.

A frontend app usually includes:

- HTML structure
- CSS styling
- JavaScript or TypeScript behavior
- UI state
- API calls
- User interactions

In this project, React creates the UI, TypeScript gives the code strong types, and Vite runs the development server.

## 3. What Is JavaScript?

JavaScript is the main programming language that browsers understand.

It lets a web page:

- respond to clicks
- update text
- submit forms
- fetch data
- show and hide content
- manage interactive UI

React apps ultimately run as JavaScript in the browser.

## 4. What Is TypeScript?

TypeScript is JavaScript with types.

A type describes the shape of data.

Example JavaScript:

```js
const studentName = "Avery";
```

Example TypeScript:

```ts
const studentName: string = "Avery";
```

TypeScript helps catch mistakes before the app runs.

Example:

```ts
type Assignment = {
  title: string
  effortMinutes: number
}

const assignment: Assignment = {
  title: 'Essay outline',
  effortMinutes: 60,
}
```

If you accidentally write `effortMinutes: 'sixty'`, TypeScript can warn you because it expects a number.

## 5. What Is React?

React is a frontend UI library.

React helps you build pages from reusable pieces called **components**.

A React component is usually a function that returns UI.

Example:

```tsx
function Welcome() {
  return <h1>Hello, student</h1>
}
```

The returned syntax looks like HTML, but it is called **JSX**.

In TypeScript React files, the file extension is usually:

```text
.tsx
```

## 6. What Is JSX / TSX?

**JSX** lets you write HTML-like markup inside JavaScript.

**TSX** is JSX inside TypeScript files.

Example:

```tsx
const course = 'Biology'

function CourseLabel() {
  return <p>Current course: {course}</p>
}
```

The `{course}` part inserts a JavaScript or TypeScript value into the UI.

In this project, the main TSX file is:

```text
src\App.tsx
```

## 7. What Is Vite?

Vite is a frontend build tool and development server.

It does three important things:

1. Runs the app locally during development.
2. Updates the browser quickly when files change.
3. Builds optimized production files.

Common commands:

```powershell
npm run dev
npm run build
npm run preview
```

## 8. What Is npm?

`npm` is the Node.js package manager.

It installs dependencies and runs scripts.

This project uses npm scripts from:

```text
package.json
```

Example scripts:

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

Meaning:

- `npm run dev` starts the local development server.
- `npm run build` checks TypeScript and creates production files.
- `npm run preview` serves the production build locally.

## 9. Project File Overview

Important files and folders:

```text
index.html                  Browser HTML entry file
package.json                npm scripts and dependencies
package-lock.json           Exact dependency versions
vite.config.ts              Vite configuration
tsconfig.json               TypeScript project configuration
eslint.config.js            Linting configuration
src\main.tsx                React startup file
src\App.tsx                 Main Smart School Assistant UI
src\App.css                 Main app styling
src\index.css               Global browser styling
src\domain\school.ts        TypeScript domain types
src\data\mockSchoolData.ts  Mock student, calendar, assignments, peers
src\services\assistant.ts   Assistant and scheduling logic
public\                     Static assets copied directly to build output
```

## 10. Application Startup Flow

When you open the app in the browser, this is the flow:

```text
Browser
  loads index.html
    loads src/main.tsx
      renders App.tsx into the root element
        App.tsx reads mock data and service functions
          React renders the dashboard
```

## 11. What Is index.html?

The file is:

```text
index.html
```

It is the browser entry point.

It contains a root element:

```html
<div id="root"></div>
```

React renders the app into that element.

It also loads the startup script:

```html
<script type="module" src="/src/main.tsx"></script>
```

## 12. What Is main.tsx?

The startup file is:

```text
src\main.tsx
```

Current code:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

Line-by-line explanation:

```tsx
import { StrictMode } from 'react'
```

Imports a React helper that checks for potential issues during development.

```tsx
import { createRoot } from 'react-dom/client'
```

Imports the function that connects React to the browser DOM.

```tsx
import './index.css'
```

Loads global CSS.

```tsx
import App from './App.tsx'
```

Imports the main app component.

```tsx
createRoot(document.getElementById('root')!).render(...)
```

Finds the `<div id="root"></div>` in `index.html` and renders React inside it.

```tsx
<App />
```

This starts the Smart School Assistant UI.

## 13. What Is A Component?

A React component is a reusable UI function.

Example:

```tsx
function StatusBadge() {
  return <span>Calendar synced</span>
}
```

A component can:

- display data
- store state
- handle user events
- call helper functions
- render other components

In this project, `App.tsx` is the main component.

## 14. What Is App.tsx?

The file is:

```text
src\App.tsx
```

It is the main dashboard UI.

It shows:

- student header
- assistant command area
- dashboard metrics
- calendar timeline
- assignment list
- peer scheduler
- notification toggles

It imports data and logic:

```tsx
import { assignments, notificationPlan, peers, student, todayEvents } from './data/mockSchoolData'
import type { AssistantResult, MeetingDraft } from './domain/school'
import { createMeetingDraft, estimateWorkload, findMeetingSlot, getOpenAssignments, runAssistantCommand } from './services/assistant'
```

This is a good pattern: keep data types, mock data, and logic in separate files instead of putting everything into the UI file.

## 15. What Is State?

State is data that can change while the user uses the app.

React state is created with `useState`.

Example from this project:

```tsx
const [command, setCommand] = useState('What assignments are due soon?')
```

This creates two things:

| Name | Meaning |
|---|---|
| `command` | current value |
| `setCommand` | function used to update the value |

When state changes, React re-renders the component.

## 16. State Used In This App

`App.tsx` uses these state values:

```tsx
const [assistantResult, setAssistantResult] = useState(starterAssistant)
const [command, setCommand] = useState('What assignments are due soon?')
const [selectedPeer, setSelectedPeer] = useState('Maya')
const [meetingDrafts, setMeetingDrafts] = useState<MeetingDraft[]>([])
const [enabledNotifications, setEnabledNotifications] = useState(notificationPlan)
```

Meaning:

- `assistantResult` stores the assistant answer.
- `command` stores what the user typed.
- `selectedPeer` stores the selected peer name.
- `meetingDrafts` stores created meeting drafts.
- `enabledNotifications` stores selected notification settings.

## 17. What Is useMemo?

`useMemo` calculates a value and remembers it until its dependencies change.

Example:

```tsx
const recommendedMeeting = useMemo(() => findMeetingSlot(selectedPeer, peers), [selectedPeer])
```

Meaning:

- Recalculate the meeting recommendation when `selectedPeer` changes.
- Reuse the previous result if `selectedPeer` has not changed.

In small apps, `useMemo` is not always required, but it makes the intent clear.

## 18. What Are Events?

Events are user actions like typing, clicking, or selecting an option.

Example button click:

```tsx
<button type="button" onClick={runCommand}>Run</button>
```

When clicked, React calls the `runCommand` function.

Example input typing:

```tsx
<input value={command} onChange={(event) => setCommand(event.target.value)} />
```

Meaning:

- The input shows the current `command` state.
- When the user types, `setCommand` updates the state.

## 19. What Is Controlled Input?

A controlled input is an input where React state controls the value.

Example:

```tsx
<input value={command} onChange={(event) => setCommand(event.target.value)} />
```

The browser does not own the input value by itself. React owns it through state.

This makes it easy to use the typed command later.

## 20. What Are Props?

Props are values passed from one component to another.

This project currently keeps most UI inside `App.tsx`, so it does not use many custom props yet.

Example if you later split a component:

```tsx
type MetricCardProps = {
  value: string
  label: string
}

function MetricCard({ value, label }: MetricCardProps) {
  return (
    <article>
      <span>{value}</span>
      <p>{label}</p>
    </article>
  )
}
```

Then use it:

```tsx
<MetricCard value="5" label="calendar items today" />
```

## 21. What Are Domain Types?

Domain types describe the main business objects in the app.

This project's types live in:

```text
src\domain\school.ts
```

Examples:

```ts
export type Assignment = {
  id: string
  course: string
  title: string
  due: string
  status: AssignmentStatus
  effortMinutes: number
  priority: AssignmentPriority
}
```

This tells TypeScript exactly what an assignment should look like.

The UI and services can now rely on fields like:

```ts
assignment.title
assignment.course
assignment.priority
```

## 22. Why Use Domain Types?

Domain types help with:

- autocomplete in the editor
- catching spelling mistakes
- making code easier to understand
- documenting the shape of the app
- safely refactoring later

For example, if a component tries this:

```ts
assignment.prority
```

TypeScript can catch the typo because the real field is:

```ts
assignment.priority
```

## 23. What Is Mock Data?

Mock data is fake local data used during development.

This project stores mock data in:

```text
src\data\mockSchoolData.ts
```

It exports:

```ts
student
assignments
todayEvents
peers
notificationPlan
```

Example:

```ts
export const student: Student = {
  id: 'stu-1001',
  name: 'Avery Chen',
  grade: '10',
  timezone: 'America/New_York',
  notificationChannels: ['Push', 'Email'],
}
```

Mock data is useful because you can build and test the UI before the backend exists.

## 24. What Are Services?

Services contain reusable logic that should not live directly in the UI component.

This project has:

```text
src\services\assistant.ts
```

It contains functions such as:

```ts
getOpenAssignments
estimateWorkload
findMeetingSlot
createMeetingDraft
runAssistantCommand
```

These functions are imported by `App.tsx`.

## 25. Assistant Service Flow

When the user types a command and clicks Run:

```mermaid
sequenceDiagram
    participant User
    participant App as App.tsx
    participant Service as assistant.ts
    participant Data as mockSchoolData.ts

    User->>App: Types command
    User->>App: Clicks Run
    App->>Service: runAssistantCommand(command, assignments, todayEvents, peers)
    Service->>Data: Uses passed data
    Service-->>App: AssistantResult
    App-->>User: Renders title, detail, recommended action
```

## 26. How runAssistantCommand Works

The function looks at the user's message and chooses a response.

Simplified logic:

```ts
if (message includes meeting, study, or peer) {
  find peer meeting slot
}

if (message includes assignment, homework, or due) {
  recommend assignment
}

if (message includes conflict, calendar, or schedule) {
  summarize schedule
}

otherwise {
  return daily plan
}
```

This is not real AI yet. It is a simple prototype that behaves like an assistant. Later it can be replaced by an API call to a real AI orchestration backend.

## 27. Rendering Lists

React renders lists with `.map()`.

Example from the calendar timeline:

```tsx
{todayEvents.map((event) => (
  <article key={event.id}>
    <time>{event.time}</time>
    <div>
      <strong>{event.title}</strong>
      <p>{event.kind} - {event.location} - {event.durationMinutes} min</p>
    </div>
  </article>
))}
```

Important idea:

```tsx
key={event.id}
```

React uses `key` to track list items efficiently. Always use a stable unique key when rendering a list.

## 28. Conditional Rendering

Conditional rendering means showing something only when a condition is true.

Example:

```tsx
{meetingDrafts.length > 0 && (
  <div className="draft-list">
    ...
  </div>
)}
```

Meaning:

- If there are meeting drafts, show the draft list.
- If there are no drafts, show nothing.

## 29. Styling With CSS

The main styles live in:

```text
src\App.css
src\index.css
```

`index.css` sets global defaults:

```css
:root {
  font-family: Inter, ui-sans-serif, system-ui, ...;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}
```

`App.css` styles the dashboard:

```css
.shell { ... }
.topbar { ... }
.assistant-band { ... }
.metrics { ... }
.panel { ... }
```

React uses `className` instead of HTML `class`:

```tsx
<main className="shell">
```

## 30. What Is Responsive Design?

Responsive design means the UI adapts to different screen sizes.

This project uses CSS media queries:

```css
@media (max-width: 900px) {
  .assistant-band,
  .metrics,
  .two-column {
    grid-template-columns: 1fr;
  }
}
```

Meaning:

- On smaller screens, multi-column layouts become one column.
- This makes the app easier to use on tablets and phones.

## 31. Build And Runtime Flow

Development flow:

```text
npm run dev
  starts Vite dev server
    browser opens local URL
      Vite serves React app
        edits update quickly
```

Production build flow:

```text
npm run build
  runs TypeScript build check
    runs Vite production build
      outputs optimized files to dist
```

## 32. How To Run Locally

Open PowerShell:

```powershell
cd C:\temp\AI\techcamp\2026summer\SmartSchoolAssistant\codex\typescript-web
npm install
npm run dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173
```

For a specific port:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

Then open:

```text
http://127.0.0.1:5173
```

## 33. How To Test The App Manually

1. Open the app in the browser.
2. Confirm the header shows the student name.
3. Confirm the metrics show calendar items, open assignments, and work minutes.
4. Confirm the Today section shows calendar rows.
5. Confirm the Assignments section shows priority tags.
6. Type this command:

```text
What assignments are due soon?
```

7. Click Run.
8. Confirm the assistant recommends an assignment.
9. Type this command:

```text
Schedule a study meeting with Maya
```

10. Click Run.
11. Confirm the assistant recommends a peer meeting time.
12. Select a peer in the Peer scheduler.
13. Click Create invite draft.
14. Confirm a draft appears.
15. Toggle notification checkboxes.
16. Confirm the enabled count changes.

## 34. How To Build Test

Run:

```powershell
npm run build
```

Expected result:

- TypeScript check passes.
- Vite build passes.
- Output is created in `dist`.

## 35. How To Add A New Type

Open:

```text
src\domain\school.ts
```

Add a new type:

```ts
export type Teacher = {
  id: string
  name: string
  email: string
  department: string
}
```

Now other files can import it:

```ts
import type { Teacher } from '../domain/school'
```

## 36. How To Add New Mock Data

Open:

```text
src\data\mockSchoolData.ts
```

Add data:

```ts
export const teachers: Teacher[] = [
  { id: 'teacher-1', name: 'Ms. Rivera', email: 'rivera@school.edu', department: 'Science' },
]
```

Remember to import the type at the top:

```ts
import type { Teacher } from '../domain/school'
```

## 37. How To Add A New Service Function

Open:

```text
src\services\assistant.ts
```

Add a helper:

```ts
export function getHighPriorityAssignments(assignments: Assignment[]) {
  return assignments.filter((assignment) => assignment.priority === 'High' && assignment.status !== 'Submitted')
}
```

Then import it in `App.tsx`:

```ts
import { getHighPriorityAssignments } from './services/assistant'
```

## 38. How To Split A New Component

Right now, `App.tsx` contains the main dashboard. As the app grows, split repeated UI into smaller components.

Example new file:

```text
src\components\MetricCard.tsx
```

Example component:

```tsx
type MetricCardProps = {
  value: string
  label: string
}

export function MetricCard({ value, label }: MetricCardProps) {
  return (
    <article>
      <span>{value}</span>
      <p>{label}</p>
    </article>
  )
}
```

Use it in `App.tsx`:

```tsx
<MetricCard value={String(todayEvents.length)} label="calendar items today" />
```

## 39. How This Could Connect To A Real Backend

Right now, `App.tsx` imports mock data directly:

```ts
import { assignments, notificationPlan, peers, student, todayEvents } from './data/mockSchoolData'
```

Later, replace this with API calls.

A future service might look like:

```ts
export async function getDashboard(studentId: string) {
  const response = await fetch(`/api/students/${studentId}/dashboard`)
  if (!response.ok) {
    throw new Error('Failed to load dashboard')
  }
  return response.json()
}
```

A production version might use:

- API client layer
- authentication
- real calendar connector
- real LMS connector
- assistant API endpoint
- notification preferences endpoint
- TanStack Query for server state

## 40. Common Beginner Mistakes

### Forgetting to run npm install

If `npm run dev` fails, first run:

```powershell
npm install
```

### Editing dist files

Do not edit files in `dist`. They are generated build output.

Edit files in `src` instead.

### Using class instead of className

In React, use:

```tsx
<div className="panel">
```

Not:

```tsx
<div class="panel">
```

### Mutating state directly

Do not do this:

```ts
meetingDrafts.push(newDraft)
```

Use the setter:

```ts
setMeetingDrafts((drafts) => [newDraft, ...drafts])
```

### Forgetting keys in lists

Use a stable key:

```tsx
{assignments.map((assignment) => (
  <article key={assignment.id}>...</article>
))}
```

## 41. Recommended Learning Path

If you are new, learn in this order:

1. Basic HTML
2. Basic CSS
3. Basic JavaScript
4. TypeScript types
5. React components
6. React state with `useState`
7. React events and forms
8. Rendering lists with `.map()`
9. CSS grid and responsive design
10. API calls with `fetch`
11. Routing with React Router, when the app needs multiple pages
12. Server state with TanStack Query, when real APIs are added

## 42. Most Important Files To Read First

Read these in order:

1. `README.md` - how to run the project
2. `src\main.tsx` - how React starts
3. `src\App.tsx` - the main UI
4. `src\domain\school.ts` - data types
5. `src\data\mockSchoolData.ts` - mock data
6. `src\services\assistant.ts` - app logic
7. `src\App.css` - dashboard styling
8. `src\index.css` - global styling
9. `package.json` - commands and dependencies
10. `vite.config.ts` - Vite configuration

## 43. Mental Model

Think of the project like this:

```text
Browser
  loads index.html
    loads src/main.tsx
      renders <App />
        App imports mock data
        App imports assistant service functions
        App stores state with useState
        App renders dashboard sections
          user types or clicks
            event handlers update state
              React re-renders the UI
```

That is the heart of this TypeScript frontend app.
