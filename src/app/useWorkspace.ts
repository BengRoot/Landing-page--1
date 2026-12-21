import { createContext, useContext } from 'react';
import type {
  ActivityItem,
  NavRoute,
  WorkspaceCounts,
  WorkspaceNotification,
  WorkspaceStats,
  WorkspaceTask,
} from './workspaceTypes';

export interface WorkspaceContextValue {
  surface: 'app' | 'marketing';
  setSurface: (surface: 'app' | 'marketing') => void;
  activeRoute: NavRoute;
  setActiveRoute: (route: NavRoute) => void;
  tasks: WorkspaceTask[];
  addTask: (task: Omit<WorkspaceTask, 'id' | 'createdAt'>) => void;
  restoreTask: (task: WorkspaceTask) => void;
  updateTask: (taskId: string, patch: Partial<Omit<WorkspaceTask, 'id' | 'createdAt'>>) => void;
  deleteTask: (taskId: string) => void;
  toggleTaskDone: (taskId: string) => void;
  activities: ActivityItem[];
  recordWriterGeneration: (wordCount: number, title: string) => void;
  recordAssistantInteraction: (summary: string, mode?: 'demo' | 'live') => void;
  recordDocumentAnalyzed: (fileName: string, insightsCount: number) => void;
  notifications: WorkspaceNotification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  stats: WorkspaceStats;
  counts: WorkspaceCounts;
  quickAddTaskOpen: boolean;
  setQuickAddTaskOpen: (open: boolean) => void;
  pendingAssistantPrompt: string | null;
  launchAssistantWithPrompt: (prompt: string) => void;
  clearPendingAssistantPrompt: () => void;
  compactDensity: boolean;
  setCompactDensity: (compact: boolean) => void;
  resetDemoWorkspace: () => void;
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return ctx;
}
