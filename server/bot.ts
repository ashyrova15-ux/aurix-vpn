// AURIX: Telegram-бот и вход для сайта. Секрет BOT_TOKEN вводится в Supabase, в коде его нет.
const E = (k: string) => (Deno.env.get(k) || '').trim();
const SITE = 'https://aurixvpn.aurixvpnsupport.workers.dev/';
const BOT = 'aurixvpn_official_bot';
const HOOK = E('SUPABASE_URL') + '/functions/v1/aurix/hook';
type J = any;
// Цены: дни → звёзды. Менять вместе с plans в public/config.js. Одна звезда ≈ 1,64 ₽ для покупателя (декабрь 2026)
const STARS: Record<number, number> = { 1: 6, 30: 210 };
const TRIAL_DAYS = 3;

const TXT = {
  ru: { hi: n => `<b>${n}, это AURIX</b>\n\nОдна кнопка, чтобы включить и выключить VPN. Сервер выбирается сам.\n\nОткройте приложение, чтобы начать.`,
        open: 'Открыть AURIX', share: 'Пригласить друга', help: 'Поддержка',
        shareText: 'Пользуюсь AURIX. Присоединяйся по моей ссылке.',
        ask: 'Напишите вопрос прямо сюда, можно со скриншотом. Мы ответим в этом чате.',
        got: 'Получили. Ответим здесь.', login: 'Войти на сайт AURIX под вашим именем? Нажимайте «Да», только если вы сами только что открыли эту ссылку на сайте.', yes: 'Да, это я', in: 'Готово. Вернитесь на сайт.', old: 'Ссылка устарела. Откройте вход на сайте ещё раз.',
        get: 'Скачать для Android', app: 'Приложение AURIX для Android.\n\n1. Нажмите на файл, затем «Установить».\n2. Если телефон спросит, разрешите Telegram устанавливать приложения.\n3. Откройте AURIX и войдите через Telegram.\n\nУ вас iPhone? Там файл не подойдёт: откройте AURIX в Safari и выберите «На экран „Домой“».',
        renew: 'Продлить', d3: (d: string) => `Подписка AURIX закончится ${d}. Продлите заранее: дни прибавятся к оставшимся.`, d1: (d: string) => `Подписка AURIX закончится ${d}, осталось меньше суток.`, d0: () => 'Подписка AURIX закончилась. Продлите, чтобы снова подключаться.',
        mute: 'Не присылать новости', muted: 'Хорошо, новости больше не пришлём. Напоминания о подписке останутся. Вернуть новости: /news',
        unmute: 'Новости снова включены.',
        inv: (d: number) => `AURIX VPN: ${d === 1 ? '1 день' : d + ' дней'}`, invd: 'Разовая оплата, само ничего не продлевается. Дни прибавляются к оставшимся.', invno: 'Счёт устарел. Откройте AURIX и нажмите «Оплатить» ещё раз.',
        paid: (d: string) => `Оплата прошла. Подписка AURIX работает до ${d}.`, back: 'Мы вернули вам звёзды за подписку AURIX. Дни за эту оплату убраны.',
        terms: 'Условия AURIX появятся здесь до начала продаж.',
        off: 'Поддержка ещё настраивается. Напишите чуть позже.' },
  en: { hi: n => `<b>${n}, this is AURIX</b>\n\nOne button turns your VPN on and off. The server is picked for you.\n\nOpen the app to start.`,
        open: 'Open AURIX', share: 'Invite a friend', help: 'Support',
        shareText: 'I use AURIX. Join with my link.',
        ask: 'Send your question here, a screenshot helps. We will reply in this chat.',
        got: 'Got it. We will reply here.', login: 'Sign in to the AURIX site as you? Tap Yes only if you have just opened this link on the site yourself.', yes: 'Yes, it is me', in: 'Done. Go back to the site.', old: 'This link has expired. Start signing in on the site again.',
        get: 'Get the Android app', app: 'AURIX for Android.\n\n1. Tap the file, then Install.\n2. If asked, allow Telegram to install apps.\n3. Open AURIX and sign in with Telegram.\n\nOn iPhone this file will not work: open AURIX in Safari and choose Add to Home Screen.',
        renew: 'Extend', d3: (d: string) => `Your AURIX plan ends on ${d}. Extend early and the days add up.`, d1: (d: string) => `Your AURIX plan ends on ${d}, less than a day left.`, d0: () => 'Your AURIX plan has ended. Extend it to connect again.',
        mute: 'Stop news', muted: 'OK, no more news. Plan reminders will stay. Turn news back on: /news',
        unmute: 'News is on again.',
        inv: (d: number) => `AURIX VPN: ${d} ${d === 1 ? 'day' : 'days'}`, invd: 'One payment, nothing renews by itself. Days add to what you have left.', invno: 'This invoice has expired. Open AURIX and tap Pay again.',
        paid: (d: string) => `Payment received. Your AURIX plan is active until ${d}.`, back: 'We have refunded your Stars for AURIX. The days from that payment are removed.',
        terms: 'AURIX terms will be here before sales start.',
        off: 'Support is being set up. Please write a bit later.' },
  tk: { hi: n => `<b>${n}, bu AURIX</b>\n\nVPN-i bir düwme açýar we öçürýär. Serwer özi saýlanýar.\n\nBaşlamak üçin programmany açyň.`,
        open: 'AURIX-i açmak', share: 'Dostuňy çagyr', help: 'Goldaw',
        shareText: 'Men AURIX ulanýaryn. Salgym bilen goşul.',
        ask: 'Soragyňyzy şu ýere ýazyň, skrinşot hem bolýar. Şu çatda jogap bereris.',
        got: 'Aldyk. Şu ýerde jogap bereris.', login: 'AURIX saýtyna öz adyňyz bilen girmelimi? Bu salgyny saýtda ýaňy özüňiz açan bolsaňyz, «Hawa» basyň.', yes: 'Hawa, bu men', in: 'Taýýar. Saýta dolanyň.', old: 'Salgynyň möhleti gutardy. Saýtda täzeden girip görüň.',
        get: 'Android üçin ýüklemek', app: 'Android üçin AURIX.\n\n1. Faýla, soň «Gurnamak» düwmesine basyň.\n2. Telefon sorasa, Telegrama programma gurnamaga rugsat beriň.\n3. AURIX-i açyp, Telegram arkaly giriň.\n\niPhone-da bu faýl işlemeýär: AURIX-i Safari-de açyp, baş ekrana goşuň.',
        renew: 'Uzaltmak', d3: (d: string) => `AURIX ýazylyşyňyz ${d} gutarýar. Öňünden uzaltsaňyz, günler goşulýar.`, d1: (d: string) => `AURIX ýazylyşyňyz ${d} gutarýar, bir günden az galdy.`, d0: () => 'AURIX ýazylyşyňyz gutardy. Täzeden birikmek üçin uzaldyň.',
        mute: 'Habar ibermäň', muted: 'Bolýar, habar ibermeris. Ýazylyş ýatlatmalary galar. Habarlary açmak: /news',
        unmute: 'Habarlar täzeden açyldy.',
        inv: (d: number) => `AURIX VPN: ${d} gün`, invd: 'Bir gezeklik töleg, özi uzaldylmaýar. Günler galanlaryň üstüne goşulýar.', invno: 'Hasabyň möhleti gutardy. AURIX-i açyp, «Tölemek» düwmesine täzeden basyň.',
        paid: (d: string) => `Töleg geçdi. AURIX ýazylyşyňyz ${d} çenli işleýär.`, back: 'AURIX üçin ýyldyzlaryňyzy yzyna gaýtardyk. Şol tölegiň günleri aýryldy.',
        terms: 'AURIX şertleri satuw başlamazdan öň şu ýerde bolar.',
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
const enter = async (u: J, ref: number | null = null) => db('app_enter', { p_id: u.id, p_name: u.first_name || '', p_username: u.username || null, p_lang: u.language_code || 'ru', p_ref: ref });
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
/* ===== напоминания и рассылка ===== */
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const day = (ts: number, l: string) => l === 'tk' ? new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: '2-digit', timeZone: 'Europe/Samara' }).format(ts)
  : new Intl.DateTimeFormat(l === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', timeZone: 'Europe/Samara' }).format(ts);
// 403 = человек остановил бота: больше ему не пишем
async function deliver(id: J, method: string, body: J): Promise<boolean> {
  for (let i = 0; i < 2; i++) {
    const r = await api(method, { chat_id: id, ...body });
    if (r.ok) return true;
    if (r.error_code === 429 && i === 0) { await pause(Math.min(30, r.parameters?.retry_after || 3) * 1000); continue; }
    if (r.error_code === 403) await db('app_flag', { p_id: id, p_blocked: true });
    return false;
  }
  return false;
}
async function work() {
  const stop = Date.now() + 90000;
  for (const x of await db('app_due_take', { p_n: 200 }) || []) {
    const u = { language_code: x.lang }, t = say(u), l = String(x.lang).slice(0, 2);
    await deliver(x.id, 'sendMessage', { text: t['d' + x.kind](day(x.until, l)), reply_markup: { inline_keyboard: [[{ text: t.renew, web_app: { url: SITE + '?go=pay' } }]] } });
    await pause(45);
  }
  while (Date.now() < stop) {
    const list = await db('app_cast_take', { p_n: 50 }) || [];
    if (!list.length) break;
    const done: Record<string, { ok: J[]; bad: J[] }> = {};
    for (const x of list) {
      const t = say({ language_code: x.lang });
      const ok = await deliver(x.id, 'copyMessage', { from_chat_id: x.chat, message_id: x.msg, reply_markup: { inline_keyboard: [[{ text: t.open, web_app: { url: SITE } }], [{ text: t.mute, callback_data: 'mute' }]] } });
      const d = done[x.cast] ||= { ok: [], bad: [] };
      (ok ? d.ok : d.bad).push(x.id);
      await pause(45);
    }
    for (const [c, d] of Object.entries(done)) await db('app_cast_mark', { p_cast: Number(c), p_ok: d.ok, p_bad: d.bad });
  }
  for (const f of await db('app_cast_finish') || []) await send(f.chat, `Рассылка закончена. Дошло: ${f.sent} из ${f.all}.`);
}
const askNews = async (id: J) => { await db('app_cast_wait', { p_on: true }); return send(id, 'Пришлите одно сообщение для всех: текст, фото или видео с подписью. Сначала я покажу, как оно выглядит, и спрошу ещё раз.\n\nПередумали? Отправьте /cancel'); };

const askReply = (id: J, to: J) => send(id, `Напишите ответ, я передам его человеку.\n#id${to}`, { reply_markup: { force_reply: true, input_field_placeholder: 'Ваш ответ' } });

/* ===== оплата звёздами ===== */
// Telegram ждёт ответ 10 секунд, иначе отменит оплату
async function preCheckout(q: J) {
  let ok = false;
  try { ok = q.currency === 'XTR' && /^\d{1,15}$/.test(q.invoice_payload) && !!await db('app_pay_check', { p_payment: Number(q.invoice_payload), p_stars: q.total_amount }); } catch (e) { console.error((e as Error).message); }
  return api('answerPreCheckoutQuery', { pre_checkout_query_id: q.id, ok, ...(ok ? {} : { error_message: say(q.from).invno }) });
}
// Если база не ответит, здесь будет ошибка, и Telegram пришлёт сообщение об оплате ещё раз
async function paidStars(m: J) {
  const p = m.successful_payment;
  if (p.currency !== 'XTR') return;
  const r = /^\d{1,15}$/.test(p.invoice_payload) ? await db('app_stars_paid', { p_payment: Number(p.invoice_payload), p_charge: p.telegram_payment_charge_id, p_stars: p.total_amount }) : null;
  if (r && r.dup) return;
  const owner = await db('app_admin').catch(() => null), who = `${m.from.first_name || ''}${m.from.username ? ' @' + m.from.username : ''}\n#id${m.from.id}`;
  if (!r) { if (owner) await send(owner, `Пришла оплата ${p.total_amount} ⭐, но счёт не найден. Дни не добавлены, ответьте человеку.\n${who}`).catch(() => null); return; }
  await send(m.chat.id, say(m.from).paid(day(r.until, String(m.from.language_code || 'ru').slice(0, 2)))).catch(() => null);
  if (owner) await send(owner, `Оплата ${p.total_amount} ⭐, дней: ${r.days}\n${who}`).catch(() => null);
}

async function onUpdate(up: J) {
  const cb = up.callback_query;
  if (cb) {
    await api('answerCallbackQuery', { callback_query_id: cb.id });
    if (!cb.message) return;
    const chat = cb.message.chat.id, t = say(cb.from);
    if (cb.data === 'help') return send(chat, t.ask);
    if (cb.data === 'app') { if (!await sendApp(chat, cb.from)) await send(chat, SITE + 'app/AURIX.apk'); return; }
    if (cb.data === 'mute') { await db('app_flag', { p_id: cb.from.id, p_news: false }); return send(chat, t.muted); }
    const to = /^to_(\d{1,15})$/.exec(cb.data || '');
    if (to) return String(cb.from.id) === await db('app_admin') ? askReply(chat, to[1]) : undefined;
    const cast = /^cast_([yn])_(\d{1,15})$/.exec(cb.data || '');
    if (cast) {
      if (String(cb.from.id) !== await db('app_admin')) return;
      const n = await db('app_cast_go', { p_id: Number(cast[2]), p_yes: cast[1] === 'y' });
      await api('editMessageText', { chat_id: chat, message_id: cb.message.message_id, text: n < 0 ? 'Эта рассылка уже обработана.' : cast[1] === 'n' ? 'Рассылка отменена.' : `Отправляю. Людей: ${n}. Напишу, когда закончу.` });
      if (n >= 0 && cast[1] === 'y') await work();
      return;
    }
    const back = /^ref_([yn])_(\d{1,15})$/.exec(cb.data || '');
    if (back) {
      if (String(cb.from.id) !== await db('app_admin')) return;
      const edit = (text: string) => api('editMessageText', { chat_id: chat, message_id: cb.message.message_id, text });
      if (back[1] === 'n') return edit('Возврат отменён.');
      const p = await db('app_refund_get', { p_payment: Number(back[2]) });
      if (!p) return edit('Эта оплата уже возвращена.');
      const r = await api('refundStarPayment', { user_id: p.user, telegram_payment_charge_id: p.charge });
      if (!r.ok && !/ALREADY_REFUNDED/.test(r.description || '')) return edit('Telegram не вернул звёзды: ' + (r.description || 'ошибка') + '. Дни не тронуты.');
      await db('app_refund_done', { p_payment: Number(back[2]) });
      const u = await api('getChat', { chat_id: p.user });
      await send(p.user, say({ language_code: u.result?.language_code }).back);
      return edit(`Возвращено: ${p.stars} ⭐.`);
    }
    const code = (/^in_([0-9a-f]{24})$/.exec(cb.data || '') || [])[1];
    if (code) {
      await enter(cb.from);
      const ok = await db('app_login_ok', { p_code: code, p_user: cb.from.id });
      return api('editMessageText', { chat_id: chat, message_id: cb.message.message_id, text: ok ? t.in : t.old });
    }
    return;
  }
  const m = up.message;
  if (!m || m.chat.type !== 'private' || m.refunded_payment) return;
  const text = m.text || '', id = m.from.id, t = say(m.from);
  const start = /^\/start(?:\s+(\S+))?/.exec(text);
  if (start) {
    const a = start[1] || '', ref = /^ref_(\d{1,15})$/.exec(a), login = /^in_([0-9a-f]{24})$/.exec(a), own = /^own_([0-9a-f]{32})$/.exec(a);
    await enter(m.from, ref ? Number(ref[1]) : null);
    await db('app_flag', { p_id: id, p_blocked: false });
    if (login) return send(id, t.login, { reply_markup: { inline_keyboard: [[{ text: t.yes, callback_data: 'in_' + login[1] }]] } });
    if (own && await db('app_claim', { p_hash: await sha(own[1]), p_user: id })) return send(id, 'Вы владелец AURIX. Сюда будут приходить вопросы людей.\n\n/stats покажет, сколько людей и подписок.\n/gift ID дни подарит подписку, например: /gift ' + id + ' 30\n/news отправит сообщение всем');
    if (a === 'news' && String(id) === await db('app_admin')) return askNews(id);
    return hello(id, m.from);
  }
  if (/^\/id\b/.test(text)) return send(id, String(id));
  if (/^\/(help|paysupport)\b/.test(text)) return send(id, t.ask);
  if (/^\/terms\b/.test(text)) return send(id, t.terms);
  if (/^\/app\b/.test(text)) { if (!await sendApp(id, m.from)) await send(id, SITE + 'app/AURIX.apk'); return; }

  const admin = await db('app_admin');
  if (admin && String(id) === admin) {
    if (/^\/stats\b/.test(text)) {
      const s = await db('app_stats');
      return send(id, `Людей: ${s.users} (за сутки ${s.today})\nПодписок сейчас: ${s.active}\nПришли по приглашению: ${s.joined}\nБесплатных проб: ${s.trials ?? 0}\nОплат: ${s.paid}, звёзд: ${s.stars ?? 0} ⭐`);
    }
    if (/^\/gift\b/.test(text)) {
      const g = /^\/gift\s+(?:#?id)?(\d{1,15})\s+(\d{1,4})\s*$/i.exec(text);
      if (!g || !Number(g[2])) return send(id, 'Напишите номер человека и сколько дней подарить, например:\n/gift ' + id + ' 30\n\nПроще на странице владельца: нажмите на человека и выберите дни.');
      if (!await db('app_me', { p_id: Number(g[1]) })) return send(id, 'Такого человека нет: он ещё не запускал бота.');
      const until = await db('app_add_days', { p_id: Number(g[1]), p_days: Number(g[2]) });
      return send(id, 'Готово. Подписка до ' + String(until).slice(0, 10).split('-').reverse().join('.'));
    }
    if (/^\/refund\b/.test(text)) {
      const g = /^\/refund\s+(?:#?id)?(\d{1,15})\s*$/i.exec(text);
      if (!g) return send(id, 'Напишите номер человека, например:\n/refund ' + id);
      const p = await db('app_refund_find', { p_id: Number(g[1]) });
      if (!p) return send(id, 'У этого человека нет оплат звёздами.');
      return send(id, `Вернуть ${p.stars} ⭐ за последнюю оплату? Дни (${p.days}) уберутся.\n#id${g[1]}`, { reply_markup: { inline_keyboard: [[{ text: 'Вернуть', callback_data: 'ref_y_' + p.id }], [{ text: 'Отмена', callback_data: 'ref_n_' + p.id }]] } });
    }
    if (/^\/news\b/.test(text)) return askNews(id);
    if (/^\/cancel\b/.test(text)) return send(id, await db('app_cast_wait', { p_on: false }) ? 'Рассылка отменена.' : 'Отменять нечего.');
    // Можно и так: «#id123 текст» или просто «id123»
    const direct = !m.reply_to_message && /^#?id\s?(\d{4,15})[.,:]?(?:\s+([\s\S]+))?$/i.exec(text.trim());
    if (direct) {
      if (!direct[2]) return askReply(id, direct[1]);
      const r = await send(direct[1], direct[2]);
      return send(id, r.ok ? 'Отправлено.' : 'Не дошло: человек не запускал бота или остановил его.');
    }
    if (!m.reply_to_message && !text.startsWith('/') && await db('app_cast_wait', { p_on: false })) {
      const c = await db('app_cast_new', { p_chat: id, p_msg: m.message_id });
      if (!c.n) return send(id, 'Пока некому отправлять: кроме вас, в боте никого нет.');
      const p = await api('copyMessage', { chat_id: id, from_chat_id: id, message_id: m.message_id });
      if (!p.ok) return send(id, 'Такое сообщение бот переслать не может. Попробуйте текст, фото или видео: /news');
      return send(id, `Так это увидят люди. Отправить? Получателей: ${c.n}.`, { reply_markup: { inline_keyboard: [[{ text: 'Отправить всем', callback_data: 'cast_y_' + c.id }], [{ text: 'Отмена', callback_data: 'cast_n_' + c.id }]] } });
    }
    const src = m.reply_to_message, to = src && ((src.text || src.caption || '').match(/#id(\d+)/) || [])[1];
    if (!to) return send(id, 'Чтобы ответить человеку, нажмите кнопку «Ответить» под его сообщением. Чтобы написать всем, отправьте /news');
    const r = await api('copyMessage', { chat_id: to, from_chat_id: id, message_id: m.message_id });
    return send(id, r.ok ? 'Отправлено.' : 'Не дошло: человек, возможно, остановил бота.');
  }
  if (/^\/news\b/.test(text)) { await db('app_flag', { p_id: id, p_news: true }); return send(id, t.unmute); }
  if (!admin) return send(id, t.off);
  await api('copyMessage', { chat_id: admin, from_chat_id: id, message_id: m.message_id });
  await send(admin, `${m.from.first_name || ''}${m.from.username ? ' @' + m.from.username : ''}\n#id${id}`, { reply_markup: { inline_keyboard: [[{ text: 'Ответить', callback_data: 'to_' + id }]] } });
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
    if (up?.pre_checkout_query) { await preCheckout(up.pre_checkout_query); return plain('ok'); }
    if (up?.message?.successful_payment) { await paidStars(up.message); return plain('ok'); }
    if (up) (globalThis as J).EdgeRuntime.waitUntil(onUpdate(up).catch((e) => console.error(e.message)));
    return plain('ok');
  }
  if (path === '/tick' && req.method === 'POST') {
    if (!await db('app_tick_ok', { p_key: req.headers.get('x-aurix-tick') || '' })) return plain('no', 403);
    (globalThis as J).EdgeRuntime.waitUntil(work().catch((e) => console.error(e.message)));
    return plain('ok');
  }
  if (path === '/setup') {
    const r = await api('setWebhook', { url: HOOK, secret_token: await hookKey(), allowed_updates: ['message', 'callback_query', 'pre_checkout_query'] });
    if (!r.ok) return plain('Telegram не принял токен. Проверьте BOT_TOKEN.', 502);
    await api('setMyCommands', { commands: [{ command: 'start', description: 'Открыть AURIX' }, { command: 'app', description: 'Скачать для Android' }, { command: 'help', description: 'Поддержка' }] });
    const owner = await db('app_admin');
    if (owner) await api('setMyCommands', { scope: { type: 'chat', chat_id: Number(owner) }, commands: [{ command: 'start', description: 'Открыть AURIX' }, { command: 'stats', description: 'Сколько людей и подписок' }, { command: 'news', description: 'Написать всем' }, { command: 'gift', description: 'Подарить подписку: ID дни' }, { command: 'app', description: 'Скачать для Android' }] });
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
  if (path === '/pay' || path === '/trial') {
    const u = b.init ? await tgUser(String(b.init)) : null;
    const me = b.init ? (u && u.id ? await enter(u) : null) : token && await db('app_session', { p_token: await sha(token) });
    if (!me) return json({ error: 'auth' }, 401);
    if (path === '/trial') return json(await db('app_trial', { p_id: me.id, p_days: TRIAL_DAYS }) || { error: 'no' });
    const d = Number(b.days), stars = Object.hasOwn(STARS, d) ? STARS[d] : 0;
    if (!stars) return json({ error: 'bad' }, 400);
    const id = await db('app_pay_new', { p_id: me.id, p_days: d, p_stars: stars });
    if (!id) return json({ error: 'off' });
    const t = say({ language_code: ({ ru: 'ru', en: 'en', tm: 'tk' } as J)[b.lang] || u?.language_code });
    const r = await api('createInvoiceLink', { title: t.inv(d), description: t.invd, payload: String(id), provider_token: '', currency: 'XTR', prices: [{ label: t.inv(d), amount: stars }] });
    if (!r.ok) { console.error('createInvoiceLink', r.description); return json({ error: 'telegram' }, 502); }
    return json({ url: r.result });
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
