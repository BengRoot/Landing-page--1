import {
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  Gauge,
  PenLine,
  Settings,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import type {
  ActivityItem,
  NavRoute,
  WorkspaceStats,
  WorkspaceTask,
} from '@/app/workspaceTypes';

export interface NavCounter {
  value: number;
  label: string;
}

export type NavCounters = Record<NavRoute, NavCounter>;

function makeCounter(value: number, singular: string): NavCounter {
  return {
    value,
    label: value === 1 ? singular : `${singular}s`,
  };
}

export function getNavCounters(
  tasks: WorkspaceTask[],
  stats: WorkspaceStats,
  activities: ActivityItem[],
): NavCounters {
  const openTasks = tasks.filter((task) => task.status !== 'done').length;
  const savedThreads = activities.filter(
    (activity) => activity.module === 'assistant',
  ).length;

  return {
    dashboard: makeCounter(openTasks, 'open task'),
    writer: makeCounter(stats.draftsCount, 'saved draft'),
    documents: makeCounter(stats.docsAnalyzed, 'document'),
    tasks: makeCounter(openTasks, 'open task'),
    analytics: makeCounter(activities.length, 'telemetry event'),
    assistant: makeCounter(savedThreads, 'saved thread'),
    automation: makeCounter(4, 'active flow'),
    settings: makeCounter(3, 'integration'),
  };
}

export interface NavItemConfig {
  id: NavRoute;
  label: string;
  shortLabel: string;
  group: 'command' | 'intelligence' | 'operations';
  description: string;
  shortcut: string;
  icon: LucideIcon;
  phaseReady: boolean;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Control Center',
    shortLabel: 'Cockpit',
    group: 'command',
    description: 'Performance telemetry, priorities & quick launch',
    shortcut: 'G D',
    icon: Gauge,
    phaseReady: true,
  },
  {
    id: 'assistant',
    label: 'AI Assistant',
    shortLabel: 'Assistant',
    group: 'intelligence',
    description: 'Intelligence cockpit, reasoning & prompt commands',
    shortcut: 'G C',
    icon: Bot,
    phaseReady: true,
  },
  {
    id: 'writer',
    label: 'AI Writer',
    shortLabel: 'Writer',
    group: 'intelligence',
    description: 'Creative engine, tone calibration & split preview',
    shortcut: 'G W',
    icon: PenLine,
    phaseReady: true,
  },
  {
    id: 'documents',
    label: 'Document Intel',
    shortLabel: 'Docs',
    group: 'intelligence',
    description: 'Document command center & executive extraction',
    shortcut: 'G I',
    icon: FileText,
    phaseReady: true,
  },
  {
    id: 'tasks',
    label: 'Smart Tasks',
    shortLabel: 'Tasks',
    group: 'operations',
    description: 'Execution system, kanban & priority routing',
    shortcut: 'G T',
    icon: CheckSquare,
    phaseReady: true,
  },
  {
    id: 'analytics',
    label: 'Telemetry',
    shortLabel: 'Analytics',
    group: 'operations',
    description: 'Racing telemetry, velocity curves & output metrics',
    shortcut: 'G A',
    icon: BarChart3,
    phaseReady: true,
  },
  {
    id: 'automation',
    label: 'Automation',
    shortLabel: 'Flows',
    group: 'operations',
    description: 'Systems engineering, triggers & workflow nodes',
    shortcut: 'G F',
    icon: Workflow,
    phaseReady: true,
  },
  {
    id: 'settings',
    label: 'Settings',
    shortLabel: 'Settings',
    group: 'operations',
    description: 'Profile, security, integrations & workspace config',
    shortcut: 'G S',
    icon: Settings,
    phaseReady: true,
  },
];

export const SIDEBAR_NAV_ITEMS = NAV_ITEMS.filter((item) => item.id !== 'settings');
