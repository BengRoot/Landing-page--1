import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2, FileText, PenLine, RotateCcw } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useWorkspace } from '@/app/useWorkspace';
import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
} from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  ANALYTICS_SERIES,
  type DateRangeKey,
  type StreamFilter,
} from './data/analyticsData';

const DATE_RANGES: { id: DateRangeKey; label: string }[] = [
  { id: '7d', label: 'Last 7 Days' },
  { id: '30d', label: 'Last 30 Days' },
  { id: '90d', label: 'Last 90 Days' },
];

const STREAM_FILTERS: { id: StreamFilter; label: string }[] = [
  { id: 'all', label: 'All Activity' },
  { id: 'writer', label: 'AI Writer' },
  { id: 'documents', label: 'Documents' },
  { id: 'tasks', label: 'Tasks' },
];

const PRIORITY_COLORS: Record<string, string> = {
  Urgent: '#EF4444',
  High: '#F59E0B',
  Medium: '#7C5CFF',
  Low: '#22D3EE',
};

/**
 * Workspace Analytics module combining live task telemetry with demo historical charts.
 */
export function AnalyticsView() {
  const { tasks, stats } = useWorkspace();
  const [range, setRange] = useState<DateRangeKey>('7d');
  const [stream, setStream] = useState<StreamFilter>('all');
  const [simulateEmpty, setSimulateEmpty] = useState(false);

  const series = useMemo(
    () => (simulateEmpty ? [] : ANALYTICS_SERIES[range]),
    [range, simulateEmpty],
  );

  const taskStatusSummary = useMemo(() => {
    const done = tasks.filter((t) => t.status === 'done').length;
    const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
    const inReview = tasks.filter((t) => t.status === 'in_review').length;
    const backlog = tasks.filter((t) => t.status === 'backlog').length;
    const rate = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0;
    return { done, inProgress, inReview, backlog, total: tasks.length, rate };
  }, [tasks]);

  const priorityData = useMemo(() => {
    if (simulateEmpty) return [];
    return [
      { name: 'Urgent', count: tasks.filter((t) => t.priority === 'urgent').length },
      { name: 'High', count: tasks.filter((t) => t.priority === 'high').length },
      { name: 'Medium', count: tasks.filter((t) => t.priority === 'medium').length },
      { name: 'Low', count: tasks.filter((t) => t.priority === 'low').length },
    ];
  }, [tasks, simulateEmpty]);

  const resetFilters = () => {
    setRange('7d');
    setStream('all');
    setSimulateEmpty(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-[#F4F5F8] font-display">Analytics</h2>
            <Badge variant="demo">Demo Telemetry</Badge>
          </div>
          <p className="text-xs text-[#9CA3B8] mt-1">
            Workspace velocity, content generation trends, and live task completion stats.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#11131C] border border-white/[0.08] rounded-lg p-1">
            {DATE_RANGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setRange(item.id);
                  setSimulateEmpty(false);
                }}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer',
                  range === item.id && !simulateEmpty
                    ? 'bg-[#7C5CFF]/20 text-[#F4F5F8]'
                    : 'text-[#9CA3B8] hover:text-[#F4F5F8]',
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Filter analytics stream"
            value={stream}
            onChange={(e) => {
              setStream(e.target.value as StreamFilter);
              setSimulateEmpty(false);
            }}
            className="bg-[#11131C] border border-white/[0.08] rounded-lg px-2.5 py-1.5 text-xs text-[#F4F5F8] focus:outline-none focus:border-[#7C5CFF]"
          >
            {STREAM_FILTERS.map((f) => (
              <option key={f.id} value={f.id} className="bg-[#11131C]">
                {f.label}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSimulateEmpty((v) => !v)}
          >
            {simulateEmpty ? 'Restore Data' : 'Preview Empty State'}
          </Button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#9CA3B8]">Task Completion Rate (Live)</span>
            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
          </div>
          <p className="text-2xl font-semibold text-[#F4F5F8] font-display tabular-nums mt-2">
            {taskStatusSummary.rate}%
          </p>
          <p className="text-[11px] text-[#5E6478] mt-1 tabular-nums">
            {taskStatusSummary.done} of {taskStatusSummary.total} tasks completed
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#9CA3B8]">Total Drafts (Demo)</span>
            <PenLine className="h-4 w-4 text-[#9E87FF]" />
          </div>
          <p className="text-2xl font-semibold text-[#F4F5F8] font-display tabular-nums mt-2">
            {stats.draftsCount}
          </p>
          <p className="text-[11px] text-[#5E6478] mt-1 tabular-nums">
            {stats.wordsGenerated.toLocaleString()} words generated
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#9CA3B8]">Docs Processed (Demo)</span>
            <FileText className="h-4 w-4 text-[#22D3EE]" />
          </div>
          <p className="text-2xl font-semibold text-[#F4F5F8] font-display tabular-nums mt-2">
            {stats.docsAnalyzed}
          </p>
          <p className="text-[11px] text-[#5E6478] mt-1">
            Summaries & action items extracted
          </p>
        </Card>
      </div>

      {series.length === 0 ? (
        <EmptyState
          icon={<BarChart3 className="h-5 w-5" />}
          title="No analytics data for this filter"
          description="No workspace events matched your selected date range or stream filter."
          action={
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={resetFilters}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Activity Over Time */}
          <Card padding="lg" className="xl:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>Workspace Activity Trend</CardTitle>
                <CardDescription>
                  Drafts, document runs, and completed tasks ({range.toUpperCase()} demo series)
                </CardDescription>
              </div>
              <Badge variant="demo">Simulated</Badge>
            </CardHeader>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="vellumViolet" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C5CFF" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#7C5CFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="vellumCyan" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    stroke="#5E6478"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#5E6478"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#11131C',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F4F5F8',
                    }}
                  />
                  {(stream === 'all' || stream === 'writer') && (
                    <Area
                      type="monotone"
                      dataKey="drafts"
                      name="AI Drafts"
                      stroke="#7C5CFF"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#vellumViolet)"
                    />
                  )}
                  {(stream === 'all' || stream === 'documents') && (
                    <Area
                      type="monotone"
                      dataKey="documents"
                      name="Docs Analyzed"
                      stroke="#22D3EE"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#vellumCyan)"
                    />
                  )}
                  {(stream === 'all' || stream === 'tasks') && (
                    <Area
                      type="monotone"
                      dataKey="tasksDone"
                      name="Tasks Done"
                      stroke="#10B981"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Live Task Distribution by Priority */}
          <Card padding="lg" className="xl:col-span-5">
            <CardHeader>
              <div>
                <CardTitle>Live Task Priority Mix</CardTitle>
                <CardDescription>
                  Computed directly from your Smart Task Manager queue
                </CardDescription>
              </div>
              <Badge variant="success">Live State</Badge>
            </CardHeader>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={priorityData}
                  margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#5E6478"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#5E6478"
                    fontSize={11}
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                    contentStyle={{
                      backgroundColor: '#11131C',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F4F5F8',
                    }}
                  />
                  <Bar dataKey="count" name="Tasks" radius={[6, 6, 0, 0]}>
                    {priorityData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={PRIORITY_COLORS[entry.name] ?? '#7C5CFF'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}
    </motion.div>
  );
}
