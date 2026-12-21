import { lazy, Suspense } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { WorkspaceProvider } from '@/app/WorkspaceContext';
import { useWorkspace } from '@/app/useWorkspace';
import { AppShell } from '@/components/layout';
import { Skeleton } from '@/components/ui';
import { DashboardView } from '@/features/dashboard/DashboardView';
import { ScrollRevealScope } from '@/components/layout/ScrollRevealScope';

const WriterView = lazy(() =>
  import('@/features/writer/WriterView').then((m) => ({ default: m.WriterView })),
);
const DocumentsView = lazy(() =>
  import('@/features/documents/DocumentsView').then((m) => ({
    default: m.DocumentsView,
  })),
);
const TasksView = lazy(() =>
  import('@/features/tasks/TasksView').then((m) => ({ default: m.TasksView })),
);
const AnalyticsView = lazy(() =>
  import('@/features/analytics/AnalyticsView').then((m) => ({
    default: m.AnalyticsView,
  })),
);
const AssistantView = lazy(() =>
  import('@/features/assistant/AssistantView').then((m) => ({
    default: m.AssistantView,
  })),
);
const AutomationView = lazy(() =>
  import('@/features/automation/AutomationView').then((m) => ({
    default: m.AutomationView,
  })),
);
const SettingsView = lazy(() =>
  import('@/features/settings/SettingsView').then((m) => ({
    default: m.SettingsView,
  })),
);
const MarketingPage = lazy(() =>
  import('@/features/marketing/MarketingPage').then((m) => ({
    default: m.MarketingPage,
  })),
);

function RouteFallback() {
  return (
    <div className="space-y-4 py-4">
      <Skeleton className="h-8 w-56" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

function NexaRoot() {
  const { surface, setSurface, activeRoute, setActiveRoute } = useWorkspace();

  if (surface === 'marketing') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0A0A0A]" />}>
        <MarketingPage
          onLaunchApp={(route) => {
            if (route) setActiveRoute(route);
            setSurface('app');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
        />
      </Suspense>
    );
  }

  const renderRoute = () => {
    switch (activeRoute) {
      case 'dashboard':
        return <DashboardView />;
      case 'writer':
        return <WriterView />;
      case 'documents':
        return <DocumentsView />;
      case 'tasks':
        return <TasksView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'assistant':
        return <AssistantView />;
      case 'automation':
        return <AutomationView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRoute}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
        >
          <Suspense fallback={<RouteFallback />}>{renderRoute()}</Suspense>
        </motion.div>
      </AnimatePresence>
    </AppShell>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WorkspaceProvider>
        <ScrollRevealScope>
          <NexaRoot />
        </ScrollRevealScope>
      </WorkspaceProvider>
    </MotionConfig>
  );
}
