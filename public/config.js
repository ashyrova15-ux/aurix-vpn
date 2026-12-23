/* AURIX — настройки. Меняйте только этот файл. */
window.AURIX_CONFIG = {
  live: false,                 // true — когда готовы серверы, база и оплата. Пока false: сайт работает как демо
  bot: 'aurixvpn_official_bot',// ник бота без @
  support: 'https://t.me/aurixvpn_official_bot',
  api: 'https://jcqiebpbkkljymqusfwv.supabase.co/functions/v1/aurix', // база AURIX: вход, подписка, друзья
  apk: 'app/AURIX.apk',        // приложение для Android
  ownerApi: 'https://jcqiebpbkkljymqusfwv.supabase.co/functions/v1/owner', // страница владельца
  siteUrl: '',                 // адрес сайта, если нужен свой домен (пусто = текущий адрес)

  // Цены: пример, поменяйте на свои. price — в рублях, stars — в Telegram Stars
  plans: [
    { days: 30,  price: 450 },
    { days: 90,  price: 1210 },
    { days: 365, price: 4380 }
  ],
  trial: { days: 3, price: 10 }, // пробный период, один раз на человека (null — убрать)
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
