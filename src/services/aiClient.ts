export type ContentType =
  | 'proposal'
  | 'executive_brief'
  | 'client_email'
  | 'product_spec'
  | 'release_note';

export type WritingTone = 'editorial' | 'direct' | 'persuasive' | 'technical';
export type WritingLength = 'concise' | 'standard' | 'detailed';

export interface WriterGenerateInput {
  prompt: string;
  contentType: ContentType;
  tone: WritingTone;
  length: WritingLength;
}

export interface WriterGenerateResult {
  title: string;
  content: string;
  wordCount: number;
  mode: 'demo' | 'live';
}

export interface AssistantReplyResult {
  content: string;
  mode: 'demo' | 'live';
}

const TYPE_LABELS: Record<ContentType, string> = {
  proposal: 'Client Proposal',
  executive_brief: 'Executive Brief',
  client_email: 'Client Update Email',
  product_spec: 'Product Specification',
  release_note: 'Release Note',
};

const TONE_OPENERS: Record<WritingTone, string> = {
  editorial: 'Structured with clarity and measured pacing for decision-makers.',
  direct: 'Focused on immediate action, owners, and measurable outcomes.',
  persuasive: 'Framed around client value, risk reduction, and momentum.',
  technical: 'Specified with implementation boundaries, constraints, and acceptance criteria.',
};

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

const LIVE_AI_ENABLED = import.meta.env.VITE_ENABLE_LIVE_AI === 'true';

async function tryLiveProxy(
  payload: Record<string, unknown>,
  enabled = LIVE_AI_ENABLED,
): Promise<string | null> {
  if (!enabled) return null;
  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { content?: string; mode?: string };
    return typeof data.content === 'string' && data.content.length > 0
      ? data.content
      : null;
  } catch {
    return null;
  }
}

/**
 * Generates a structured draft. Routes through /api/ai when VITE_ENABLE_LIVE_AI=true,
 * otherwise runs in transparent local Demo Mode.
 */
export async function generateWriterDraft(
  input: WriterGenerateInput,
): Promise<WriterGenerateResult> {
  const topic = input.prompt.trim();
  const label = TYPE_LABELS[input.contentType];

  const liveContent = await tryLiveProxy({
    action: 'writer',
    prompt: topic,
    contentType: label,
    tone: input.tone,
    length: input.length,
  });

  if (liveContent) {
    return {
      title: `${label} — ${topic.slice(0, 40)}${topic.length > 40 ? '…' : ''}`,
      content: liveContent,
      wordCount: countWords(liveContent),
      mode: 'live',
    };
  }

  await new Promise((resolve) => window.setTimeout(resolve, 650));
  const opener = TONE_OPENERS[input.tone];

  const sections: string[] = [
    `# ${label}: ${topic.slice(0, 72)}${topic.length > 72 ? '...' : ''}`,
    ``,
    `> **Tone:** ${input.tone.toUpperCase()} · ${opener}`,
    ``,
    `## Overview`,
    `This ${label.toLowerCase()} addresses "${topic}". Rather than adding operational overhead, the approach consolidates deliverables into clear milestones with explicit ownership.`,
    ``,
    `## Key Recommendations`,
    `1. **Define Scope & Baseline:** Lock core deliverables and review criteria before execution begins.`,
    `2. **Sequence High-Leverage Work:** Prioritize blockers that unlock downstream design and engineering velocity.`,
    `3. **Maintain Transparent Cadence:** Ship weekly checkpoints with concise written summaries.`,
  ];

  if (input.length !== 'concise') {
    sections.push(
      ``,
      `## Execution Milestones`,
      `- **Phase 1 (Alignment):** Confirm requirements, stakeholder sign-off, and success criteria.`,
      `- **Phase 2 (Build & Review):** Deliver working increments with structured QA and feedback loops.`,
      `- **Phase 3 (Handoff):** Finalize documentation, verify edge cases, and transition to steady-state ops.`,
    );
  }

  if (input.length === 'detailed') {
    sections.push(
      ``,
      `## Risks & Mitigations`,
      `- **Scope Creep:** Guarded by written change-request checkpoints at each milestone.`,
      `- **Context Loss:** All decisions, briefs, and action items remain linked inside the Nexa workspace.`,
    );
  }

  sections.push(
    ``,
    `## Next Step`,
    `Confirm the milestone dates above so we can convert these deliverables into tracked workspace tasks.`,
  );

  const content = sections.join('\n');
  return {
    title: `${label} — ${topic.slice(0, 40)}${topic.length > 40 ? '…' : ''}`,
    content,
    wordCount: countWords(content),
    mode: 'demo',
  };
}

/**
 * Generates a contextual assistant reply, using /api/ai when live mode is enabled.
 */
export async function generateAssistantReply(
  prompt: string,
  context: { pendingTaskCount: number; urgentTaskTitles: string[] },
  options: { useLive?: boolean } = {},
): Promise<AssistantReplyResult> {
  const liveContent = await tryLiveProxy({
    action: 'assistant',
    prompt: `${prompt.trim()}\n\nWorkspace context: ${context.pendingTaskCount} pending tasks.`,
  }, options.useLive ?? LIVE_AI_ENABLED);

  if (liveContent) {
    return {
      mode: 'live',
      content: liveContent,
    };
  }

  await new Promise((resolve) => window.setTimeout(resolve, 600));

  const lower = prompt.toLowerCase();

  if (lower.includes('task') || lower.includes('urgent') || lower.includes('update')) {
    const urgentList =
      context.urgentTaskTitles.length > 0
        ? context.urgentTaskTitles.map((t) => `- **Urgent:** ${t}`).join('\n')
        : '- No urgent blockers currently flagged.';

    return {
      mode: 'demo',
      content: [
        `Here is a workspace snapshot based on your current local queue (**${context.pendingTaskCount} pending tasks**):`,
        ``,
        urgentList,
        ``,
        `**Suggested Client / Team Update:**`,
        `> "We are actively progressing on ${context.pendingTaskCount} deliverables this cycle. Priority focus is on closing today's urgent items before moving to next-sprint specs."`,
      ].join('\n'),
    };
  }

  if (lower.includes('agenda') || lower.includes('kickoff') || lower.includes('meeting')) {
    return {
      mode: 'demo',
      content: [
        `**Recommended 30-Minute Kickoff Agenda**`,
        ``,
        `1. **Goals & Success Criteria (5 min):** Align on the primary outcome for this sprint.`,
        `2. **Scope & Deliverables (10 min):** Walk through key milestones and owners.`,
        `3. **Risks & Dependencies (10 min):** Surface external blockers or missing assets early.`,
        `4. **Next 48 Hours (5 min):** Confirm immediate action items in Smart Tasks.`,
      ].join('\n'),
    };
  }

  return {
    mode: 'demo',
    content: [
      `I've structured a clear starting framework for **"${prompt.trim()}"**:`,
      ``,
      `- **Objective:** Clarify the concrete deliverable and audience before drafting.`,
      `- **Immediate Action:** Break the goal into 2–3 time-boxed tasks in Smart Tasks.`,
      `- **Drafting Tip:** Use **AI Writer** with *Direct* or *Editorial* tone to produce a shareable brief in seconds.`,
      ``,
      `_Note: This response is generated locally in Demo Mode. Live LLM responses will connect via server-side API in Phase 7._`,
    ].join('\n'),
  };
}
