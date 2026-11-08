import crypto from 'node:crypto';
import http from 'node:http';

const port = Number(process.env.PORT || 8787);
const adaReachBaseUrl = 'https://api.mobireach.com.bd';
const tokenState = {
  token: '',
  refreshToken: '',
  expiresAt: 0
};

function readBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];

    request.on('data', (chunk) => chunks.push(chunk));
    request.on('end', () => resolve(Buffer.concat(chunks)));
    request.on('error', reject);
  });
}

function verifyShopifyWebhook(rawBody, hmacHeader) {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;

  if (!secret) {
    return process.env.NODE_ENV !== 'production';
  }

  if (!hmacHeader) {
    return false;
  }

  const digest = crypto
    .createHmac('sha256', secret)
    .update(rawBody)
    .digest('base64');

  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(hmacHeader));
}

function normalizePhone(order) {
  const rawPhone = (
    order?.shipping_address?.phone ||
    order?.billing_address?.phone ||
    order?.customer?.phone ||
    order?.phone ||
    ''
  ).replace(/[^\d+]/g, '');

  if (!rawPhone) {
    return '';
  }

  if (rawPhone.startsWith('+880')) {
    return rawPhone.slice(1);
  }

  if (rawPhone.startsWith('880')) {
    return rawPhone;
  }

  if (rawPhone.startsWith('01')) {
    return `88${rawPhone}`;
  }

  return rawPhone;
}

function buildOrderMessage(order) {
  const orderName = order?.name || `#${order?.order_number || order?.id || ''}`;
  const total = order?.total_price ? `${order.total_price} ${order.currency || ''}`.trim() : 'your order total';

  return `ZARIYA: Thank you for your order ${orderName}. We received ${total}. We will contact you soon for confirmation.`;
}

async function sendSms({ phone, message }) {
  if (process.env.SMS_DRY_RUN === 'true') {
    console.log('[dry-run] SMS:', { phone, message });
    return;
  }

  const token = await getAdaReachToken();

  const response = await fetch(`${adaReachBaseUrl}/sms/send`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      sender: process.env.ADAREACH_SENDER_ID || 'ZARIYA',
      receiver: [phone],
      content: message,
      msgType: process.env.ADAREACH_MSG_TYPE || 'T',
      requestType: 'S',
      contentType: Number(process.env.ADAREACH_CONTENT_TYPE || 1)
    })
  });

  const result = await response.json().catch(async () => ({
    status: 'FAILED',
    description: await response.text()
  }));

  if (!response.ok) {
    throw new Error(`adaReach SMS API failed: ${response.status} ${JSON.stringify(result)}`);
  }

  if (result.status !== 'SUCCESS') {
    throw new Error(`adaReach SMS failed: ${JSON.stringify(result)}`);
  }

  console.log('adaReach SMS sent:', {
    phone,
    messageId: result.messageId,
    msgCost: result.msgCost,
    currentBalance: result.currentBalance
  });
}

async function getAdaReachToken() {
  if (tokenState.token && Date.now() < tokenState.expiresAt - 60_000) {
    return tokenState.token;
  }

  if (tokenState.refreshToken) {
    try {
      return await refreshAdaReachToken();
    } catch (error) {
      console.warn('adaReach token refresh failed, requesting a new token:', error.message);
    }
  }

  return requestAdaReachToken();
}

async function requestAdaReachToken() {
  const username = process.env.ADAREACH_USERNAME;
  const password = process.env.ADAREACH_PASSWORD;

  if (!username || !password) {
    throw new Error('Missing ADAREACH_USERNAME or ADAREACH_PASSWORD');
  }

  const response = await fetch(`${adaReachBaseUrl}/auth/tokens`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });

  const result = await response.json();

  if (!response.ok || !result.token) {
    throw new Error(`adaReach token request failed: ${response.status} ${JSON.stringify(result)}`);
  }

  saveAdaReachToken(result);
  return tokenState.token;
}

async function refreshAdaReachToken() {
  const response = await fetch(`${adaReachBaseUrl}/auth/token/refresh`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${tokenState.refreshToken}`
    }
  });

  const result = await response.json();

  if (!response.ok || !result.token) {
    throw new Error(`adaReach token refresh failed: ${response.status} ${JSON.stringify(result)}`);
  }

  saveAdaReachToken(result);
  return tokenState.token;
}

function saveAdaReachToken(result) {
  tokenState.token = result.token;
  tokenState.refreshToken = result.refresh_token || '';
  tokenState.expiresAt = Date.now() + 55 * 60 * 1000;
}

const server = http.createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ ok: true }));
    return;
  }

  if (request.method !== 'POST' || request.url !== '/webhooks/orders-create') {
    response.writeHead(404, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ error: 'Not found' }));
    return;
  }

  try {
    const rawBody = await readBody(request);
    const hmacHeader = request.headers['x-shopify-hmac-sha256'];

    if (!verifyShopifyWebhook(rawBody, hmacHeader)) {
      response.writeHead(401, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: 'Invalid Shopify webhook signature' }));
      return;
    }

    const order = JSON.parse(rawBody.toString('utf8'));
    const phone = normalizePhone(order);

    if (!phone) {
      console.warn('Order has no phone number:', order?.id || order?.name);
      response.writeHead(200, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ ok: true, skipped: 'missing_phone' }));
      return;
    }

    await sendSms({
      phone,
      message: buildOrderMessage(order)
    });

    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ ok: true }));
  } catch (error) {
    console.error(error);
    response.writeHead(500, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ error: 'Webhook processing failed' }));
  }
});

server.listen(port, () => {
  console.log(`SMS webhook server listening on http://localhost:${port}`);
});
