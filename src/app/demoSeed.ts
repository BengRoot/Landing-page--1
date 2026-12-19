import type {
  ActivityItem,
  WorkspaceNotification,
  WorkspaceStats,
  WorkspaceTask,
} from './workspaceTypes';

export const INITIAL_TASKS: WorkspaceTask[] = [
  {
    id: 'tsk-101',
    title: 'Finalize Q1 retainer proposal for Northstar Studio',
    description: 'Align scope milestones and pricing tiers before Friday review.',
    priority: 'urgent',
    status: 'in_progress',
    dueDate: 'Today, 5:00 PM',
    tag: 'Client Ops',
    createdAt: '2026-12-18T09:00:00Z',
  },
  {
    id: 'tsk-102',
    title: 'Extract action items from discovery call transcript',
    description: 'Upload notes to Document Intelligence and assign owners.',
    priority: 'high',
    status: 'in_progress',
    dueDate: 'Tomorrow',
    tag: 'Research',
    createdAt: '2026-12-18T11:30:00Z',
  },
  {
    id: 'tsk-103',
    title: 'Draft onboarding checklist for new design contractor',
    description: 'Include repo access, Figma conventions, and weekly sync cadence.',
    priority: 'medium',
    status: 'backlog',
    dueDate: 'Dec 22',
    tag: 'Internal',
    createdAt: '2026-12-17T14:15:00Z',
  },
  {
    id: 'tsk-104',
    title: 'Review API rate-limit specification for Phase 7',
    description: 'Confirm per-minute token caps and error payload format.',
    priority: 'high',
    status: 'in_review',
    dueDate: 'Dec 23',
    tag: 'Engineering',
    createdAt: '2026-12-16T16:40:00Z',
  },
  {
    id: 'tsk-105',
    title: 'Publish weekly product changelog draft',
    description: 'Summarize completed UI primitives and accessibility fixes.',
    priority: 'low',
    status: 'done',
    dueDate: 'Completed',
    tag: 'Content',
    createdAt: '2026-12-15T10:00:00Z',
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    module: 'documents',
    action: 'Document summarized (Demo)',
    detail: 'Discovery_Brief_v2.md — 6 key insights extracted',
    timestamp: '18m ago',
  },
  {
    id: 'act-2',
    module: 'writer',
    action: 'Draft generated (Demo)',
    detail: 'Executive Brief: Q1 Operations Roadmap (420 words)',
    timestamp: '1h ago',
  },
  {
    id: 'act-3',
    module: 'tasks',
    action: 'Task completed',
    detail: 'Publish weekly product changelog draft',
    timestamp: '3h ago',
  },
  {
    id: 'act-4',
    module: 'assistant',
    action: 'Assistant thread saved',
    detail: 'Structured sprint retrospective questions',
    timestamp: 'Yesterday',
  },
];

export const INITIAL_NOTIFICATIONS: WorkspaceNotification[] = [
  {
    id: 'notif-1',
    title: 'Urgent task due today',
    description: 'Finalize Q1 retainer proposal for Northstar Studio',
    time: '12m ago',
    read: false,
    route: 'tasks',
  },
  {
    id: 'notif-2',
    title: 'Demo Mode Active',
    description: 'Workspace data is stored locally in your browser.',
    time: '1h ago',
    read: false,
    route: 'dashboard',
  },
  {
    id: 'notif-3',
    title: 'Document analysis ready',
    description: 'Discovery_Brief_v2.md summary is available.',
    time: '3h ago',
    read: true,
    route: 'documents',
  },
];

export const INITIAL_STATS: WorkspaceStats = {
  docsAnalyzed: 12,
  wordsGenerated: 6840,
  draftsCount: 19,
};
