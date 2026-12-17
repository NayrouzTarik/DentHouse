const REVIEW_KEY_PREFIX = 'review:';
const DEFAULT_INBOX_PIN = '2026';
const MAX_BODY_BYTES = 200_000;
const MAX_PHOTO_CHARS = 65_000;

interface StoredReviewRecord {
  id: string;
  createdAt: string;
  displayDate: string;
  rating: number;
  name: string;
  country: string;
  treatment: string;
  tags: string[];
  review: string;
  permission: 'YES' | 'NO';
  photoDataUrl?: string;
}

function jsonResponse(payload: unknown, status = 200): Response {
  return Response.json(payload, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

async function verifyPin(provided: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [providedBuf, expectedBuf] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(provided)),
    crypto.subtle.digest('SHA-256', encoder.encode(expected)),
  ]);
  const a = new Uint8Array(providedBuf);
  const b = new Uint8Array(expectedBuf);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

function isValidReviewId(id: string): boolean {
  return /^rev-[a-zA-Z0-9_-]{4,80}$/.test(id);
}

function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function sanitizeReviewInput(raw: Record<string, unknown>): StoredReviewRecord | null {
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 100) : '';
  const review = typeof raw.review === 'string' ? raw.review.trim().slice(0, 2500) : '';
  const treatment = typeof raw.treatment === 'string' ? raw.treatment.trim().slice(0, 200) : '';

  if (!name || !review || !treatment) {
    return null;
  }

  const now = new Date();
  const reverseTs = String(Math.max(0, 9_999_999_999_999 - now.getTime())).padStart(13, '0');
  const randomSuffix = crypto.randomUUID().replace(/-/g, '').slice(0, 10);
  const id = `rev-${reverseTs}-${randomSuffix}`;
  const createdAt = now.toISOString();

  const rawDate = typeof raw.displayDate === 'string' ? raw.displayDate.trim().slice(0, 40) : '';
  const displayDate = rawDate || formatDisplayDate(createdAt);

  const rawRating = Number(raw.rating);
  const rating = Number.isFinite(rawRating) ? Math.min(5, Math.max(1, Math.round(rawRating))) : 5;

  const country = typeof raw.country === 'string' ? raw.country.trim().slice(0, 80) : '';
  const tags = Array.isArray(raw.tags)
    ? raw.tags
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, 12)
    : [];

  const permission: 'YES' | 'NO' =
    typeof raw.permission === 'string' && raw.permission.trim().toUpperCase() === 'YES'
      ? 'YES'
      : 'NO';

  const photoCandidate = typeof raw.photoDataUrl === 'string' ? raw.photoDataUrl.trim() : '';
  const photoDataUrl =
    photoCandidate.startsWith('data:image/') && photoCandidate.length <= MAX_PHOTO_CHARS
      ? photoCandidate
      : undefined;

  return {
    id,
    createdAt,
    displayDate,
    rating,
    name,
    country,
    treatment,
    tags,
    review,
    permission,
    ...(photoDataUrl ? { photoDataUrl } : {}),
  };
}

async function listAllReviews(kv: KVNamespace): Promise<StoredReviewRecord[]> {
  const allKeys: string[] = [];
  let cursor: string | undefined;

  do {
    const page = await kv.list({
      prefix: REVIEW_KEY_PREFIX,
      limit: 500,
      ...(cursor ? { cursor } : {}),
    });
    for (const entry of page.keys) {
      allKeys.push(entry.name);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && allKeys.length < 1000);

  if (allKeys.length === 0) {
    return [];
  }

  const results: StoredReviewRecord[] = [];
  for (let i = 0; i < allKeys.length; i += 100) {
    const chunk = allKeys.slice(i, i + 100);
    const values = await kv.get<StoredReviewRecord>(chunk, 'json');
    for (const key of chunk) {
      const item = values.get(key);
      if (item && typeof item === 'object' && typeof item.review === 'string') {
        results.push(item);
      }
    }
  }

  results.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  return results;
}

async function handleReviewsApi(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const expectedPin = env.INBOX_PIN || DEFAULT_INBOX_PIN;

  if (request.method === 'POST') {
    const contentLength = Number(request.headers.get('content-length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
    }

    let rawBody: string;
    try {
      rawBody = await request.text();
    } catch {
      return jsonResponse({ ok: false, error: 'Could not read request body.' }, 400);
    }

    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Payload too large.' }, 413);
    }

    let parsed: Record<string, unknown>;
    try {
      const candidate = JSON.parse(rawBody || '{}');
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
      }
      parsed = candidate as Record<string, unknown>;
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON payload.' }, 400);
    }

    // Honeypot check: return success silently without persisting spam
    if (typeof parsed.website === 'string' && parsed.website.trim() !== '') {
      return jsonResponse({ ok: true, id: 'accepted' }, 200);
    }

    const record = sanitizeReviewInput(parsed);
    if (!record) {
      return jsonResponse(
        { ok: false, error: 'Please fill in your name, treatment received, and review.' },
        400
      );
    }

    await env.REVIEWS_KV.put(`${REVIEW_KEY_PREFIX}${record.id}`, JSON.stringify(record));
    console.log(
      JSON.stringify({
        event: 'review_saved',
        id: record.id,
        treatment: record.treatment,
        rating: record.rating,
      })
    );

    return jsonResponse({ ok: true, id: record.id, review: record }, 201);
  }

  if (request.method === 'GET') {
    const pin = (url.searchParams.get('pin') || request.headers.get('x-clinic-pin') || '').trim();
    if (!pin || !(await verifyPin(pin, expectedPin))) {
      return jsonResponse({ ok: false, error: 'Invalid PIN' }, 401);
    }

    const reviews = await listAllReviews(env.REVIEWS_KV);
    return jsonResponse({ ok: true, reviews, storage: 'cloudflare-kv' }, 200);
  }

  if (request.method === 'DELETE') {
    const pin = (url.searchParams.get('pin') || request.headers.get('x-clinic-pin') || '').trim();
    if (!pin || !(await verifyPin(pin, expectedPin))) {
      return jsonResponse({ ok: false, error: 'Invalid PIN' }, 401);
    }

    const id = (url.searchParams.get('id') || '').trim();
    if (!isValidReviewId(id)) {
      return jsonResponse({ ok: false, error: 'Invalid review ID.' }, 400);
    }

    await env.REVIEWS_KV.delete(`${REVIEW_KEY_PREFIX}${id}`);
    console.log(JSON.stringify({ event: 'review_deleted', id }));
    return jsonResponse({ ok: true, deletedId: id }, 200);
  }

  return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/reviews') {
      try {
        return await handleReviewsApi(request, env);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        console.error(
          JSON.stringify({
            event: 'api_reviews_error',
            method: request.method,
            error: message,
          })
        );
        return jsonResponse({ ok: false, error: 'Could not complete review request.' }, 500);
      }
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ ok: false, error: 'API endpoint not found' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
