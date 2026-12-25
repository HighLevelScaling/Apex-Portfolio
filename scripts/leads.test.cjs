const assert = require('node:assert/strict');
const { test, beforeEach } = require('node:test');
const nodemailer = require('nodemailer');
const { POST } = require('../node_modules/.cache/lead-tests/app/api/leads/route.js');
const { adFatigue } = require('../node_modules/.cache/lead-tests/lib/ad-fatigue.js');
const { rememberVisit, visitAttribution } = require('../node_modules/.cache/lead-tests/lib/lead-attribution.js');
const Form = require('../node_modules/.cache/lead-tests/components/LeadCaptureForm.js').default;

const url = 'https://site.invalid/api/leads';
const email = 'visitor@example.org';
const body = JSON.stringify({ email });
const submit = (data = body, headers = {}) =>
  POST(new Request(url, { method: 'POST', headers, body: data, duplex: 'half' }));

let emails, webhooks, counters;
beforeEach((t) => {
  emails = [];
  webhooks = [];
  counters = new Map();
  Object.assign(process.env, {
    NODE_ENV: 'production',
    VERCEL: '1',
    UPSTASH_REDIS_REST_URL: 'https://redis.invalid',
    UPSTASH_REDIS_REST_TOKEN: 'test-token',
    LEAD_WEBHOOK_URL: 'https://webhook.invalid',
    LEAD_WEBHOOK_SECRET: '',
    SMTP_HOST: 'smtp.invalid',
    SMTP_USER: 'sender@example.org',
    SMTP_PASSWORD: 'test',
    LEAD_EMAIL_TO: ' inbox@example.org ',
    REQUIRE_LEAD_EMAIL: 'true',
    REQUIRE_LEAD_WEBHOOK: 'true',
  });
  t.mock.method(nodemailer, 'createTransport', () => ({
    sendMail: async (message) => emails.push(message),
  }));
  t.mock.method(global, 'fetch', async (target, options) => {
    if (String(target) === 'https://webhook.invalid') {
      webhooks.push(JSON.parse(options.body));
      return new Response();
    }
    assert.equal(String(target), 'https://redis.invalid/multi-exec');
    assert.equal(options.headers.Authorization, 'Bearer test-token');
    const commands = JSON.parse(options.body);
    const key = commands[0][1];
    assert.match(key, /^apex:leads:\d+:[a-f0-9]{64}$/);
    assert.deepEqual(commands, [['INCR', key], ['EXPIRE', key, 600]]);
    const count = (counters.get(key) ?? 0) + 1;
    counters.set(key, count);
    return Response.json([{ result: count }, { result: 1 }]);
  });
});

test('form sends only the page path, referrer origin and permitted campaign values', async (t) => {
  t.mock.method(require('react'), 'useState', () => ['', () => {}]);
  const location = new URL('https://site.invalid/start?token=private&utm_secret=private&utm_medium=ad#private');
  global.window = { location };
  global.document = { referrer: 'https://ref.invalid/private?token=private' };
  const FormData = global.FormData;
  global.FormData = class { get(key) { return key === 'email' ? email : null; } };
  t.after(() => {
    global.FormData = FormData;
    delete global.window;
    delete global.document;
  });
  global.fetch.mock.mockImplementation(async () => Response.json({ ok: true }));
  const form = Form({ source: 'embedded_project_intake' });
  await form.props.onSubmit({ preventDefault() {}, currentTarget: { reset() {} } });
  const [target, request] = global.fetch.mock.calls[0].arguments;
  assert.equal(target, '/api/leads');
  assert.equal(request.referrerPolicy, 'no-referrer');
  assert.doesNotMatch(request.body, /private/);
  const data = JSON.parse(request.body);
  assert.equal(data.page, '/start');
  assert.equal(data.referrer, 'https://ref.invalid');
  assert.deepEqual(data.utm, { utm_medium: 'ad' });
});

test('server filters direct requests before both delivery channels', async () => {
  const response = await submit(JSON.stringify({
    email,
    page: 'https://private.invalid/start?token=private#private',
    referrer: 'https://private:user@ref.invalid:8443/path?token=private#private',
    utm: {
      utm_source: ' search ', utm_medium: 'ad', utm_campaign: 'spring',
      utm_content: 'x'.repeat(200), utm_term: 'term', utm_secret: 'private',
    },
  }));
  assert.equal(response.status, 200);
  assert.equal(webhooks[0].lead.page, '/start');
  assert.equal(webhooks[0].lead.referrer, 'https://ref.invalid:8443');
  assert.deepEqual(webhooks[0].attribution.utm, {
    utm_source: 'search', utm_medium: 'ad', utm_campaign: 'spring',
    utm_content: 'x'.repeat(160), utm_term: 'term',
  });
  assert.equal(emails[0].to, 'inbox@example.org');
  assert.match(emails[0].text, /Page: \/start\nReferrer: https:\/\/ref.invalid:8443\n/);
  assert.doesNotMatch(JSON.stringify([webhooks, emails]), /private/);

  await submit(JSON.stringify({ email, page: '/path?private#private', referrer: 'data:,private', utm: [] }));
  assert.equal(webhooks[1].lead.page, '/path');
  assert.equal(webhooks[1].lead.referrer, '');
  assert.deepEqual(webhooks[1].attribution.utm, {});
});

test('malformed, non-object and invalid submissions never consume quota or deliver', async () => {
  for (const data of ['', '{', 'null', '[]', '1', 'true', '"string"', '{}']) {
    assert.equal((await submit(data)).status, 400);
  }
  assert.equal((await submit(JSON.stringify({ email, website: 'bot' }))).status, 200);
  assert.equal(counters.size + emails.length + webhooks.length, 0);
});

test('enforces the byte cap before parsing, even for streams without a reliable length', async () => {
  const limit = 16 * 1024;
  assert.equal((await submit(body, { 'content-length': String(limit + 1) })).status, 413);
  assert.equal((await submit('é'.repeat(limit / 2 + 1))).status, 413);
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(Buffer.from(body.padEnd(limit)));
      controller.enqueue(Buffer.from(' '));
    },
    cancel() { cancelled = true; },
  });
  assert.equal((await submit(stream, { 'content-length': '1' })).status, 413);
  assert.equal(cancelled, true);
  assert.equal(counters.size + emails.length + webhooks.length, 0);
  assert.equal((await submit(body.padEnd(limit))).status, 200);
});

test('both channels share one limit across concurrent requests, with IP and window isolation', async (t) => {
  const clock = t.mock.method(Date, 'now', () => 601000);
  const headers = { 'x-vercel-forwarded-for': '192.0.2.1' };
  const responses = await Promise.all(Array.from({ length: 10 }, (_, i) =>
    submit(JSON.stringify({ email: 'user' + i + '@example.org' }), {
      ...headers, 'x-forwarded-for': '192.0.2.' + i,
    })));
  assert.equal(responses.filter((r) => r.status === 200).length, 5);
  assert.equal(responses.filter((r) => r.status === 429 && r.headers.get('retry-after') === '599').length, 5);
  assert.equal(emails.length, 5);
  assert.equal(webhooks.length, 5);
  assert.equal((await submit(body, { 'x-vercel-forwarded-for': '192.0.2.2' })).status, 200);
  clock.mock.mockImplementation(() => 1200000);
  assert.equal((await submit(body, headers)).status, 200);
});

test('missing, broken or malformed shared counters block production delivery', async (t) => {
  t.mock.method(console, 'error', () => {});
  global.fetch.mock.mockImplementation(async () => Response.json([{ error: 'failed' }]));
  assert.equal((await submit()).status, 503);
  global.fetch.mock.mockImplementation(async () => new Response(null, { status: 500 }));
  assert.equal((await submit()).status, 503);
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.VERCEL;
  assert.equal((await submit()).status, 503);
  assert.equal(global.fetch.mock.callCount(), 2);
  assert.equal(nodemailer.createTransport.mock.callCount(), 0);
});

test('missing or blank recipient disables SMTP and respects required email delivery', async () => {
  delete process.env.LEAD_EMAIL_TO;
  process.env.REQUIRE_LEAD_EMAIL = 'false';
  const response = await submit();
  assert.equal(response.status, 200);
  assert.deepEqual((await response.json()).delivery.email, { configured: false, delivered: false });
  assert.equal(webhooks.length, 1);
  process.env.LEAD_EMAIL_TO = '  ';
  process.env.REQUIRE_LEAD_EMAIL = 'true';
  assert.equal((await submit()).status, 502);
  assert.equal(nodemailer.createTransport.mock.callCount(), 0);
});

test('a lead that no channel accepted is reported as failed', async (t) => {
  t.mock.method(console, 'error', () => {});
  process.env.REQUIRE_LEAD_EMAIL = 'false';
  process.env.REQUIRE_LEAD_WEBHOOK = 'false';
  delete process.env.LEAD_WEBHOOK_URL;
  assert.equal((await submit()).status, 200);
  nodemailer.createTransport.mock.mockImplementation(() => ({
    sendMail: async () => { throw new Error('smtp down'); },
  }));
  assert.equal((await submit()).status, 502);
  delete process.env.LEAD_EMAIL_TO;
  assert.equal((await submit()).status, 502);
});

test('the ad link reaches both channels and is escaped in the email', async () => {
  const adLink = 'shop.example/?a=1&b=<script>';
  assert.equal((await submit(JSON.stringify({ email, adLink }))).status, 200);
  assert.equal(webhooks[0].lead.adLink, adLink);
  assert.match(emails[0].html, /a=1&amp;b=&lt;script&gt;/);
  assert.doesNotMatch(emails[0].html, /<script>/);
});

test('campaign survives moving to another page, and storage failures are harmless', (t) => {
  const store = new Map();
  t.after(() => { delete global.window; delete global.document; });
  global.window = {
    location: new URL('https://site.invalid/?utm_source=dm&secret=private'),
    sessionStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
  };
  global.document = { referrer: 'https://ref.invalid/private' };
  rememberVisit();
  assert.doesNotMatch([...store.values()].join(), /private/);
  global.window.location = new URL('https://site.invalid/work');
  global.document.referrer = 'https://site.invalid/';
  rememberVisit();
  assert.deepEqual(visitAttribution(), { referrer: 'https://ref.invalid', utm: { utm_source: 'dm' } });
  delete global.window.sessionStorage;
  rememberVisit();
  assert.deepEqual(visitAttribution(), { referrer: '', utm: {} });
});

test('ad fatigue math agrees with counting clicks directly', () => {
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b)), `${a} != ${b}`);
  const simple = adFatigue({ spend: 1000, cpm: 10, bestCtr: 2, currentCtr: 1 });
  close(simple.bestCpc, 0.5);
  close(simple.currentCpc, 1);
  close(simple.lostClicks, 1000);
  close(simple.excessSpend, 500);
  for (const [spend, cpm, bestCtr, currentCtr] of [[5000, 12, 1.8, 1.1], [73, 3.3, 9, 0.2], [2e6, 41, 0.9, 0.89]]) {
    const r = adFatigue({ spend, cpm, bestCtr, currentCtr });
    const views = (spend / cpm) * 1000;
    const best = views * bestCtr / 100;
    const now = views * currentCtr / 100;
    close(r.lostClicks, best - now);
    close(r.currentCpc, spend / now);
    close(r.excessSpend, spend - now * (spend / best));
  }
  assert.equal(adFatigue({ spend: 1, cpm: 1, bestCtr: 1, currentCtr: 2 }).excessSpend, 0);
  for (const bad of [0, -1, NaN, Infinity, 101]) {
    assert.equal(adFatigue({ spend: 1, cpm: 1, bestCtr: 1, currentCtr: bad }), null);
  }
});
