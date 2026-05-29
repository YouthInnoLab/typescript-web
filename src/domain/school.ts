export type AssignmentStatus = 'Not started' | 'In progress' | 'Submitted'
export type AssignmentPriority = 'High' | 'Medium' | 'Low'
export type CalendarEventKind = 'Class' | 'Exam' | 'Club' | 'Study' | 'Meeting'
export type NotificationChannel = 'Push' | 'Email' | 'SMS'

export type Student = {
  id: string
  name: string
  grade: string
  timezone: string
  notificationChannels: NotificationChannel[]
}

export type Assignment = {
  id: string
  course: string
  title: string
  due: string
  status: AssignmentStatus
  effortMinutes: number
  priority: AssignmentPriority
}

export type CalendarEvent = {
  id: string
  time: string
  title: string
  kind: CalendarEventKind
  location: string
  durationMinutes: number
}

export type Peer = {
  id: string
  name: string
  free: string[]
}

export type MeetingDraft = {
  id: string
  peerName: string
  slot: string
  location: string
  reminderMinutes: number
  status: 'Draft' | 'Invite ready' | 'Scheduled'
}

export type AssistantResult = {
  title: string
  detail: string
  recommendedAction: string
}
