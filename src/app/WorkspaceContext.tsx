import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_STATS,
  INITIAL_TASKS,
} from './demoSeed';
import { WorkspaceContext } from './useWorkspace';
import type {
  ActivityItem,
  NavRoute,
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
        id: `tsk-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [created, ...prev]);
      setActivities((acts) => [
        {
          id: `act-${Date.now()}`,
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
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? { ...task, ...patch } : task)),
      );
    },
    [],
  );

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const toggleTaskDone = useCallback((taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        const nextStatus = task.status === 'done' ? 'in_progress' : 'done';
        setActivities((acts) => [
          {
            id: `act-${Date.now()}`,
            module: 'tasks',
            action: nextStatus === 'done' ? 'Task completed' : 'Task reopened',
            detail: task.title,
            timestamp: 'Just now',
          },
          ...acts.slice(0, 11),
        ]);
        return { ...task, status: nextStatus };
      }),
    );
  }, []);

  const recordWriterGeneration = useCallback((wordCount: number, title: string) => {
    setStats((prev) => ({
      ...prev,
      wordsGenerated: prev.wordsGenerated + wordCount,
      draftsCount: prev.draftsCount + 1,
    }));
    setActivities((acts) => [
      {
        id: `act-${Date.now()}`,
        module: 'writer',
        action: 'Draft generated (Demo)',
        detail: `${title} (${wordCount} words)`,
        timestamp: 'Just now',
      },
      ...acts.slice(0, 11),
    ]);
  }, []);

  const recordAssistantInteraction = useCallback((summary: string) => {
    setActivities((acts) => [
      {
        id: `act-${Date.now()}`,
        module: 'assistant',
        action: 'Assistant response (Demo)',
        detail: summary,
        timestamp: 'Just now',
      },
      ...acts.slice(0, 11),
    ]);
  }, []);

  const recordDocumentAnalyzed = useCallback(
    (fileName: string, insightsCount: number) => {
      setStats((prev) => ({
        ...prev,
        docsAnalyzed: prev.docsAnalyzed + 1,
      }));
      setActivities((acts) => [
        {
          id: `act-${Date.now()}`,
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

  return (
    <WorkspaceContext.Provider
      value={{
        surface,
        setSurface,
        activeRoute,
        setActiveRoute,
        tasks,
        addTask,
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
