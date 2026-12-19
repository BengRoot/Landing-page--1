import {
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  LayoutDashboard,
  PenLine,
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
    analytics: makeCounter(activities.length, 'recent event'),
    assistant: makeCounter(savedThreads, 'saved thread'),
  };
}

export interface NavItemConfig {
  id: NavRoute;
  label: string;
  shortLabel: string;
  description: string;
  shortcut: string;
  icon: LucideIcon;
  phaseReady: boolean;
}

export const NAV_ITEMS: NavItemConfig[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Overview',
    description: 'Workspace overview, priorities & quick actions',
    shortcut: 'G D',
    icon: LayoutDashboard,
    phaseReady: true,
  },
  {
    id: 'writer',
    label: 'AI Writer',
    shortLabel: 'Writer',
    description: 'Structured content drafting & tone controls',
    shortcut: 'G W',
    icon: PenLine,
    phaseReady: true,
  },
  {
    id: 'documents',
    label: 'Document Intel',
    shortLabel: 'Docs',
    description: 'Upload, summarize & extract key insights',
    shortcut: 'G I',
    icon: FileText,
    phaseReady: true,
  },
  {
    id: 'tasks',
    label: 'Smart Tasks',
    shortLabel: 'Tasks',
    description: 'Priorities, due dates & completion tracking',
    shortcut: 'G T',
    icon: CheckSquare,
    phaseReady: true,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    shortLabel: 'Analytics',
    description: 'Activity trends & operational velocity',
    shortcut: 'G A',
    icon: BarChart3,
    phaseReady: true,
  },
  {
    id: 'assistant',
    label: 'AI Assistant',
    shortLabel: 'Assistant',
    description: 'Contextual workspace chat & prompts',
    shortcut: 'G C',
    icon: Bot,
    phaseReady: true,
  },
];
