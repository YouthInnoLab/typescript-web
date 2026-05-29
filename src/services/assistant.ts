import type { Assignment, AssistantResult, CalendarEvent, MeetingDraft, Peer } from '../domain/school'

const ownFreeSlots = ['15:30', '16:00', '16:30', '17:00']

export function getOpenAssignments(assignments: Assignment[]) {
  return assignments.filter((assignment) => assignment.status !== 'Submitted')
}

export function estimateWorkload(assignments: Assignment[]) {
  return getOpenAssignments(assignments).reduce((sum, assignment) => sum + assignment.effortMinutes, 0)
}

export function findMeetingSlot(peerName: string, peers: Peer[]) {
  const peer = peers.find((item) => item.name === peerName)
  return peer?.free.find((slot) => ownFreeSlots.includes(slot)) ?? 'No match today'
}

export function createMeetingDraft(peerName: string, peers: Peer[]): MeetingDraft {
  return {
    id: `draft-${peerName.toLowerCase()}`,
    peerName,
    slot: findMeetingSlot(peerName, peers),
    location: 'Learning Commons',
    reminderMinutes: 30,
    status: 'Invite ready',
  }
}

export function runAssistantCommand(command: string, assignments: Assignment[], events: CalendarEvent[], peers: Peer[]): AssistantResult {
  const normalized = command.trim().toLowerCase()
  const openAssignments = getOpenAssignments(assignments)
  const highPriority = openAssignments.filter((assignment) => assignment.priority === 'High')

  if (normalized.includes('meeting') || normalized.includes('study') || normalized.includes('peer')) {
    const bestPeer = peers.find((peer) => normalized.includes(peer.name.toLowerCase())) ?? peers[0]
    const slot = findMeetingSlot(bestPeer.name, peers)

    return {
      title: `Meeting option with ${bestPeer.name}`,
      detail: slot === 'No match today'
        ? `I could not find a mutual free slot with ${bestPeer.name} today.`
        : `${bestPeer.name} is free at ${slot}. This avoids your classes and keeps your open study block intact.`,
      recommendedAction: slot === 'No match today' ? 'Search tomorrow' : 'Create invite draft',
    }
  }

  if (normalized.includes('assignment') || normalized.includes('homework') || normalized.includes('due')) {
    const next = highPriority[0] ?? openAssignments[0]

    return {
      title: 'Assignment priority',
      detail: next ? `Start with ${next.title} for ${next.course}. It is ${next.priority.toLowerCase()} priority and needs about ${next.effortMinutes} minutes.` : 'You have no open assignments in the current data set.',
      recommendedAction: next ? 'Block focus time' : 'Review submitted work',
    }
  }

  if (normalized.includes('conflict') || normalized.includes('calendar') || normalized.includes('schedule')) {
    return {
      title: 'Schedule check',
      detail: `You have ${events.length} calendar items today. There is a useful study window at 16:00 and no direct class conflicts in the current schedule.`,
      recommendedAction: 'Use 16:00 for Algebra II',
    }
  }

  return {
    title: 'Daily plan',
    detail: `You have ${events.length} calendar items and ${openAssignments.length} open assignments. Complete Algebra II first, then use the 16:00 study block for Biology or English.`,
    recommendedAction: 'Summarize day',
  }
}
