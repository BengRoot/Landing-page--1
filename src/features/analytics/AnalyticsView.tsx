import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  CheckCircle2,
  Download,
  FileText,
  PenLine,
  RotateCcw,
} from 'lucide-react';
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
  useToast,
} from '@/components/ui';
import GradientText from '@/components/ui/GradientText';
import { cn } from '@/lib/cn';
import { CountUp } from './components/CountUp';
import {
  ANALYTICS_SERIES,
  type DateRangeKey,
  type StreamFilter,
} from './data/analyticsData';

const DATE_RANGES: { id: DateRangeKey; label: string }[] = [
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: '90d', label: '90D' },
];

const STREAM_FILTERS: { id: StreamFilter; label: string }[] = [
  { id: 'all', label: 'All Telemetry' },
  { id: 'writer', label: 'AI Writer' },
  { id: 'documents', label: 'Documents' },
  { id: 'tasks', label: 'Tasks' },
];

const PRIORITY_COLORS: Record<string, string> = {
  Urgent: '#F39C6B',
  High: '#A974E8',
  Medium: '#7C6CF6',
  Low: 'rgba(255,255,255,0.22)',
};

/**
 * CARBON VELOCITY Racing Telemetry Experience — precision charts, comparative analytics,
 * and report export backed by live workspace state.
 */
export function AnalyticsView() {
  const { tasks, stats } = useWorkspace();
  const { pushToast } = useToast();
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

  const handleExportCsv = () => {
    const header = 'Period,AI Drafts,Docs Analyzed,Tasks Done\n';
    const rows = series
      .map((row) => `${row.label},${row.drafts},${row.documents},${row.tasksDone}`)
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexa-telemetry-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast({ title: 'Telemetry exported', description: `nexa-telemetry-${range}.csv`, tone: 'success' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* Header & Telemetry Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-white/[0.085]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#7C5CFF]" />
            <h2 className="text-2xl font-bold text-[#F6F5F1] font-display tracking-tight">
              <GradientText
                colors={['#7C5CFF', '#B497CF', '#38BDF8', '#F6F5F1']}
                variant="flow"
                animationSpeed={14}
                followPointer
              >
                Racing Telemetry
              </GradientText>
            </h2>
            <Badge variant="demo">Live + Historical</Badge>
          </div>
          <p className="text-xs text-[#9EA3AE] mt-1">
            Workspace velocity curves, AI throughput, and live task execution telemetry.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#0F1116] border border-white/[0.1] rounded p-1">
            {DATE_RANGES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setRange(item.id);
                  setSimulateEmpty(false);
                }}
                className={cn(
                  'px-2.5 py-1 rounded font-mono text-xs font-medium transition-colors cursor-pointer',
                  range === item.id && !simulateEmpty
                    ? 'bg-[#7C5CFF]/20 text-[#F6F5F1] border border-[#7C5CFF]/40'
                    : 'text-[#9EA3AE] hover:text-[#F6F5F1]',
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
            className="bg-[#0F1116] border border-white/[0.1] rounded px-2.5 py-1.5 text-xs text-[#F6F5F1] focus:outline-none focus:border-[#7C5CFF]"
          >
            {STREAM_FILTERS.map((f) => (
              <option key={f.id} value={f.id} className="bg-[#0F1116]">
                {f.label}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            variant="secondary"
            leftIcon={<Download className="h-3.5 w-3.5" />}
            disabled={series.length === 0}
            onClick={handleExportCsv}
          >
            Export CSV
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setSimulateEmpty((v) => !v)}
          >
            {simulateEmpty ? 'Restore Data' : 'Empty State'}
          </Button>
        </div>
      </div>

      {/* Telemetry Readout Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y divide-white/[0.09] sm:divide-y-0 sm:divide-x sm:divide-white/[0.09]">
        <div className="py-4 sm:py-1 sm:pr-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
              Execution Rate (Live)
            </span>
            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
          </div>
          <p className="text-3xl font-bold text-[#F6F5F1] font-display tabular-nums mt-2">
            <CountUp value={taskStatusSummary.rate} suffix="%" />
          </p>
          <p className="font-mono text-[11px] text-[#9EA3AE] mt-1 tabular-nums">
            {taskStatusSummary.done} of {taskStatusSummary.total} tasks completed
          </p>
        </div>

        <div className="py-4 sm:py-1 sm:px-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
              AI Drafts Compiled
            </span>
            <PenLine className="h-4 w-4 text-[#7C5CFF]" />
          </div>
          <p className="text-3xl font-bold text-[#F6F5F1] font-display tabular-nums mt-2">
            <CountUp value={stats.draftsCount} />
          </p>
          <p className="font-mono text-[11px] text-[#9EA3AE] mt-1 tabular-nums">
            <CountUp value={stats.wordsGenerated} /> words generated
          </p>
        </div>

        <div className="py-4 sm:py-1 sm:pl-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9EA3AE]">
              Docs Indexed
            </span>
            <FileText className="h-4 w-4 text-[#38BDF8]" />
          </div>
          <p className="text-3xl font-bold text-[#F6F5F1] font-display tabular-nums mt-2">
            <CountUp value={stats.docsAnalyzed} />
          </p>
          <p className="font-mono text-[11px] text-[#9EA3AE] mt-1">
            Summaries & action items extracted
          </p>
        </div>
      </div>

      {series.length === 0 ? (
        <EmptyState
          icon={<BarChart3 className="h-5 w-5 text-[#E8DFC8]" />}
          title="No telemetry for this filter"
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
          {/* Performance Telemetry Curve */}
          <Card padding="lg" className="xl:col-span-7">
            <CardHeader>
              <div>
                <CardTitle>Velocity Telemetry Curve</CardTitle>
                <CardDescription>
                  AI drafts, document runs, and completed tasks ({range.toUpperCase()} window)
                </CardDescription>
              </div>
              <Badge variant="cyan">Telemetry</Badge>
            </CardHeader>

            <div className="relative h-72 w-full overflow-hidden rounded bg-[radial-gradient(ellipse_at_75%_15%,rgba(124,92,255,0.13),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.025),transparent_55%)]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:32px_32px]" />
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 12, right: 12, left: -16, bottom: 2 }}>
                  <defs>
                    <linearGradient id="cvRacingRed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F39C6B" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#F39C6B" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="cvTelemetryBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C6CF6" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#7C6CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(160,170,190,0.13)" strokeDasharray="3 6" vertical={false} />
                  <XAxis
                    dataKey="label"
                    stroke="#A5A7AC"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#A5A7AC"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A0A0A',
                      border: '1px solid rgba(104,116,130,0.4)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F5F5F2',
                    }}
                  />
                  {(stream === 'all' || stream === 'writer') && (
                    <Area
                      type="monotone"
                      dataKey="drafts"
                      name="AI Drafts"
                      stroke="#E8DFC8"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      activeDot={{ r: 5, stroke: '#E8DFC8', strokeWidth: 2, fill: '#111114' }}
                      fillOpacity={1}
                      fill="url(#cvRacingRed)"
                      isAnimationActive
                      animationBegin={100}
                      animationDuration={1500}
                      animationEasing="ease-out"
                    />
                  )}
                  {(stream === 'all' || stream === 'documents') && (
                    <Area
                      type="monotone"
                      dataKey="documents"
                      name="Docs Analyzed"
                      stroke="#8B7BFF"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      activeDot={{ r: 5, stroke: '#B3AAFF', strokeWidth: 2, fill: '#111114' }}
                      fillOpacity={1}
                      fill="url(#cvTelemetryBlue)"
                      isAnimationActive
                      animationBegin={260}
                      animationDuration={1700}
                      animationEasing="ease-out"
                    />
                  )}
                  {(stream === 'all' || stream === 'tasks') && (
                    <Area
                      type="monotone"
                      dataKey="tasksDone"
                      name="Tasks Done"
                      stroke="#55D6B0"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      fillOpacity={0}
                      activeDot={{ r: 5, stroke: '#55D6B0', strokeWidth: 2, fill: '#111114' }}
                      isAnimationActive
                      animationBegin={420}
                      animationDuration={1900}
                      animationEasing="ease-out"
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
                <CardTitle>Priority Load Distribution</CardTitle>
                <CardDescription>
                  Computed directly from your active Execution System queue
                </CardDescription>
              </div>
              <Badge variant="success">Live State</Badge>
            </CardHeader>

            <div className="relative h-72 w-full overflow-hidden rounded bg-[radial-gradient(ellipse_at_50%_100%,rgba(243,156,107,0.08),transparent_60%)]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={priorityData}
                  margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                >
                  <CartesianGrid stroke="rgba(160,170,190,0.13)" strokeDasharray="3 6" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#A5A7AC"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#A5A7AC"
                    fontSize={11}
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(104,116,130,0.08)' }}
                    contentStyle={{
                      backgroundColor: '#0A0A0A',
                      border: '1px solid rgba(104,116,130,0.4)',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#F5F5F2',
                    }}
                  />
                  <Bar
                    dataKey="count"
                    name="Tasks"
                    radius={[8, 8, 2, 2]}
                    maxBarSize={44}
                    isAnimationActive
                    animationBegin={180}
                    animationDuration={1250}
                    animationEasing="ease-out"
                  >
                    {priorityData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={PRIORITY_COLORS[entry.name] ?? '#86B9D5'}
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
