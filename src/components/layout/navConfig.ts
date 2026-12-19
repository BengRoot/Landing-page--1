import {
  BarChart3,
  Bot,
  CheckSquare,
  FileText,
  LayoutDashboard,
  PenLine,
  type LucideIcon,
} from 'lucide-react';
import type { NavRoute } from '@/app/workspaceTypes';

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
