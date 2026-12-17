const DEFAULT_REVIEWS_WEBHOOK =
  'https://script.google.com/macros/s/AKfycbypJ2Lygkr74CvZYtRd20mTwnJ5EiaYtoyQYJUZaYPV3MWMzrHCEYkP3uSlmXbIP5C0/exec';

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const webhookUrl = (env && env.REVIEWS_WEBHOOK_URL) || DEFAULT_REVIEWS_WEBHOOK;
  const reqUrl = new URL(request.url);
  const pin = reqUrl.searchParams.get('pin') || '';

  const sep = webhookUrl.includes('?') ? '&' : '?';
  const targetUrl = `${webhookUrl}${sep}action=get_reviews&pin=${encodeURIComponent(pin)}`;

  try {
    const upstream = await fetch(targetUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: { Accept: 'application/json' },
    });
    const text = await upstream.text();
    const parsed = JSON.parse(text);
    return jsonResponse(parsed, upstream.ok ? 200 : 502);
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err && err.message ? err.message : 'Failed to reach Google Sheet',
      },
      502
    );
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const webhookUrl = (env && env.REVIEWS_WEBHOOK_URL) || DEFAULT_REVIEWS_WEBHOOK;

  let bodyText = '';
  try {
    bodyText = await request.text();
    const parsedBody = JSON.parse(bodyText || '{}');
    if (!parsedBody || !parsedBody.name || !parsedBody.review) {
      return jsonResponse({ ok: false, error: 'Missing required review fields' }, 400);
    }
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  try {
    // Google Apps Script executes doPost then redirects (302) to script.googleusercontent.com
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: bodyText,
    });
    const text = await upstream.text();
    try {
      const parsed = JSON.parse(text);
      return jsonResponse(parsed, parsed && parsed.ok ? 200 : 502);
    } catch {
      return jsonResponse(
        {
          ok: false,
          error: 'Google Apps Script returned a non-JSON error page. Check deployment permissions (Anyone) and script code.',
        },
        502
      );
    }
  } catch (err) {
    return jsonResponse(
      {
        ok: false,
        error: err && err.message ? err.message : 'Network error forwarding review to Google Sheet',
      },
      502
    );
  }
}
