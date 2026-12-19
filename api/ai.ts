import type { IncomingMessage, ServerResponse } from 'node:http';
import { checkRateLimit } from './_rateLimit.ts';

interface ApiRequest extends IncomingMessage {
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse;
  json?: (payload: unknown) => void;
}

interface AiRequestBody {
  action?: 'writer' | 'assistant';
  prompt?: string;
  contentType?: string;
  tone?: string;
  length?: string;
}

function sendJson(res: ApiResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress ?? 'unknown';
}

/**
 * Server-side AI proxy keeping provider API keys strictly off the client.
 */
export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const rate = checkRateLimit(getClientIp(req), 20, 60_000);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSeconds));
    sendJson(res, 429, {
      error: 'Rate limit exceeded. Please wait before sending another request.',
    });
    return;
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    sendJson(res, 503, {
      error: 'Live AI provider is not configured on the server.',
      fallback: 'demo',
    });
    return;
  }

  const body = (req.body ?? {}) as AiRequestBody;
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';

  if (prompt.length < 2 || prompt.length > 4000) {
    sendJson(res, 400, {
      error: 'Prompt must be between 2 and 4000 characters.',
    });
    return;
  }

  const action = body.action === 'writer' ? 'writer' : 'assistant';
  const systemPrompt =
    action === 'writer'
      ? `You are Nexa AI Writer. Produce a structured ${body.contentType ?? 'brief'} in a ${body.tone ?? 'editorial'} tone with ${body.length ?? 'standard'} length. Use clean Markdown.`
      : 'You are Nexa AI Assistant, a concise operational assistant for startups, freelancers, and agencies.';

  try {
    const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.5,
        max_tokens: 900,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!upstream.ok) {
      sendJson(res, 502, { error: 'Upstream AI provider returned an error.' });
      return;
    }

    const data = (await upstream.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();

    if (!content) {
      sendJson(res, 502, { error: 'Empty response from AI provider.' });
      return;
    }

    sendJson(res, 200, { content, mode: 'live' });
  } catch {
    sendJson(res, 500, { error: 'Unexpected server error while contacting AI provider.' });
  }
}
