const assert = require('node:assert/strict');
const { test, beforeEach } = require('node:test');
const nodemailer = require('nodemailer');
const { POST } = require('../node_modules/.cache/lead-tests/app/api/leads/route.js');
const { adFatigue } = require('../node_modules/.cache/lead-tests/lib/ad-fatigue.js');
const { rememberVisit, visitAttribution } = require('../node_modules/.cache/lead-tests/lib/lead-attribution.js');
const { leadLink, leadLinkError, LINK_REQUIRED_ERROR, LINK_INVALID_ERROR } = require('../node_modules/.cache/lead-tests/lib/lead-link.js');
const Form = require('../node_modules/.cache/lead-tests/components/LeadCaptureForm.js').default;

const url = 'https://site.invalid/api/leads';
const email = 'visitor@example.org';
const body = JSON.stringify({ email });
// The form always posts JSON. Pass a different content-type header to override.
const submit = (data = body, headers = {}) =>
  POST(new Request(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: data,
    duplex: 'half',
  }));
const delivered = () => counters.size + emails.length + webhooks.length;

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
  assert.equal((await submit(JSON.stringify({ email, apex_hp: 'bot' }))).status, 200);
  assert.equal(delivered(), 0);
});

// Call the form as a plain function, with its fields and page address stubbed.
function renderForm(t, props, fields = {}, address = 'https://site.invalid/audit') {
  const updates = [];
  t.mock.method(require('react'), 'useState', (initial) => [initial, (value) => updates.push(value)]);
  global.window = { location: new URL(address) };
  global.document = { referrer: '' };
  const FormData = global.FormData;
  global.FormData = class { get(key) { return fields[key] ?? null; } };
  t.after(() => {
    global.FormData = FormData;
    delete global.window;
    delete global.document;
  });
  global.fetch.mock.mockImplementation(async () => Response.json({ ok: true }));
  const form = Form(props);
  const inputs = [];
  (function walk(node) {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    if (node.type === 'input') inputs.push(node.props);
    walk(node.props?.children);
  })(form);
  const send = () => form.props.onSubmit({ preventDefault() {}, currentTarget: { reset() {} } });
  return { inputs, send, updates };
}

test('fix 1: an autofilled "website" value no longer drops a lead, the renamed trap still does', async (t) => {
  const response = await submit(JSON.stringify({ email, website: 'https://autofilled.example' }));
  assert.equal(response.status, 200);
  assert.ok((await response.json()).leadId);
  assert.equal(emails.length, 1);
  assert.equal(webhooks.length, 1);

  const trapped = await submit(JSON.stringify({ email, apex_hp: 'bot', website: '' }));
  assert.equal(trapped.status, 200);
  assert.deepEqual(await trapped.json(), { ok: true, queued: true });
  assert.equal(emails.length, 1);
  assert.equal(webhooks.length, 1);
  assert.equal(counters.size, 1);

  const { inputs, send } = renderForm(t, { source: 'audit_landing', askForLink: true }, {
    email, adLink: 'example.com', apex_hp: '',
  });
  assert.equal(inputs.filter((input) => input.name === 'website').length, 0);
  const trap = inputs.find((input) => input.name === 'apex_hp');
  assert.equal(trap.className, 'hidden');
  assert.equal(trap['aria-hidden'], 'true');
  assert.equal(trap.tabIndex, -1);
  assert.equal(trap.autoComplete, 'off');
  await send();
  const sent = JSON.parse(global.fetch.mock.calls.at(-1).arguments[1].body);
  assert.equal(sent.apex_hp, '');
  assert.equal('website' in sent, false);
});

const badLinks = [
  'not a link', 'localhost', 'http://localhost:3000', 'ftp://example.com/ad', 'javascript:alert(1)',
  'mailto:someone@example.com', 'someone@example.com', 'https://', '.com', 'example.',
  'example.com/' + 'x'.repeat(1000),
];

test('fix 2: one link check, shared by browser and server', () => {
  assert.equal(leadLink('  example.com/ads?id=1  '), 'https://example.com/ads?id=1');
  assert.equal(leadLink('http://shop.example.com'), 'http://shop.example.com/');
  assert.equal(leadLink('HTTPS://Example.com/Ad'), 'https://example.com/Ad');
  assert.equal(leadLink('example.com:8080/x'), 'https://example.com:8080/x');
  assert.equal(leadLink('example.com/' + 'x'.repeat(988)).length, 1008);
  for (const bad of [...badLinks, '', '   ', '\t\n', null, undefined, 5, {}]) {
    assert.equal(leadLink(bad), '', String(bad).slice(0, 40));
  }
  for (const blank of ['', '   ', '\t\n', null, undefined]) {
    assert.equal(leadLinkError(blank, true), LINK_REQUIRED_ERROR);
    assert.equal(leadLinkError(blank, false), '');
  }
  for (const required of [true, false]) {
    assert.equal(leadLinkError('example.com', required), '');
    for (const bad of [...badLinks, 5, {}]) assert.equal(leadLinkError(bad, required), LINK_INVALID_ERROR);
  }
});

test('fix 2: audit sources need a valid link on the server, and a bad link delivers nothing', async () => {
  for (const source of ['ad_studio_audit', 'audit_landing']) {
    for (const adLink of [undefined, null, '', '   ', '\t\n']) {
      const response = await submit(JSON.stringify({ email, source, adLink }));
      assert.equal(response.status, 400);
      assert.deepEqual(await response.json(), { ok: false, error: LINK_REQUIRED_ERROR });
    }
    for (const adLink of badLinks) {
      const response = await submit(JSON.stringify({ email, source, adLink }));
      assert.equal(response.status, 400, adLink.slice(0, 40));
      assert.deepEqual(await response.json(), { ok: false, error: LINK_INVALID_ERROR });
    }
  }
  assert.equal(delivered(), 0);

  // Other forms keep the link optional, but a supplied link must still be valid.
  for (const adLink of badLinks) {
    const response = await submit(JSON.stringify({ email, source: 'embedded_project_intake', adLink }));
    assert.equal(response.status, 400, adLink.slice(0, 40));
    assert.equal((await response.json()).error, LINK_INVALID_ERROR);
  }
  assert.equal(delivered(), 0);
  assert.equal((await submit(JSON.stringify({ email, source: 'embedded_project_intake', adLink: '  ' }))).status, 200);
  assert.equal(webhooks[0].lead.adLink, '');

  assert.equal((await submit(JSON.stringify({ email, source: 'audit_landing', adLink: ' example.com/ads?id=1 ' }))).status, 200);
  assert.equal(webhooks[1].lead.adLink, 'example.com/ads?id=1');
  assert.equal(webhooks[1].lead.source, 'audit_landing');
  assert.equal((await submit(JSON.stringify({ email, source: 'ad_studio_audit', adLink: 'https://example.com' }))).status, 200);
  assert.equal(emails.length, 3);
});

test('fix 2: the form shows link errors without sending, and sends a valid link', async (t) => {
  for (const [adLink, message] of [['   ', LINK_REQUIRED_ERROR], [null, LINK_REQUIRED_ERROR], ['not a link', LINK_INVALID_ERROR]]) {
    const { send, updates } = renderForm(t, { source: 'audit_landing', askForLink: true }, { email, adLink });
    await send();
    assert.deepEqual(updates, ['submitting', '', 'error', message]);
    assert.equal(global.fetch.mock.callCount(), 0);
  }

  const bad = renderForm(t, { source: 'embedded_project_intake' }, { email, adLink: 'not a link' });
  await bad.send();
  assert.deepEqual(bad.updates, ['submitting', '', 'error', LINK_INVALID_ERROR]);
  assert.equal(global.fetch.mock.callCount(), 0);

  const good = renderForm(t, { source: 'audit_landing', askForLink: true }, { email, adLink: 'example.com' });
  await good.send();
  assert.deepEqual(good.updates, ['submitting', '', 'success']);
  assert.equal(JSON.parse(global.fetch.mock.calls[0].arguments[1].body).adLink, 'example.com');

  // A server error reaches the visitor as written.
  const refused = renderForm(t, { source: 'embedded_project_intake' }, { email });
  global.fetch.mock.mockImplementation(async () =>
    Response.json({ ok: false, error: LINK_REQUIRED_ERROR }, { status: 400 }));
  await refused.send();
  assert.deepEqual(refused.updates, ['submitting', '', 'error', LINK_REQUIRED_ERROR]);
});

test('fix 3: the function limit covers the slowest rate limit plus SMTP path', async () => {
  const config = JSON.parse(require('node:fs').readFileSync(require('node:path').join(__dirname, '../vercel.json'), 'utf8'));
  assert.equal(config.functions['app/api/**'].maxDuration, 20);
  assert.equal((await submit()).status, 200);
  const smtp = nodemailer.createTransport.mock.calls[0].arguments[0];
  assert.deepEqual(
    [smtp.connectionTimeout, smtp.greetingTimeout, smtp.socketTimeout],
    [4000, 4000, 6000],
  );
  const worstCase = 2000 + smtp.connectionTimeout + smtp.greetingTimeout + smtp.socketTimeout;
  assert.ok(worstCase < config.functions['app/api/**'].maxDuration * 1000);
});

test('fix 4: only JSON posts are accepted', async () => {
  for (const type of ['text/plain', 'text/plain;charset=UTF-8', 'application/x-www-form-urlencoded', 'multipart/form-data; boundary=x', 'application/jsonp', '']) {
    const response = await submit(body, { 'content-type': type });
    assert.equal(response.status, 415, type);
    assert.equal((await response.json()).ok, false);
  }
  // No header given: fetch labels a string body as text/plain, bytes get no type at all.
  assert.equal((await POST(new Request(url, { method: 'POST', body }))).status, 415);
  const untyped = new Request(url, { method: 'POST', body: Buffer.from(body) });
  assert.equal(untyped.headers.get('content-type'), null);
  assert.equal((await POST(untyped)).status, 415);
  assert.equal(delivered(), 0);

  assert.equal((await submit(body, { 'content-type': 'Application/JSON; charset=utf-8' })).status, 200);
  assert.equal(emails.length, 1);
});

test('fix 4: cross-site posts are refused before the rate limit and delivery', async () => {
  const refused = [
    { origin: 'https://evil.invalid' },
    { origin: 'https://evil.invalid', host: 'site.invalid' },
    { origin: 'https://site.invalid.evil.invalid', host: 'site.invalid' },
    { origin: 'https://site.invalid:8443', host: 'site.invalid' },
    { origin: 'null', host: 'site.invalid' },
    { origin: '', host: 'site.invalid' },
    // The forwarded host is the public one, so it wins over the internal host.
    { origin: 'https://internal.invalid', host: 'internal.invalid', 'x-forwarded-host': 'site.invalid' },
    { 'sec-fetch-site': 'cross-site' },
    { 'sec-fetch-site': 'cross-site', origin: 'https://site.invalid', host: 'site.invalid' },
  ];
  for (const headers of refused) {
    const response = await submit(body, headers);
    assert.equal(response.status, 403, JSON.stringify(headers));
    assert.equal((await response.json()).ok, false);
  }
  assert.equal(delivered(), 0);

  const allowed = [
    {},
    { host: 'site.invalid' },
    { origin: 'https://site.invalid' },
    { origin: 'https://site.invalid', host: 'site.invalid', 'sec-fetch-site': 'same-origin' },
    { origin: 'https://Site.Invalid', host: 'site.invalid' },
    { origin: 'http://localhost:3000', host: 'localhost:3000' },
    { origin: 'https://site.invalid', host: 'internal.invalid', 'x-forwarded-host': 'site.invalid' },
    { 'sec-fetch-site': 'same-origin' },
    { 'sec-fetch-site': 'none' },
  ];
  for (const [i, headers] of allowed.entries()) {
    const response = await submit(body, { ...headers, 'x-vercel-forwarded-for': '192.0.2.' + i });
    assert.equal(response.status, 200, JSON.stringify(headers));
  }
  assert.equal(emails.length, allowed.length);
  assert.equal(webhooks.length, allowed.length);
});

test('fix 5: click IDs are remembered and delivered, other parameters never are', async (t) => {
  const long = 'c'.repeat(600);
  const response = await submit(JSON.stringify({
    email,
    utm: {
      utm_source: 'meta', utm_content: 'x'.repeat(200),
      fbclid: ' fb-1 ', gclid: long, msclkid: 'ms-1', ttclid: 'tt-1',
      dclid: 'private', twclid: 'private', token: 'private', fbclid2: 'private', gclid_extra: 'private',
    },
  }));
  assert.equal(response.status, 200);
  const expected = {
    utm_source: 'meta', utm_content: 'x'.repeat(160),
    fbclid: 'fb-1', gclid: 'c'.repeat(500), msclkid: 'ms-1', ttclid: 'tt-1',
  };
  assert.deepEqual(webhooks[0].attribution.utm, expected);
  assert.ok(emails[0].text.includes('UTM: ' + JSON.stringify(expected)));
  assert.match(emails[0].html, /fbclid/);
  assert.doesNotMatch(JSON.stringify([webhooks, emails]), /private/);

  const store = new Map();
  t.after(() => { delete global.window; delete global.document; });
  global.window = {
    location: new URL('https://site.invalid/?fbclid=fb-2&gclid=g-2&msclkid=ms-2&ttclid=tt-2&dclid=private&secret=private'),
    sessionStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
  };
  global.document = { referrer: '' };
  rememberVisit();
  assert.doesNotMatch([...store.values()].join(), /private/);
  global.window.location = new URL('https://site.invalid/audit');
  rememberVisit();
  const clickIds = { fbclid: 'fb-2', gclid: 'g-2', msclkid: 'ms-2', ttclid: 'tt-2' };
  assert.deepEqual(visitAttribution(), { referrer: '', utm: clickIds });

  const { send } = renderForm(t, { source: 'embedded_project_intake' }, { email }, 'https://site.invalid/audit');
  global.window.sessionStorage = { getItem: (k) => store.get(k) ?? null, setItem() {} };
  await send();
  assert.deepEqual(JSON.parse(global.fetch.mock.calls.at(-1).arguments[1].body).utm, clickIds);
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
