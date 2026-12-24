/* AURIX — настройки. Меняйте только этот файл. */
window.AURIX_CONFIG = {
  live: false,                 // false — «Скоро запуск», true — когда готовы сервер и оплата
  bot: 'aurixvpn_official_bot',// ник бота без @
  support: 'https://t.me/aurixvpn_official_bot',
  api: 'https://jcqiebpbkkljymqusfwv.supabase.co/functions/v1/aurix', // база AURIX: вход, подписка, друзья
  apk: 'app/AURIX.apk',        // приложение для Android
  ownerApi: 'https://jcqiebpbkkljymqusfwv.supabase.co/functions/v1/owner', // страница владельца
  siteUrl: '',                 // адрес сайта, если нужен свой домен (пусто = текущий адрес)

  // Цены. price — в рублях (примерно), stars — сколько звёзд спишется. Звёзды менять вместе со STARS в server/bot.ts
  plans: [
    { days: 1,  price: 10,  stars: 6 },
    { days: 30, price: 345, stars: 210 }
  ],
  trial: { days: 3 },          // бесплатно, один раз на человека (null — убрать)
  refDays: 3,                  // сколько дней дарим вам и другу (0 — не показывать)

  // Приложение, которое держит само VPN-соединение. Кнопка на сайте управляет им
  client: {
    name: 'INCY',
    scheme: 'incy',
    ios: 'https://apps.apple.com/app/incy/id6756943388',
    android: 'https://github.com/INCY-DEV/incy-platforms/releases',
    windows: 'https://github.com/INCY-DEV/incy-platforms/releases'
  },
  subBase: '',                 // начало ссылки-подписки, напр. https://sub.ваш-домен/  (появится вместе с сервером)
  statusUrl: '',               // адрес проверки «я подключён?», отвечает {"vpn":true}

  docs: { terms: '', privacy: '', refund: '' }
};
