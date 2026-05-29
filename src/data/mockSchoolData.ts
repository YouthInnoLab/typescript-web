import type { Assignment, CalendarEvent, Peer, Student } from '../domain/school'

export const student: Student = {
  id: 'stu-1001',
  name: 'Avery Chen',
  grade: '10',
  timezone: 'America/New_York',
  notificationChannels: ['Push', 'Email'],
}

export const assignments: Assignment[] = [
  { id: 'asg-1', course: 'Algebra II', title: 'Quadratic modeling worksheet', due: 'Today, 8:00 PM', status: 'In progress', effortMinutes: 45, priority: 'High' },
  { id: 'asg-2', course: 'Biology', title: 'Lab reflection: enzymes', due: 'Tomorrow, 11:59 PM', status: 'Not started', effortMinutes: 35, priority: 'Medium' },
  { id: 'asg-3', course: 'World History', title: 'Primary source notes', due: 'Friday, 3:00 PM', status: 'Submitted', effortMinutes: 20, priority: 'Low' },
  { id: 'asg-4', course: 'English', title: 'Essay outline', due: 'Monday, 9:00 AM', status: 'Not started', effortMinutes: 60, priority: 'High' },
  { id: 'asg-5', course: 'Computer Science', title: 'Build a study planner function', due: 'Tuesday, 10:00 AM', status: 'Not started', effortMinutes: 50, priority: 'Medium' },
]

export const todayEvents: CalendarEvent[] = [
  { id: 'evt-1', time: '08:30', title: 'English 10', kind: 'Class', location: 'Room 204', durationMinutes: 50 },
  { id: 'evt-2', time: '10:00', title: 'Biology Lab', kind: 'Class', location: 'Science 2', durationMinutes: 90 },
  { id: 'evt-3', time: '12:15', title: 'Student Council', kind: 'Club', location: 'Library', durationMinutes: 35 },
  { id: 'evt-4', time: '14:00', title: 'Algebra II', kind: 'Class', location: 'Room 118', durationMinutes: 50 },
  { id: 'evt-5', time: '16:00', title: 'Open study block', kind: 'Study', location: 'Learning Commons', durationMinutes: 60 },
]

export const peers: Peer[] = [
  { id: 'peer-1', name: 'Maya', free: ['15:30', '16:00', '17:00'] },
  { id: 'peer-2', name: 'Alex', free: ['16:00', '16:30', '17:00'] },
  { id: 'peer-3', name: 'Jordan', free: ['15:00', '16:00', '17:30'] },
  { id: 'peer-4', name: 'Sam', free: ['08:00', '12:45', '16:30'] },
]

export const notificationPlan = [
  '15 min before Biology Lab',
  '30 min before peer meetings',
  'Evening summary at 7:00 PM',
  'Assignment reminders 24 hours before due time',
]
