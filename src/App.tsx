import { useMemo, useState } from 'react'
import './App.css'
import { assignments, notificationPlan, peers, student, todayEvents } from './data/mockSchoolData'
import type { AssistantResult, MeetingDraft } from './domain/school'
import { createMeetingDraft, estimateWorkload, findMeetingSlot, getOpenAssignments, runAssistantCommand } from './services/assistant'

const starterAssistant: AssistantResult = {
  title: 'Ready to help',
  detail: 'Ask me to check conflicts, rank assignments, or find a peer meeting time.',
  recommendedAction: 'Try: schedule a study meeting with Maya',
}

function App() {
  const [assistantResult, setAssistantResult] = useState(starterAssistant)
  const [command, setCommand] = useState('What assignments are due soon?')
  const [selectedPeer, setSelectedPeer] = useState('Maya')
  const [meetingDrafts, setMeetingDrafts] = useState<MeetingDraft[]>([])
  const [enabledNotifications, setEnabledNotifications] = useState(notificationPlan)

  const openAssignments = useMemo(() => getOpenAssignments(assignments), [])
  const totalEffort = useMemo(() => estimateWorkload(assignments), [])
  const recommendedMeeting = useMemo(() => findMeetingSlot(selectedPeer, peers), [selectedPeer])

  const runCommand = () => {
    setAssistantResult(runAssistantCommand(command, assignments, todayEvents, peers))
  }

  const addMeetingDraft = () => {
    const draft = createMeetingDraft(selectedPeer, peers)
    setMeetingDrafts((drafts) => [draft, ...drafts.filter((item) => item.peerName !== selectedPeer)])
    setAssistantResult({
      title: 'Invite draft created',
      detail: `${selectedPeer} meeting is ready for ${draft.slot} at ${draft.location} with a ${draft.reminderMinutes}-minute reminder.`,
      recommendedAction: 'Review notifications',
    })
  }

  const toggleNotification = (item: string) => {
    setEnabledNotifications((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Smart School Assistant</p>
          <h1>{student.name}'s command center</h1>
        </div>
        <div className="status-pill">Calendar synced</div>
      </header>

      <section className="assistant-band" aria-label="Assistant summary">
        <div className="assistant-copy">
          <p className="eyebrow">AI assistant</p>
          <h2>{assistantResult.title}</h2>
          <p>{assistantResult.detail}</p>
          <span>{assistantResult.recommendedAction}</span>
        </div>
        <div className="command-box">
          <label htmlFor="assistant-command">Ask about school</label>
          <div>
            <input id="assistant-command" value={command} onChange={(event) => setCommand(event.target.value)} />
            <button type="button" onClick={runCommand}>Run</button>
          </div>
        </div>
      </section>

      <section className="metrics" aria-label="Student overview">
        <article>
          <span>{todayEvents.length}</span>
          <p>calendar items today</p>
        </article>
        <article>
          <span>{openAssignments.length}</span>
          <p>open assignments</p>
        </article>
        <article>
          <span>{totalEffort}m</span>
          <p>estimated work left</p>
        </article>
      </section>

      <section className="grid two-column">
        <div className="panel">
          <div className="panel-title">
            <h2>Today</h2>
            <span>May 28</span>
          </div>
          <div className="timeline">
            {todayEvents.map((event) => (
              <article key={event.id}>
                <time>{event.time}</time>
                <div>
                  <strong>{event.title}</strong>
                  <p>{event.kind} - {event.location} - {event.durationMinutes} min</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">
            <h2>Assignments</h2>
            <span>Prioritized</span>
          </div>
          <div className="assignment-list">
            {assignments.map((assignment) => (
              <article key={assignment.id}>
                <div>
                  <strong>{assignment.title}</strong>
                  <p>{assignment.course} - Due {assignment.due} - {assignment.status}</p>
                </div>
                <span className={`priority ${assignment.priority.toLowerCase()}`}>{assignment.priority}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid two-column">
        <div className="panel scheduler">
          <div className="panel-title">
            <h2>Peer scheduler</h2>
            <span>Conflict-aware</span>
          </div>
          <label htmlFor="peer">Peer</label>
          <select id="peer" value={selectedPeer} onChange={(event) => setSelectedPeer(event.target.value)}>
            {peers.map((peer) => <option key={peer.id}>{peer.name}</option>)}
          </select>
          <div className="meeting-result">
            <p>Recommended time</p>
            <strong>{recommendedMeeting}</strong>
          </div>
          <button type="button" onClick={addMeetingDraft}>Create invite draft</button>

          {meetingDrafts.length > 0 && (
            <div className="draft-list">
              {meetingDrafts.map((draft) => (
                <article key={draft.id}>
                  <strong>{draft.peerName}</strong>
                  <span>{draft.slot} - {draft.location} - {draft.status}</span>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-title">
            <h2>Notifications</h2>
            <span>{enabledNotifications.length} enabled</span>
          </div>
          <div className="notification-list">
            {notificationPlan.map((item) => (
              <label key={item}>
                <input type="checkbox" checked={enabledNotifications.includes(item)} onChange={() => toggleNotification(item)} />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
