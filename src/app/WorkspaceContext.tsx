import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_STATS,
  INITIAL_TASKS,
} from './demoSeed';
import { createId } from '@/lib/createId';
import { WorkspaceContext } from './useWorkspace';
import type {
  ActivityItem,
  NavRoute,
  WorkspaceCounts,
  WorkspaceNotification,
  WorkspaceStats,
  WorkspaceTask,
} from './workspaceTypes';

const STORAGE_KEY = 'vellum.workspace.v1';

interface PersistedWorkspace {
  tasks: WorkspaceTask[];
  activities: ActivityItem[];
  notifications: WorkspaceNotification[];
  stats: WorkspaceStats;
  compactDensity: boolean;
}

function loadPersistedWorkspace(): PersistedWorkspace {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        tasks: INITIAL_TASKS,
        activities: INITIAL_ACTIVITIES,
        notifications: INITIAL_NOTIFICATIONS,
        stats: INITIAL_STATS,
        compactDensity: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedWorkspace>;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : INITIAL_TASKS,
      activities: Array.isArray(parsed.activities) ? parsed.activities : INITIAL_ACTIVITIES,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : INITIAL_NOTIFICATIONS,
      stats: parsed.stats ?? INITIAL_STATS,
      compactDensity: Boolean(parsed.compactDensity),
    };
  } catch {
    return {
      tasks: INITIAL_TASKS,
      activities: INITIAL_ACTIVITIES,
      notifications: INITIAL_NOTIFICATIONS,
      stats: INITIAL_STATS,
      compactDensity: false,
    };
  }
}

function getInitialSurface(): 'app' | 'marketing' {
  return window.location.hash === '#app' ? 'app' : 'marketing';
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => loadPersistedWorkspace(), []);

  const [surface, setSurfaceState] = useState<'app' | 'marketing'>(getInitialSurface);
  const [activeRoute, setActiveRoute] = useState<NavRoute>('dashboard');

  const setSurface = useCallback((next: 'app' | 'marketing') => {
    setSurfaceState(next);
    window.location.hash = next === 'app' ? 'app' : '';
  }, []);
  const [tasks, setTasks] = useState<WorkspaceTask[]>(initial.tasks);
  const [activities, setActivities] = useState<ActivityItem[]>(initial.activities);
  const [notifications, setNotifications] = useState<WorkspaceNotification[]>(
    initial.notifications,
  );
  const [stats, setStats] = useState<WorkspaceStats>(initial.stats);
  const [compactDensity, setCompactDensity] = useState<boolean>(initial.compactDensity);
  const [quickAddTaskOpen, setQuickAddTaskOpen] = useState(false);
  const [pendingAssistantPrompt, setPendingAssistantPrompt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedWorkspace = {
        tasks,
        activities,
        notifications,
        stats,
        compactDensity,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [tasks, activities, notifications, stats, compactDensity]);

  const addTask = useCallback(
    (newTask: Omit<WorkspaceTask, 'id' | 'createdAt'>) => {
      const created: WorkspaceTask = {
        ...newTask,
        id: createId('tsk'),
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [created, ...prev]);
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'tasks',
          action: 'Task created',
          detail: created.title,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [],
  );

  const updateTask = useCallback(
    (taskId: string, patch: Partial<Omit<WorkspaceTask, 'id' | 'createdAt'>>) => {
      const task = tasks.find((item) => item.id === taskId);
      if (!task) return;
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, ...patch } : task)),
      );
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'tasks',
          action: 'Task updated',
          detail: task.title,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [tasks],
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      const task = tasks.find((item) => item.id === taskId);
      if (!task) return;
      setTasks((prev) => prev.filter((item) => item.id !== taskId));
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'tasks',
          action: 'Task deleted',
          detail: task.title,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [tasks],
  );

  const restoreTask = useCallback((task: WorkspaceTask) => {
    setTasks((prev) => {
      if (prev.some((item) => item.id === task.id)) return prev;
      return [task, ...prev];
    });
    setActivities((acts) => [
      {
        id: createId('act'),
        module: 'tasks',
        action: 'Task restored',
        detail: task.title,
        timestamp: 'Just now',
      },
      ...acts.slice(0, 11),
    ]);
  }, []);

  const toggleTaskDone = useCallback(
    (taskId: string) => {
      const task = tasks.find((item) => item.id === taskId);
      if (!task) return;
      const nextStatus = task.status === 'done' ? 'in_progress' : 'done';
      setTasks((prev) =>
        prev.map((item) => (item.id === taskId ? { ...item, status: nextStatus } : item)),
      );
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'tasks',
          action: nextStatus === 'done' ? 'Task completed' : 'Task reopened',
          detail: task.title,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [tasks],
  );

  const recordWriterGeneration = useCallback((wordCount: number, title: string) => {
    setStats((prev) => ({
      ...prev,
      wordsGenerated: prev.wordsGenerated + wordCount,
      draftsCount: prev.draftsCount + 1,
    }));
    setActivities((acts) => [
      {
        id: createId('act'),
        module: 'writer',
        action: 'Draft generated (Demo)',
        detail: `${title} (${wordCount} words)`,
        timestamp: 'Just now',
      },
      ...acts.slice(0, 11),
    ]);
  }, []);

  const recordAssistantInteraction = useCallback(
    (summary: string, mode: 'demo' | 'live' = 'demo') => {
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'assistant',
          action: `Assistant response (${mode === 'live' ? 'Live' : 'Demo'})`,
          detail: summary,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [],
  );

  const recordDocumentAnalyzed = useCallback(
    (fileName: string, insightsCount: number) => {
      setStats((prev) => ({
        ...prev,
        docsAnalyzed: prev.docsAnalyzed + 1,
      }));
      setActivities((acts) => [
        {
          id: createId('act'),
          module: 'documents',
          action: 'Document summarized (Demo)',
          detail: `${fileName} — ${insightsCount} key insights extracted`,
          timestamp: 'Just now',
        },
        ...acts.slice(0, 11),
      ]);
    },
    [],
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const launchAssistantWithPrompt = useCallback((prompt: string) => {
    setPendingAssistantPrompt(prompt);
    setActiveRoute('assistant');
  }, []);

  const clearPendingAssistantPrompt = useCallback(() => {
    setPendingAssistantPrompt(null);
  }, []);

  const resetDemoWorkspace = useCallback(() => {
    setTasks(INITIAL_TASKS);
    setActivities(INITIAL_ACTIVITIES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setStats(INITIAL_STATS);
    setCompactDensity(false);
    window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const counts = useMemo<WorkspaceCounts>(() => {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((t) => t.status === 'done').length;
    const openTasks = totalTasks - completedTasks;
    const urgentTasks = tasks.filter(
      (t) => t.status !== 'done' && t.priority === 'urgent',
    ).length;
    const highTasks = tasks.filter(
      (t) => t.status !== 'done' && t.priority === 'high',
    ).length;
    const highPriorityOpen = urgentTasks + highTasks;
    const completionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const savedThreads = activities.filter((a) => a.module === 'assistant').length;

    return {
      totalTasks,
      openTasks,
      completedTasks,
      urgentTasks,
      highTasks,
      highPriorityOpen,
      completionRate,
      docsAnalyzed: stats.docsAnalyzed,
      wordsGenerated: stats.wordsGenerated,
      draftsCount: stats.draftsCount,
      savedThreads,
      activitiesCount: activities.length,
    };
  }, [tasks, stats, activities]);

  return (
    <WorkspaceContext.Provider
      value={{
        surface,
        setSurface,
        activeRoute,
        setActiveRoute,
        tasks,
        addTask,
        restoreTask,
        updateTask,
        deleteTask,
        toggleTaskDone,
        activities,
        recordWriterGeneration,
        recordAssistantInteraction,
        recordDocumentAnalyzed,
        notifications,
        unreadCount,
        markNotificationRead,
        markAllNotificationsRead,
        stats,
        counts,
        quickAddTaskOpen,
        setQuickAddTaskOpen,
        pendingAssistantPrompt,
        launchAssistantWithPrompt,
        clearPendingAssistantPrompt,
        compactDensity,
        setCompactDensity,
        resetDemoWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}
