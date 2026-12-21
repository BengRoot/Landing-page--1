export type NavRoute =
  | 'dashboard'
  | 'writer'
  | 'documents'
  | 'tasks'
  | 'analytics'
  | 'assistant'
  | 'automation'
  | 'settings';

export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';
export type TaskStatus = 'backlog' | 'in_progress' | 'in_review' | 'done';

export interface WorkspaceTask {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  tag: string;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  module: Exclude<NavRoute, 'dashboard'>;
  action: string;
  detail: string;
  timestamp: string;
}

export interface WorkspaceNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  route: NavRoute;
}

export interface WorkspaceStats {
  docsAnalyzed: number;
  wordsGenerated: number;
  draftsCount: number;
}

export interface WorkspaceCounts {
  totalTasks: number;
  openTasks: number;
  completedTasks: number;
  urgentTasks: number;
  highTasks: number;
  highPriorityOpen: number;
  completionRate: number;
  docsAnalyzed: number;
  wordsGenerated: number;
  draftsCount: number;
  savedThreads: number;
  activitiesCount: number;
}
