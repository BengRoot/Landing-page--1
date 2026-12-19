import { motion } from 'framer-motion';
import { AssistantEntryCard } from './components/AssistantEntryCard';
import { KpiGrid } from './components/KpiGrid';
import { PendingTasksCard } from './components/PendingTasksCard';
import { RecentActivityCard } from './components/RecentActivityCard';
import { WelcomeHeader } from './components/WelcomeHeader';

/**
 * Main Dashboard view combining overview KPIs, tasks, activity, and AI entry point.
 */
export function DashboardView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="relative isolate"
    >
      <div className="dashboard-ambient" aria-hidden="true" />
      <div className="relative z-10 space-y-6">
        <WelcomeHeader />
        <KpiGrid />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PendingTasksCard />
          <RecentActivityCard />
        </div>

        <AssistantEntryCard />
      </div>
    </motion.div>
  );
}
