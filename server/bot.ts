// AURIX: Telegram-бот и вход для сайта. Секрет BOT_TOKEN вводится в Supabase, в коде его нет.
const E = (k: string) => (Deno.env.get(k) || '').trim();
const SITE = 'https://aurixvpn.aurixvpnsupport.workers.dev/';
const BOT = 'aurixvpn_official_bot';
const HOOK = E('SUPABASE_URL') + '/functions/v1/aurix/hook';
type J = any;

const TXT = {
  ru: { hi: n => `<b>${n}, это AURIX</b>\n\nОдна кнопка, чтобы включить и выключить VPN. Сервер выбирается сам.\n\nОткройте приложение, чтобы начать.`,
        open: 'Открыть AURIX', share: 'Пригласить друга', help: 'Поддержка',
        shareText: 'Пользуюсь AURIX. Присоединяйся по моей ссылке.',
        ask: 'Напишите вопрос прямо сюда, можно со скриншотом. Мы ответим в этом чате.',
        got: 'Получили. Ответим здесь.', login: 'Войти на сайт AURIX под вашим именем? Нажимайте «Да», только если вы сами только что открыли эту ссылку на сайте.', yes: 'Да, это я', in: 'Готово. Вернитесь на сайт.', old: 'Ссылка устарела. Откройте вход на сайте ещё раз.',
        get: 'Скачать для Android', app: 'Приложение AURIX для Android.\n\n1. Нажмите на файл, затем «Установить».\n2. Если телефон спросит, разрешите Telegram устанавливать приложения.\n3. Откройте AURIX и войдите через Telegram.\n\nУ вас iPhone? Там файл не подойдёт: откройте AURIX в Safari и выберите «На экран „Домой“».',
        off: 'Поддержка ещё настраивается. Напишите чуть позже.' },
  en: { hi: n => `<b>${n}, this is AURIX</b>\n\nOne button turns your VPN on and off. The server is picked for you.\n\nOpen the app to start.`,
        open: 'Open AURIX', share: 'Invite a friend', help: 'Support',
        shareText: 'I use AURIX. Join with my link.',
        ask: 'Send your question here, a screenshot helps. We will reply in this chat.',
        got: 'Got it. We will reply here.', login: 'Sign in to the AURIX site as you? Tap Yes only if you have just opened this link on the site yourself.', yes: 'Yes, it is me', in: 'Done. Go back to the site.', old: 'This link has expired. Start signing in on the site again.',
        get: 'Get the Android app', app: 'AURIX for Android.\n\n1. Tap the file, then Install.\n2. If asked, allow Telegram to install apps.\n3. Open AURIX and sign in with Telegram.\n\nOn iPhone this file will not work: open AURIX in Safari and choose Add to Home Screen.',
        off: 'Support is being set up. Please write a bit later.' },
  tk: { hi: n => `<b>${n}, bu AURIX</b>\n\nVPN-i bir düwme açýar we öçürýär. Serwer özi saýlanýar.\n\nBaşlamak üçin programmany açyň.`,
        open: 'AURIX-i açmak', share: 'Dostuňy çagyr', help: 'Goldaw',
        shareText: 'Men AURIX ulanýaryn. Salgym bilen goşul.',
        ask: 'Soragyňyzy şu ýere ýazyň, skrinşot hem bolýar. Şu çatda jogap bereris.',
        got: 'Aldyk. Şu ýerde jogap bereris.', login: 'AURIX saýtyna öz adyňyz bilen girmelimi? Bu salgyny saýtda ýaňy özüňiz açan bolsaňyz, «Hawa» basyň.', yes: 'Hawa, bu men', in: 'Taýýar. Saýta dolanyň.', old: 'Salgynyň möhleti gutardy. Saýtda täzeden girip görüň.',
        get: 'Android üçin ýüklemek', app: 'Android üçin AURIX.\n\n1. Faýla, soň «Gurnamak» düwmesine basyň.\n2. Telefon sorasa, Telegrama programma gurnamaga rugsat beriň.\n3. AURIX-i açyp, Telegram arkaly giriň.\n\niPhone-da bu faýl işlemeýär: AURIX-i Safari-de açyp, baş ekrana goşuň.',
        off: 'Goldaw heniz sazlanýar. Biraz soňrak ýazyň.' }
};
const say = (u: J) => (TXT as J)[(u.language_code || 'ru').slice(0, 2)] || TXT.ru;
const esc = (s: string) => String(s || '').replace(/[&<>]/g, (c) => (({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }) as J)[c]);

/* ===== база ===== */
function dbKey() { try { const k = JSON.parse(E('SUPABASE_SECRET_KEYS')); return k.default || Object.values(k)[0]; } catch { return E('SUPABASE_SERVICE_ROLE_KEY'); } }
async function db(fn: string, args: J = {}): Promise<J> {
  const k = dbKey() as string, h: J = { 'content-type': 'application/json', apikey: k };
  if (!k.startsWith('sb_')) h.authorization = 'Bearer ' + k;
  const r = await fetch(`${E('SUPABASE_URL')}/rest/v1/rpc/${fn}`, { method: 'POST', headers: h, body: JSON.stringify(args) });
  const t = await r.text();
  if (!r.ok) throw new Error(`db ${fn} ${r.status} ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}

/* ===== подписи ===== */
const enc = new TextEncoder();
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s: string) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const rnd = (n: number) => hex(crypto.getRandomValues(new Uint8Array(n)).buffer);
async function hmac(key: BufferSource, msg: string) {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', k, enc.encode(msg));
}
const hookKey = () => sha('aurix:' + E('BOT_TOKEN'));
// Данные из Telegram подписаны токеном бота, подделать чужой ID нельзя
async function tgUser(init: string): Promise<J> {
  const p = new URLSearchParams(init), hash = p.get('hash');
  p.delete('hash');
  const s = [...p].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  if (!hash || hex(await hmac(await hmac(enc.encode('WebAppData'), E('BOT_TOKEN')), s)) !== hash) return null;
  if (Date.now() / 1000 - Number(p.get('auth_date')) > 86400) return null;
  try { return JSON.parse(p.get('user') || 'null'); } catch { return null; }
}

/* ===== бот ===== */
async function api(method: string, body: J): Promise<J> {
  const r = await fetch(`https://api.telegram.org/bot${E('BOT_TOKEN')}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return r.json();
}
const send = (chat_id: J, text: string, more: J = {}) => api('sendMessage', { chat_id, text, ...more });
const enter = (u: J, ref: number | null = null) => db('app_enter', { p_id: u.id, p_name: u.first_name || '', p_username: u.username || null, p_lang: u.language_code || 'ru', p_ref: ref });
function menu(u: J) {
  const t = say(u), link = `https://t.me/${BOT}?start=ref_${u.id}`;
  return { inline_keyboard: [
    [{ text: t.open, web_app: { url: SITE } }],
    [{ text: t.share, url: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(t.shareText)}` }],
    [{ text: t.get, callback_data: 'app' }],
    [{ text: t.help, callback_data: 'help' }]] };
}
async function hello(chat: J, u: J) {
  const caption = say(u).hi(esc(u.first_name || 'Привет')), reply_markup = menu(u);
  const r = await api('sendPhoto', { chat_id: chat, photo: SITE + 'icons/cover.jpg', caption, parse_mode: 'HTML', reply_markup });
  if (!r.ok) await send(chat, caption, { parse_mode: 'HTML', reply_markup });
}
// Приложение для Android приходит файлом прямо в чат
async function sendApp(chat: J, u: J): Promise<boolean> {
  const t = say(u), f = await fetch(SITE + 'app/AURIX.apk?' + Date.now());
  if (!f.ok) return false;
  const d = new FormData();
  d.set('chat_id', String(chat));
  d.set('caption', t.app);
  d.set('document', new Blob([await f.arrayBuffer()], { type: 'application/vnd.android.package-archive' }), 'AURIX.apk');
  const r = await (await fetch(`https://api.telegram.org/bot${E('BOT_TOKEN')}/sendDocument`, { method: 'POST', body: d })).json();
  if (!r.ok) console.error('sendDocument', r.description);
  return !!r.ok;
}
async function onUpdate(up: J) {
  const cb = up.callback_query;
  if (cb) {
    await api('answerCallbackQuery', { callback_query_id: cb.id });
    if (!cb.message) return;
    const chat = cb.message.chat.id, t = say(cb.from);
    if (cb.data === 'help') return send(chat, t.ask);
    if (cb.data === 'app') { if (!await sendApp(chat, cb.from)) await send(chat, SITE + 'app/AURIX.apk'); return; }
    const code = (/^in_([0-9a-f]{24})$/.exec(cb.data || '') || [])[1];
    if (code) {
      await enter(cb.from);
      const ok = await db('app_login_ok', { p_code: code, p_user: cb.from.id });
      return api('editMessageText', { chat_id: chat, message_id: cb.message.message_id, text: ok ? t.in : t.old });
    }
    return;
  }
  const m = up.message;
  if (!m || m.chat.type !== 'private') return;
  const text = m.text || '', id = m.from.id, t = say(m.from);
  const start = /^\/start(?:\s+(\S+))?/.exec(text);
  if (start) {
    const a = start[1] || '', ref = /^ref_(\d{1,15})$/.exec(a), login = /^in_([0-9a-f]{24})$/.exec(a), own = /^own_([0-9a-f]{32})$/.exec(a);
    await enter(m.from, ref ? Number(ref[1]) : null);
    if (login) return send(id, t.login, { reply_markup: { inline_keyboard: [[{ text: t.yes, callback_data: 'in_' + login[1] }]] } });
    if (own && await db('app_claim', { p_hash: await sha(own[1]), p_user: id })) return send(id, 'Вы владелец AURIX. Сюда будут приходить вопросы людей.\n\n/stats покажет, сколько людей и подписок.\n/gift ID дни подарит подписку, например: /gift ' + id + ' 30');
    return hello(id, m.from);
  }
  if (/^\/id\b/.test(text)) return send(id, String(id));
  if (/^\/help\b/.test(text)) return send(id, t.ask);
  if (/^\/app\b/.test(text)) { if (!await sendApp(id, m.from)) await send(id, SITE + 'app/AURIX.apk'); return; }

  const admin = await db('app_admin');
  if (admin && String(id) === admin) {
    if (/^\/stats\b/.test(text)) {
      const s = await db('app_stats');
      return send(id, `Людей: ${s.users} (за сутки ${s.today})\nПодписок сейчас: ${s.active}\nПришли по приглашению: ${s.joined}\nОплат: ${s.paid}`);
    }
    if (/^\/gift\b/.test(text)) {
      const g = /^\/gift\s+(\d{1,15})\s+(\d{1,4})\s*$/.exec(text);
      if (!g || !Number(g[2])) return send(id, 'Напишите так: /gift ID дни');
      if (!await db('app_me', { p_id: Number(g[1]) })) return send(id, 'Такого человека нет: он ещё не запускал бота.');
      const until = await db('app_add_days', { p_id: Number(g[1]), p_days: Number(g[2]) });
      return send(id, 'Готово. Подписка до ' + String(until).slice(0, 10).split('-').reverse().join('.'));
    }
    const src = m.reply_to_message, to = src && ((src.text || src.caption || '').match(/#id(\d+)/) || [])[1];
    if (!to) return send(id, 'Чтобы ответить человеку, нажмите «Ответить» на сообщении с меткой #id.');
    const r = await api('copyMessage', { chat_id: to, from_chat_id: id, message_id: m.message_id });
    return send(id, r.ok ? 'Отправлено.' : 'Не дошло: человек, возможно, остановил бота.');
  }
  if (!admin) return send(id, t.off);
  await api('copyMessage', { chat_id: admin, from_chat_id: id, message_id: m.message_id });
  await send(admin, `${m.from.first_name || ''}${m.from.username ? ' @' + m.from.username : ''}\n#id${id}\nНажмите «Ответить» на это сообщение, чтобы написать человеку.`);
  return send(id, t.got);
}

/* ===== запросы ===== */
const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, x-aurix-token', 'access-control-allow-methods': 'POST, OPTIONS' };
const json = (x: J, status = 200) => new Response(JSON.stringify(x), { status, headers: { ...CORS, 'content-type': 'application/json', 'cache-control': 'no-store' } });
const plain = (s: string, status = 200) => new Response(s, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });

export async function handler(req: Request): Promise<Response> {
  const path = new URL(req.url).pathname.replace(/^.*\/aurix(?=\/|$)/, '') || '/';
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
  if (!E('BOT_TOKEN')) return plain('BOT_TOKEN ещё не добавлен.', 503);

  if (path === '/hook' && req.method === 'POST') {
    if (req.headers.get('x-telegram-bot-api-secret-token') !== await hookKey()) return plain('no', 403);
    const up = await req.json().catch(() => null);
    if (up) (globalThis as J).EdgeRuntime.waitUntil(onUpdate(up).catch((e) => console.error(e.message)));
    return plain('ok');
  }
  if (path === '/setup') {
    const r = await api('setWebhook', { url: HOOK, secret_token: await hookKey(), allowed_updates: ['message', 'callback_query'] });
    if (!r.ok) return plain('Telegram не принял токен. Проверьте BOT_TOKEN.', 502);
    await api('setMyCommands', { commands: [{ command: 'start', description: 'Открыть AURIX' }, { command: 'app', description: 'Скачать для Android' }, { command: 'help', description: 'Поддержка' }] });
    await api('setMyShortDescription', { short_description: 'AURIX VPN: одна кнопка, сервер выбирается сам.' });
    await api('setChatMenuButton', { menu_button: { type: 'web_app', text: 'AURIX', web_app: { url: SITE } } });
    return plain('Бот AURIX подключён. Откройте его в Telegram и нажмите /start.');
  }
  if (req.method !== 'POST') return plain('not found', 404);
  const b = await req.json().catch(() => ({})) || {};
  const token = req.headers.get('x-aurix-token') || '';
  if (path === '/me') {
    if (b.init) {
      const u = await tgUser(String(b.init));
      return u && u.id ? json(await enter(u)) : json({ error: 'auth' }, 401);
    }
    const me = token && await db('app_session', { p_token: await sha(token) });
    return me ? json(me) : json({ error: 'auth' }, 401);
  }
  if (path === '/app') {
    const u = b.init ? await tgUser(String(b.init)) : null;
    return u && u.id ? json({ ok: await sendApp(u.id, u) }) : json({ error: 'auth' }, 401);
  }
  if (path === '/login') {
    const code = rnd(12), secret = rnd(24);
    return await db('app_login_new', { p_code: code, p_secret: await sha(secret) }) ? json({ code, secret, url: `https://t.me/${BOT}?start=in_${code}` }) : json({ error: 'busy' }, 429);
  }
  if (path === '/login/check') {
    const t = rnd(32);
    const id = await db('app_login_take', { p_code: String(b.code || ''), p_secret: await sha(String(b.secret || '')), p_token: await sha(t) });
    return id ? json({ token: t, me: await db('app_me', { p_id: id }) }) : json({ wait: true });
  }
  if (path === '/logout') { if (token) await db('app_logout', { p_token: await sha(token) }); return json({ ok: true }); }
  return plain('not found', 404);
}
export const run = () => Deno.serve(async (r) => { try { return await handler(r); } catch (e) { console.error((e as Error).message); return json({ error: 'server' }, 500); } });
