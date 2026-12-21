import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  KeyRound,
  Layers,
  Plug,
  RotateCcw,
  Save,
  Shield,
  User,
} from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle, Input, useToast } from '@/components/ui';
import { cn } from '@/lib/cn';

type SettingsTab = 'profile' | 'workspace' | 'security' | 'notifications' | 'integrations';

const TABS: { id: SettingsTab; label: string; icon: typeof User }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'workspace', label: 'Workspace', icon: Layers },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'Integrations', icon: Plug },
];

/**
 * CARBON VELOCITY Settings & Integrations control environment.
 */
export function SettingsView() {
  const { compactDensity, setCompactDensity, resetDemoWorkspace } = useWorkspace();
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');

  const [displayName, setDisplayName] = useState('Alex Studio');
  const [email, setEmail] = useState('alex@vellum.work');
  const [roleTitle, setRoleTitle] = useState('Principal Systems Architect');
  const [notifyAlerts, setNotifyAlerts] = useState(true);
  const [notifyDigest, setNotifyDigest] = useState(true);

  const [integrations, setIntegrations] = useState([
    { id: 'github', name: 'GitHub', desc: 'PR telemetry & issue sync', connected: true },
    { id: 'slack', name: 'Slack', desc: 'Urgent task & workflow alerts', connected: true },
    { id: 'linear', name: 'Linear', desc: 'Two-way sprint queue sync', connected: false },
    { id: 'notion', name: 'Notion', desc: 'Document intelligence import', connected: true },
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast({
      title: 'Configuration saved',
      description: 'Workspace preferences updated locally.',
      tone: 'success',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.085]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#7C5CFF]" />
            <h2 className="text-xl font-bold text-[#F6F5F1] font-display tracking-tight">
              Workspace Configuration
            </h2>
            <Badge variant="demo">GT3-PRO</Badge>
          </div>
          <p className="text-xs text-[#A5A7AC] mt-1">
            Manage operator profile, interface density, security keys, and external integrations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Section Navigation */}
        <Card padding="sm" className="lg:col-span-3 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors',
                  active
                    ? 'bg-[#0E0E0E] text-[#F5F5F2] border border-[#E8DFC8]/50'
                    : 'text-[#A5A7AC] hover:bg-[#0E0E0E]/60 hover:text-[#F5F5F2] border border-transparent',
                )}
              >
                <Icon className={cn('h-4 w-4', active ? 'text-[#E8DFC8]' : 'text-[#A5A7AC]')} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </Card>

        {/* Active Settings Panel */}
        <Card padding="lg" className="lg:col-span-9">
          {activeTab === 'profile' && (
            <form onSubmit={handleSave} className="space-y-5">
              <CardHeader className="pb-4 border-b border-[#747982]/20">
                <div>
                  <CardTitle>Operator Profile</CardTitle>
                  <CardDescription>Identity displayed across workspace telemetry.</CardDescription>
                </div>
              </CardHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Display Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Input
                label="Role / Designation"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
              />

              <div className="flex justify-end pt-2">
                <Button type="submit" leftIcon={<Save className="h-3.5 w-3.5" />}>
                  Save Profile
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'workspace' && (
            <div className="space-y-5">
              <CardHeader className="pb-4 border-b border-[#747982]/20">
                <div>
                  <CardTitle>Workspace Preferences</CardTitle>
                  <CardDescription>Control layout density and local demo state.</CardDescription>
                </div>
              </CardHeader>

              <div className="flex items-center justify-between rounded-xl border border-[#747982]/25 bg-[#0E0E0E] p-4">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F2]">Compact Density Mode</p>
                  <p className="text-xs text-[#A5A7AC] mt-0.5">
                    Tightens vertical padding across all workspace panels.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={compactDensity ? 'primary' : 'secondary'}
                  onClick={() => {
                    setCompactDensity(!compactDensity);
                    pushToast({
                      title: !compactDensity ? 'Compact density enabled' : 'Standard density restored',
                      tone: 'info',
                    });
                  }}
                >
                  {compactDensity ? 'Enabled' : 'Disabled'}
                </Button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#E8DFC8]/30 bg-[#E8DFC8]/8 p-4">
                <div>
                  <p className="text-sm font-medium text-[#F5F5F2]">Reset Local Workspace</p>
                  <p className="text-xs text-[#A5A7AC] mt-0.5">
                    Restore initial tasks, notifications, and telemetry counters.
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="danger"
                  leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                  onClick={() => {
                    resetDemoWorkspace();
                    pushToast({ title: 'Workspace reset', tone: 'success' });
                  }}
                >
                  Reset Data
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-5">
              <CardHeader className="pb-4 border-b border-[#747982]/20">
                <div>
                  <CardTitle>Security & Access</CardTitle>
                  <CardDescription>API keys and session protection.</CardDescription>
                </div>
                <Badge variant="success">Protected</Badge>
              </CardHeader>

              <div className="rounded-xl border border-[#747982]/25 bg-[#0E0E0E] p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <KeyRound className="h-4 w-4 text-[#86B9D5]" />
                  <div>
                    <p className="text-xs font-semibold text-[#F5F5F2]">Server AI Route Key</p>
                    <p className="font-mono text-[11px] text-[#A5A7AC]">
                      Managed via environment variables · Local demo fallback active
                    </p>
                  </div>
                </div>
                <Badge variant="cyan">Server-side</Badge>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <CardHeader className="pb-4 border-b border-[#747982]/20">
                <div>
                  <CardTitle>Telemetry Notifications</CardTitle>
                  <CardDescription>Configure real-time alerts and summaries.</CardDescription>
                </div>
              </CardHeader>

              {[
                {
                  label: 'Urgent Task Escalations',
                  desc: 'Alert when an urgent deliverable approaches deadline.',
                  value: notifyAlerts,
                  toggle: () => setNotifyAlerts((v) => !v),
                },
                {
                  label: 'Daily Velocity Digest',
                  desc: 'Receive a summary of AI drafts and completed tasks.',
                  value: notifyDigest,
                  toggle: () => setNotifyDigest((v) => !v),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl border border-[#747982]/25 bg-[#0E0E0E] p-4"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5F5F2]">{item.label}</p>
                    <p className="text-xs text-[#A5A7AC] mt-0.5">{item.desc}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={item.value ? 'telemetry' : 'secondary'}
                    onClick={item.toggle}
                  >
                    {item.value ? 'On' : 'Off'}
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-4">
              <CardHeader className="pb-4 border-b border-[#747982]/20">
                <div>
                  <CardTitle>Connected Integrations</CardTitle>
                  <CardDescription>External services linked to Nexa workflows.</CardDescription>
                </div>
              </CardHeader>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {integrations.map((intg) => (
                  <div
                    key={intg.id}
                    className="flex items-center justify-between rounded-xl border border-[#747982]/25 bg-[#0E0E0E] p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-[#F5F5F2]">{intg.name}</p>
                        <Badge variant={intg.connected ? 'success' : 'default'}>
                          {intg.connected ? 'Connected' : 'Standby'}
                        </Badge>
                      </div>
                      <p className="text-xs text-[#A5A7AC] mt-1">{intg.desc}</p>
                    </div>
                    <Button
                      size="sm"
                      variant={intg.connected ? 'secondary' : 'primary'}
                      onClick={() => {
                        setIntegrations((prev) =>
                          prev.map((item) =>
                            item.id === intg.id
                              ? { ...item, connected: !item.connected }
                              : item,
                          ),
                        );
                        pushToast({
                          title: intg.connected ? `${intg.name} disconnected` : `${intg.name} connected`,
                          tone: 'info',
                        });
                      }}
                    >
                      {intg.connected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </motion.div>
  );
}
