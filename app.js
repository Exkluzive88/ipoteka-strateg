const CONFIG = {
  testMode: false, // Поставьте false перед релизом — тестовые кнопки исчезнут, а тестовый доступ очистится
  ymId: 114958647,
  tgUsername: "exkluzive",
  tgCommunityUrl: "https://t.me/applab_tools",
  vkLink: "https://vk.ru/applab_tools",
  rassrochkaUrl: "https://exkluzive88.github.io/rassrochka-strateg/",
  email: "Exklusive8@yandex.ru",
  authWorkerUrl: "https://falling-cell-4ae4.iaprogdev.workers.dev",
  yookassaEnabled: true,
  sbpPhone: "+7 (965) 615-78-11",
  sbpBanksLabel: "Сбер · Т-Банк · Озон · Яндекс Пэй",
  recipientName: "Хардиков Станислав Андреевич",
  recipientShort: "Хардиков С. А.",
  yoomoneyUrl: "https://yoomoney.ru/to/4100116359897456",
  cryptoBtc: "bc1qgw7x47ds7877vxsy2f6j3a4f44mrxt2usupg4kqg4cd48zxdmymst5pg4q",
  cryptoUsdt: "0xbb9b2fb5b1c1cee2deabea0857ccfbd6b7fc50cb"
};

const PARTNER_CONFIG = {
  insurance: {
    url: "https://ipoteka.pampadu.ru/index.html#dec0103c-ae66-438c-ad13-169e9ca43b48",
    tbankUrl: "https://trk.ppdu.ru/click/COxBfEly?erid=2SDnjcYxU4k&siteId=31998",
    soglasieUrl: "https://trk.ppdu.ru/click/E8WyZJHU?erid=2SDnje1MLvN&siteId=31998",
    bankRate: 0.009,     // ~0.9% средняя цена комплексного полиса в банке
    partnerRate: 0.005,  // ~0.5% средняя цена онлайн в аккредитованных страховых
    eridText: "Реклама · Партнёрские предложения АО «ТБанк Страхование», САО «Согласие» и сервиса подбора полисов"
  },
  deposit: {
    url: "https://trk.ppdu.ru/click/czxqVwe2?erid=2SDnjck9Tog&siteId=31560",
    rate: 14.0,          // Базовая ставка вклада для сравнения
    promoRate: 15.5,     // Приветственная ставка накопительного счёта «Сейв»
    keyRateCb: 21.0,     // Макс. ключевая ставка ЦБ за год (для расчёта необлагаемого лимита НДФЛ)
    eridText: "Реклама · АО «Яндекс Банк», лиц. ЦБ РФ № 3027"
  },
  refinance: {
    url: "https://trk.ppdu.ru/click/ppag76Lo?erid=2SDnjdZvBDW&siteId=31998",
    eridText: "Реклама · АО «Альфа-Банк», ген. лицензия ЦБ РФ № 1326"
  },
  pledge: {
    url: "https://trk.ppdu.ru/click/mdW6OLWK?erid=2SDnjccoXCN&siteId=31998",
    eridText: "Реклама · АО «Альфа-Банк», ген. лицензия ЦБ РФ № 1326"
  },
  kontur: {
    url: "", // Вставьте реферальную ссылку Контур.Недвижимость, когда подключите
    label: "Полная проверка объекта в Контур.Недвижимость ↗"
  }
};

function trackGoal(goalName, params) {
  try {
    if (typeof window.ym === 'function' && CONFIG.ymId) {
      window.ym(CONFIG.ymId, 'reachGoal', goalName, params || {});
    }
  } catch (e) {}
}

const BANK_URLS = {
  sber:  { name: "Сбербанк", url: "https://online.sberbank.ru/" },
  tbank: { name: "Т-Банк", url: "https://www.tbank.ru/mybank/" },
  ozon:  { name: "Озон Банк", url: "https://finance.ozon.ru/" },
  yapay: { name: "Яндекс Пэй", url: "https://bank.yandex.ru/" }
};

const MODULE_PRICES = { pdf: 49, strategy: 199, market: 149, audit: 129, tax: 299, bundle: 490 };

const BANK_META = {
  sber:  { shortName: "Сбер", color: "#229A41", textColor: "#fff", symbol: "✓", tip: "Сбербанк: расчёт процентов по фактическим дням (365/366) без переноса выходных, математическое округление до копеек. Порядок списания досрочки: сначала текущие %, затем отложенные %, остаток идёт в основной долг." },
  tbank: { shortName: "Т-Банк", color: "#FFCC00", textColor: "#000", symbol: "Т", tip: "Т-Банк: досрочка списывается в выбранный день (проценты за фактические дни + остаток в тело). Замена страховки по ПП РФ № 39 экономит до 60%." },
  vtb:   { shortName: "ВТБ", color: "#007AFF", textColor: "#fff", symbol: "В", tip: "ВТБ: держите на счёте «платёж + досрочку» к дате списания. Загружайте новый полис сторонней СК минимум за 14 дней до годовщины." },
  alfa:  { shortName: "Альфа", color: "#E53935", textColor: "#fff", symbol: "А", tip: "Альфа-Банк: при двух заявках на досрочку за один день исполняется только последняя. Объединяйте сумму в одну заявку." },
  domrf: { shortName: "ДОМ.РФ", color: "#30D158", textColor: "#000", symbol: "⌂", tip: "ДОМ.РФ: досрочное погашение в любой день с пересчётом по фактическим дням. По IT-ипотеке подтверждайте занятость каждые 6 месяцев." }
};

const BANK_FULL = { sber: "ПАО Сбербанк", tbank: "АО «ТБанк»", vtb: "Банк ВТБ (ПАО)", alfa: "АО «Альфа-Банк»", domrf: "АО «Банк ДОМ.РФ»" };

const BANK_DOSSIERS = {
  sber: [
    "<b>Порядок списания досрочки:</b> при взносе между датами платежа сначала гасятся набежавшие текущие проценты, затем весь пул отложенных процентов (если подключена опция 13 мес.), и только остаток уменьшает тело долга.",
    "<b>Раздельное округление 70/30:</b> в льготный период учтённые (70%) и отложенные (30%) проценты начисляются и округляются до копеек раздельно на каждую дату операции.",
    "<b>Замена страховки (ПП РФ № 39):</b> полис аккредитованной СК (рейтинг А− и выше) часто на 30–50% дешевле Домклик. Загрузите полис и чек минимум за 14 дней до годовщины.",
    "<b>«Ставка на снижение»:</b> после 13-го месяца доступно разовое снижение ставки вслед за ЦБ. После снижения проверьте в калькуляторе, выгоднее ли досрочка или вклад.",
    "<b>Снятие обременения:</b> после финального платежа закажите справку и погашение закладной в Домклик (5–14 рабочих дней)."
  ],
  tbank: [
    "<b>Гибкая дата досрочки:</b> вносите на следующий день после планового платежа — доля процентов минимальна, почти 100% уходит в тело.",
    "<b>Страховка на актуальный остаток (ПП РФ № 39):</b> при продлении контролируйте, чтобы страховая сумма учитывала сделанные досрочки.",
    "<b>Снятие залога:</b> после закрытия получите справку об отсутствии задолженности и проверьте снятие обременения выпиской ЕГРН."
  ],
  vtb: [
    "<b>Резервирование досрочки:</b> в базовых договорах досрочка исполняется в плановую дату — проверьте в приложении выбор ближайшего рабочего дня.",
    "<b>Замена «Мультиполиса» (ПП РФ № 39):</b> со 2-го года переходите в аккредитованную СК из реестра ВТБ с сохранением скидки к ставке.",
    "<b>Зарплатный дисконт:</b> проверьте п. 4 Индивидуальных условий при смене работодателя."
  ],
  alfa: [
    "<b>Правило 1 заявки в сутки:</b> две заявки за день отменяют первую — всегда объединяйте сумму в одну.",
    "<b>«Хочу ставку ниже»:</b> комиссия невозвратна при досрочном закрытии; считайте окупаемость против досрочки в 1-й месяц.",
    "<b>30-дневное окно по страховке:</b> фиксируйте входящий номер обращения при отправке полиса сторонней СК."
  ],
  domrf: [
    "<b>Статус заявки:</b> на следующий рабочий день после досрочки скачивайте новый график и проверяйте цель (срок/платёж).",
    "<b>Льготные программы (IT / Семейная):</b> по IT-ипотеке подтверждайте работу каждые 6 месяцев, чтобы ставка не выросла.",
    "<b>Полис сторонней СК (ПП РФ № 39):</b> загружайте через ЛК минимум за 14 дней до годовщины."
  ]
};

const STRAT_STEPS_5 = [
  "Сформировать резерв на 3 плановых платежа на накопительном счёте с ежедневным % — защита от кассового разрыва.",
  "Вносить досрочку на следующий день после списания планового платежа (минимум текущих процентов).",
  "Проверить в калькуляторе выше: досрочка или вклад с учётом необлагаемого лимита НДФЛ.",
  "За 14 дней до годовщины оформить страховку по ПП РФ № 39 строго на актуальный остаток долга.",
  "Перенести выбранный сценарий из симулятора выше в основной график и скачать напоминания в календарь."
];

const LEGAL_9_CHECKS = [
  {
    id: 0, title: "1. Свежая выписка ЕГРН с ЭЦП (1–3 дня)",
    desc: "Сверить собственников, доли, обременения, аресты и запрет регдействий.",
    flags: ['sec'],
    links: [{ label: "Росреестр ↗", url: "https://rosreestr.gov.ru/" }]
  },
  {
    id: 1, title: "2. Банкротство и долги продавца (ЕФРСБ / КАД / ФССП)",
    desc: "Риск оспаривания сделки при банкротстве продавца сохраняется 3 года.",
    flags: ['sec', 'poa'],
    links: [
      { label: "ЕФРСБ (Банкротство) ↗", url: "https://fedresurs.ru/" },
      { label: "ФССП (Долги) ↗", url: "https://fssp.gov.ru/iss/ip" },
      { label: "КАД Арбитр ↗", url: "https://kad.arbitr.ru/" }
    ]
  },
  {
    id: 2, title: "3. Нотариальное согласие супруга (ст. 35 СК РФ)",
    desc: "Обязательно, если квартира куплена в браке (даже при разводе менее 3 лет назад).",
    flags: ['married'],
    links: []
  },
  {
    id: 3, title: "4. Маткапитал (256-ФЗ) и справка СФР",
    desc: "Проверить, не использовался ли МК без выделения долей детям — главная причина расторжения сделок.",
    flags: ['kids'],
    links: [{ label: "Госуслуги (СФР) ↗", url: "https://www.gosuslugi.ru/" }]
  },
  {
    id: 4, title: "5. Архивная выписка, наследство и отказники от приватизации",
    desc: "Отказники от приватизации сохраняют пожизненное право проживания; по наследству проверьте круг наследников.",
    flags: ['heir', 'sec'],
    links: [{ label: "Реестр наследственных дел ФНП ↗", url: "https://notariat.ru/ru-ru/help/probate-cases/" }]
  },
  {
    id: 5, title: "6. Проверка доверенности и личности собственника",
    desc: "При сделке по доверенности проверьте её действие в реестре ФНП и проведите видеозвонок с собственником.",
    flags: ['poa'],
    links: [{ label: "Реестр доверенностей ФНП ↗", url: "https://www.reestr-dover.ru/" }]
  },
  {
    id: 6, title: "7. Долги по капремонту (ч. 3 ст. 158 ЖК РФ) и ЖКУ",
    desc: "Долг по взносам на капремонт по закону переходит к новому собственнику вместе с квартирой.",
    flags: ['sec'],
    links: []
  },
  {
    id: 7, title: "8. Перепланировка и план БТИ + дееспособность (ПНД/НД)",
    desc: "Неузаконенный перенос мокрых зон грозит отказом банка; справки ПНД/НД защищают по ст. 177 ГК РФ.",
    flags: ['sec', 'heir'],
    links: [{ label: "ГАС «Правосудие» ↗", url: "https://sudrf.ru/" }]
  },
  {
    id: 8, title: "9. Полная цена в ДКП и расчёты через аккредитив / СБР",
    desc: "Занижение лишает налогового вычета и защиты при расторжении сделки.",
    flags: [],
    links: []
  }
];

const RISK_FLAGS = [
  { id: 'sec', label: 'Вторичка', score: 15, note: 'Нужна полная проверка истории переходов права и архивная выписка.' },
  { id: 'married', label: 'Продавец в браке', score: 20, note: 'Обязательно нотариальное согласие супруга (ст. 35 СК РФ).' },
  { id: 'kids', label: 'Есть дети / МК', score: 25, note: 'Запросите справку СФР об остатке маткапитала и проверьте доли детей (256-ФЗ).' },
  { id: 'heir', label: 'Наследство / Приватизация', score: 25, note: 'Проверьте сроки наследства (3 года) и список отказников от приватизации.' },
  { id: 'poa', label: 'По доверенности', score: 30, note: 'КРИТИЧНЫЙ РИСК: проверьте доверенность в реестре ФНП и проведите видеозвонок с собственником.' }
];

const BARGAIN_DEFECTS = [
  { id: 'floor', label: '1-й / последний этаж', pct: 5, arg: 'расположение на крайнем этаже' },
  { id: 'view', label: 'Вид на дорогу / окна в окна', pct: 3, arg: 'шумная сторона / вид из окон' },
  { id: 'tech', label: 'Нужна замена электрики/труб', pct: 4, arg: 'необходимость капитальных вложений в коммуникации' },
  { id: 'stale', label: 'В продаже > 60 дней', pct: 3, arg: 'длительный срок экспозиции на рынке' },
  { id: 'alt', label: 'Обременение / альтернатива', pct: 2, arg: 'сложность альтернативной сделки / обременения' }
];

const REGION_PRICES = {
  msk: { name: "Москва", avgNew: 365000, avgSec: 285000, cianId: 1, dcHost: "domclick.ru", dcPath: "" },
  mo: { name: "Московская область", avgNew: 205000, avgSec: 162000, cianId: 4593, dcHost: "domclick.ru", dcPath: "moskovskaya-oblast/" },
  spb: { name: "Санкт-Петербург", avgNew: 255000, avgSec: 210000, cianId: 2, dcHost: "spb.domclick.ru", dcPath: "" },
  tatarstan: { name: "Татарстан (Казань)", avgNew: 215000, avgSec: 168000, cianId: 4777, dcHost: "kazan.domclick.ru", dcPath: "" },
  krasnodar: { name: "Краснодарский край", avgNew: 175000, avgSec: 142000, cianId: 4820, dcHost: "krasnodar.domclick.ru", dcPath: "" },
  ekb: { name: "Екатеринбург", avgNew: 158000, avgSec: 128000, cianId: 4743, dcHost: "ekaterinburg.domclick.ru", dcPath: "" },
  nsk: { name: "Новосибирск", avgNew: 148000, avgSec: 122000, cianId: 4897, dcHost: "novosibirsk.domclick.ru", dcPath: "" },
  nn: { name: "Нижний Новгород", avgNew: 172000, avgSec: 138000, cianId: 4885, dcHost: "nn.domclick.ru", dcPath: "" },
  rostov: { name: "Ростов-на-Дону", avgNew: 142000, avgSec: 118000, cianId: 4959, dcHost: "rostov-na-donu.domclick.ru", dcPath: "" },
  samara: { name: "Самара", avgNew: 132000, avgSec: 110000, cianId: 4966, dcHost: "samara.domclick.ru", dcPath: "" },
  ufa: { name: "Уфа", avgNew: 145000, avgSec: 116000, cianId: 176245, dcHost: "ufa.domclick.ru", dcPath: "" },
  other: { name: "Другой регион РФ (среднее)", avgNew: 128000, avgSec: 102000, cianId: 1, dcHost: "domclick.ru", dcPath: "" }
};

const MONTHS_RU = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const MONTHS_GEN = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
const FREQ_LABELS = { once: "Разово", monthly: "Ежемесячно", quarterly: "Раз в 3 мес.", halfyear: "Раз в полгода", yearly: "Раз в год" };
const GOAL_LABELS = { term: "Уменьшить срок", payment: "Уменьшить платёж", hybrid: "Гибрид" };
const DAY_COUNT_LABELS = { ACT_ACT: "По реальным дням в году (365/366)", ACT_365: "По 365 дням в году", "30_360": "Упрощённо (30 дней в мес.)" };
const ROUND_LABELS = { HALF_UP: "обычное математическое", HALF_EVEN: "банковское" };
const TODAY_ISO = new Date().toISOString().slice(0, 10);

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function numOr(val, fb = 0) { const n = Number(val); return Number.isFinite(n) ? n : fb; }

// === ТОЧНАЯ ДЕСЯТИЧНАЯ АРИФМЕТИКА В КОПЕЙКАХ (BigInt, БЕЗ BINARY FLOAT) ===
function divRoundBigInt(num, den, mode = 'HALF_UP') {
  if (den === 0n) return 0n;
  const neg = (num < 0n) !== (den < 0n);
  const a = num < 0n ? -num : num;
  const b = den < 0n ? -den : den;
  const q = a / b;
  const r = a % b;
  const twiceR = r * 2n;
  const inc = mode === 'HALF_EVEN' ? (twiceR > b || (twiceR === b && (q % 2n === 1n))) : (twiceR >= b);
  const res = inc ? q + 1n : q;
  return neg ? -res : res;
}

function rubToKop(val) {
  if (typeof val === 'bigint') return val;
  if (val === null || val === undefined || val === '') return 0n;
  const n = Number(String(val).replace(/\s+/g, '').replace(',', '.'));
  if (!Number.isFinite(n)) return 0n;
  return BigInt(Math.round(n * 100));
}

function kopToRub(kop) {
  return Number(kop) / 100;
}

function fmt(num) {
  const v = typeof num === 'bigint' ? kopToRub(num) : numOr(num, 0);
  return Math.round(v).toLocaleString('ru-RU') + ' ₽';
}

function fmtKop(kopOrRub) {
  const kop = typeof kopOrRub === 'bigint' ? kopOrRub : rubToKop(kopOrRub);
  const neg = kop < 0n;
  const abs = neg ? -kop : kop;
  const r = abs / 100n;
  const k = abs % 100n;
  return `${neg ? '−' : ''}${r.toLocaleString('ru-RU')},${k.toString().padStart(2, '0')} ₽`;
}

function rateToMicro(ratePct) {
  return BigInt(Math.max(0, Math.round(numOr(ratePct, 0) * 10000)));
}

function formatMonths(m) {
  const t = Math.max(0, Math.round(numOr(m, 0))), y = Math.floor(t / 12), r = t % 12, p = [];
  if (y > 0) p.push(y + (y === 1 ? ' год' : y < 5 ? ' года' : ' лет'));
  if (r > 0) p.push(r + ' мес.');
  return p.length ? p.join(' ') : '0 мес.';
}

function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }

function parseIsoDate(str) {
  if (str && /^\d{4}-\d{2}-\d{2}$/.test(str)) { const [y, m, d] = str.split('-').map(Number); return new Date(y, m - 1, d); }
  const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

function toIsoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addMonthsIso(iso, mAdd) {
  const d = parseIsoDate(iso);
  return toIsoDate(new Date(d.getFullYear(), d.getMonth() + mAdd, d.getDate()));
}

function addMonthsClamped(d, addM, day) {
  const baseM = d.getMonth() + Math.round(numOr(addM, 0));
  const y = d.getFullYear() + Math.floor(baseM / 12), m = ((baseM % 12) + 12) % 12;
  return new Date(y, m, Math.min(new Date(y, m + 1, 0).getDate(), Math.max(1, day || d.getDate())));
}

function diffCalendarDays(d1, d2) {
  return Math.round((Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate()) - Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate())) / 86400000);
}

function calcExactInterestKop(balKop, rateMicro, prevD, currD, dayCount = 'ACT_ACT', rounding = 'HALF_UP') {
  if (balKop <= 0n || rateMicro <= 0n) return 0n;
  const totalDays = diffCalendarDays(prevD, currD);
  if (totalDays <= 0) return 0n;

  if (dayCount === '30_360') {
    return divRoundBigInt(balKop * rateMicro * BigInt(totalDays), 1_000_000n * 360n, rounding);
  }

  let cur = new Date(prevD.getFullYear(), prevD.getMonth(), prevD.getDate());
  const end = new Date(currD.getFullYear(), currD.getMonth(), currD.getDate());
  const segs = [];

  while (cur < end) {
    const y = cur.getFullYear(), yEnd = new Date(y, 11, 31);
    let segEnd, diy;
    if (cur.getTime() === yEnd.getTime()) {
      const nyEnd = new Date(y + 1, 11, 31);
      segEnd = nyEnd < end ? nyEnd : end;
      diy = dayCount === 'ACT_365' ? 365n : (isLeap(y + 1) ? 366n : 365n);
    } else {
      segEnd = yEnd < end ? yEnd : end;
      diy = dayCount === 'ACT_365' ? 365n : (isLeap(y) ? 366n : 365n);
    }
    const days = BigInt(diffCalendarDays(cur, segEnd));
    if (days <= 0n) break;
    segs.push({ days, diy });
    cur = segEnd;
  }

  if (segs.length === 1) {
    return divRoundBigInt(balKop * rateMicro * segs[0].days, 1_000_000n * segs[0].diy, rounding);
  }
  const commonDen = 365n * 366n;
  let num = 0n;
  for (const s of segs) num += balKop * rateMicro * s.days * (commonDen / s.diy);
  return divRoundBigInt(num, 1_000_000n * commonDen, rounding);
}

function calcAnnuityKop(balKop, annualRatePct, months, rounding = 'HALF_UP') {
  if (balKop <= 0n || months <= 0) return 0n;
  const r = numOr(annualRatePct, 0) / 100 / 12;
  if (r <= 0) return divRoundBigInt(balKop, BigInt(months), rounding);
  const pwr = Math.pow(1 + r, months);
  if (!Number.isFinite(pwr) || pwr <= 1) return divRoundBigInt(balKop, BigInt(months), rounding);
  const exactRub = kopToRub(balKop) * (r * pwr) / (pwr - 1);
  return rubToKop(exactRub);
}

function calcRemainingMonthsKop(balKop, pmtKop, ratePct, fb) {
  if (balKop <= 0n) return 0;
  const bal = kopToRub(balKop), pmt = kopToRub(pmtKop);
  const r = numOr(ratePct, 0) / 100 / 12;
  if (r <= 0) return pmt > 0 ? Math.max(1, Math.ceil(bal / pmt)) : Math.max(1, fb);
  if (pmt <= bal * r * 1.0001) return Math.max(1, fb);
  const ratio = 1 - (bal * r) / pmt;
  if (ratio <= 0) return Math.max(1, fb);
  const n = -Math.log(ratio) / Math.log(1 + r);
  return (!Number.isFinite(n) || n <= 0) ? Math.max(1, fb) : Math.max(1, Math.min(600, Math.round(n)));
}

// Прогрессивная шкала НДФЛ РФ (13%–22%)
function calcProgressiveNdfl(annualIncome) {
  const inc = Math.max(0, numOr(annualIncome, 0));
  const brackets = [
    { limit: 2400000, rate: 0.13 },
    { limit: 5000000, rate: 0.15 },
    { limit: 20000000, rate: 0.18 },
    { limit: 50000000, rate: 0.20 },
    { limit: Infinity, rate: 0.22 }
  ];
  let prev = 0, tax = 0;
  for (const b of brackets) {
    if (inc <= prev) break;
    const part = Math.min(inc, b.limit) - prev;
    tax += part * b.rate;
    prev = b.limit;
  }
  return Math.round(tax);
}

function getMarginalNdflRate(annualIncome) {
  const inc = Math.max(0, numOr(annualIncome, 0));
  if (inc > 50000000) return 22;
  if (inc > 20000000) return 20;
  if (inc > 5000000) return 18;
  if (inc > 2400000) return 15;
  return 13;
}

let state = {
  deviceId: null,
  calcMode: 'simple',
  bank: 'sber', debt: 6000000, rate: 18.2, months: 240, loanStartDate: TODAY_ISO, payDay: 15, customPayment: null,
  dayCount: 'ACT_ACT', rounding: 'HALF_UP',
  sberReduced: false, sberAddon: 0.5, sberMonths: 13, sberDeferPct: 30,
  sberFirstInterestOnly: true, sberKeepShadowPmt: true,
  rateDropEnabled: false, rateDropDate: addMonthsIso(TODAY_ISO, 13), rateDropDateManual: false, rateDropAfter: 14.5, rateDropGoal: 'payment',
  promoEnabled: false, promoStartDate: TODAY_ISO, promoDateManual: false, promoMonths: 24, promoRate: 6.0, afterRate: 18.2,
  matcapEnabled: false, matcapAmount: 450000, matcapDate: TODAY_ISO, matcapGoal: 'term',
  earlyPayments: [], selectedYear: 'all',
  unlocked: {}, checks: {}, riskFlags: { sec: true }, bargainFlags: {}, donateAmt: 200,
  simOneTime: 0, simMonthly: 5000,
  depSum: 300000, depRate: 15.5, depFee: 250000, depDisc: 2.0,
  region: 'tatarstan', flatType: 'new', flatArea: 48, flatPrice: 8000000,
  hiddenDownPct: 20, repairPreset: 'cosmetic', hiddenRepair: 1440000,
  auditBuyer: '', auditAddress: '', auditAvans: 50000,
  taxPropPrice: 8000000, taxSalary: 120000, taxSpouses: false, taxUsedBody: false,
  insMode: '483fz', insPrice: 28000, insStart: TODAY_ISO, insClose: addMonthsIso(TODAY_ISO, 5), insCompany: '', insPolicyNum: '',
  verifyDate: TODAY_ISO, verifyBankBal: '', verifyBankInt: '', verifyBankDef: '',
  orderCode: null, devicesInfo: null
};

let lastBaseRun = null, lastRealRun = null, lastNoDropRun = null, activeOrder = null;

try {
  const saved = localStorage.getItem('ipoteka_strateg_v15') || localStorage.getItem('ipoteka_strateg_v14') || localStorage.getItem('ipoteka_strateg_v13');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (parsed && typeof parsed === 'object') state = { ...state, ...parsed };
  }
} catch (e) {}

(function loadFromUrlParams() {
  const p = new URLSearchParams(window.location.search);
  if (p.has('debt')) state.debt = Math.min(100000000, Math.max(10000, numOr(p.get('debt'), state.debt)));
  if (p.has('rate')) state.rate = Math.min(35, Math.max(0.1, numOr(p.get('rate'), state.rate)));
  if (p.has('m')) state.months = Math.min(360, Math.max(1, Math.round(numOr(p.get('m'), state.months))));
  if (p.has('bank') && Object.prototype.hasOwnProperty.call(BANK_META, p.get('bank'))) state.bank = p.get('bank');
  if (p.has('start') && /^\d{4}-\d{2}-\d{2}$/.test(p.get('start'))) state.loanStartDate = p.get('start');
  if (p.has('sber13')) { state.sberReduced = p.get('sber13') === '1'; if (state.sberReduced) state.calcMode = 'pro'; }
  if (p.has('rd') && p.get('rd') === '1') {
    state.rateDropEnabled = true; state.calcMode = 'pro';
    if (p.has('rdDate') && /^\d{4}-\d{2}-\d{2}$/.test(p.get('rdDate'))) { state.rateDropDate = p.get('rdDate'); state.rateDropDateManual = true; }
    if (p.has('rdRate')) state.rateDropAfter = Math.min(35, Math.max(0.1, numOr(p.get('rdRate'), state.rateDropAfter)));
  }
})();

if (!CONFIG.testMode && state.unlocked && typeof state.unlocked === 'object') {
  let cleaned = false;
  Object.keys(state.unlocked).forEach(k => {
    if (String(state.unlocked[k] || '').startsWith('test_')) { delete state.unlocked[k]; cleaned = true; }
  });
  if (cleaned) saveState();
}

if (!state.deviceId) state.deviceId = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
if (!state.loanStartDate) state.loanStartDate = TODAY_ISO;
if (!state.promoStartDate) state.promoStartDate = state.loanStartDate;
if (!state.rateDropDate) state.rateDropDate = addMonthsIso(state.loanStartDate, 13);
if (!state.matcapDate) state.matcapDate = state.loanStartDate;
if (!state.verifyDate) state.verifyDate = TODAY_ISO;
if (!state.rateDropGoal) state.rateDropGoal = 'payment';
if (!state.bargainFlags || typeof state.bargainFlags !== 'object') state.bargainFlags = {};

function saveState() { try { localStorage.setItem('ipoteka_strateg_v15', JSON.stringify(state)); } catch (e) {} }

function getLoanStartObj() { return parseIsoDate(state.loanStartDate); }
function getFirstPaymentDate(startD, payDay) {
  const day = Math.min(28, Math.max(1, Math.round(numOr(payDay, 15))));
  return startD.getDate() < day
    ? new Date(startD.getFullYear(), startD.getMonth(), day)
    : addMonthsClamped(new Date(startD.getFullYear(), startD.getMonth(), 1), 1, day);
}
function getPromoStartObj() { return parseIsoDate(state.promoStartDate || state.loanStartDate); }
function getPromoEndObj() { const s = getPromoStartObj(); return addMonthsClamped(s, Math.max(1, Math.round(numOr(state.promoMonths, 24))), s.getDate()); }
function getRateDropDateObj() { return parseIsoDate(state.rateDropDate || addMonthsIso(state.loanStartDate, 13)); }
function isSberReducedActive() { return state.bank === 'sber' && Boolean(state.sberReduced); }

function getRateForDate(targetD, includeRateDrop = true) {
  let r = Math.max(0.01, numOr(state.rate, 18.2));
  if (state.promoEnabled) {
    const s = getPromoStartObj(), e = getPromoEndObj();
    if (targetD >= s && targetD < e) r = numOr(state.promoRate, r);
    else if (targetD >= e) r = numOr(state.afterRate, r);
  }
  if (isSberReducedActive()) r += Math.max(0, numOr(state.sberAddon, 0.5));
  if (includeRateDrop && state.rateDropEnabled) {
    const dropD = getRateDropDateObj();
    if (targetD >= dropD) r = Math.max(0.1, numOr(state.rateDropAfter, r));
  }
  return Math.max(0.01, Number(r.toFixed(4)));
}

function isDateInPromo(targetD, mIdx) {
  if (isSberReducedActive() && mIdx <= Math.max(1, Math.round(numOr(state.sberMonths, 13)))) return true;
  if (!state.promoEnabled) return false;
  return targetD >= getPromoStartObj() && targetD < getPromoEndObj();
}

function expandPrepayments(epList, matcapOn, matcapAmt, matcapDateStr, matcapGoal, loanStart, maxDate, forceGoal = null) {
  const events = [];
  const stepMap = { once: 0, monthly: 1, quarterly: 3, halfyear: 6, yearly: 12 };
  const payDay = Math.min(28, Math.max(1, Math.round(numOr(state.payDay, 15))));

  if (matcapOn && numOr(matcapAmt, 0) > 0 && matcapDateStr) {
    const md = parseIsoDate(matcapDateStr);
    if (md > loanStart) {
      events.push({
        date: md,
        amountKop: rubToKop(matcapAmt),
        goal: forceGoal || (matcapGoal === 'payment' ? 'payment' : 'term'),
        isMatcap: true
      });
    }
  }

  (epList || []).forEach(ep => {
    const amtKop = rubToKop(ep.amount);
    if (amtKop <= 0n) return;
    const startD = (ep.exactDate && /^\d{4}-\d{2}-\d{2}$/.test(ep.exactDate))
      ? parseIsoDate(ep.exactDate)
      : new Date(Math.round(numOr(ep.year, new Date().getFullYear())), Math.round(numOr(ep.month, 0)), payDay);
    const step = stepMap[ep.freq] || 0;
    const goal = forceGoal || ep.goal || 'term';

    if (step === 0) {
      if (startD > loanStart) events.push({ date: startD, amountKop: amtKop, goal, isMatcap: false });
    } else {
      let cur = startD, g = 0;
      while (cur <= maxDate && g < 480) {
        if (cur > loanStart) events.push({ date: new Date(cur.getTime()), amountKop: amtKop, goal, isMatcap: false });
        g++;
        cur = addMonthsClamped(startD, step * g, startD.getDate());
      }
    }
  });

  return events.sort((a, b) => a.date - b.date);
}

// === НЕИЗМЕННОЕ ЯДРО РАСЧЁТА В КОПЕЙКАХ (BigInt) ===
function runLoanEngine(withPrepayments, overrideEpList, forceGoal = null, includeRateDrop = true, snapshotDateObj = null) {
  const P0Kop = rubToKop(Math.max(10000, numOr(state.debt, 6000000)));
  const n = Math.max(1, Math.min(480, Math.round(numOr(state.months, 240))));
  const payDay = Math.min(28, Math.max(1, Math.round(numOr(state.payDay, 15))));
  const dayCount = state.dayCount || 'ACT_ACT';
  const rounding = state.rounding || 'HALF_UP';

  const loanStart = getLoanStartObj();
  const firstPayDate = getFirstPaymentDate(loanStart, payDay);
  const maxDate = addMonthsClamped(firstPayDate, n + 24, payDay);

  const sberActive = isSberReducedActive();
  const sberRedMonths = Math.max(1, Math.round(numOr(state.sberMonths, 13)));
  const deferPct = Math.min(70, Math.max(1, numOr(state.sberDeferPct, 30)));
  const firstIntOnly = sberActive && Boolean(state.sberFirstInterestOnly);
  const useShadowPmt = sberActive && Boolean(state.sberKeepShadowPmt);
  const dropDateObj = (includeRateDrop && state.rateDropEnabled) ? getRateDropDateObj() : null;

  const initialRate = getRateForDate(firstPayDate, includeRateDrop);
  const autoPmtKop = calcAnnuityKop(P0Kop, initialRate, n, rounding);
  const hasCustomPmt = state.customPayment !== null && numOr(state.customPayment, 0) > 0;
  const initialBasePmtKop = hasCustomPmt ? rubToKop(state.customPayment) : autoPmtKop;

  const epList = overrideEpList !== undefined ? overrideEpList : state.earlyPayments;
  const events = withPrepayments
    ? expandPrepayments(epList, state.matcapEnabled, state.matcapAmount, state.matcapDate, state.matcapGoal, loanStart, maxDate, forceGoal)
    : [];

  let balKop = P0Kop;
  let shadowBalKop = P0Kop;
  let shadowActive = useShadowPmt;
  let regAccruedKop = 0n;
  let deferredLeftKop = 0n;
  let deferredMonthlyShareKop = 0n;
  let sberDeferredAccumulatedKop = 0n;
  let currentPmtKop = initialBasePmtKop;
  let prevRate = initialRate;
  let prevD = loanStart;
  let totalIntKop = 0n;
  let evIdx = 0;
  let rateDropApplied = false;
  let rateDropMeta = null;

  const schedule = [];
  const now = new Date();
  const todayStart = snapshotDateObj
    ? new Date(snapshotDateObj.getFullYear(), snapshotDateObj.getMonth(), snapshotDateObj.getDate())
    : new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let snapCaptured = false;
  let snapData = { balKop: P0Kop, regAccruedKop: 0n, deferredLeftKop: 0n, daysFromLast: 0, prepaidRegInPeriodKop: 0n, refDate: loanStart, rateNow: initialRate };

  for (let m = 1; m <= n + 60 && (balKop > 0n || deferredLeftKop > 0n); m++) {
    const currD = addMonthsClamped(firstPayDate, m - 1, payDay);
    const prevSchedD = m === 1 ? loanStart : addMonthsClamped(firstPayDate, m - 2, payDay);
    const origRem = Math.max(1, n - m + 1);
    const activeRate = getRateForDate(currD, includeRateDrop);
    const inPromo = isDateInPromo(currD, m);
    const isSberGraceMonth = sberActive && m <= sberRedMonths;
    let isRateDropRow = false;

    if (dropDateObj && !rateDropApplied && currD >= dropDateObj && balKop > 0n) {
      rateDropApplied = true;
      isRateDropRow = true;
      shadowActive = false;
      const rateBeforeDrop = getRateForDate(currD, false);
      const pmtBeforeDropKop = currentPmtKop + (sberActive && m > sberRedMonths ? deferredMonthlyShareKop : 0n);
      const effRem = Math.min(origRem, calcRemainingMonthsKop(balKop, currentPmtKop, prevRate, origRem));
      const newRecalcKop = calcAnnuityKop(balKop, activeRate, effRem, rounding);

      if (state.rateDropGoal === 'payment' || activeRate > prevRate) {
        currentPmtKop = newRecalcKop;
      }
      if (sberActive && m > sberRedMonths && deferredLeftKop > 0n) {
        const remForDef = state.rateDropGoal === 'term'
          ? calcRemainingMonthsKop(balKop, currentPmtKop, activeRate, effRem)
          : effRem;
        deferredMonthlyShareKop = divRoundBigInt(deferredLeftKop, BigInt(Math.max(1, remForDef)), rounding);
      }
      rateDropMeta = {
        dateObj: currD, monthIndex: m, balAtDrop: kopToRub(balKop),
        rateBefore: rateBeforeDrop, rateAfter: activeRate,
        pmtBefore: kopToRub(pmtBeforeDropKop),
        pmtAfter: kopToRub(currentPmtKop + (sberActive && m > sberRedMonths ? deferredMonthlyShareKop : 0n))
      };
    } else if (m > 1 && Math.abs(activeRate - prevRate) > 0.0001 && balKop > 0n) {
      shadowActive = false;
      const effRem = Math.min(origRem, calcRemainingMonthsKop(balKop, currentPmtKop, prevRate, origRem));
      currentPmtKop = calcAnnuityKop(balKop, activeRate, effRem, rounding);
      if (sberActive && m > sberRedMonths && deferredLeftKop > 0n) {
        deferredMonthlyShareKop = divRoundBigInt(deferredLeftKop, BigInt(Math.max(1, effRem)), rounding);
      }
    }

    if (sberActive && m === sberRedMonths + 1) {
      shadowActive = false;
      const effRem = Math.min(origRem, calcRemainingMonthsKop(balKop, currentPmtKop, activeRate, origRem));
      deferredMonthlyShareKop = deferredLeftKop > 0n ? divRoundBigInt(deferredLeftKop, BigInt(Math.max(1, effRem)), rounding) : 0n;
    }

    const regRateMicro = isSberGraceMonth ? rateToMicro(activeRate * (100 - deferPct) / 100) : rateToMicro(activeRate);
    const defRateMicro = isSberGraceMonth ? rateToMicro(activeRate * deferPct / 100) : 0n;
    const fullRateMicro = rateToMicro(activeRate);

   let shadowTargetCashKop = 0n;
  if (isSberGraceMonth && shadowActive) {
    // Теневой сниженный платёж Сбера 70/30: аннуитет от учитываемой ставки (например, 21.2% * 70% = 14.84%)
    const paidRatePct = activeRate * (100 - deferPct) / 100;
    const shadowMonths = Math.max(1, n - (firstIntOnly ? 1 : 0));
    shadowTargetCashKop = calcAnnuityKop(P0Kop, paidRatePct, shadowMonths, rounding);
  }

    let cursorD = prevD;
    let midRegPaidKop = 0n;
    let monthExtraKop = 0n, monthMatcapKop = 0n, monthExtraPrinKop = 0n, monthMatcapPrinKop = 0n;
    let monthDeferredAccruedKop = 0n, monthDeferredPrepaidKop = 0n, monthRegPrepaidKop = 0n;

    const accrueTo = (targetD) => {
      if (targetD <= cursorD || balKop <= 0n) return;
      const addReg = calcExactInterestKop(balKop, regRateMicro, cursorD, targetD, dayCount, rounding);
      const addDef = isSberGraceMonth ? calcExactInterestKop(balKop, defRateMicro, cursorD, targetD, dayCount, rounding) : 0n;
      regAccruedKop += addReg;
      deferredLeftKop += addDef;
      sberDeferredAccumulatedKop += addDef;
      monthDeferredAccruedKop += addDef;
      cursorD = targetD;
    };

    const applyPrepayEvent = (ev, remMonthsForRecalc, isMidMonth) => {
      let avail = ev.amountKop;
      let hitReg = 0n, hitDef = 0n, hitPrin = 0n;

      if (isMidMonth && regAccruedKop > 0n && avail > 0n) {
        hitReg = avail < regAccruedKop ? avail : regAccruedKop;
        regAccruedKop -= hitReg;
        avail -= hitReg;
        monthRegPrepaidKop += hitReg;
      }

      if (deferredLeftKop > 0n && avail > 0n) {
        hitDef = avail < deferredLeftKop ? avail : deferredLeftKop;
        deferredLeftKop -= hitDef;
        avail -= hitDef;
        monthDeferredPrepaidKop += hitDef;
      }

      if (avail > 0n && balKop > 0n) {
        hitPrin = avail < balKop ? avail : balKop;
        balKop -= hitPrin;
      }

      if (isMidMonth && hitPrin === 0n) {
        midRegPaidKop += hitReg;
      }

      const applied = hitReg + hitDef + hitPrin;
      if (ev.isMatcap) { monthMatcapKop += applied; monthMatcapPrinKop += hitPrin; }
      else { monthExtraKop += applied; monthExtraPrinKop += hitPrin; }

      if (balKop > 0n) {
        const remM = Math.max(1, remMonthsForRecalc);
        if (ev.goal === 'payment') {
          shadowActive = false;
          currentPmtKop = calcAnnuityKop(balKop, activeRate, remM, rounding);
        } else if (ev.goal === 'hybrid') {
          shadowActive = false;
          const newP = calcAnnuityKop(balKop, activeRate, remM, rounding);
          if (newP < currentPmtKop) currentPmtKop = currentPmtKop - divRoundBigInt(currentPmtKop - newP, 2n, rounding);
        }
        if (sberActive && m > sberRedMonths) {
          const effNow = Math.max(1, Math.min(remM, calcRemainingMonthsKop(balKop, currentPmtKop, activeRate, remM)));
          deferredMonthlyShareKop = deferredLeftKop > 0n ? divRoundBigInt(deferredLeftKop, BigInt(effNow), rounding) : 0n;
        }
      } else if (sberActive) {
        deferredMonthlyShareKop = 0n;
      }
    };

    const needSnapInPeriod = !snapCaptured && todayStart >= prevD && todayStart < currD;

    while (evIdx < events.length && events[evIdx].date < currD && (balKop > 0n || deferredLeftKop > 0n)) {
      const ev = events[evIdx];
      if (needSnapInPeriod && !snapCaptured && todayStart < ev.date) {
        const snapReg = regAccruedKop + calcExactInterestKop(balKop, regRateMicro, cursorD, todayStart, dayCount, rounding);
        const snapDef = deferredLeftKop + (isSberGraceMonth ? calcExactInterestKop(balKop, defRateMicro, cursorD, todayStart, dayCount, rounding) : 0n);
        snapData = {
          balKop, regAccruedKop: snapReg, deferredLeftKop: snapDef,
          daysFromLast: Math.max(0, diffCalendarDays(prevD, todayStart)),
          prepaidRegInPeriodKop: monthRegPrepaidKop, refDate: prevD, rateNow: activeRate
        };
        snapCaptured = true;
      }
      evIdx++;
      if (ev.date < cursorD) continue;
      accrueTo(ev.date);
      applyPrepayEvent(ev, origRem, true);
    }

    if (needSnapInPeriod && !snapCaptured) {
      const snapReg = regAccruedKop + calcExactInterestKop(balKop, regRateMicro, cursorD, todayStart, dayCount, rounding);
      const snapDef = deferredLeftKop + (isSberGraceMonth ? calcExactInterestKop(balKop, defRateMicro, cursorD, todayStart, dayCount, rounding) : 0n);
      snapData = {
        balKop, regAccruedKop: snapReg, deferredLeftKop: snapDef,
        daysFromLast: Math.max(0, diffCalendarDays(prevD, todayStart)),
        prepaidRegInPeriodKop: monthRegPrepaidKop, refDate: prevD, rateNow: activeRate
      };
      snapCaptured = true;
    }

    accrueTo(currD);

    let paidRegOnSchedKop = regAccruedKop;
    regAccruedKop = 0n;
    let defRegularPaidKop = 0n;
    let bodyRegKop = 0n;

    if (balKop <= 0n) {
      if (deferredLeftKop > 0n) { defRegularPaidKop = deferredLeftKop; deferredLeftKop = 0n; }
    } else {
      if (m === 1 && firstIntOnly) {
        bodyRegKop = 0n;
      } else if (isSberGraceMonth && shadowActive && shadowTargetCashKop > 0n) {
        const cashLeft = shadowTargetCashKop - (midRegPaidKop + paidRegOnSchedKop);
        bodyRegKop = cashLeft > 0n ? (cashLeft < balKop ? cashLeft : balKop) : 0n;
      } else {
        const fullPeriodInt = paidRegOnSchedKop + midRegPaidKop + monthDeferredAccruedKop;
        const periodDays = Math.max(1, diffCalendarDays(prevSchedD, currD));
        if (m === 1 && periodDays < 25) {
          const fullMoIntKop = divRoundBigInt(balKop * fullRateMicro, 1_000_000n * 12n, rounding);
          const fullMoBody = currentPmtKop > fullMoIntKop ? (currentPmtKop - fullMoIntKop) : 0n;
          bodyRegKop = divRoundBigInt(fullMoBody * BigInt(periodDays), 30n, rounding);
          if (bodyRegKop > balKop) bodyRegKop = balKop;
        } else {
          const remB = currentPmtKop > fullPeriodInt ? (currentPmtKop - fullPeriodInt) : 0n;
          bodyRegKop = (remB > balKop || m === n + 60) ? balKop : remB;
        }
      }

      if (!isSberGraceMonth && sberActive && deferredLeftKop > 0n) {
        defRegularPaidKop = (balKop - bodyRegKop <= 0n) ? deferredLeftKop : (deferredMonthlyShareKop < deferredLeftKop ? deferredMonthlyShareKop : deferredLeftKop);
        deferredLeftKop -= defRegularPaidKop;
      }

      balKop -= bodyRegKop;
      if (balKop <= 0n) {
        balKop = 0n;
        if (deferredLeftKop > 0n) { defRegularPaidKop += deferredLeftKop; deferredLeftKop = 0n; }
      }
    }

    while (evIdx < events.length && events[evIdx].date.getTime() === currD.getTime() && (balKop > 0n || deferredLeftKop > 0n)) {
      applyPrepayEvent(events[evIdx++], Math.max(1, n - m), false);
    }

    const regularInterestKop = paidRegOnSchedKop + defRegularPaidKop;
    const regularPaymentKop = bodyRegKop + regularInterestKop;
    const rowInterestKop = regularInterestKop + monthRegPrepaidKop + monthDeferredPrepaidKop;
    const rowPrincipalKop = bodyRegKop + monthExtraPrinKop + monthMatcapPrinKop;
    const rowPaymentKop = regularPaymentKop + monthExtraKop + monthMatcapKop;
    totalIntKop += rowInterestKop;

    schedule.push({
      monthIndex: m, dateObj: currD, isPast: currD < todayStart, year: currD.getFullYear(),
      monthName: MONTHS_RU[currD.getMonth()], rateUsed: activeRate, inPromo, isSberGraceMonth, isRateDropRow,
      deferredAccruedKop: monthDeferredAccruedKop,
      deferredPaidKop: defRegularPaidKop + monthDeferredPrepaidKop,
      deferredLeftKop,
      paidIntCashKop: regularInterestKop,
      bodyRegKop,
      regularPaymentKop,
      matcapKop: monthMatcapKop,
      extraKop: monthExtraKop,
      paymentKop: rowPaymentKop,
      interestKop: rowInterestKop,
      principalKop: rowPrincipalKop,
      balanceKop: balKop,
      deferredAccrued: kopToRub(monthDeferredAccruedKop),
      deferredPaid: kopToRub(defRegularPaidKop + monthDeferredPrepaidKop),
      deferredLeft: kopToRub(deferredLeftKop),
      paidIntCash: kopToRub(regularInterestKop),
      bodyReg: kopToRub(bodyRegKop),
      regularPayment: kopToRub(regularPaymentKop),
      matcap: kopToRub(monthMatcapKop),
      extra: kopToRub(monthExtraKop),
      payment: kopToRub(rowPaymentKop),
      interest: kopToRub(rowInterestKop),
      principal: kopToRub(rowPrincipalKop),
      balance: kopToRub(balKop)
    });

    prevD = currD;
    prevRate = activeRate;
  }

  if (!snapCaptured) {
    if (todayStart < loanStart) {
      snapData = { balKop: P0Kop, regAccruedKop: 0n, deferredLeftKop: 0n, daysFromLast: 0, prepaidRegInPeriodKop: 0n, refDate: loanStart, rateNow: initialRate };
    } else {
      snapData = { balKop, regAccruedKop, deferredLeftKop, daysFromLast: 0, prepaidRegInPeriodKop: 0n, refDate: prevD, rateNow: prevRate };
    }
  }

  let nextIdx = schedule.findIndex(r => !r.isPast);
  if (nextIdx === -1) nextIdx = Math.max(0, schedule.length - 1);
  const nextRow = schedule[nextIdx] || null;
  const currentBalanceNowKop = snapData.balKop;
  const remainingInterestKop = schedule.length ? schedule.slice(nextIdx).reduce((s, r) => s + r.interestKop, 0n) : 0n;

  return {
    initialBasePmtKop, autoPmtKop,
    basePmtKop: nextRow ? nextRow.regularPaymentKop : initialBasePmtKop,
    currentBalanceNowKop,
    remainingInterestKop,
    totalIntKop,
    sberDeferredAccumulatedKop,
    deferredTodayKop: snapData.deferredLeftKop,
    accruedTodayKop: snapData.regAccruedKop,
    snapData,
    initialBasePmt: kopToRub(initialBasePmtKop),
    autoPmt: kopToRub(autoPmtKop),
    basePmt: kopToRub(nextRow ? nextRow.regularPaymentKop : initialBasePmtKop),
    initialRate: nextRow ? nextRow.rateUsed : initialRate,
    currentBalanceNow: kopToRub(currentBalanceNowKop),
    remainingInterestNow: kopToRub(remainingInterestKop),
    deferredToday: kopToRub(snapData.deferredLeftKop),
    nextRow, nextIdx,
    totalInt: kopToRub(totalIntKop),
    sberDeferredAccumulated: kopToRub(sberDeferredAccumulatedKop),
    rateDropMeta,
    monthsCount: schedule.length,
    closeDate: schedule.length ? schedule[schedule.length - 1].dateObj : loanStart,
    firstPayDate: nextRow ? nextRow.dateObj : firstPayDate,
    post13Row: sberActive ? schedule.find(r => r.monthIndex === sberRedMonths + 1) : null,
    sberActive, sberRedMonths, schedule
  };
}

// === ПЕРЕКЛЮЧАТЕЛЬ РЕЖИМОВ ===
function setCalcMode(mode) {
  state.calcMode = mode === 'pro' ? 'pro' : 'simple';
  syncModeUI();
  saveState();
}

function syncModeUI() {
  const isPro = state.calcMode === 'pro';
  document.getElementById('modeSimpleBtn')?.classList.toggle('active', !isPro);
  document.getElementById('modeProBtn')?.classList.toggle('active', isPro);
  const wrap = document.getElementById('proOptionsWrap');
  if (wrap) wrap.style.display = isPro ? 'block' : 'none';

  let activeCount = 0;
  if (isSberReducedActive()) activeCount++;
  if (state.rateDropEnabled) activeCount++;
  if (state.promoEnabled) activeCount++;
  if (state.dayCount && state.dayCount !== 'ACT_ACT') activeCount++;
  if (state.rounding && state.rounding !== 'HALF_UP') activeCount++;

  const badge = document.getElementById('proBadgeCount');
  if (badge) {
    badge.innerText = String(activeCount);
    badge.classList.toggle('show', activeCount > 0);
  }
}

function updateSliderFill(el) {
  if (!el) return;
  const min = numOr(el.min, 0), max = Math.max(min + 1, numOr(el.max, 100)), val = numOr(el.value, min);
  el.style.setProperty('--pct', Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100)) + '%');
}

function syncGoalPair(isPay, payId, termId, payBoxId, termBoxId) {
  document.getElementById(payId)?.classList.toggle('active', isPay);
  document.getElementById(termId)?.classList.toggle('active', !isPay);
  const pb = document.getElementById(payBoxId), tb = document.getElementById(termBoxId);
  if (pb) pb.innerText = isPay ? '✓' : '';
  if (tb) tb.innerText = !isPay ? '✓' : '';
}

function setMatcapGoal(g) { state.matcapGoal = g === 'payment' ? 'payment' : 'term'; syncGoalPair(state.matcapGoal === 'payment', 'mkGoalPayment', 'mkGoalTerm', 'mkGoalPaymentBox', 'mkGoalTermBox'); recalc(); }
function setRateDropGoal(g) { state.rateDropGoal = g === 'term' ? 'term' : 'payment'; syncGoalPair(state.rateDropGoal !== 'term', 'rdGoalPayment', 'rdGoalTerm', 'rdGoalPaymentBox', 'rdGoalTermBox'); recalc(); }

function onLoanStartChange() {
  state.loanStartDate = document.getElementById('loanStartDate').value || TODAY_ISO;
  if (!state.promoDateManual) { state.promoStartDate = state.loanStartDate; document.getElementById('promoStartDate').value = state.promoStartDate; }
  if (!state.rateDropDateManual) { state.rateDropDate = addMonthsIso(state.loanStartDate, 13); document.getElementById('rateDropDate').value = state.rateDropDate; }
  state.customPayment = null; recalc();
}
function onPromoStartManual() { state.promoStartDate = document.getElementById('promoStartDate').value || state.loanStartDate; state.promoDateManual = true; recalc(); }
function onRateDropDateChange() { state.rateDropDate = document.getElementById('rateDropDate').value || addMonthsIso(state.loanStartDate, 13); state.rateDropDateManual = true; recalc(); }
function toggleSberSubFlags() {
  state.sberFirstInterestOnly = Boolean(document.getElementById('sberFirstInterestOnlyCheck')?.checked);
  state.sberKeepShadowPmt = Boolean(document.getElementById('sberKeepShadowPmtCheck')?.checked);
  recalc();
}

function hydrateInputs() {
  document.getElementById('bankSelect').value = state.bank;
  document.getElementById('loanStartDate').value = state.loanStartDate;
  document.getElementById('dayCountSelect').value = state.dayCount || 'ACT_ACT';
  document.getElementById('roundingSelect').value = state.rounding || 'HALF_UP';

  document.getElementById('sberCell').style.display = state.bank === 'sber' ? 'flex' : 'none';
  document.getElementById('sberReducedCheck').checked = Boolean(state.sberReduced);
  document.getElementById('sberReducedWrap').style.display = (state.bank === 'sber' && state.sberReduced) ? 'block' : 'none';
  document.getElementById('sberAddonInput').value = state.sberAddon ?? 0.5;
  document.getElementById('sberMonthsInput').value = state.sberMonths ?? 13;
  document.getElementById('sberDeferPctInput').value = state.sberDeferPct ?? 30;
  document.getElementById('sberFirstInterestOnlyCheck').checked = Boolean(state.sberFirstInterestOnly);
  document.getElementById('sberKeepShadowPmtCheck').checked = Boolean(state.sberKeepShadowPmt);

  document.getElementById('rateDropCheck').checked = Boolean(state.rateDropEnabled);
  document.getElementById('rateDropWrap').style.display = state.rateDropEnabled ? 'block' : 'none';
  document.getElementById('rateDropDate').value = state.rateDropDate;
  document.getElementById('rateDropAfterInput').value = state.rateDropAfter ?? 14.5;
  syncGoalPair(state.rateDropGoal !== 'term', 'rdGoalPayment', 'rdGoalTerm', 'rdGoalPaymentBox', 'rdGoalTermBox');

  document.getElementById('promoRateCheck').checked = Boolean(state.promoEnabled);
  document.getElementById('promoRateWrap').style.display = state.promoEnabled ? 'block' : 'none';
  document.getElementById('promoStartDate').value = state.promoStartDate;
  document.getElementById('promoMonthsInput').value = state.promoMonths ?? 24;
  document.getElementById('promoRateInput').value = state.promoRate ?? 6.0;
  document.getElementById('afterRateInput').value = state.afterRate ?? state.rate;

  document.getElementById('matcapCheck').checked = Boolean(state.matcapEnabled);
  document.getElementById('matcapWrap').style.display = state.matcapEnabled ? 'block' : 'none';
  document.getElementById('matcapAmount').value = state.matcapAmount;
  document.getElementById('matcapDate').value = state.matcapDate;
  syncGoalPair(state.matcapGoal === 'payment', 'mkGoalPayment', 'mkGoalTerm', 'mkGoalPaymentBox', 'mkGoalTermBox');

  document.getElementById('debtInput').value = state.debt;
  document.getElementById('debtRange').value = Math.min(20000000, state.debt);
  document.getElementById('rateInput').value = state.rate;
  document.getElementById('rateRange').value = Math.min(30, state.rate);
  document.getElementById('monthsInput').value = state.months;
  document.getElementById('monthsRange').value = Math.min(360, state.months);
  document.getElementById('payDayInput').value = state.payDay;
  ['debtRange', 'rateRange', 'monthsRange'].forEach(id => updateSliderFill(document.getElementById(id)));
  syncModeUI();
}

function renderCoopContacts() {
  document.getElementById('coopLinks').innerHTML = `
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a href="${escHtml(CONFIG.tgCommunityUrl)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('click_tg_applab',{place:'donate'})" style="flex:1; min-width:120px; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:11px 14px; border-radius:12px; background:#24A1DE; color:#fff; font-weight:700; font-size:13.5px; text-decoration:none;"><svg style="width:16px;height:16px;"><use href="#ico-telegram"></use></svg>Telegram AppLab</a>
      <a href="${escHtml(CONFIG.vkLink)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('click_vk_applab',{place:'donate'})" style="flex:1; min-width:120px; display:inline-flex; align-items:center; justify-content:center; gap:7px; padding:11px 14px; border-radius:12px; background:#0077FF; color:#fff; font-weight:700; font-size:13.5px; text-decoration:none;"><svg style="width:16px;height:16px;"><use href="#ico-vk"></use></svg>ВКонтакте AppLab</a>
    </div>`;
}

function syncFromInput(t) {
  state.customPayment = null;
  if (t === 'debt') { state.debt = Math.max(10000, numOr(document.getElementById('debtInput').value, 10000)); const r = document.getElementById('debtRange'); r.value = Math.min(20000000, state.debt); updateSliderFill(r); }
  if (t === 'rate') { state.rate = Math.max(0.1, numOr(document.getElementById('rateInput').value, 0.1)); const r = document.getElementById('rateRange'); r.value = Math.min(30, state.rate); updateSliderFill(r); }
  if (t === 'months') { state.months = Math.max(1, Math.round(numOr(document.getElementById('monthsInput').value, 1))); const r = document.getElementById('monthsRange'); r.value = Math.min(360, state.months); updateSliderFill(r); }
  recalc();
}
function syncFromRange(t) {
  state.customPayment = null;
  const r = document.getElementById(t + 'Range'); updateSliderFill(r);
  if (t === 'debt') { state.debt = numOr(r.value, 6000000); document.getElementById('debtInput').value = state.debt; }
  if (t === 'rate') { state.rate = numOr(r.value, 18.2); document.getElementById('rateInput').value = state.rate; }
  if (t === 'months') { state.months = Math.round(numOr(r.value, 240)); document.getElementById('monthsInput').value = state.months; }
  recalc();
}
function onCustomPayInput() { const v = numOr(document.getElementById('currentPayInput').value, 0); state.customPayment = v > 0 ? v : null; recalc(true); }
function resetCustomPayment() { state.customPayment = null; recalc(); showToast('Платёж рассчитан автоматически'); }

function onBankChange() {
  state.bank = document.getElementById('bankSelect').value;
  const m = BANK_META[state.bank] || BANK_META.sber;
  document.documentElement.style.setProperty('--bank-accent', m.color);
  const ic = document.getElementById('headerBankIcon'); ic.style.background = m.color; ic.style.color = m.textColor; ic.innerText = m.symbol;
  document.getElementById('headerBankName').innerText = m.shortName;
  document.getElementById('bankTipBox').innerText = m.tip;
  hydrateInputs(); recalc();
}
function toggleSberReduced() { state.sberReduced = document.getElementById('sberReducedCheck').checked; state.customPayment = null; hydrateInputs(); recalc(); }
function toggleRateDrop() {
  state.rateDropEnabled = document.getElementById('rateDropCheck').checked;
  document.getElementById('rateDropWrap').style.display = state.rateDropEnabled ? 'block' : 'none';
  if (state.rateDropEnabled && !state.rateDropDateManual) {
    state.rateDropDate = addMonthsIso(state.loanStartDate, 13);
    document.getElementById('rateDropDate').value = state.rateDropDate;
  }
  syncModeUI(); recalc();
}
function togglePromoRate() { state.promoEnabled = document.getElementById('promoRateCheck').checked; document.getElementById('promoRateWrap').style.display = state.promoEnabled ? 'block' : 'none'; state.customPayment = null; syncModeUI(); recalc(); }
function toggleMatcap() { state.matcapEnabled = document.getElementById('matcapCheck').checked; document.getElementById('matcapWrap').style.display = state.matcapEnabled ? 'block' : 'none'; recalc(); }

// === ДОСРОЧНОЕ ПОГАШЕНИЕ С ТОЧНОЙ ДАТОЙ И ПРЕДПРОСМОТРОМ ВОДОПАДА ===
function openAddEpModal() {
  document.getElementById('modalSheet').classList.remove('sheet-wide');
  const defDate = TODAY_ISO >= state.loanStartDate ? TODAY_ISO : addMonthsIso(state.loanStartDate, 1);
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>Досрочное погашение</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="form-block" style="background:#fff;">
      <div class="form-top"><span class="form-label">Сумма платежа</span></div>
      <div class="form-input-row"><input type="number" class="form-input" id="mEpAmount" value="50000" min="1" step="0.01" oninput="updateEpWaterfallPreview()"><span class="form-unit">₽</span></div>
    </div>
    <div class="row-2" style="margin-bottom:11px;">
      <div class="form-block" style="background:#fff; margin-bottom:0;">
        <div class="form-top"><span class="form-label">Точная дата взноса</span></div>
        <input type="date" class="form-input" id="mEpDate" value="${escHtml(defDate)}" style="font-size:14.5px;" onchange="updateEpWaterfallPreview()">
      </div>
      <div class="form-block" style="background:#fff; margin-bottom:0;">
        <div class="form-top"><span class="form-label">Периодичность</span></div>
        <select class="form-select" id="mEpFreq">
          <option value="once">Разово</option>
          <option value="monthly">Ежемесячно</option>
          <option value="quarterly">Раз в 3 мес.</option>
          <option value="halfyear">Раз в полгода</option>
          <option value="yearly">Раз в год</option>
        </select>
      </div>
    </div>
    <div class="form-block" style="background:#fff; margin-bottom:11px;">
      <div class="form-top"><span class="form-label">Цель погашения</span></div>
      <select class="form-select" id="mEpGoal">
        <option value="term" selected>Уменьшить срок (максимум экономии)</option>
        <option value="payment">Уменьшить ежемесячный платёж</option>
        <option value="hybrid">Гибрид (пополам)</option>
      </select>
    </div>
    <div class="wf-box" id="epWaterfallPreview"></div>
    <button type="button" class="btn btn-green" style="width:100%;" onclick="saveEpFromModal()">Сохранить платёж</button>`;
  updateEpWaterfallPreview();
  document.getElementById('modalBg').classList.add('open');
}

function updateEpWaterfallPreview() {
  const box = document.getElementById('epWaterfallPreview');
  if (!box) return;
  const amtKop = rubToKop(document.getElementById('mEpAmount')?.value || 0);
  const dtStr = document.getElementById('mEpDate')?.value || TODAY_ISO;
  const snapDate = parseIsoDate(dtStr);
  const runAtDate = runLoanEngine(true, undefined, null, true, snapDate);
  const sd = runAtDate.snapData;

  let avail = amtKop > 0n ? amtKop : 0n;
  const isPayDayExact = snapDate.getDate() === Math.min(28, Math.max(1, Math.round(numOr(state.payDay, 15))));
  const hitReg = (!isPayDayExact && sd.regAccruedKop > 0n) ? (avail < sd.regAccruedKop ? avail : sd.regAccruedKop) : 0n;
  avail -= hitReg;
  const hitDef = sd.deferredLeftKop > 0n ? (avail < sd.deferredLeftKop ? avail : sd.deferredLeftKop) : 0n;
  avail -= hitDef;
  const hitPrin = sd.balKop > 0n ? (avail < sd.balKop ? avail : sd.balKop) : 0n;

  const tot = Math.max(1, Number(hitReg + hitDef + hitPrin));
  const pReg = Math.round((Number(hitReg) / tot) * 100);
  const pDef = Math.round((Number(hitDef) / tot) * 100);
  const pPrin = Math.max(0, 100 - pReg - pDef);

  box.innerHTML = `
    <div style="font-size:11.5px;font-weight:700;color:var(--sub);">Как банк распределит этот взнос (${snapDate.toLocaleDateString('ru-RU')}):</div>
    <div class="wf-bar"><div class="wf-reg" style="width:${pReg}%"></div><div class="wf-def" style="width:${pDef}%"></div><div class="wf-prin" style="width:${pPrin}%"></div></div>
    <div class="wf-legend">
      <div><span>● Текущие %</span><b style="color:#D97706;">${fmtKop(hitReg)}</b></div>
      <div><span>● Отложенные %</span><b style="color:#7C3AED;">${fmtKop(hitDef)}</b></div>
      <div><span>● В тело долга</span><b style="color:var(--leaf);">${fmtKop(hitPrin)}</b></div>
    </div>
    ${isPayDayExact ? '<div style="font-size:11px;color:var(--leaf);margin-top:5px;">✓ В дату планового платежа текущие % уже закрыты основным платежом — максимум уходит в долг.</div>' : ''}`;
}

function saveEpFromModal() {
  const amt = Math.max(1, numOr(document.getElementById('mEpAmount').value, 0));
  const dtStr = document.getElementById('mEpDate').value || TODAY_ISO;
  const dObj = parseIsoDate(dtStr);
  state.earlyPayments.push({
    id: Date.now(),
    amount: amt,
    exactDate: dtStr,
    year: dObj.getFullYear(),
    month: dObj.getMonth(),
    freq: document.getElementById('mEpFreq').value,
    goal: document.getElementById('mEpGoal').value
  });
  closeModal(); renderEarlyPayments(); recalc(); showToast('Досрочный платёж добавлен');
}

function removeEarlyPayment(id) { state.earlyPayments = state.earlyPayments.filter(x => x.id !== id); renderEarlyPayments(); recalc(); }

function renderEarlyPayments() {
  document.getElementById('epList').innerHTML = state.earlyPayments.map(ep => {
    const dtLabel = ep.exactDate
      ? parseIsoDate(ep.exactDate).toLocaleDateString('ru-RU')
      : `${MONTHS_RU[ep.month] || ''} ${ep.year}`;
    return `
      <div class="ep-item">
        <div>
          <div class="toggle-title">${fmtKop(ep.amount)} · ${escHtml(FREQ_LABELS[ep.freq] || '')}</div>
          <div class="toggle-sub">${escHtml(GOAL_LABELS[ep.goal] || '')} · ${ep.freq === 'once' ? '' : 'с '}${escHtml(dtLabel)}</div>
        </div>
        <button type="button" class="ep-del" onclick="removeEarlyPayment(${ep.id})">✕</button>
      </div>`;
  }).join('');
}

// === МОДУЛЬ «СВЕРКА С БАНКОМ» ===
function openBankVerifyModal() {
  document.getElementById('modalSheet').classList.add('sheet-wide');
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>Сверка с приложением банка</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="card" style="margin-bottom:12px;">
      <div style="font-size:12.5px;color:var(--sub);margin-bottom:10px;line-height:1.45;">
        Введите цифры из справки о задолженности или экрана вашего банка — проверим совпадение до копейки и найдём причину расхождения, если оно есть:
      </div>
      <div class="row-2" style="margin-bottom:10px;">
        <div class="form-block" style="margin-bottom:0;"><div class="form-top"><span class="form-label">Дата среза (как в банке)</span></div><input type="date" class="form-input" id="verDateIn" value="${escHtml(state.verifyDate || TODAY_ISO)}" style="font-size:15px;" onchange="runBankVerify()"></div>
        <div class="form-block" style="margin-bottom:0;"><div class="form-top"><span class="form-label">Основной долг в банке</span></div><div class="form-input-row"><input type="number" class="form-input" id="verBalIn" value="${escHtml(state.verifyBankBal)}" placeholder="например 405936.19" step="0.01" oninput="runBankVerify()"><span class="form-unit">₽</span></div></div>
      </div>
      <div class="row-2" style="margin-bottom:0;">
        <div class="form-block" style="margin-bottom:0;"><div class="form-top"><span class="form-label">Текущие проценты в банке</span></div><div class="form-input-row"><input type="number" class="form-input" id="verIntIn" value="${escHtml(state.verifyBankInt)}" placeholder="например 2441.00" step="0.01" oninput="runBankVerify()"><span class="form-unit">₽</span></div></div>
        <div class="form-block" style="margin-bottom:0;"><div class="form-top"><span class="form-label">Отложенные % (если есть)</span></div><div class="form-input-row"><input type="number" class="form-input" id="verDefIn" value="${escHtml(state.verifyBankDef)}" placeholder="0.00" step="0.01" oninput="runBankVerify()"><span class="form-unit">₽</span></div></div>
      </div>
    </div>
    <div id="bankVerifyOut"></div>`;
  runBankVerify();
  document.getElementById('modalBg').classList.add('open');
}

function runBankVerify() {
  const out = document.getElementById('bankVerifyOut');
  if (!out) return;
  const dtStr = document.getElementById('verDateIn')?.value || TODAY_ISO;
  const bBalRaw = document.getElementById('verBalIn')?.value ?? '';
  const bIntRaw = document.getElementById('verIntIn')?.value ?? '';
  const bDefRaw = document.getElementById('verDefIn')?.value ?? '';
  state.verifyDate = dtStr; state.verifyBankBal = bBalRaw; state.verifyBankInt = bIntRaw; state.verifyBankDef = bDefRaw;
  saveState();

  const snapRun = runLoanEngine(true, undefined, null, true, parseIsoDate(dtStr));
  const sd = snapRun.snapData;

  const makeRow = (label, calcKop, bankRaw) => {
    const hasBank = String(bankRaw).trim() !== '';
    const bankKop = hasBank ? rubToKop(bankRaw) : null;
    const deltaKop = hasBank ? (calcKop - bankKop) : null;
    const isExact = deltaKop === 0n;
    const deltaColor = !hasBank ? 'var(--sub)' : (isExact ? 'var(--leaf)' : (deltaKop > -500n && deltaKop < 500n ? 'var(--orange)' : 'var(--red)'));
    return `<tr>
      <td><b>${label}</b></td>
      <td>${hasBank ? fmtKop(bankKop) : '—'}</td>
      <td>${fmtKop(calcKop)}</td>
      <td style="font-weight:800;color:${deltaColor};">${hasBank ? (isExact ? '0,00 ₽ ✓' : (deltaKop > 0n ? '+' : '') + fmtKop(deltaKop)) : 'введите'}</td>
    </tr>`;
  };

  const hasAny = String(bBalRaw).trim() !== '' || String(bIntRaw).trim() !== '';
  const bBalKop = String(bBalRaw).trim() !== '' ? rubToKop(bBalRaw) : sd.balKop;
  const bIntKop = String(bIntRaw).trim() !== '' ? rubToKop(bIntRaw) : sd.regAccruedKop;
  const exactAll = hasAny && (bBalKop === sd.balKop) && (bIntKop === sd.regAccruedKop);

  let advice = '';
  if (exactAll) {
    advice = `<div style="background:#F0FBF3;border:1px solid #B7E4C7;border-radius:12px;padding:10px 12px;margin-top:10px;font-size:12.5px;color:var(--leaf);font-weight:700;">✓ Идеальная сходимость: расхождение с банком = 0,00 ₽. Ваши списания полностью соответствуют договору.</div>`;
  } else if (hasAny) {
    advice = `<div style="background:var(--amber-bg);color:var(--amber-text);border-radius:12px;padding:10px 12px;margin-top:10px;font-size:12px;line-height:1.45;">
      <b>Почему может быть расхождение:</b><br>
      1. Проверьте, все ли прошлые досрочные платежи (включая маткапитал и мелкие взносы в межплатёжье) внесены с <b>точными датами</b>.<br>
      2. В «Опциях банка» проверьте галочки: «1-й платёж только проценты», «Сниженный платёж 13 мес.» (надбавка 0, если уже включена в ставку) и «Ставка на снижение».<br>
      3. Проверьте дату среза — проценты меняются каждый календарный день (${fmtKop(calcExactInterestKop(sd.balKop, rateToMicro(sd.rateNow), new Date(2026,0,1), new Date(2026,0,2), state.dayCount, state.rounding))}/день).
    </div>`;
  }

  out.innerHTML = `
    <div class="sched-wrap" style="max-height:none;">
      <table class="reconcile-tbl">
        <thead><tr><th>Показатель на ${parseIsoDate(dtStr).toLocaleDateString('ru-RU')}</th><th>Банк (факт)</th><th>Калькулятор</th><th>Дельта</th></tr></thead>
        <tbody>
          ${makeRow('Основной долг', sd.balKop, bBalRaw)}
          ${makeRow('Текущие проценты', sd.regAccruedKop, bIntRaw)}
          ${makeRow('Отложенные проценты', sd.deferredLeftKop, bDefRaw)}
          <tr style="background:var(--surface);"><td><b>Итого задолженность</b></td><td>${hasAny ? fmtKop(bBalKop + bIntKop + (String(bDefRaw).trim() ? rubToKop(bDefRaw) : 0n)) : '—'}</td><td><b>${fmtKop(sd.balKop + sd.regAccruedKop + sd.deferredLeftKop)}</b></td><td></td></tr>
        </tbody>
      </table>
    </div>
    ${advice}`;
}

function renderHowCalc(real) {
  const box = document.getElementById('howCalcBody');
  if (!box) return;
  const sd = real.snapData;
  const diy = state.dayCount === '30_360' ? 360 : (state.dayCount === 'ACT_365' ? 365 : (isLeap(new Date().getFullYear()) ? 366 : 365));
  const rateUsed = real.sberActive && real.nextRow && real.nextRow.isSberGraceMonth
    ? `${(sd.rateNow * (100 - state.sberDeferPct) / 100).toFixed(2)}% учт. + ${(sd.rateNow * state.sberDeferPct / 100).toFixed(2)}% отлож.`
    : `${sd.rateNow.toFixed(2)}% годовых`;
  const prepaidNote = sd.prepaidRegInPeriodKop > 0n ? ` − ${fmtKop(sd.prepaidRegInPeriodKop)} (внесено досрочно в %)` : '';

  box.innerHTML = `
    <div><b>Методика расчёта:</b> начисление <b>${escHtml(DAY_COUNT_LABELS[state.dayCount] || 'по реальным дням в году')}</b>, округление <b>${escHtml(ROUND_LABELS[state.rounding] || 'обычное математическое')}</b> с точностью до копейки без погрешностей.</div>
    <div class="how-formula">
      Накапало к сегодня (${sd.daysFromLast} дн. с ${sd.refDate.toLocaleDateString('ru-RU')}):<br>
      ${fmtKop(sd.balKop)} × ${rateUsed} × ${sd.daysFromLast} / ${diy}${prepaidNote} = <b>${fmtKop(sd.regAccruedKop)}</b>
    </div>
    <div><b>Порядок списания досрочки:</b> 1) набежавшие текущие % → 2) пул отложенных % → 3) основной долг.</div>`;
}

function shareCalculation() {
  const url = new URL(window.location.origin + window.location.pathname);
  url.searchParams.set('bank', state.bank);
  url.searchParams.set('debt', Math.round(state.debt));
  url.searchParams.set('rate', state.rate);
  url.searchParams.set('m', state.months);
  url.searchParams.set('start', state.loanStartDate);
  if (state.sberReduced) url.searchParams.set('sber13', '1');
  if (state.rateDropEnabled) {
    url.searchParams.set('rd', '1');
    url.searchParams.set('rdDate', state.rateDropDate);
    url.searchParams.set('rdRate', state.rateDropAfter);
  }
  const savedTxt = (lastBaseRun && lastRealRun && lastBaseRun.totalIntKop > lastRealRun.totalIntKop)
    ? `Экономия по ипотеке ${fmt(lastBaseRun.totalIntKop - lastRealRun.totalIntKop)} — посмотри расчёт: `
    : '';
  copyText(savedTxt + url.toString(), 'Ссылка на расчёт');
}

function downloadCalendarIcs() {
  const payDay = Math.min(28, Math.max(1, Math.round(numOr(state.payDay, 15))));
  const remDay = payDay > 1 ? payDay - 1 : 28;
  const now = new Date(), nextPay = getFirstPaymentDate(now, remDay);
  const dtFmt = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const startLoan = getLoanStartObj();
  const insDate = new Date(now.getFullYear() + 1, startLoan.getMonth(), Math.max(1, startLoan.getDate() - 14));
  const pmtText = lastRealRun ? fmtKop(lastRealRun.basePmtKop) : '';

  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IpotekaStrateg//RU',
    'BEGIN:VEVENT', `DTSTART;VALUE=DATE:${dtFmt(nextPay)}`, 'RRULE:FREQ=MONTHLY',
    `SUMMARY:Ипотека (${BANK_META[state.bank]?.shortName || 'Банк'}): платёж ${pmtText}`,
    `DESCRIPTION:Пополните счёт до ${payDay}-го числа. Расчёт: exkluzive88.github.io/ipoteka-strateg/`,
    'END:VEVENT',
    'BEGIN:VEVENT', `DTSTART;VALUE=DATE:${dtFmt(insDate)}`, 'RRULE:FREQ=YEARLY',
    'SUMMARY:Продление ипотечной страховки (за 14 дней)',
    'DESCRIPTION:Сравните цены в аккредитованных СК по ПП РФ № 39 на актуальный остаток долга и загрузите полис в банк.',
    'END:VEVENT', 'END:VCALENDAR'
  ].join('\r\n');

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  a.download = 'ipoteka_napominaniya.ics'; a.click();
  showToast('Файл календаря (.ics) скачан');
}

function isPdfUnlocked() {
  const isAll = Boolean(state.unlocked['bundle']) || ['strategy','market','audit','tax'].every(k => Boolean(state.unlocked[k]));
  return isAll || Boolean(state.unlocked['pdf']);
}

function onReportBtnClick() {
  if (isPdfUnlocked()) {
    downloadFullReport();
  } else {
    openPayModal('pdf', 'PDF-отчёт по ипотеке', MODULE_PRICES.pdf);
  }
}

function downloadFullReport() {
  if (!lastRealRun) return;
  trackGoal('download_pdf_report', { bank: state.bank });
  const base = lastBaseRun || runLoanEngine(false), real = lastRealRun;
  const fullBank = escHtml(BANK_FULL[state.bank] || 'Банк'), todayStr = escHtml(new Date().toLocaleDateString('ru-RU'));
  const savedKop = base.totalIntKop > real.totalIntKop ? (base.totalIntKop - real.totalIntKop) : 0n;
  const savedMonths = Math.max(0, base.monthsCount - real.monthsCount);

  const byYear = {};
  real.schedule.forEach(r => {
    if (!byYear[r.year]) byYear[r.year] = { pay: 0n, int: 0n, prin: 0n, extra: 0n, bal: r.balanceKop };
    byYear[r.year].pay += r.paymentKop; byYear[r.year].int += r.interestKop;
    byYear[r.year].prin += r.principalKop; byYear[r.year].extra += r.extraKop + r.matcapKop; byYear[r.year].bal = r.balanceKop;
  });

  const yearRows = Object.keys(byYear).map(y => `
    <tr><td><b>${escHtml(y)}</b></td><td>${fmtKop(byYear[y].pay)}</td><td>${fmtKop(byYear[y].int)}</td><td>${fmtKop(byYear[y].prin)}</td><td>${byYear[y].extra > 0n ? fmtKop(byYear[y].extra) : '—'}</td><td><b>${fmtKop(byYear[y].bal)}</b></td></tr>`).join('');

  const dropNote = (state.rateDropEnabled && real.rateDropMeta)
    ? `<div style="margin-bottom:14px;padding:10px 12px;border-radius:10px;background:#F0FBF3;border:1px solid #B7E4C7;font-size:12px;"><b>Смена ставки (${real.rateDropMeta.dateObj.toLocaleDateString('ru-RU')}):</b> было ${real.rateDropMeta.rateBefore.toFixed(1)}% (${fmtKop(real.rateDropMeta.pmtBefore)}) → стало ${real.rateDropMeta.rateAfter.toFixed(1)}% (${fmtKop(real.rateDropMeta.pmtAfter)}).</div>`
    : '';

  const tgClean = escHtml(String(CONFIG.tgCommunityUrl || '').replace(/^https?:\/\//i, ''));
  const vkClean = escHtml(String(CONFIG.vkLink || '').replace(/^https?:\/\//i, ''));

  const html = `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Отчёт по ипотеке — ${todayStr}</title>
    <style>
      body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#18231C;margin:26px;line-height:1.45}
      .head{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #229A41;padding-bottom:10px;margin-bottom:16px}
      .brand{font-size:20px;font-weight:800;color:#197A32}
      .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px}
      .box{background:#F3F7F4;border-radius:12px;padding:11px}
      .box span{display:block;font-size:11px;color:#63756B}
      .box b{font-size:15.5px;font-weight:800}
      table{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:8px}
      th,td{padding:7px 8px;border-bottom:1px solid #DDE5DF;text-align:right;font-variant-numeric:tabular-nums}
      th:first-child,td:first-child{text-align:left}
      th{background:#EEF4F0;color:#4B5B51}
      .foot{margin-top:20px;padding-top:12px;border-top:1px solid #DDE5DF;font-size:11px;color:#63756B;text-align:center}
      .foot-contacts{margin-top:8px;padding:9px 12px;background:#F3F7F4;border-radius:10px;color:#18231C;font-size:11.5px;line-height:1.5}
      .foot-contacts a{color:#197A32;font-weight:700;text-decoration:none}
      @media print{body{margin:12mm}}
    </style>
    </head><body>
    <div class="head"><div><div class="brand">Ипотечный Стратег · AppLab</div><div style="font-size:13px;color:#63756B;">Точный ипотечный отчёт (копеечный расчёт) · ${fullBank}</div></div><div style="font-size:12px;color:#63756B;">Дата: ${todayStr}</div></div>
    <div class="grid">
      <div class="box"><span>Остаток долга сегодня</span><b>${fmtKop(real.currentBalanceNowKop)}</b></div>
      <div class="box"><span>Ближайший платёж</span><b>${fmtKop(real.basePmtKop)}</b></div>
      <div class="box"><span>Ставка / срок</span><b>${real.initialRate.toFixed(2)}% · ${formatMonths(real.monthsCount)}</b></div>
      <div class="box"><span>Всего процентов</span><b>${fmtKop(real.totalIntKop)}</b></div>
      <div class="box"><span>Экономия процентов</span><b style="color:#197A32;">${fmtKop(savedKop)}</b></div>
      <div class="box"><span>Сокращение срока</span><b style="color:#197A32;">${savedMonths > 0 ? formatMonths(savedMonths) : 'Без изменений'}</b></div>
    </div>
    ${dropNote}
    <h3 style="margin:12px 0 6px;">Сводный график по годам</h3>
    <table><thead><tr><th>Год</th><th>Всего платежей</th><th>Проценты</th><th>Основной долг</th><th>Досрочка / МК</th><th>Остаток на конец года</th></tr></thead><tbody>${yearRows}</tbody></table>
     ${getRealtorPdfFooterHtml(tgClean, vkClean)}
    <script>window.onload=function(){window.print();};<\/script></body></html>`;

  const w = window.open('', '_blank');
  if (w) { try { w.opener = null; } catch (e) {} w.document.open(); w.document.write(html); w.document.close(); } else window.print();
}

function openScheduleModal() {
  if (!lastRealRun) return;
  trackGoal('open_schedule', { bank: state.bank });
  document.getElementById('modalSheet').classList.add('sheet-wide');
  const todayStr = escHtml(new Date().toLocaleDateString('ru-RU')), schedule = lastRealRun.schedule;
  const years = [...new Set(schedule.map(r => r.year))];
  if (state.selectedYear !== 'all' && !years.includes(Number(state.selectedYear))) state.selectedYear = 'all';
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>График платежей (${schedule.length})</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="actual-banner" id="actualBanner"><span>✓ <b>Копеечная точность на ${todayStr}</b><br>База ${escHtml(DAY_COUNT_LABELS[state.dayCount] || 'Actual/365–366')}. Прошлые платежи отмечены ✓. Отложенные проценты гасятся первыми при досрочке или распределяются после 13-го месяца.</span><button onclick="document.getElementById('actualBanner').style.display='none'">✕</button></div>
    <div class="btn-row" style="margin-bottom:12px;"><button type="button" class="btn btn-green" onclick="downloadScheduleCSV()">⬇ Скачать CSV (Excel)</button><button type="button" class="btn btn-tint" onclick="openAddEpModal()">＋ Досрочное погашение</button></div>
    <div class="ios-segments" id="modalYearTabs"></div>
    <div class="sched-wrap"><table class="sched-table"><thead><tr><th>Дата / Ставка</th><th>Платёж</th><th>Проценты</th><th>Долг</th><th>Отлож. %</th><th>Остаток</th></tr></thead><tbody id="modalSchedBody"></tbody></table></div>`;
  renderModalScheduleRows();
  document.getElementById('modalBg').classList.add('open');
}

function renderModalScheduleRows() {
  if (!lastRealRun) return;
  const schedule = lastRealRun.schedule, years = [...new Set(schedule.map(r => r.year))];
  const tabsEl = document.getElementById('modalYearTabs');
  if (tabsEl) {
    tabsEl.innerHTML = `<button class="seg-tab ${state.selectedYear==='all'?'active':''}" onclick="setYearFilter('all')">Весь срок</button>` +
      years.map(y => `<button class="seg-tab ${String(state.selectedYear)===String(y)?'active':''}" onclick="setYearFilter(${y})">${y}</button>`).join('');
  }
  const filtered = state.selectedYear === 'all' ? schedule : schedule.filter(r => r.year === Number(state.selectedYear));
  let html = '', lastY = null;
  filtered.forEach(r => {
    if (r.year !== lastY) { html += `<tr class="year-row"><td colspan="6">${r.year}</td></tr>`; lastY = r.year; }
    const dStr = `${String(r.dateObj.getDate()).padStart(2,'0')}.${String(r.dateObj.getMonth()+1).padStart(2,'0')}.${r.year}`;
    const defCell = r.deferredAccruedKop > 0n && r.deferredPaidKop > 0n
      ? `+${fmtKop(r.deferredAccruedKop)} / −${fmtKop(r.deferredPaidKop)}`
      : (r.deferredAccruedKop > 0n ? `+${fmtKop(r.deferredAccruedKop)}` : (r.deferredPaidKop > 0n ? `−${fmtKop(r.deferredPaidKop)}` : (r.deferredLeftKop > 0n ? fmtKop(r.deferredLeftKop) : '—')));
    const cls = [r.isPast ? 'past-row' : '', (r.extraKop > 0n || r.matcapKop > 0n) ? 'has-extra' : (r.inPromo ? 'promo-row' : '')].filter(Boolean).join(' ');
    html += `<tr class="${cls}"><td>${r.isPast ? '<span style="color:var(--leaf);font-weight:800;margin-right:3px;">✓</span>' : ''}<b>${dStr}</b><span class="rate-pill ${r.inPromo?'':'high'}">${r.rateUsed.toFixed(1)}%</span>${r.isRateDropRow?'<span class="drop-pill">ставка</span>':''}${r.matcapKop>0n?'<span class="mk-pill">МК</span>':''}${r.extraKop>0n?'<span class="extra-pill">+досрочка</span>':''}</td><td><b>${fmtKop(r.paymentKop)}</b></td><td style="color:#D97706;">${fmtKop(r.interestKop)}</td><td style="color:var(--leaf);">${fmtKop(r.principalKop)}</td><td style="color:var(--sub);">${defCell}</td><td>${fmtKop(r.balanceKop)}</td></tr>`;
  });
  document.getElementById('modalSchedBody').innerHTML = html || `<tr><td colspan="6" style="text-align:center;padding:16px;">Нет платежей</td></tr>`;
}
function setYearFilter(y) { state.selectedYear = y; renderModalScheduleRows(); }

function downloadScheduleCSV() {
  if (!lastRealRun || !lastRealRun.schedule.length) return;
  trackGoal('download_csv');
  const toCsvDec = k => (Number(k) / 100).toFixed(2).replace('.', ',');
  let csv = '\uFEFFГод;Дата;Статус;Ставка (%);Платёж (₽);Проценты (₽);Долг (₽);Маткапитал (₽);Досрочка (₽);Остаток отложенных % (₽);Остаток долга (₽)\n';
  lastRealRun.schedule.forEach(r => {
    const d = `${String(r.dateObj.getDate()).padStart(2,'0')}.${String(r.dateObj.getMonth()+1).padStart(2,'0')}.${r.year}`;
    csv += `${r.year};${d};${r.isPast?'Оплачено':'План'};${r.rateUsed.toFixed(2).replace('.',',')};${toCsvDec(r.paymentKop)};${toCsvDec(r.interestKop)};${toCsvDec(r.principalKop)};${toCsvDec(r.matcapKop)};${toCsvDec(r.extraKop)};${toCsvDec(r.deferredLeftKop)};${toCsvDec(r.balanceKop)}\n`;
  });
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' })); a.download = 'grafik_ipoteki.csv'; a.click();
  showToast('График сохранён в CSV (до копеек)');
}

function downloadDoc(filename, titleText, plainText) {
  trackGoal('download_doc', { doc: filename });
  const safeTitle = escHtml(titleText);
  const body = escHtml(plainText).replace(/\n/g, '<br>');
  const html = `<html><head><meta charset="utf-8"><style>body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.45;margin:2cm}h1{font-size:13pt;text-align:center;margin-bottom:14px}.foot{margin-top:24px;font-size:10pt;color:#555}</style></head><body><h1>${safeTitle}</h1><div>${body}</div><div class="foot">Сформировано в «Ипотечный Стратег» · AppLab</div></body></html>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + html], { type: 'application/msword;charset=utf-8' })); a.download = filename + '.doc'; a.click();
  showToast('Документ .doc скачан');
}

// === УМНЫЙ ФИНАНСОВЫЙ СОВЕТНИК (СТРОГО ПОД ПЛАТНЫМИ МОДУЛЯМИ) ===
function renderSmartAdvisor(real) {
  const grid = document.getElementById('smartAdvisorGrid');
  const comm = document.getElementById('communityStrip');
  if (!grid) return;

  const bal = Math.max(100000, real.currentBalanceNow || state.debt);
  const effRate = real.initialRate || state.rate;

  // 1. Карточка ипотечного страхования (Т-Банк + Согласие + общий подбор)
  const bankInsCost = Math.round(bal * PARTNER_CONFIG.insurance.bankRate);
  const onlineInsCost = Math.round(bal * PARTNER_CONFIG.insurance.partnerRate);
  const insSaveYear = Math.max(0, bankInsCost - onlineInsCost);

  const insCardHtml = `
    <div class="adv-card">
      <div>
        <span class="adv-badge">🛡 Страховка квартиры и ипотеки</span>
        <div class="adv-title">Экономия на страховке до ${fmt(insSaveYear)} в год</div>
        <div class="adv-desc">Для остатка <b>${fmt(bal)}</b> полис в самом банке обычно стоит <b>~${fmt(bankInsCost)}/год</b>. По закону вы можете оформить полис в аккредитованной страховой онлайн на <b>30–45% дешевле</b> (~${fmt(onlineInsCost)}/год), и банк обязан его принять.</div>
        <div class="adv-metric">
          <b>Совет:</b> отправьте сэкономленные <b>${fmt(insSaveYear)}</b> сразу в досрочное погашение. Подходит для Сбера, ВТБ, Альфа-Банка и ДОМ.РФ.
        </div>
      </div>
      <div>
        <div class="adv-btn-pair">
          <a href="${escHtml(PARTNER_CONFIG.insurance.tbankUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-green" style="padding:11px 10px; font-size:13px;" onclick="trackGoal('click_ins_tbank',{bank:'${escHtml(state.bank)}',debt:${Math.round(bal)}})">Т-Банк полис →</a>
          <a href="${escHtml(PARTNER_CONFIG.insurance.soglasieUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-tint" style="padding:11px 10px; font-size:13px;" onclick="trackGoal('click_ins_soglasie',{bank:'${escHtml(state.bank)}',debt:${Math.round(bal)}})">Согласие →</a>
        </div>
        <a href="${escHtml(PARTNER_CONFIG.insurance.url)}" target="_blank" rel="noopener noreferrer nofollow" class="adv-sublink" onclick="trackGoal('click_ins_pampadu',{bank:'${escHtml(state.bank)}',debt:${Math.round(bal)}})">Или сравнить цены сразу во всех страховых ↗</a>
        <div class="adv-erid">${escHtml(PARTNER_CONFIG.insurance.eridText)}</div>
      </div>
    </div>`;

  // 2. Карточка Яндекс Пэй «Сейвы» с автопереключением сценария
  const depRate = PARTNER_CONFIG.deposit.rate;
  const promoRate = PARTNER_CONFIG.deposit.promoRate;
  const isArbitrage = effRate < depRate;
  let depCardHtml = '';

  if (isArbitrage) {
    const sampleSum = 300000;
    const spread = Math.max(0.5, depRate - effRate);
    const extraProfitYear = Math.round(sampleSum * (spread / 100));
    depCardHtml = `
      <div class="adv-card">
        <div>
          <span class="adv-badge amber">⚡ Досрочное погашение сейчас невыгодно</span>
          <div class="adv-title">Ставка ипотеки ${effRate.toFixed(1)}% ниже вклада (~${depRate.toFixed(0)}–${promoRate.toFixed(1)}%)</div>
          <div class="adv-desc">Если свободные <b>${fmt(sampleSum)}</b> положить на вклад или накопительный «Сейв» вместо досрочки, вы заработаете чистую разницу <b>+${spread.toFixed(1)}% годовых</b> сверх экономии по ипотеке.</div>
          <div class="adv-metric">
            <b>Чистая выгода от разницы ставок:</b> около <b style="color:var(--leaf);">+${fmt(extraProfitYear)} в год</b> на каждые 300 000 ₽. Проценты капают каждый день, деньги можно снять в любой момент, вклады застрахованы государством до 1,4 млн ₽.
          </div>
        </div>
        <div>
          <a href="${escHtml(PARTNER_CONFIG.deposit.url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-dark" style="width:100%;" onclick="trackGoal('click_deposit_arbitrage',{rate:${effRate}})">Открыть вклад / «Сейв» до ${promoRate}% →</a>
          <div class="adv-erid">${escHtml(PARTNER_CONFIG.deposit.eridText)}</div>
        </div>
      </div>`;
  } else {
    const reserve3m = Math.max(30000, Math.round(real.basePmt * 3));
    const reserveYieldYear = Math.round(reserve3m * (depRate / 100));
    depCardHtml = `
      <div class="adv-card">
        <div>
          <span class="adv-badge blue">💰 Подушка безопасности под ежедневный %</span>
          <div class="adv-title">Резерв на 3 платежа (${fmt(reserve3m)}) принесёт ~${fmt(reserveYieldYear)}/год</div>
          <div class="adv-desc">При вашей ставке <b>${effRate.toFixed(1)}%</b> свободные деньги выгоднее отправлять в досрочку, но обязательный запас на чёрный день и сумму к дате платежа не держите на карте под 0%.</div>
          <div class="adv-metric">
            <b>Почему «Сейв» удобен для ипотеки:</b> проценты начисляются <b>каждый день</b> на остаток (до <b>${promoRate}%</b> первые 2 мес., затем до 13%), деньги можно вывести к дате платежа без потери дохода. Застраховано до 1,4 млн ₽.
          </div>
        </div>
        <div>
          <a href="${escHtml(PARTNER_CONFIG.deposit.url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-dark" style="width:100%;" onclick="trackGoal('click_deposit_reserve',{reserve:${reserve3m}})">Положить резерв под ежедневный % →</a>
          <div class="adv-erid">${escHtml(PARTNER_CONFIG.deposit.eridText)}</div>
        </div>
      </div>`;
  }

  // 3. Карточка рефинансирования (Альфа-Банк)
  const refiCardHtml = `
    <div class="adv-card">
      <div>
        <span class="adv-badge blue">📉 Снизить ежемесячный платёж</span>
        <div class="adv-title">Объединить кредиты и уменьшить нагрузку на бюджет</div>
        <div class="adv-desc">Если кроме ипотеки есть кредитки или потребкредиты под высокий процент, рефинансирование позволяет закрыть их одним более выгодным платежом и высвободить деньги на досрочное погашение ипотеки.</div>
        <div class="adv-metric">
          <b>Когда это работает:</b> если текущие платежи съедают больше 40–50% дохода или вы платите сразу в несколько банков. Предварительный расчёт онлайн без визита в офис.
        </div>
      </div>
      <div>
        <a href="${escHtml(PARTNER_CONFIG.refinance.url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-blue" style="width:100%;" onclick="trackGoal('click_refinance_alfa',{rate:${effRate}})">Альфа-Банк — снизить платёж →</a>
        <div class="adv-erid">${escHtml(PARTNER_CONFIG.refinance.eridText)}</div>
      </div>
    </div>`;

  // 4. Карточка «Деньги на ремонт или доплату под залог квартиры» (Альфа-Банк)
  const pledgeCardHtml = `
    <div class="adv-card">
      <div>
        <span class="adv-badge">🏠 Деньги на ремонт или крупную покупку</span>
        <div class="adv-title">Крупная сумма под залог жилья без лишней переплаты</div>
        <div class="adv-desc">Если не хватает денег на ремонт, мебель или первый взнос за новую квартиру, кредит под залог имеющейся недвижимости обычно даёт ставку ниже и срок длиннее, чем обычный потребительский кредит.</div>
        <div class="adv-metric">
          <b>Важно знать:</b> квартира остаётся в вашей собственности и вы продолжаете в ней жить. Одобрение и расчёт ежемесячного платежа доступны онлайн.
        </div>
      </div>
      <div>
        <a href="${escHtml(PARTNER_CONFIG.pledge.url)}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-tint" style="width:100%;" onclick="trackGoal('click_pledge_alfa',{debt:${Math.round(bal)}})">Альфа-Банк — рассчитать под залог →</a>
        <div class="adv-erid">${escHtml(PARTNER_CONFIG.pledge.eridText)}</div>
      </div>
    </div>`;

  grid.innerHTML = insCardHtml + depCardHtml + refiCardHtml + pledgeCardHtml;

  if (comm) {
    comm.innerHTML = `
      <div style="flex:1; min-width:220px;">
        <div style="font-size:14px; font-weight:800;">Ещё больше бесплатных калькуляторов и полезных инструментов AppLab</div>
        <div style="font-size:12px; color:var(--sub); margin-top:2px;">Подписывайся на наши сообщества — новые сервисы для экономии, финансовые разборы и обновления.</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="${escHtml(CONFIG.rassrochkaUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-tint" style="padding:10px 14px; font-size:13px;">Рассрочка Стратег ↗</a>
        <a href="${escHtml(CONFIG.tgCommunityUrl)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('click_tg_applab',{place:'advisor'})" class="btn btn-blue" style="padding:10px 14px; font-size:13px; background:#24A1DE;"><svg style="width:15px;height:15px;"><use href="#ico-telegram"></use></svg>Telegram • Подписаться</a>
        <a href="${escHtml(CONFIG.vkLink)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('click_vk_applab',{place:'advisor'})" class="btn btn-blue" style="padding:10px 14px; font-size:13px; background:#0077FF;"><svg style="width:15px;height:15px;"><use href="#ico-vk"></use></svg>ВКонтакте • Подписаться</a>
      </div>`;
  }
}

function recalc(keepPayInput = false) {
  state.debt = Math.max(10000, numOr(document.getElementById('debtInput').value, 6000000));
  state.rate = Math.max(0.1, numOr(document.getElementById('rateInput').value, 18.2));
  state.months = Math.max(1, Math.round(numOr(document.getElementById('monthsInput').value, 240)));
  state.payDay = Math.min(28, Math.max(1, Math.round(numOr(document.getElementById('payDayInput').value, 15))));
  state.loanStartDate = document.getElementById('loanStartDate').value || state.loanStartDate;
  state.dayCount = document.getElementById('dayCountSelect')?.value || 'ACT_ACT';
  state.rounding = document.getElementById('roundingSelect')?.value || 'HALF_UP';
  state.matcapAmount = Math.max(0, numOr(document.getElementById('matcapAmount').value, 0));
  state.matcapDate = document.getElementById('matcapDate').value || state.matcapDate;
  state.sberAddon = Math.max(0, numOr(document.getElementById('sberAddonInput').value, 0.5));
  state.sberMonths = Math.max(1, Math.round(numOr(document.getElementById('sberMonthsInput').value, 13)));
  state.sberDeferPct = Math.min(70, Math.max(5, numOr(document.getElementById('sberDeferPctInput').value, 30)));
  state.rateDropDate = document.getElementById('rateDropDate').value || state.rateDropDate;
  state.rateDropAfter = Math.max(0.1, numOr(document.getElementById('rateDropAfterInput').value, 14.5));
  state.promoStartDate = document.getElementById('promoStartDate').value || state.promoStartDate;
  state.promoMonths = Math.max(1, Math.round(numOr(document.getElementById('promoMonthsInput').value, 24)));
  state.promoRate = Math.max(0.1, numOr(document.getElementById('promoRateInput').value, 6.0));
  state.afterRate = Math.max(0.1, numOr(document.getElementById('afterRateInput').value, state.rate));

  document.getElementById('yearsPreview').innerText = formatMonths(state.months);
  syncModeUI();

  lastBaseRun = runLoanEngine(false, undefined, null, true);
  lastRealRun = runLoanEngine(true, undefined, null, true);
  lastNoDropRun = state.rateDropEnabled ? runLoanEngine(true, undefined, null, false) : null;
  const base = lastBaseRun, real = lastRealRun;

  // FIX: чистый сброс бейджа «Сейчас X%» при выключенных тумблерах
  const effBadge = document.getElementById('effRateBadge');
  if (effBadge) {
    effBadge.innerText = (real.sberActive || state.promoEnabled || state.rateDropEnabled)
      ? `Сейчас ${real.initialRate.toFixed(1)}%`
      : '';
  }

  document.getElementById('sberAccumPreview').value = fmtKop(real.sberDeferredAccumulatedKop);
  if (real.sberActive) {
    const pmt13 = real.schedule[1] ? real.schedule[1].regularPaymentKop : real.basePmtKop;
    document.getElementById('sberProgramSummary').innerHTML =
      `Ставка с опцией: <b>${(state.rate + state.sberAddon).toFixed(2)}%</b> (${((state.rate + state.sberAddon)*(100 - state.sberDeferPct)/100).toFixed(2)}% учт. / ${((state.rate + state.sberAddon)*state.sberDeferPct/100).toFixed(2)}% отлож.). Платёж в 2–${state.sberMonths} мес. ≈ <b>${fmtKop(pmt13)}</b>` +
      (real.post13Row ? `, с ${state.sberMonths + 1}-го мес. → <b>${fmtKop(real.post13Row.regularPaymentKop)}</b>.` : '.');
  }

  // FIX: корректная формулировка как при снижении, так и при повышении ставки + без двойной точки
  if (state.rateDropEnabled) {
    const dropD = getRateDropDateObj();
    const now = new Date(), todayS = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const rateBefore = getRateForDate(dropD, false);
    document.getElementById('rateDropBeforePreview').value = rateBefore.toFixed(1) + ' %';
    document.getElementById('rateDropStatusTag').innerText = dropD <= todayS ? 'Уже применено' : 'Запланировано';
    const sumEl = document.getElementById('rateDropSummary');
    if (real.rateDropMeta && lastNoDropRun) {
      const meta = real.rateDropMeta;
      const intDeltaRub = kopToRub(lastNoDropRun.totalIntKop - real.totalIntKop);
      const dropSavedM = Math.max(0, lastNoDropRun.monthsCount - real.monthsCount);
      const pmtDelta = meta.pmtBefore - meta.pmtAfter;
      const isRise = meta.rateAfter > meta.rateBefore + 0.0001;

      let summaryLine = '';
      if (isRise) {
        const extraCost = Math.max(0, -intDeltaRub);
        const pmtGrow = Math.max(0, -pmtDelta);
        summaryLine = `Доп. переплата из-за роста ставки: <b style="color:var(--red);">+${fmtKop(extraCost)}</b>${pmtGrow > 50 ? ` · платёж вырастет на <b style="color:var(--red);">+${fmtKop(pmtGrow)}/мес.</b>` : ''}`;
      } else {
        const saved = Math.max(0, intDeltaRub);
        summaryLine = `Выгода от снижения ставки: <b style="color:var(--leaf);">${fmtKop(saved)}</b>${pmtDelta > 50 ? ` · платёж меньше на <b>${fmtKop(pmtDelta)}/мес.</b>` : ''}${dropSavedM > 0 ? ` · срок короче на <b>${formatMonths(dropSavedM)}</b>` : ''}`;
      }

      sumEl.innerHTML = `
        <div class="drop-grid">
          <div class="drop-col"><span>БЫЛО (до ${meta.dateObj.toLocaleDateString('ru-RU')})</span><b>${meta.rateBefore.toFixed(1)}% · ${fmtKop(meta.pmtBefore)}/м</b></div>
          <div class="drop-col after ${isRise ? 'warn' : ''}"><span>СТАЛО (с ${meta.dateObj.toLocaleDateString('ru-RU')})</span><b style="color:${isRise ? 'var(--red)' : 'var(--leaf)'};">${meta.rateAfter.toFixed(1)}% · ${fmtKop(meta.pmtAfter)}/м</b></div>
        </div>
        <div>${summaryLine}</div>`;
    } else {
      sumEl.innerHTML = 'Укажите дату смены ставки внутри срока ипотеки, чтобы увидеть расчёт «Было → Стало».';
    }
  }

  if (state.promoEnabled) {
    document.getElementById('promoPeriodSummary').innerHTML = `Ставка <b>${state.promoRate}%</b> действует до <b>${getPromoEndObj().toLocaleDateString('ru-RU')}</b>, далее <b>${state.afterRate}%</b>.`;
  }

  if (!keepPayInput) document.getElementById('currentPayInput').value = kopToRub(real.autoPmtKop).toFixed(2);
  document.getElementById('payModeTag').innerText = state.customPayment ? 'Свой (сбросить)' : 'Авто';

  const scWrap = document.getElementById('stratCompareWrap');
  if (state.earlyPayments.length > 0 || (state.matcapEnabled && state.matcapAmount > 0)) {
    const runT = runLoanEngine(true, undefined, 'term', true);
    const runP = runLoanEngine(true, undefined, 'payment', true);
    const runH = runLoanEngine(true, undefined, 'hybrid', true);
    scWrap.style.display = 'block';
    scWrap.innerHTML = `
      <div style="font-size:11.5px; font-weight:700; color:var(--sub); margin-bottom:6px;">Сравнение целей для ваших досрочек (экономия %):</div>
      <div class="row-3">
        <div class="sc-card best"><span>В срок (макс.)</span><b>${fmt(base.totalIntKop > runT.totalIntKop ? base.totalIntKop - runT.totalIntKop : 0n)}</b><small>−${formatMonths(Math.max(0, base.monthsCount - runT.monthsCount))}</small></div>
        <div class="sc-card"><span>Гибрид</span><b>${fmt(base.totalIntKop > runH.totalIntKop ? base.totalIntKop - runH.totalIntKop : 0n)}</b><small>−${formatMonths(Math.max(0, base.monthsCount - runH.monthsCount))}</small></div>
        <div class="sc-card"><span>В платёж</span><b>${fmt(base.totalIntKop > runP.totalIntKop ? base.totalIntKop - runP.totalIntKop : 0n)}</b><small>${fmt(runP.basePmtKop)}/м</small></div>
      </div>`;
  } else scWrap.style.display = 'none';

  const now = new Date();
  const dailyKop = calcExactInterestKop(real.currentBalanceNowKop, rateToMicro(real.initialRate), new Date(now.getFullYear(), 0, 1), new Date(now.getFullYear(), 0, 2), state.dayCount, state.rounding);
  const dailyBefore = kopToRub(dailyKop);

  document.getElementById('monthlyPay').innerText = fmtKop(real.basePmtKop);
  const ny = real.firstPayDate.getFullYear() !== now.getFullYear() ? ' ' + real.firstPayDate.getFullYear() : '';
  document.getElementById('nextPayDateText').innerText = `Спишется ${real.firstPayDate.getDate()} ${MONTHS_GEN[real.firstPayDate.getMonth()]}${ny}`;
  const savedMonths = Math.max(0, base.monthsCount - real.monthsCount);
  const rdWord = (state.rateDropEnabled && real.rateDropMeta)
    ? (real.rateDropMeta.rateAfter > real.rateDropMeta.rateBefore ? `Ставка изменена: ${real.rateDropMeta.rateBefore.toFixed(1)}% → ${real.rateDropMeta.rateAfter.toFixed(1)}%` : `Снижено: ${real.rateDropMeta.rateBefore.toFixed(1)}% → ${real.rateDropMeta.rateAfter.toFixed(1)}%`)
    : 'Ежемесячный платёж по графику';
  document.getElementById('newMonthlyPay').innerText =
    (real.sberActive && real.nextRow && real.nextRow.monthIndex <= real.sberRedMonths && real.post13Row)
      ? `С ${real.sberRedMonths + 1}-го мес. → ${fmtKop(real.post13Row.regularPaymentKop)}`
      : (savedMonths > 0 ? 'Срок короче на ' + formatMonths(savedMonths) : rdWord);
  document.getElementById('dailyNow').innerText = fmtKop(dailyKop);
  document.getElementById('walletPrecisionBadge').innerText = `✓ Точный расчёт до копейки`;

  const fr = real.nextRow || { paidIntCashKop: 0n, bodyRegKop: 0n, deferredPaidKop: 0n, deferredAccruedKop: 0n, isSberGraceMonth: false };
  const fInt = kopToRub(fr.paidIntCashKop), fBody = kopToRub(fr.bodyRegKop);
  const bPct = Math.min(100, Math.max(0, Math.round((fBody / Math.max(0.01, fInt + fBody)) * 100)));
  document.getElementById('splitRatioText').innerText = `${bPct}% долг / ${100 - bPct}% проценты`;
  document.getElementById('splitBody').style.width = bPct + '%';
  document.getElementById('splitInt').style.width = (100 - bPct) + '%';
  document.getElementById('bodyPartText').innerText = `${fmtKop(fr.bodyRegKop)} (${bPct}%)`;
  document.getElementById('intPartText').innerText = `${fmtKop(fr.paidIntCashKop)} (${100 - bPct}%)`;

  const defLine = document.getElementById('walletDeferredLine'), defVal = document.getElementById('walletDeferredVal');
  if (real.sberActive && (real.deferredTodayKop > 0n || real.sberDeferredAccumulatedKop > 0n)) {
    defLine.style.display = 'flex';
    defVal.innerText = fr.isSberGraceMonth
      ? `${fmtKop(real.deferredTodayKop)} (+${fmtKop(fr.deferredAccruedKop)}/мес)`
      : (fr.deferredPaidKop > 0n ? `${fmtKop(real.deferredTodayKop)} (+${fmtKop(fr.deferredPaidKop)} в платеже)` : (real.deferredTodayKop > 0n ? fmtKop(real.deferredTodayKop) : 'Погашено (0,00 ₽)'));
  } else defLine.style.display = 'none';

  renderHowCalc(real);

  const hasPast = real.nextIdx > 0 && real.currentBalanceNowKop > 0n;
  const dBodyKop = hasPast ? real.currentBalanceNowKop : rubToKop(state.debt);
  const dIntKop = hasPast ? real.remainingInterestKop : real.totalIntKop;
  const ratio = Math.min(1, Math.max(0, kopToRub(dBodyKop) / Math.max(1, kopToRub(dBodyKop + dIntKop)))), circ = 2 * Math.PI * 38;
  const arc = document.getElementById('donutBodyArc');
  arc.setAttribute('stroke-dasharray', circ.toFixed(2)); arc.setAttribute('stroke-dashoffset', (circ * (1 - ratio)).toFixed(2));
  document.getElementById('donutBodyLabel').innerText = hasPast ? 'Остаток долга сегодня' : 'Сумма кредита (тело)';
  document.getElementById('donutBodyVal').innerText = fmtKop(dBodyKop);
  document.getElementById('donutIntLabel').innerText = hasPast ? 'Оставшиеся проценты' : 'Переплата по процентам';
  document.getElementById('donutIntVal').innerText = fmtKop(dIntKop);
  const tn = document.getElementById('donutTotalNote');
  if (hasPast) { tn.style.display = 'block'; tn.innerText = `Выдано: ${fmtKop(state.debt)} · Всего % за срок: ${fmtKop(real.totalIntKop)}`; }
  else tn.style.display = 'none';

  const prepaySavedKop = base.totalIntKop > real.totalIntKop ? (base.totalIntKop - real.totalIntKop) : 0n;
  const dropSavedKop = (state.rateDropEnabled && lastNoDropRun && lastNoDropRun.totalIntKop > real.totalIntKop) ? (lastNoDropRun.totalIntKop - real.totalIntKop) : 0n;
  const shownSavedKop = prepaySavedKop > 0n ? prepaySavedKop : dropSavedKop;
  document.getElementById('savedMoney').innerText = fmt(shownSavedKop);
  document.getElementById('savedTime').innerText = savedMonths > 0
    ? 'Быстрее на ' + formatMonths(savedMonths)
    : (prepaySavedKop > 10000n ? 'Платёж снижен досрочкой' : (dropSavedKop > 10000n ? 'За счёт снижения ставки' : 'Добавьте досрочку для экономии'));

  document.getElementById('accruedNow').innerText = fmtKop(real.accruedTodayKop);
  document.getElementById('cycleText').innerText = `${real.snapData.daysFromLast} дн. с ${real.snapData.refDate.toLocaleDateString('ru-RU')}`;
  const nextExKop = real.nextRow ? real.nextRow.extraKop : 0n;
  document.getElementById('overdraftWarn').innerText = `В дату платежа (${state.payDay}-го) держите минимум ${fmtKop(real.basePmtKop + nextExKop)} на счёте.`;

  // Обновление подписи кнопки PDF-отчёта
  const pdfLbl = document.getElementById('pdfReportBtnLabel');
  if (pdfLbl) pdfLbl.innerText = isPdfUnlocked() ? 'Скачать PDF-отчёт (доступ открыт)' : `Скачать PDF-отчёт · ${MODULE_PRICES.pdf} ₽`;
  if (typeof updateRealtorPdfBtnLabel === 'function') updateRealtorPdfBtnLabel();

  const tax13Base = Math.min(2000000, Math.max(state.debt, numOr(state.taxPropPrice, state.debt))) * 0.13;
  const tax13Int = Math.min(3000000, Math.max(0, real.totalInt)) * 0.13;
  const insOpt = Math.max(0, real.currentBalanceNow * (PARTNER_CONFIG.insurance.bankRate - PARTNER_CONFIG.insurance.partnerRate));
  document.getElementById('hookExtraAmount').innerText = fmt(Math.round(tax13Base + tax13Int + insOpt));

  updateUnlockedContent(real, dailyBefore);
  renderSmartAdvisor(real);
  saveState();
}

// === ГЛУБОКИЙ АПГРЕЙД 4 ПЛАТНЫХ МОДУЛЕЙ ===
function updateUnlockedContent(real, dailyBefore) {
  const isAll = Boolean(state.unlocked['bundle']) || ['strategy','market','audit','tax'].every(k => Boolean(state.unlocked[k]));
  const fullBank = BANK_FULL[state.bank] || 'ПАО Сбербанк';

  ['strategy','market','audit','tax'].forEach(id => {
    const open = isAll || Boolean(state.unlocked[id]);
    document.getElementById('mod_' + id)?.classList.toggle('mod-unlocked', open);
    const pr = document.getElementById('price_' + id);
    if (pr) pr.innerText = open ? '✓ Открыто' : (MODULE_PRICES[id] + ' ₽');
  });
  document.getElementById('mod_bundle')?.classList.toggle('mod-unlocked', isAll);

  const effRate = real.initialRate || state.rate;
  const dailyPct = ((effRate / 100) / (isLeap(new Date().getFullYear()) ? 366 : 365)) * 100;

  // --- МОДУЛЬ 1: СТРАТЕГИЯ ЗАКРЫТИЯ + ЛОВУШКИ БАНКА ---
  window.updateSimCompare = function() {
    const oneVal = Math.max(0, numOr(document.getElementById('simOneInput')?.value, state.simOneTime));
    const monVal = Math.max(0, numOr(document.getElementById('simMonInput')?.value, state.simMonthly));
    state.simOneTime = oneVal; state.simMonthly = monVal; saveState();
    const sDate = real.firstPayDate || new Date(), simEp = state.earlyPayments.slice();
    const sIso = toIsoDate(sDate);
    if (oneVal > 0) simEp.push({ id: 's1', amount: oneVal, freq: 'once', goal: 'term', exactDate: sIso, year: sDate.getFullYear(), month: sDate.getMonth() });
    if (monVal > 0) simEp.push({ id: 's2', amount: monVal, freq: 'monthly', goal: 'term', exactDate: sIso, year: sDate.getFullYear(), month: sDate.getMonth() });
    const sim = runLoanEngine(true, simEp, null, true);
    const saved = Math.max(0, kopToRub(real.totalIntKop - sim.totalIntKop)), cutM = Math.max(0, real.monthsCount - sim.monthsCount);
    const cutPct = real.remainingInterestNow > 1 ? Math.min(100, Math.round((saved / real.remainingInterestNow) * 100)) : 0;
    const out = document.getElementById('simCompareResult'); if (!out) return;
    out.innerHTML = `
      <div class="row-2" style="margin-bottom:7px;">
        <div style="background:#FFF8F8;border:1px solid #F3C6C6;border-radius:10px;padding:8px;"><div style="font-size:10.5px;color:#A63A3A;font-weight:700;">ДО</div><div style="font-size:13px;font-weight:800;">${formatMonths(real.monthsCount)}</div><div style="font-size:11px;color:var(--sub);">${fmt(real.totalInt)}</div></div>
        <div style="background:#F2FBF5;border:1px solid #B7E4C7;border-radius:10px;padding:8px;"><div style="font-size:10.5px;color:var(--leaf);font-weight:700;">ПОСЛЕ</div><div style="font-size:13px;font-weight:800;color:var(--leaf);">${formatMonths(sim.monthsCount)}</div><div style="font-size:11px;">До ${sim.closeDate.toLocaleDateString('ru-RU')}</div></div>
      </div>
      <div style="font-size:12px;">Дополнительная выгода: <b style="color:var(--leaf);">${fmt(saved)}</b> (−${cutPct}%)${cutM>0 ? ` · Быстрее на <b>${formatMonths(cutM)}</b>` : ''}</div>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${cutPct}%"></div></div>
      <button type="button" class="btn btn-green" style="width:100%;padding:9px;font-size:12px;" onclick="applySimToSchedule()">Применить к графику →</button>`;
  };

  window.updateDepVsEarly = function() {
    const depSum = Math.max(10000, numOr(document.getElementById('depSumInput')?.value, state.depSum));
    const depR = Math.max(0, numOr(document.getElementById('depRateInput')?.value, state.depRate));
    const fee = Math.max(0, numOr(document.getElementById('depFeeInput')?.value, state.depFee));
    const disc = Math.max(0.1, numOr(document.getElementById('depDiscInput')?.value, state.depDisc));
    state.depSum = depSum; state.depRate = depR; state.depFee = fee; state.depDisc = disc; saveState();

    // 1. Точный расчёт налога на вклад с учётом необлагаемого лимита (1 млн * макс. ключевая ставка ЦБ)
    const taxFreeLimit = Math.round(1000000 * (PARTNER_CONFIG.deposit.keyRateCb / 100));
    const grossYear = depSum * (depR / 100);
    const taxable = Math.max(0, grossYear - taxFreeLimit);
    const ndflYear = Math.round(taxable * 0.13);
    const netYear = Math.round(grossYear - ndflYear);
    const depNetPct = (netYear / depSum) * 100;
    const mortYearSave = Math.round(depSum * (effRate / 100));
    const winEarly = effRate >= depNetPct;

    // 2. Покупка скидки (-disc% за fee) vs Закинуть fee в досрочку в 1-й месяц
    const remM = Math.max(12, real.monthsCount - real.nextIdx);
    const balNowKop = real.currentBalanceNowKop > 0n ? real.currentBalanceNowKop : rubToKop(state.debt);
    const pmtOld = kopToRub(calcAnnuityKop(balNowKop, effRate, remM));
    const pmtDisc = kopToRub(calcAnnuityKop(balNowKop, Math.max(0.1, effRate - disc), remM));
    const moSave = Math.max(1, pmtOld - pmtDisc);
    const breakEvenM = Math.ceil(fee / moSave);

    // За горизонт 5 лет (60 мес.) и полный срок: сколько реально экономит покупка скидки против досрочки на сумму fee
    const horizon = Math.min(60, remM);
    const discBenefit5y = Math.round(moSave * horizon - fee);
    const earlyBenefit5y = Math.round(fee * (effRate / 100) * (horizon / 12));
    const feeIsTrap = earlyBenefit5y > discBenefit5y;

    const box = document.getElementById('depVsResult'); if (!box) return;
    box.innerHTML = `
      <div class="vs-box" style="margin-bottom:8px;">
        <div class="vs-col ${winEarly ? 'win' : ''}">
          <b>Досрочка (${effRate.toFixed(1)}%)</b><br>
          Экономия за 1 год: <b>${fmt(mortYearSave)}</b><br>
          <span style="color:var(--sub);">Без налога, снижает тело долга</span>
        </div>
        <div class="vs-col ${!winEarly ? 'win' : ''}">
          <b>Вклад (${depR.toFixed(1)}%)</b><br>
          Чистыми за год: <b>${fmt(netYear)}</b> (${depNetPct.toFixed(1)}%)<br>
          <span style="color:var(--sub);">НДФЛ: ${ndflYear > 0 ? fmt(ndflYear) : '0 ₽ (в пределах лимита ' + fmt(taxFreeLimit) + ')'}</span>
        </div>
      </div>
      <div style="font-size:12px;line-height:1.45;margin-bottom:8px;">
        • <b>Вердикт:</b> <b style="color:${winEarly ? 'var(--leaf)' : 'var(--blue)'};">${winEarly ? 'выгоднее гасить ипотеку досрочно' : 'выгоднее держать ' + fmt(depSum) + ' на вкладе (+' + fmt(netYear - mortYearSave) + '/год)'}</b>.<br>
        • <b>Ловушка «Покупка скидки» (−${disc}% за ${fmt(fee)}):</b> снизит платёж на <b>${fmt(moSave)}/мес.</b> (окупаемость через <b>${formatMonths(breakEvenM)}</b>). За 5 лет: скидка даст <b>${discBenefit5y >= 0 ? '+' : ''}${fmt(discBenefit5y)}</b>, а эта же сумма в досрочку сразу сэкономит <b>~${fmt(earlyBenefit5y)}</b> → <b style="color:${feeIsTrap ? 'var(--red)' : 'var(--leaf)'};">${feeIsTrap ? 'если закроете за 5 лет — комиссия банку невыгодна' : 'скидка выгодна на горизонте от ' + formatMonths(breakEvenM)}</b>.
      </div>
      <a href="${escHtml(PARTNER_CONFIG.deposit.url)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('${winEarly ? 'click_deposit_reserve' : 'click_deposit_arbitrage'}',{place:'mod1'})" class="btn btn-tint" style="width:100%;padding:8px;font-size:11.5px;">${winEarly ? 'Открыть «Сейв» под резерв на 3 платежа →' : 'Открыть вклад / «Сейв» Яндекс Пэй до ' + PARTNER_CONFIG.deposit.promoRate + '% →'}</a>`;
  };

  if (isAll || state.unlocked['strategy']) {
    const roi = Math.max(1, Math.round(Math.max(real.remainingInterestNow * 0.2, dailyBefore * 30) / MODULE_PRICES.strategy));
    const dossierHtml = (BANK_DOSSIERS[state.bank] || BANK_DOSSIERS.sber).map(l => `<div style="margin-bottom:5px;font-size:12px;line-height:1.42;">• ${l}</div>`).join('');
    if (!Array.isArray(state.checks.strat5)) state.checks.strat5 = [false,false,false,false,false];
    const done5 = state.checks.strat5.filter(Boolean).length;
    const checksHtml = STRAT_STEPS_5.map((t, i) => `<div class="chk-item ${state.checks.strat5[i]?'done':''}" onclick="toggleStrat5(${i})"><div class="chk-box">${state.checks.strat5[i]?'✓':''}</div><div style="font-size:12px;">${t}</div></div>`).join('');

    // Точка перелома (когда тело в плановом платеже впервые превышает проценты)
    const tipRow = real.schedule.find(r => !r.isPast && r.bodyRegKop > r.paidIntCashKop);
    const tipText = tipRow
      ? `<b>${MONTHS_RU[tipRow.dateObj.getMonth()]} ${tipRow.year}</b> (платёж №${tipRow.monthIndex})`
      : 'уже пройдена или в конце срока';

    const dropAuditLine = (state.rateDropEnabled && real.rateDropMeta)
      ? `<br>Смена ставки учтена: <b>${real.rateDropMeta.rateBefore.toFixed(1)}% → ${real.rateDropMeta.rateAfter.toFixed(1)}%</b>.`
      : '';

    document.getElementById('content_strategy').innerHTML = `
      <div class="inner-box"><div style="font-weight:700;color:var(--leaf);margin-bottom:5px;">1. Финансовый аудит и точка перелома</div><div style="font-size:12px;line-height:1.5;">Остаток: <b>${fmtKop(real.currentBalanceNowKop)}</b> · Ставка/день: <b>${dailyPct.toFixed(4)}%</b> · Цена дня: <b style="color:var(--orange);">${fmtKop(dailyBefore)}</b><br>Осталось процентов: <b>${fmtKop(real.remainingInterestKop)}</b> · Окупаемость модуля: <b>~${roi}×</b><br>Точка перелома (тело > %): ${tipText}${dropAuditLine}</div></div>
      <div class="inner-box"><div style="font-weight:700;margin-bottom:5px;">2. Досье по банку: ${escHtml(fullBank)}</div>${dossierHtml}</div>
      <div class="inner-box">
        <div style="font-weight:700;margin-bottom:6px;">3. Симулятор «До / После»</div>
        <div class="sim-preset-row">
          <button type="button" class="sim-preset-btn" onclick="setSimPreset(0,3000)">+3к</button>
          <button type="button" class="sim-preset-btn" onclick="setSimPreset(0,5000)">+5к</button>
          <button type="button" class="sim-preset-btn" onclick="setSimPreset(0,10000)">+10к</button>
          <button type="button" class="sim-preset-btn" onclick="setSimPreset(50000,5000)">50к+5к</button>
        </div>
        <div class="row-2" style="margin-bottom:8px;">
          <div class="mini-field"><label>Разово (₽)</label><input type="number" id="simOneInput" value="${state.simOneTime}" min="0" step="10000" oninput="updateSimCompare()"></div>
          <div class="mini-field"><label>В месяц (₽)</label><input type="number" id="simMonInput" value="${state.simMonthly}" min="0" step="1000" oninput="updateSimCompare()"></div>
        </div>
        <div id="simCompareResult"></div>
      </div>
      <div class="inner-box">
        <div style="font-weight:700;margin-bottom:6px;">4. Досрочка vs Вклад (с лимитом НДФЛ) + проверка скидки</div>
        <div class="row-2" style="margin-bottom:6px;">
          <div class="mini-field"><label>Свободная сумма (₽)</label><input type="number" id="depSumInput" value="${state.depSum}" step="50000" oninput="updateDepVsEarly()"></div>
          <div class="mini-field"><label>Ставка вклада (%)</label><input type="number" id="depRateInput" value="${state.depRate}" step="0.5" oninput="updateDepVsEarly()"></div>
        </div>
        <div class="row-2" style="margin-bottom:7px;">
          <div class="mini-field"><label>Комиссия за скидку (₽)</label><input type="number" id="depFeeInput" value="${state.depFee}" step="10000" oninput="updateDepVsEarly()"></div>
          <div class="mini-field"><label>Скидка к ставке (%)</label><input type="number" id="depDiscInput" value="${state.depDisc}" step="0.5" oninput="updateDepVsEarly()"></div>
        </div>
        <div id="depVsResult"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:6px;font-size:12.5px;"><span>5. План действий</span><span style="color:var(--leaf);">Выполнено ${done5} из 5</span></div>${checksHtml}
      <button type="button" class="btn btn-gray" style="width:100%;margin-top:8px;padding:9px;font-size:12px;" onclick="downloadCalendarIcs()">📅 Добавить напоминания по платежу и страховке (.ics)</button>`;
    updateSimCompare(); updateDepVsEarly();
  }

  // --- МОДУЛЬ 2: ОЦЕНКА М² + СМЕТА ДО КЛЮЧЕЙ + КОНСТРУКТОР ТОРГА ---
  if (isAll || state.unlocked['market']) {
    const regOpts = Object.keys(REGION_PRICES).map(k => `<option value="${k}" ${k === state.region ? 'selected' : ''}>${escHtml(REGION_PRICES[k].name)}</option>`).join('');
    document.getElementById('content_market').innerHTML = `
      <div class="row-2" style="margin-bottom:8px;">
        <div class="mini-field"><label>Тип жилья</label><select id="mkType" onchange="evalMarketPrice()"><option value="new" ${state.flatType==='new'?'selected':''}>Новостройка</option><option value="resale" ${state.flatType==='resale'?'selected':''}>Вторичка</option></select></div>
        <div class="mini-field"><label>Регион РФ</label><select id="mkRegion" onchange="evalMarketPrice()">${regOpts}</select></div>
      </div>
      <div class="row-2">
        <div class="mini-field"><label>Площадь (м²)</label><input type="number" id="mkArea" value="${state.flatArea}" min="10" step="0.5" oninput="evalMarketPrice()"></div>
        <div class="mini-field"><label>Цена объекта (₽)</label><input type="number" id="mkPrice" value="${state.flatPrice}" min="500000" step="50000" oninput="evalMarketPrice()"></div>
      </div>
      <div class="verdict-box" id="mkVerdict"></div>
      <div class="inner-box" style="margin-top:9px;">
        <div style="font-weight:700;margin-bottom:6px;">Смета «Кэш до ключей»</div>
        <div class="sim-preset-row">
          <button type="button" class="sim-preset-btn ${state.repairPreset==='none'?'active':''}" onclick="setRepairPreset('none')">Без ремонта (0)</button>
          <button type="button" class="sim-preset-btn ${state.repairPreset==='cosmetic'?'active':''}" onclick="setRepairPreset('cosmetic')">Косметика (30к/м²)</button>
          <button type="button" class="sim-preset-btn ${state.repairPreset==='full'?'active':''}" onclick="setRepairPreset('full')">Под ключ (55к/м²)</button>
        </div>
        <div class="row-2" style="margin-bottom:8px;">
          <div class="mini-field"><label>Первый взнос (% от цены)</label><input type="number" id="hdDownPct" value="${state.hiddenDownPct}" min="0" max="90" step="5" oninput="evalMarketPrice()"></div>
          <div class="mini-field"><label>Ремонт (₽)</label><input type="number" id="hdRepair" value="${state.hiddenRepair}" min="0" step="50000" oninput="onManualRepairInput()"></div>
        </div>
        <div id="mkHiddenBlock"></div>
      </div>
      <div class="inner-box" style="margin-bottom:0;">
        <div style="font-weight:700;font-size:12.5px;margin-bottom:5px;">Конструктор торга (отметьте минусы объекта)</div>
        <div class="risk-pills" id="bargainPillsWrap"></div>
        <div id="mkRealtorBlock"></div>
      </div>`;
    evalMarketPrice();
  }

  // --- МОДУЛЬ 3: ЮРИДИЧЕСКАЯ ПРОВЕРКА + ГОСРЕЕСТРЫ + АВТОЗАПОЛНЕНИЕ .DOC ---
  if (isAll || state.unlocked['audit']) {
    if (!state.checks.legal9) state.checks.legal9 = {};
    if (!state.riskFlags) state.riskFlags = { sec: true };
    const checked9 = LEGAL_9_CHECKS.filter(it => Boolean(state.checks.legal9[it.id])).length;
    const score = Math.min(100, RISK_FLAGS.reduce((s, f) => s + (state.riskFlags[f.id] ? f.score : 0), 5));
    const levelColor = score >= 55 ? 'var(--red)' : (score >= 30 ? 'var(--orange)' : 'var(--leaf)');
    const levelText = score >= 55 ? 'Высокий риск' : (score >= 30 ? 'Средний риск' : 'Низкий риск');
    const activeNotes = RISK_FLAGS.filter(f => state.riskFlags[f.id]).map(f => `• ${f.note}`).join('<br>') || '• Отметьте параметры сделки выше для анализа рисков.';
    const pillsHtml = RISK_FLAGS.map(f => `<button type="button" class="risk-pill ${state.riskFlags[f.id]?'on':''}" onclick="toggleRiskFlag('${f.id}')">${state.riskFlags[f.id]?'✓ ':''}${f.label}</button>`).join('');

    // Автоподъём критических пунктов чек-листа наверх
    const isCrit = it => it.flags.some(f => Boolean(state.riskFlags[f]));
    const sortedChecks = [...LEGAL_9_CHECKS].sort((a, b) => Number(isCrit(b)) - Number(isCrit(a)) || a.id - b.id);

    const list9Html = sortedChecks.map(it => {
      const crit = isCrit(it);
      const done = Boolean(state.checks.legal9[it.id]);
      const linksHtml = it.links.length
        ? `<div class="reg-links">${it.links.map(l => `<a href="${escHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="reg-link" onclick="event.stopPropagation()">${escHtml(l.label)}</a>`).join('')}</div>`
        : '';
      return `
        <div class="chk-item ${done ? 'done' : ''} ${crit && !done ? 'crit' : ''}" onclick="toggleLegal9(${it.id})">
          <div class="chk-box">${done ? '✓' : ''}</div>
          <div style="font-size:12px; flex:1;">
            <div style="font-weight:700;">${escHtml(it.title)}${crit ? '<span class="crit-tag">КРИТИЧНО</span>' : ''}</div>
            <div style="color:var(--sub);">${escHtml(it.desc)}</div>
            ${linksHtml}
          </div>
        </div>`;
    }).join('');

    const konturBtn = PARTNER_CONFIG.kontur.url
      ? `<a href="${escHtml(PARTNER_CONFIG.kontur.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-tint" style="width:100%;padding:8px;font-size:12px;margin-bottom:9px;">🔍 ${escHtml(PARTNER_CONFIG.kontur.label)}</a>`
      : '';

    document.getElementById('content_audit').innerHTML = `
      <div class="inner-box">
        <div style="display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:12.5px;"><span>Скоринг риска сделки</span><span style="color:${levelColor};">${score}/100 · ${levelText}</span></div>
        <div class="risk-pills">${pillsHtml}</div>
        <div style="font-size:11.5px;color:var(--sub);line-height:1.42;">${activeNotes}</div>
      </div>
      <div class="inner-box">
        <div style="font-weight:700;font-size:12px;margin-bottom:4px;">Аванс vs Задаток (важно при ипотеке)</div>
        <div class="vs-box" style="margin-top:4px;">
          <div class="vs-col win"><b>✓ Аванс (безопасно)</b><br>При отказе банка по объекту или выявлении долгов возвращается 100%.</div>
          <div class="vs-col warn"><b>✕ Задаток (риск)</b><br>По ст. 381 ГК РФ при срыве сделки по вине покупателя/банка остаётся у продавца.</div>
        </div>
      </div>
      ${konturBtn}
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:12.5px;margin-bottom:4px;"><span>Чек-лист юриста (важные сверху)</span><span style="color:var(--leaf);">Проверено ${checked9} из 9</span></div>
      <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${Math.round(checked9/9*100)}%"></div></div>
      ${list9Html}
      <div class="inner-box" style="margin-top:9px;margin-bottom:0;">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">Автозаполнение документов (.doc) — необязательно</div>
        <div class="row-2" style="margin-bottom:6px;">
          <div class="mini-field"><label>ФИО покупателя</label><input type="text" id="audBuyerIn" value="${escHtml(state.auditBuyer)}" placeholder="Иванов И. И." oninput="updateAuditDocs()"></div>
          <div class="mini-field"><label>Сумма аванса (₽)</label><input type="number" id="audAvansIn" value="${state.auditAvans}" step="10000" oninput="updateAuditDocs()"></div>
        </div>
        <div class="mini-field" style="margin-bottom:8px;"><label>Адрес объекта</label><input type="text" id="audAddrIn" value="${escHtml(state.auditAddress)}" placeholder="г. Казань, ул. ..." oninput="updateAuditDocs()"></div>
        <div class="btn-row" style="margin-bottom:6px;">
          <button type="button" class="btn btn-gray" style="padding:8px;font-size:11.5px;" onclick="copyText(window._plainSellerReq,'Запрос продавцу')">📋 Запрос продавцу</button>
          <button type="button" class="btn btn-tint" style="padding:8px;font-size:11.5px;" onclick="downloadDoc('zapros_prodavcu','Запрос документов продавцу',window._plainSellerReq)">⬇ Запрос (.doc)</button>
        </div>
        <div class="btn-row" style="margin-bottom:0;">
          <button type="button" class="btn btn-gray" style="padding:8px;font-size:11.5px;" onclick="copyText(window._plainAvansDoc,'Соглашение об авансе')">📋 Шаблон аванса</button>
          <button type="button" class="btn btn-green" style="padding:8px;font-size:11.5px;" onclick="downloadDoc('soglashenie_avans','Соглашение об авансе',window._plainAvansDoc)">⬇ Аванс (.doc)</button>
        </div>
      </div>`;
    updateAuditDocs();
  }

  // --- МОДУЛЬ 4: ПРОГРЕССИВНЫЙ НДФЛ 13–22% + ТАБЛИЦА + ВОЗВРАТ СТРАХОВКИ ---
  if (isAll || state.unlocked['tax']) {
    document.getElementById('content_tax').innerHTML = `
      <div class="row-2" style="margin-bottom:7px;">
        <div class="mini-field"><label>Цена квартиры (₽)</label><input type="number" id="taxPropInput" value="${state.taxPropPrice}" step="100000" oninput="evalTaxAndIns()"></div>
        <div class="mini-field"><label>Зарплата до НДФЛ (₽/м)</label><input type="number" id="taxSalInput" value="${state.taxSalary}" step="10000" oninput="evalTaxAndIns()"></div>
      </div>
      <div class="risk-pills" style="margin-bottom:8px;">
        <button type="button" class="risk-pill ${state.taxSpouses ? 'green-on' : ''}" id="taxSpousesBtn" onclick="toggleTaxFlag('taxSpouses')">${state.taxSpouses ? '✓ ' : ''}Оба супруга в браке (×2 лимит)</button>
        <button type="button" class="risk-pill ${state.taxUsedBody ? 'on' : ''}" id="taxUsedBodyBtn" onclick="toggleTaxFlag('taxUsedBody')">${state.taxUsedBody ? '✓ ' : ''}Вычет за жильё уже получал</button>
      </div>
      <div class="inner-box" id="taxResultOut"></div>
      <div class="inner-box">
        <div style="font-weight:700;font-size:12px;margin-bottom:6px;">Калькулятор возврата страховки</div>
        <div class="sim-preset-row">
          <button type="button" class="sim-preset-btn ${state.insMode==='483fz'?'active':''}" id="insMode483Btn" onclick="setInsMode('483fz')">Досрочное закрытие (483-ФЗ)</button>
          <button type="button" class="sim-preset-btn ${state.insMode==='359fz'?'active':''}" id="insMode359Btn" onclick="setInsMode('359fz')">Период охлаждения 30 дн. (359-ФЗ)</button>
        </div>
        <div class="row-3" style="margin-bottom:6px;">
          <div class="mini-field"><label>Полис (₽)</label><input type="number" id="insPriceIn" value="${state.insPrice}" step="1000" oninput="evalTaxAndIns()"></div>
          <div class="mini-field"><label>Начало</label><input type="date" id="insStartIn" value="${escHtml(state.insStart)}" style="font-size:11px;" onchange="evalTaxAndIns()"></div>
          <div class="mini-field"><label>Закрытие</label><input type="date" id="insCloseIn" value="${escHtml(state.insClose)}" style="font-size:11px;" onchange="evalTaxAndIns()"></div>
        </div>
        <div class="row-2" style="margin-bottom:6px;">
          <div class="mini-field"><label>Страховая (для .doc)</label><input type="text" id="insCompIn" value="${escHtml(state.insCompany)}" placeholder="АльфаСтрахование" oninput="evalTaxAndIns()"></div>
          <div class="mini-field"><label>№ полиса (для .doc)</label><input type="text" id="insNumIn" value="${escHtml(state.insPolicyNum)}" placeholder="№ 0000-123" oninput="evalTaxAndIns()"></div>
        </div>
        <div id="insResultOut" style="font-size:12px;line-height:1.45;"></div>
      </div>
      <div class="btn-row" style="margin:8px 0 6px;">
        <button type="button" class="btn btn-gray" style="padding:8px;font-size:11.5px;" onclick="copyText(window._plainTaxDoc,'Расчёт 3-НДФЛ')">📋 Вычет НДФЛ</button>
        <button type="button" class="btn btn-tint" style="padding:8px;font-size:11.5px;" onclick="downloadDoc('raschet_3ndfl','Расчёт налогового вычета 3-НДФЛ',window._plainTaxDoc)">⬇ 3-НДФЛ (.doc)</button>
      </div>
      <div class="btn-row" style="margin-bottom:0;">
        <button type="button" class="btn btn-gray" style="padding:8px;font-size:11.5px;" onclick="copyText(window._plainInsDoc,'Заявление по страховке')">📋 Страховка</button>
        <button type="button" class="btn btn-green" style="padding:8px;font-size:11.5px;" onclick="downloadDoc('vozvrat_strahovki','Заявление на возврат страховки',window._plainInsDoc)">⬇ Страховка (.doc)</button>
      </div>`;
    evalTaxAndIns();
  }

  if (isAll) {
    document.getElementById('content_bundle').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <div style="font-size:13px;color:var(--leaf);font-weight:700;">✓ Все 4 модуля и PDF-отчёт открыты.</div>
        <button type="button" class="btn btn-green" onclick="downloadFullReport()">📄 Скачать PDF-отчёт</button>
      </div>`;
  }
  renderCrossDeviceBar();
  renderTestToggles(isAll);
}

// === ХЕЛПЕРЫ МОДУЛЯ 2 (ОЦЕНКА, СМЕТА, ТОРГ, DEEP-LINKS) ===
function setRepairPreset(preset) {
  state.repairPreset = preset;
  const area = Math.max(10, numOr(document.getElementById('mkArea')?.value, state.flatArea));
  const rate = preset === 'none' ? 0 : (preset === 'cosmetic' ? 30000 : 55000);
  state.hiddenRepair = Math.round(area * rate);
  const repIn = document.getElementById('hdRepair');
  if (repIn) repIn.value = state.hiddenRepair;
  document.querySelectorAll('#content_market .sim-preset-btn').forEach(b => b.classList.remove('active'));
  const idx = preset === 'none' ? 0 : (preset === 'cosmetic' ? 1 : 2);
  document.querySelectorAll('#content_market .sim-preset-btn')[idx]?.classList.add('active');
  evalMarketPrice();
}

function onManualRepairInput() {
  state.repairPreset = 'custom';
  document.querySelectorAll('#content_market .sim-preset-btn').forEach(b => b.classList.remove('active'));
  evalMarketPrice();
}

function toggleBargainDefect(id) {
  if (!state.bargainFlags) state.bargainFlags = {};
  state.bargainFlags[id] = !state.bargainFlags[id];
  evalMarketPrice();
}

function evalMarketPrice() {
  const regEl = document.getElementById('mkRegion'), typeEl = document.getElementById('mkType');
  const areaEl = document.getElementById('mkArea'), priceEl = document.getElementById('mkPrice');
  if (!regEl || !areaEl || !priceEl) return;
  state.region = regEl.value; if (typeEl) state.flatType = typeEl.value;
  state.flatArea = Math.max(10, numOr(areaEl.value, 48));
  state.flatPrice = Math.max(500000, numOr(priceEl.value, 8000000));
  state.hiddenDownPct = Math.min(90, Math.max(0, numOr(document.getElementById('hdDownPct')?.value, state.hiddenDownPct)));
  if (state.repairPreset === 'cosmetic') state.hiddenRepair = Math.round(state.flatArea * 30000);
  else if (state.repairPreset === 'full') state.hiddenRepair = Math.round(state.flatArea * 55000);
  else if (state.repairPreset === 'none') state.hiddenRepair = 0;
  else state.hiddenRepair = Math.max(0, numOr(document.getElementById('hdRepair')?.value, state.hiddenRepair));
  const repIn = document.getElementById('hdRepair');
  if (repIn && document.activeElement !== repIn) repIn.value = state.hiddenRepair;
  saveState();

  const reg = REGION_PRICES[state.region] || REGION_PRICES.other, isNew = state.flatType === 'new';
  const marketAvg = isNew ? reg.avgNew : reg.avgSec, sqm = state.flatPrice / state.flatArea, diffPct = ((sqm - marketAvg) / marketAvg) * 100;

  // Умные Deep-Links на Циан и ДомКлик с параметрами площади ±10% и цены ±15%
  const minArea = Math.max(10, Math.floor(state.flatArea * 0.9));
  const maxArea = Math.ceil(state.flatArea * 1.1);
  const minPrice = Math.round(state.flatPrice * 0.85);
  const maxPrice = Math.round(state.flatPrice * 1.15);
  const cianObj = isNew ? 2 : 1;
  const cianUrl = `https://www.cian.ru/cat.php?deal_type=sale&engine_version=2&offer_type=flat&region=${reg.cianId}&object_type%5B0%5D=${cianObj}&mintarea=${minArea}&maxtarea=${maxArea}&minprice=${minPrice}&maxprice=${maxPrice}`;
  const dcHost = reg.dcHost || 'domclick.ru';
const dcPath = reg.dcPath || '';
const dcUrl = `https://${dcHost}/pokupka/kvartiry/${dcPath}${isNew ? 'novostrojki' : 'vtorichka'}?area__gte=${minArea}&area__lte=${maxArea}&sale_price__gte=${minPrice}&sale_price__lte=${maxPrice}`;

  const verdictEl = document.getElementById('mkVerdict');
  if (verdictEl) {
    const head = diffPct <= -5 ? `<b style="color:var(--leaf);">✓ Выгодно: на ${Math.abs(diffPct).toFixed(1)}% ниже рынка</b>`
      : (diffPct <= 6 ? `<b style="color:var(--blue);">≈ В рынке: ${diffPct>=0?'+':''}${diffPct.toFixed(1)}% к среднему</b>` : `<b style="color:var(--red);">! Дорого: на ${diffPct.toFixed(1)}% выше рынка</b>`);
    verdictEl.innerHTML = `${head}<br>Объект: <b>${fmt(sqm)}/м²</b> · Средняя (${isNew?'новостройка':'вторичка'}): <b>${fmt(marketAvg)}/м²</b>
      <div style="margin-top:7px;display:flex;gap:8px;flex-wrap:wrap;font-size:11.5px;font-weight:700;">
        <a href="${escHtml(dcUrl)}" target="_blank" rel="noopener noreferrer" class="reg-link" style="color:var(--leaf);background:var(--green-soft);">Аналоги на ДомКлик (${minArea}–${maxArea} м²) ↗</a>
        <a href="${escHtml(cianUrl)}" target="_blank" rel="noopener noreferrer" class="reg-link">Аналоги на ЦИАН ↗</a>
      </div>`;
  }

  // Реалистичная смета «Кэш до ключей»
  const downRub = Math.round(state.flatPrice * (state.hiddenDownPct / 100));
  const loanEst = Math.max(0, state.flatPrice - downRub);
  const insOnline = Math.round(loanEst * PARTNER_CONFIG.insurance.partnerRate);
  const insBank = Math.round(loanEst * PARTNER_CONFIG.insurance.bankRate);
  const dutyFee = 4000, sbrFee = 3400, eRegFee = 10900, evalFee = 5000;
  const acceptFee = isNew ? Math.round(state.flatArea * 120) : 0;
  const dealTotal = dutyFee + sbrFee + eRegFee + evalFee + acceptFee;
  const totalCashNeeded = downRub + insOnline + dealTotal + state.hiddenRepair;

  const hb = document.getElementById('mkHiddenBlock');
  if (hb) {
    hb.innerHTML = `
      <div class="smeta-row"><span>Первоначальный взнос (${state.hiddenDownPct}%)</span><b>${fmt(downRub)}</b></div>
      <div class="smeta-row"><span>Ремонт (${fmt(Math.round(state.hiddenRepair / state.flatArea))}/м²)</span><b>${fmt(state.hiddenRepair)}</b></div>
      <div class="smeta-row"><span>Госпошлина + СБР + эл. регистрация</span><b>${fmt(dutyFee + sbrFee + eRegFee)}</b></div>
      <div class="smeta-row"><span>Оценка${isNew ? ' + приёмка' : ' (в Сбере часто 0 ₽ AI)'}</span><b>${fmt(evalFee + acceptFee)}</b></div>
      <div class="smeta-row"><span>Страховка 1-й год (онлайн vs банк ${fmt(insBank)})</span><b style="color:var(--leaf);">${fmt(insOnline)}</b></div>
      <div style="margin-top:7px;padding-top:7px;border-top:1px solid var(--sep);display:flex;justify-content:space-between;font-size:13px;">
        <b>Итого кэш до ключей:</b><b style="color:var(--leaf);">${fmt(totalCashNeeded)}</b>
      </div>
      <a href="${escHtml(PARTNER_CONFIG.insurance.url)}" target="_blank" rel="noopener noreferrer" onclick="trackGoal('click_ins_pampadu',{place:'mod2'})" style="display:inline-block;margin-top:6px;font-size:11.5px;font-weight:700;color:var(--leaf);text-decoration:none;">🛡 Проверить цену страховки онлайн (экономия ~${fmt(Math.max(0, insBank - insOnline))}) ↗</a>`;
  }

  // Конструктор торга
  const pillsWrap = document.getElementById('bargainPillsWrap');
  if (pillsWrap) {
    pillsWrap.innerHTML = BARGAIN_DEFECTS.map(d => {
      const on = Boolean(state.bargainFlags[d.id]);
      return `<button type="button" class="risk-pill ${on ? 'green-on' : ''}" onclick="toggleBargainDefect('${d.id}')">${on ? '✓ ' : ''}${escHtml(d.label)} (−${d.pct}%)</button>`;
    }).join('');
  }

  const chosenDefects = BARGAIN_DEFECTS.filter(d => Boolean(state.bargainFlags[d.id]));
  const rawPct = chosenDefects.reduce((s, d) => s + d.pct, 0);
  const discPct = Math.min(18, rawPct > 0 ? rawPct : (diffPct > 5 ? Math.min(10, Math.round(diffPct)) : 4));
  const discRub = Math.round((state.flatPrice * (discPct / 100)) / 10000) * 10000;
  const targetOffer = Math.max(500000, state.flatPrice - discRub);

  const real = lastRealRun || runLoanEngine(true), mCount = Math.max(12, real.monthsCount || state.months);
  const cost100k = kopToRub(calcAnnuityKop(rubToKop(100000), real.initialRate || state.rate, mCount)) * mCount;
  const creditMultiplier = cost100k / 100000;
  const totalBargainEffect = Math.round(discRub * creditMultiplier);

  const reasonsTxt = chosenDefects.length
    ? `С учётом объективных факторов (${chosenDefects.map(d => d.arg).join(', ')}) и средних цен по району (${fmt(marketAvg)}/м²)`
    : `С учётом средних цен по району (${fmt(marketAvg)}/м²) и вложений в ремонт`;
  window._plainBargain = `Добрый день! Рассматриваем вашу квартиру (${state.flatArea} м²). Ипотека уже одобрена, готовы выйти на сделку быстро без цепочек. ${reasonsTxt} предлагаем выйти на аванс в ближайшие дни за ${fmt(targetOffer)} (дисконт ${fmt(discRub)}). Готовы обсудить?`;

  const rb = document.getElementById('mkRealtorBlock');
  if (rb) rb.innerHTML = `
    <div style="font-size:12px;line-height:1.48;color:var(--sub);margin:6px 0 8px;">
      • Обоснованный торг <b>−${discPct}% (−${fmt(discRub)})</b> → цель: <b style="color:var(--text);">${fmt(targetOffer)}</b>.<br>
      • С учётом переплаты по вашей ставке (${(real.initialRate || state.rate).toFixed(1)}%) эта скидка сэкономит <b style="color:var(--leaf);">${fmt(totalBargainEffect)}</b> (каждые 100 000 ₽ в цене стоят <b>${fmt(cost100k)}</b>).
    </div>
    <button type="button" class="btn btn-tint" style="width:100%;padding:8px;font-size:12px;" onclick="copyText(window._plainBargain,'Текст торга для продавца')">📋 Скопировать готовый скрипт торга</button>`;
}

// === ХЕЛПЕРЫ МОДУЛЯ 3 (АВТОЗАПОЛНЕНИЕ .DOC БЕЗ ПОТЕРИ ФОКУСА) ===
function updateAuditDocs() {
  state.auditBuyer = document.getElementById('audBuyerIn')?.value ?? state.auditBuyer;
  state.auditAddress = document.getElementById('audAddrIn')?.value ?? state.auditAddress;
  state.auditAvans = Math.max(0, numOr(document.getElementById('audAvansIn')?.value, state.auditAvans));
  saveState();

  const buyer = state.auditBuyer.trim() || '[ФИО покупателя]';
  const addr = state.auditAddress.trim() || '[Адрес объекта]';
  const avans = state.auditAvans > 0 ? fmt(state.auditAvans) : '[50 000 ₽]';
  const todayStr = new Date().toLocaleDateString('ru-RU');

  window._plainSellerReq = [
    `Запрос документов продавцу до внесения аванса по объекту: ${addr}`,
    `1. Свежая выписка ЕГРН с ЭЦП (до 3 дней) и правоустанавливающие документы.`,
    `2. Паспорт собственника(ов) для проверки по ЕФРСБ, КАД Арбитр и ФССП.`,
    `3. Нотариальное согласие супруга (ст. 35 СК РФ) или заявление об отсутствии брака.`,
    `4. Справка СФР об остатке/использовании маткапитала (256-ФЗ).`,
    `5. Архивная выписка по форме № 9/12 и данные по отказникам от приватизации.`,
    `6. Справка об отсутствии долгов по взносам на капремонт (ч. 3 ст. 158 ЖК РФ) и ЖКУ.`,
    `7. Поэтажный план БТИ / техпаспорт, справки ПНД и НД (ст. 177 ГК РФ).`
  ].join("\n");

  window._plainAvansDoc = [
    `СОГЛАШЕНИЕ ОБ АВАНСЕ ЗА ОБЪЕКТ НЕДВИЖИМОСТИ (${todayStr})`,
    `Покупатель: ${buyer} и Продавец: [ФИО продавца] договорились о покупке квартиры по адресу: ${addr} за полную цену в ДКП ${fmt(state.flatPrice)}.`,
    `1. Сумма аванса: ${avans} засчитывается в счёт стоимости квартиры при выходе на сделку. Передаваемая сумма является именно авансом, а не задатком (ст. 380–381 ГК РФ не применяются).`,
    `2. Безусловный возврат 100% аванса в течение 3 рабочих дней, если: банк не одобрил объект или ипотеку; в ЕГРН выявлены обременения/аресты; не предоставлены справки СФР, БТИ, ПНД/НД, об отсутствии долгов по капремонту; выявлены неузаконенные перепланировки или риск банкротства продавца.`,
    `3. Расчёты по ДКП производятся через банковский аккредитив / СБР после государственной регистрации права собственности в Росреестре.`,
    `Подписи сторон: Продавец ___________   Покупатель (${buyer}) ___________`
  ].join("\n");
}

// === ХЕЛПЕРЫ МОДУЛЯ 4 (ПРОГРЕССИВНЫЙ НДФЛ 13–22%, ТАБЛИЦА, РЕИНВЕСТ, 483-ФЗ/359-ФЗ) ===
function toggleTaxFlag(key) {
  state[key] = !state[key];
  document.getElementById('taxSpousesBtn')?.classList.toggle('green-on', Boolean(state.taxSpouses));
  document.getElementById('taxUsedBodyBtn')?.classList.toggle('on', Boolean(state.taxUsedBody));
  const sb = document.getElementById('taxSpousesBtn'), ub = document.getElementById('taxUsedBodyBtn');
  if (sb) sb.innerText = (state.taxSpouses ? '✓ ' : '') + 'Оба супруга в браке (×2 лимит)';
  if (ub) ub.innerText = (state.taxUsedBody ? '✓ ' : '') + 'Вычет за жильё уже получал';
  evalTaxAndIns();
}

function setInsMode(mode) {
  state.insMode = mode === '359fz' ? '359fz' : '483fz';
  document.getElementById('insMode483Btn')?.classList.toggle('active', state.insMode === '483fz');
  document.getElementById('insMode359Btn')?.classList.toggle('active', state.insMode === '359fz');
  evalTaxAndIns();
}

function evalTaxAndIns() {
  const real = lastRealRun || runLoanEngine(true);
  const fullBank = BANK_FULL[state.bank] || 'ПАО Сбербанк', todayStr = new Date().toLocaleDateString('ru-RU');

  state.taxPropPrice = Math.max(0, numOr(document.getElementById('taxPropInput')?.value, state.taxPropPrice));
  state.taxSalary = Math.max(15000, numOr(document.getElementById('taxSalInput')?.value, state.taxSalary));
  state.insPrice = Math.max(0, numOr(document.getElementById('insPriceIn')?.value, state.insPrice));
  state.insStart = document.getElementById('insStartIn')?.value || state.insStart;
  state.insClose = document.getElementById('insCloseIn')?.value || state.insClose;
  state.insCompany = document.getElementById('insCompIn')?.value ?? state.insCompany;
  state.insPolicyNum = document.getElementById('insNumIn')?.value ?? state.insPolicyNum;
  saveState();

  const persons = state.taxSpouses ? 2 : 1;
  const annualIncPerPerson = state.taxSalary * 12;
  const annualTaxPaidPerPerson = calcProgressiveNdfl(annualIncPerPerson);
  const margRate = getMarginalNdflRate(annualIncPerPerson);

  const bodyBaseTotal = state.taxUsedBody ? 0 : Math.min(2000000 * persons, state.taxPropPrice);
  const intBaseTotal = Math.min(3000000 * persons, Math.max(0, real.totalInt));
  let remBodyBase = bodyBaseTotal / persons;
  let remIntBase = intBaseTotal / persons;

  const startYear = new Date().getFullYear() + 1;
  const rows = [];
  let totalRefund = 0;
  const refundScheduleEvents = [];

  for (let i = 0; i < 10 && (remBodyBase > 1 || remIntBase > 1); i++) {
    let availInc = annualIncPerPerson;
    const taxBefore = calcProgressiveNdfl(availInc);

    const takeBodyBase = Math.min(remBodyBase, availInc);
    remBodyBase -= takeBodyBase;
    const taxAfterBody = calcProgressiveNdfl(availInc - takeBodyBase);
    const refBody1 = Math.max(0, taxBefore - taxAfterBody);
    availInc -= takeBodyBase;

    const takeIntBase = Math.min(remIntBase, availInc);
    remIntBase -= takeIntBase;
    const taxAfterInt = calcProgressiveNdfl(availInc - takeIntBase);
    const refInt1 = Math.max(0, taxAfterBody - taxAfterInt);

    const yrTotal = (refBody1 + refInt1) * persons;
    totalRefund += yrTotal;
    const y = startYear + i;
    if (yrTotal > 0) {
      rows.push({ year: y, taxPaid: annualTaxPaidPerPerson * persons, refBody: refBody1 * persons, refInt: refInt1 * persons, total: yrTotal });
      refundScheduleEvents.push({ id: 'tax_' + y, amount: yrTotal, exactDate: `${y}-05-15`, freq: 'once', goal: 'term', year: y, month: 4 });
    }
  }

  // Симуляция «Если каждый вычет отправлять в досрочку срока»
  let reinvestHtml = '';
  if (refundScheduleEvents.length > 0 && real.currentBalanceNowKop > 0n) {
    const simTaxRun = runLoanEngine(true, state.earlyPayments.concat(refundScheduleEvents), null, true);
    const extraSave = Math.max(0, kopToRub(real.totalIntKop - simTaxRun.totalIntKop));
    const extraCutM = Math.max(0, real.monthsCount - simTaxRun.monthsCount);
    if (extraSave > 1000) {
      reinvestHtml = `<div style="margin-top:8px;padding:8px 9px;border-radius:9px;background:#F0FBF3;border:1px solid #B7E4C7;font-size:11.5px;line-height:1.4;"><b>Стратегия «Вычет → в досрочку»:</b> если ежегодно вносить возврат ФНС в сокращение срока, вы дополнительно сэкономите <b style="color:var(--leaf);">${fmt(extraSave)}</b> процентов${extraCutM > 0 ? ` и закроете ипотеку быстрее на <b>${formatMonths(extraCutM)}</b>` : ''}.</div>`;
    }
  }

  const taxOut = document.getElementById('taxResultOut');
  if (taxOut) {
    const tRows = rows.slice(0, 6).map(r => `<tr><td><b>${r.year}</b></td><td>${fmt(r.refBody)}</td><td>${fmt(r.refInt)}</td><td><b style="color:var(--leaf);">${fmt(r.total)}</b></td></tr>`).join('');
    taxOut.innerHTML = `
      <div style="font-size:12px;line-height:1.48;">
        <b>Ваша шкала НДФЛ:</b> <b style="color:var(--blue);">${margRate}%</b> (доход ${fmt(annualIncPerPerson)}/год · НДФЛ ${fmt(annualTaxPaidPerPerson * persons)}/год)<br>
        <b>Итого к возврату (${persons === 2 ? 'оба супруга' : '1 собственник'}):</b> <b style="color:var(--leaf);font-size:14px;">${fmt(totalRefund)}</b>
      </div>
      ${rows.length ? `<table class="mini-table"><thead><tr><th>Год</th><th>За жильё</th><th>За %</th><th>Возврат</th></tr></thead><tbody>${tRows}</tbody></table>` : '<div style="font-size:11.5px;color:var(--sub);margin-top:5px;">Укажите цену квартиры и сумму процентов.</div>'}
      ${rows.length > 6 ? `<div style="font-size:11px;color:var(--sub);margin-top:4px;">Полный возврат займёт ${rows.length} г. (показаны первые 6 лет).</div>` : ''}
      ${reinvestHtml}`;
  }

  // Возврат страховки 483-ФЗ / 359-ФЗ
  const insPrice = state.insPrice;
  const dInsS = parseIsoDate(state.insStart), dInsC = parseIsoDate(state.insClose);
  const dInsEnd = new Date(dInsS.getFullYear() + 1, dInsS.getMonth(), dInsS.getDate());
  const totalInsDays = Math.max(1, diffCalendarDays(dInsS, dInsEnd));
  const unusedDays = Math.max(0, Math.min(totalInsDays, diffCalendarDays(dInsC, dInsEnd)));
  const isCooling = state.insMode === '359fz';
  const insRefund = isCooling ? Math.round(insPrice) : Math.round(insPrice * (unusedDays / totalInsDays));

  const insOut = document.getElementById('insResultOut');
  if (insOut) {
    insOut.innerHTML = isCooling
      ? `Возврат в период охлаждения (30 дней по 359-ФЗ): <b style="color:var(--leaf);">${fmt(insRefund)} (100%)</b>. Срок выплаты — 7 рабочих дней.`
      : `К возврату за <b>${unusedDays} неиспользованных дн.</b> (483-ФЗ): <b style="color:var(--leaf);">${fmt(insRefund)}</b>. Срок выплаты — 7 рабочих дней.`;
  }

  window._plainTaxDoc = [
    `РАСЧЁТ НАЛОГОВОГО ВЫЧЕТА (СТ. 220 НК РФ, ШКАЛА 13–22%) — ${todayStr}`,
    `Банк: ${fullBank} · Жильё: ${fmt(state.taxPropPrice)} · Кредит: ${fmt(state.debt)} · Проценты: ${fmt(real.totalInt)}`,
    `Состав: ${persons === 2 ? 'оба супруга в браке' : '1 собственник'} · Ставка НДФЛ по доходу: ${margRate}%`,
    `Итого к возврату из ФНС: ${fmt(totalRefund)} (за ${rows.length} г.)`,
    ...rows.map(r => `• ${r.year} г.: жильё ${fmt(r.refBody)} + проценты ${fmt(r.refInt)} = ${fmt(r.total)}`),
    `Упрощённый вычет через Личный кабинет ФНС занимает ~1 месяц.`
  ].join("\n");

  const skName = state.insCompany.trim() || '[Название СК]';
  const polNum = state.insPolicyNum.trim() || '[Номер полиса]';
  window._plainInsDoc = [
    `В страховую компанию ${skName}`,
    `От: ${state.auditBuyer.trim() || '[ФИО]'}, паспорт [Серия/Номер], тел.: [Телефон]`, ``,
    isCooling
      ? `ЗАЯВЛЕНИЕ об отказе от договора страхования в период охлаждения (359-ФЗ)`
      : `ЗАЯВЛЕНИЕ о возврате части страховой премии при досрочном погашении кредита (483-ФЗ)`,
    isCooling
      ? `Прошу расторгнуть договор страхования (полис ${polNum} от ${state.insStart}) стоимостью ${fmt(insPrice)} в пределах 30-дневного периода охлаждения и вернуть 100% страховой премии (${fmt(insRefund)}) в течение 7 рабочих дней на реквизиты: [БИК, расчётный счёт].`
      : `По кредитному договору в ${fullBank} от ${state.loanStartDate} (досрочно погашен ${state.insClose}) прошу расторгнуть полис ${polNum} от ${state.insStart} стоимостью ${fmt(insPrice)} и вернуть неиспользованную часть премии за ${unusedDays} дн. в размере ${fmt(insRefund)} в течение 7 рабочих дней на реквизиты: [БИК, расчётный счёт].`,
    `Приложение: ${isCooling ? 'копия полиса и чек об оплате.' : 'справка банка о полном досрочном погашении кредита, копия полиса.'}`,
    `Дата: ${todayStr}    Подпись: _____________`
  ].join("\n");
}

function setSimPreset(o, m) { state.simOneTime = numOr(o, 0); state.simMonthly = numOr(m, 0); const a = document.getElementById('simOneInput'), b = document.getElementById('simMonInput'); if (a) a.value = state.simOneTime; if (b) b.value = state.simMonthly; saveState(); updateSimCompare(); }
function applySimToSchedule() {
  const o = Math.max(0, numOr(state.simOneTime, 0)), m = Math.max(0, numOr(state.simMonthly, 0));
  if (!o && !m) { showToast('Укажите сумму в симуляторе'); return; }
  const d = (lastRealRun && lastRealRun.firstPayDate) ? lastRealRun.firstPayDate : new Date(), iso = toIsoDate(d);
  if (o > 0) state.earlyPayments.push({ id: Date.now() + 1, amount: o, exactDate: iso, freq: 'once', goal: 'term', year: d.getFullYear(), month: d.getMonth() });
  if (m > 0) state.earlyPayments.push({ id: Date.now() + 2, amount: m, exactDate: iso, freq: 'monthly', goal: 'term', year: d.getFullYear(), month: d.getMonth() });
  renderEarlyPayments(); recalc(); window.scrollTo({ top: 0, behavior: 'smooth' }); showToast('Сценарий перенесён в график');
}
function toggleStrat5(i) { if (!Array.isArray(state.checks.strat5)) state.checks.strat5 = [false,false,false,false,false]; state.checks.strat5[i] = !state.checks.strat5[i]; saveState(); recalc(true); }
function toggleLegal9(id) { if (!state.checks.legal9) state.checks.legal9 = {}; state.checks.legal9[id] = !state.checks.legal9[id]; saveState(); recalc(true); }
function toggleRiskFlag(id) { if (!state.riskFlags) state.riskFlags = {}; state.riskFlags[id] = !state.riskFlags[id]; saveState(); recalc(true); }

// === ТЕСТОВЫЕ ПЕРЕКЛЮЧАТЕЛИ (ПРИ CONFIG.testMode = true) ===
function toggleTestModule(modId) {
  if (!CONFIG.testMode) return;
  const allMods = ['strategy', 'market', 'audit', 'tax'];
  const isAllOpen = Boolean(state.unlocked['bundle']) || allMods.every(k => Boolean(state.unlocked[k]));

  if (modId === 'bundle') {
    if (isAllOpen) { state.unlocked = {}; showToast('Тест: все платные модули закрыты'); }
    else { state.unlocked['bundle'] = 'test_bundle'; showToast('Тест: открыты все 4 модуля и PDF'); }
  } else {
    const isOpen = isAllOpen || Boolean(state.unlocked[modId]);
    if (isOpen) {
      if (state.unlocked['bundle']) {
        delete state.unlocked['bundle'];
        allMods.forEach(k => { if (k !== modId) state.unlocked[k] = 'test_' + k; });
      }
      delete state.unlocked[modId];
      showToast('Тест: модуль закрыт');
    } else {
      state.unlocked[modId] = 'test_' + modId;
      showToast('Тест: модуль открыт');
    }
  }
  saveState(); recalc(true);
}

function renderTestToggles(isAll) {
  document.querySelectorAll('.test-mod-btn').forEach(el => el.remove());
  if (!CONFIG.testMode) return;

  ['strategy', 'market', 'audit', 'tax'].forEach(id => {
    const card = document.getElementById('mod_' + id), top = card && card.querySelector('.mod-top');
    if (!card || !top) return;
    const isOpen = isAll || Boolean(state.unlocked[id]);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'test-mod-btn' + (isOpen ? ' is-open' : '');
    btn.innerHTML = isOpen ? '<span>● Тест: открыто</span><span>Закрыть ✕</span>' : '<span>○ Тест: закрыто</span><span>Открыть →</span>';
    btn.onclick = () => toggleTestModule(id);
    top.insertAdjacentElement('afterend', btn);
  });

  const bundleCard = document.getElementById('mod_bundle'), bundleRow = bundleCard && bundleCard.querySelector('.bundle-row');
  if (bundleCard && bundleRow) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'test-mod-btn' + (isAll ? ' is-open' : '');
    btn.style.marginTop = '10px';
    btn.innerHTML = isAll ? '<span>● Тест: все 4 модуля открыты</span><span>Закрыть все ✕</span>' : '<span>○ Тест пакета «Всё включено»</span><span>Открыть все →</span>';
    btn.onclick = () => toggleTestModule('bundle');
    bundleRow.insertAdjacentElement('afterend', btn);
  }
}

// === БЕЗОПАСНАЯ ОПЛАТА (СБП, ЮKASSA, PDF 49 ₽, КНОПКА ЯНДЕКС ПЭЙ СТРОГО ПЛАТЁЖНАЯ) ===
function openInNewTab(url) {
  if (!url || !/^https?:\/\//i.test(url)) return;
  if (document.body.classList.contains('is-vk-miniapp') && window.vkBridge && typeof window.vkBridge.send === 'function') {
    window.vkBridge.send('VKWebAppOpenURL', { url }).catch(() => window.open(url, '_blank', 'noopener'));
    return;
  }
  const tg = window.Telegram && window.Telegram.WebApp;
  if (document.body.classList.contains('is-tg-miniapp') && tg) {
    if (/^https:\/\/t\.me\//i.test(url) && typeof tg.openTelegramLink === 'function') {
      tg.openTelegramLink(url);
      return;
    }
    if (typeof tg.openLink === 'function') {
      tg.openLink(url);
      return;
    }
  }
  const win = window.open(url, '_blank');
  if (win) { try { win.opener = null; } catch (e) {} return; }
  const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}

function createOrderLabel(modId) {
  return `IS_${String(modId||'bundle').replace(/[^a-zA-Z0-9]/g,'').toUpperCase()}_${Date.now().toString(36).toUpperCase()}_${Math.random().toString(36).slice(2,6).toUpperCase()}`;
}

function openPayModal(modId, title, price) {
  const p = numOr(price, MODULE_PRICES[modId] || 129);
  trackGoal('pay_modal_open', { modId, price: p });
  activeOrder = { modId, title, price: p, label: createOrderLabel(modId), createdAt: Date.now() };
  const upsell = modId !== 'bundle' ? `<div class="upsell-strip"><div style="font-size:12px;"><b>Выгоднее на 37%:</b> пакет «Всё включено» (4 модуля + PDF) за <b>490 ₽</b> вместо 776 ₽</div><button type="button" class="btn btn-green" style="padding:8px 12px;font-size:12px;flex-shrink:0;" onclick="openPayModal('bundle','Пакет «Всё включено»',490)">За 490 ₽</button></div>` : '';
  document.getElementById('modalSheet').classList.remove('sheet-wide');
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>${escHtml(title)} · ${p} ₽</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    ${upsell}
    <div class="card" style="margin-bottom:10px;">
      <div style="font-size:13px;color:var(--sub);margin-bottom:12px;">Оплата <b>${p} ₽</b> откроется в новой вкладке — после подтверждения доступ откроется автоматически:</div>

      <div style="background:var(--surface);border-radius:14px;padding:11px 12px;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:8px;font-size:12px;color:var(--sub);">
          <span><b>Быстрая оплата через банк:</b></span>
          <span class="bank-chips">
            <button type="button" class="b-chip b-sber" onclick="payBankAction('sber')">✓ Сбер ↗</button>
            <button type="button" class="b-chip b-tbank" onclick="payBankAction('tbank')">Т-Банк ↗</button>
            <button type="button" class="b-chip b-ozon" onclick="payBankAction('ozon')">Озон ↗</button>
            <button type="button" class="b-chip b-ypay" onclick="payBankAction('yapay')"><span style="color:#FC3F1D;">⚡</span> Яндекс Пэй ↗</button>
          </span>
        </div>
        <button type="button" class="btn btn-green" id="yookassaPayBtn" style="width:100%;" onclick="startYooKassaPayment('${escHtml(modId)}', null)">
          <svg class="ico ico-sm"><use href="#ico-sbp"></use></svg>
          <span>Оплатить по СБП (${p} ₽)</span>
        </button>
      </div>

      <div class="btn-row" style="margin-bottom:8px;">
        <button type="button" class="btn btn-gray" onclick="copyText('${escHtml(CONFIG.cryptoBtc)}','BTC-адрес (${p} ₽)')"><svg class="ico-brand"><use href="#ico-btc"></use></svg><span>Bitcoin (BTC)</span></button>
        <button type="button" class="btn btn-gray" onclick="copyUsdt('${p} ₽')"><svg class="ico-brand"><use href="#ico-usdt"></use></svg><span>USDT</span></button>
      </div>
      <div style="font-size:11.5px;color:var(--sub);text-align:center;line-height:1.4;">
        После оплаты по СБП / Сбер / Т-Банк вернитесь на эту вкладку — доступ откроется сам.<br>
        При переводе через Озон, Яндекс Пэй или крипто напишите в Telegram <b>@${escHtml(CONFIG.tgUsername)}</b>.
      </div>
      <div style="text-align:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--sep);">
        <button type="button" style="border:none;background:transparent;color:var(--leaf);font-size:12.5px;font-weight:700;cursor:pointer;" onclick="openRestoreModal()">Уже оплачивали? Восстановить доступ по коду →</button>
      </div>
    </div>`;
  document.getElementById('modalBg').classList.add('open');
}

async function requestYooKassaCheckout(modId, payMethod, customAmount = null) {
  const baseUrl = String(CONFIG.authWorkerUrl || '').replace(/\/+$/, '');
  const payload = { modId, payMethod, deviceId: state.deviceId, returnUrl: window.location.origin + window.location.pathname };
  if (customAmount && customAmount > 0) payload.amount = customAmount;
  const resp = await fetch(baseUrl + '/create-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const data = await resp.json().catch(() => ({}));
  return { resp, data };
}

async function startYooKassaPayment(modId, payMethod = null) {
  const btn = document.getElementById('yookassaPayBtn'), price = (activeOrder && activeOrder.price) || MODULE_PRICES[modId] || 199;
  const origHtml = btn ? btn.innerHTML : '';
  const isMiniApp = document.body.classList.contains('is-vk-miniapp') || document.body.classList.contains('is-tg-miniapp');
  const payWin = isMiniApp ? null : window.open('about:blank', '_blank');
  if (payWin) {
    try { payWin.opener = null; payWin.document.write('<p style="font-family:sans-serif;padding:32px;text-align:center;">Открываем защищённую страницу оплаты...</p>'); } catch (e) {}
  }
  if (btn) { btn.disabled = true; btn.innerText = 'Открываем оплату...'; }
  showToast('Открываем страницу оплаты в новой вкладке...');

  try {
    const sendAmt = modId === 'pdf' ? MODULE_PRICES.pdf : null;
    let { resp, data } = await requestYooKassaCheckout(modId, payMethod, sendAmt);
    if ((!resp.ok || !data.ok || !data.confirmationUrl) && payMethod) ({ resp, data } = await requestYooKassaCheckout(modId, null, sendAmt));
    if (resp.ok && data.ok && data.confirmationUrl && /^https:\/\//i.test(data.confirmationUrl)) {
      if (data.orderCode) { try { localStorage.setItem('ipoteka_pending_yk_order', String(data.orderCode)); } catch (e) {} }
      if (payWin && !payWin.closed) payWin.location.href = data.confirmationUrl;
      else openInNewTab(data.confirmationUrl);
      return;
    }
    if (payWin && !payWin.closed) payWin.close();
    showToast(data.error || `Ошибка оплаты (${resp.status})`);
  } catch (e) {
    if (payWin && !payWin.closed) payWin.close();
    copyText(CONFIG.sbpPhone, `Нет связи с сервером. Номер СБП (${price} ₽)`);
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
  }
}

async function startDonatePayment(payMethod = null) {
  const amt = Math.max(50, numOr(state.donateAmt, 200));
  const isMiniApp = document.body.classList.contains('is-vk-miniapp') || document.body.classList.contains('is-tg-miniapp');
  const payWin = isMiniApp ? null : window.open('about:blank', '_blank');
  if (payWin) {
    try { payWin.opener = null; payWin.document.write('<p style="font-family:sans-serif;padding:32px;text-align:center;">Открываем страницу перевода...</p>'); } catch (e) {}
  }
  const ymBase = CONFIG.yoomoneyUrl || '';
  const ymUrl = ymBase ? `${ymBase}${ymBase.includes('?') ? '&' : '?'}sum=${encodeURIComponent(amt)}` : '';

  try {
    showToast(`Открываем оплату ${amt} ₽ в новой вкладке...`);
    let { resp, data } = await requestYooKassaCheckout('donate', payMethod, amt);
    if ((!resp.ok || !data.ok || !data.confirmationUrl) && payMethod) ({ resp, data } = await requestYooKassaCheckout('donate', null, amt));
    if (resp.ok && data.ok && data.confirmationUrl && /^https:\/\//i.test(data.confirmationUrl)) {
      if (payWin && !payWin.closed) payWin.location.href = data.confirmationUrl; else openInNewTab(data.confirmationUrl);
      return;
    }
    if (ymUrl) { if (payWin && !payWin.closed) payWin.location.href = ymUrl; else openInNewTab(ymUrl); return; }
    if (payWin && !payWin.closed) payWin.close();
    copyText(CONFIG.sbpPhone, `Номер СБП (${amt} ₽)`);
  } catch (e) {
    if (ymUrl) { if (payWin && !payWin.closed) payWin.location.href = ymUrl; else openInNewTab(ymUrl); }
    else { if (payWin && !payWin.closed) payWin.close(); copyText(CONFIG.sbpPhone, `Номер СБП (${amt} ₽)`); }
  }
}

function payBankAction(bankKey) {
  const b = BANK_URLS[bankKey] || BANK_URLS.sber;
  const price = activeOrder && activeOrder.price ? activeOrder.price : '';

  if (bankKey === 'ozon' || bankKey === 'yapay') {
    copyText(CONFIG.sbpPhone, `Номер СБП скопирован (${price} ₽) — переведите в ${b.name}`);
    openInNewTab(b.url);
    return;
  }

  if (CONFIG.yookassaEnabled && activeOrder) {
    const map = { sber: 'sberbank', tbank: 'tinkoff_bank' };
    startYooKassaPayment(activeOrder.modId, map[bankKey] || null);
    return;
  }
  copyText(CONFIG.sbpPhone, `Номер СБП скопирован (${price} ₽) — переведите в ${b.name}`);
  openInNewTab(b.url);
}

function donateBankAction(bankKey) {
  const b = BANK_URLS[bankKey] || BANK_URLS.sber;
  copyText(CONFIG.sbpPhone, `Номер СБП скопирован (${state.donateAmt} ₽) — переведите в ${b.name}`);
  openInNewTab(b.url);
}

function buildMagicAccessUrl() {
  const url = new URL(window.location.origin + window.location.pathname);
  if (state.orderCode) url.searchParams.set('key', state.orderCode);
  url.searchParams.set('bank', state.bank);
  url.searchParams.set('debt', Math.round(state.debt));
  url.searchParams.set('rate', state.rate);
  url.searchParams.set('m', state.months);
  url.searchParams.set('start', state.loanStartDate);
  if (state.sberReduced) url.searchParams.set('sber13', '1');
  if (state.rateDropEnabled) {
    url.searchParams.set('rd', '1');
    url.searchParams.set('rdDate', state.rateDropDate);
    url.searchParams.set('rdRate', state.rateDropAfter);
  }
  return url.toString();
}

function renderCrossDeviceBar() {
  const bar = document.getElementById('crossDeviceBar');
  if (!bar) return;
  if (!state.orderCode) {
    bar.style.display = 'none';
    return;
  }
  const devTxt = state.devicesInfo ? ` · устройств: ${state.devicesInfo}` : '';
  bar.style.display = 'block';
  bar.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
      <div style="font-size:12.5px; line-height:1.4;">
        <b style="color:var(--leaf);">✓ Доступ активен</b> <span style="color:var(--sub); font-family:monospace;">(${escHtml(state.orderCode)}${escHtml(devTxt)})</span><br>
        <span style="color:var(--sub);">Откройте этот же доступ на компьютере или в другом браузере (до 3 устройств):</span>
      </div>
      <div style="display:flex; gap:7px; flex-wrap:wrap;">
        <button type="button" class="btn btn-tint" style="padding:8px 12px; font-size:12px;" onclick="copyMagicAccessLink()">🔗 Ссылка</button>
        <button type="button" class="btn btn-blue" style="padding:8px 12px; font-size:12px; background:#24A1DE;" onclick="sendMagicLinkToTelegram()">✈ В Telegram</button>
      </div>
    </div>`;
}

function copyMagicAccessLink() {
  copyText(buildMagicAccessUrl(), 'Ссылка с вашим доступом и расчётом');
}

function sendMagicLinkToTelegram() {
  const magicUrl = buildMagicAccessUrl();
  const txt = `Мой доступ к «Ипотечный Стратег» (ключ: ${state.orderCode}). Открой ссылку на компьютере или в другом браузере:`;
  openInNewTab(`https://t.me/share/url?url=${encodeURIComponent(magicUrl)}&text=${encodeURIComponent(txt)}`);
}

function openRestoreModal() {
  document.getElementById('modalSheet').classList.remove('sheet-wide');
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>Восстановить доступ</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="card" style="margin-bottom:12px;">
      <div style="font-size:13px; color:var(--sub); margin-bottom:10px; line-height:1.45;">
        Введите <b>код заказа</b> из квитанции ЮKassa (начинается на <span style="font-family:monospace;">YK_...</span>) или промокод доступа. Один заказ работает на <b>3 устройствах / браузерах</b>.
      </div>
      <div class="form-block" style="margin-bottom:12px;">
        <div class="form-top"><span class="form-label">Код заказа или промокод</span></div>
        <input type="text" class="form-input" id="restoreCodeInput" placeholder="YK_BUNDLE_..." style="font-size:15.5px; font-family:monospace;" autocomplete="off">
      </div>
      <button type="button" class="btn btn-green" id="restoreCodeBtn" style="width:100%;" onclick="restoreAccessByCode()">Активировать на этом устройстве</button>
      <div style="font-size:11.5px; color:var(--sub); text-align:center; margin-top:10px;">
        Не нашли код заказа? Напишите в Telegram <b>@${escHtml(CONFIG.tgUsername)}</b> и приложите чек — восстановим за 5 минут.
      </div>
    </div>`;
  document.getElementById('modalBg').classList.add('open');
}

async function restoreAccessByCode() {
  const input = document.getElementById('restoreCodeInput');
  const btn = document.getElementById('restoreCodeBtn');
  const code = String(input ? input.value : '').trim().toUpperCase();
  if (!code || code.length < 4) { showToast('Введите код заказа или промокод'); return; }

  const baseUrl = String(CONFIG.authWorkerUrl || '').replace(/\/+$/, '');
  if (btn) { btn.disabled = true; btn.innerText = 'Проверяем...'; }

  try {
    let resp = await fetch(baseUrl + '/check-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderCode: code, deviceId: state.deviceId })
    });
    let data = await resp.json().catch(() => ({}));

    if (resp.status === 404) {
      resp = await fetch(baseUrl + '/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, modId: 'auto', deviceId: state.deviceId })
      });
      data = await resp.json().catch(() => ({}));
    }

    if (resp.ok && data.ok) {
      const mod = data.modId || 'bundle';
      if (mod === 'donate') { showToast('Это код пожертвования, а не покупки модуля'); return; }
      state.unlocked[mod] = data.token || ('yk_' + Date.now());
      if (mod === 'bundle') state.unlocked['bundle'] = state.unlocked[mod];
      if (code.startsWith('YK_') || code.startsWith('IS_')) state.orderCode = code;
      if (data.devicesUsed && data.maxDevices) state.devicesInfo = `${data.devicesUsed}/${data.maxDevices}`;
      saveState();
      closeModal();
      recalc();
      showToast(mod === 'pdf' ? '✓ PDF-отчёт открыт!' : '✓ Доступ перенесён на это устройство!');
      if (mod === 'pdf') downloadFullReport();
      else document.getElementById('mod_' + mod)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    showToast(data.error || 'Код не найден или оплата не подтверждена');
  } catch (e) {
    showToast('Нет связи с сервером проверки');
  } finally {
    if (btn) { btn.disabled = false; btn.innerText = 'Активировать на этом устройстве'; }
  }
}

async function checkReturnedYooKassaOrder() {
  const params = new URLSearchParams(window.location.search);
  let ykOrder = params.get('yk_order') || params.get('key');
  const isFromUrl = Boolean(ykOrder);
  if (!ykOrder) { try { ykOrder = localStorage.getItem('ipoteka_pending_yk_order'); } catch (e) {} }
  if (!ykOrder || !/^[A-Z0-9_-]{6,64}$/i.test(ykOrder)) return;

  const baseUrl = String(CONFIG.authWorkerUrl || '').replace(/\/+$/, '');
  if (isFromUrl) showToast('Активируем ваш доступ...');

  for (let i = 1; i <= (isFromUrl ? 6 : 2); i++) {
    try {
      const resp = await fetch(baseUrl + '/check-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderCode: ykOrder.toUpperCase(), deviceId: state.deviceId })
      });
      const data = await resp.json().catch(() => ({}));

      if (resp.ok && data.ok) {
        try { localStorage.removeItem('ipoteka_pending_yk_order'); } catch (e) {}
        const mod = data.modId || 'bundle';
        if (mod !== 'donate' && Object.prototype.hasOwnProperty.call(MODULE_PRICES, mod)) {
          state.unlocked[mod] = data.token || ('yk_' + Date.now());
          if (mod === 'bundle') state.unlocked['bundle'] = state.unlocked[mod];
          state.orderCode = data.orderCode || ykOrder.toUpperCase();
          if (data.devicesUsed && data.maxDevices) state.devicesInfo = `${data.devicesUsed}/${data.maxDevices}`;
          saveState(); recalc(); closeModal();
          showToast(mod === 'pdf' ? '✓ Оплата подтверждена — PDF-отчёт открыт!' : '✓ Доступ подтверждён — модули открыты!');
          if (mod === 'pdf') downloadFullReport();
          else document.getElementById('mod_' + mod)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          showToast('✓ Спасибо за поддержку проекта!');
        }
        if (isFromUrl) {
          params.delete('yk_order');
          params.delete('key');
          const cleanQs = params.toString();
          window.history.replaceState({}, document.title, window.location.pathname + (cleanQs ? '?' + cleanQs : ''));
        }
        return;
      }
      if (!data.pending && resp.status !== 202) {
        if (isFromUrl) showToast(data.error || 'Не удалось подтвердить доступ');
        return;
      }
    } catch (e) {}
    if (i < (isFromUrl ? 6 : 2)) await new Promise(r => setTimeout(r, 2000));
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkReturnedYooKassaOrder(); });

function updateDonateLabels() {
  const a = numOr(state.donateAmt, 200);
  const ym = document.getElementById('donateYmLabel');
  if (ym) ym.innerText = `ЮMoney (${a} ₽)`;
}
function selectDonateAmt(amt, el) {
  state.donateAmt = amt;
  document.querySelectorAll('.amt-btn').forEach(p => p.classList.remove('active'));
  el.classList.add('active'); updateDonateLabels(); saveState();
}
function donateAction(m) {
  const amtText = state.donateAmt ? ` (${state.donateAmt} ₽)` : '';
  if (m === 'sbp') { startDonatePayment(null); return; }
  if (m === 'yoomoney') {
    const base = CONFIG.yoomoneyUrl || ''; if (!base) { showToast('Ссылка ЮMoney не задана'); return; }
    openInNewTab(state.donateAmt ? `${base}${base.includes('?')?'&':'?'}sum=${encodeURIComponent(state.donateAmt)}` : base); return;
  }
  if (m === 'crypto') copyText(CONFIG.cryptoBtc, `BTC-адрес${amtText}`);
  if (m === 'usdt') copyUsdt(state.donateAmt ? `${state.donateAmt} ₽` : '');
}

function openPrivacyModal() {
  document.getElementById('modalSheet').classList.remove('sheet-wide');
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>Политика конфиденциальности</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="card" style="margin-bottom:14px;font-size:13.5px;color:var(--sub);line-height:1.55;">
      <p style="margin-bottom:10px;">Все расчёты и график платежей выполняются непосредственно на вашем устройстве. Сервис не запрашивает регистрацию и не передаёт введённые параметры третьим лицам.</p>
      <p style="margin-bottom:10px;">Локальное хранилище браузера используется исключительно для сохранения ваших расчётов и статуса оплаченного доступа.</p>
      <p>В разделе «Инструменты экономии» размещены партнёрские (рекламные) ссылки на финансовые продукты с обязательной маркировкой и идентификатором рекламы в соответствии с Федеральным законом «О рекламе».</p>
    </div>
    <button type="button" class="btn btn-green" style="width:100%;" onclick="closeModal()">Понятно</button>`;
  document.getElementById('modalBg').classList.add('open');
}
function openLegalModal() {
  document.getElementById('modalSheet').classList.remove('sheet-wide');
  document.getElementById('modalBody').innerHTML = `
    <div class="sheet-head"><h3>Реквизиты и оферта</h3><button class="sheet-close" onclick="closeModal()">✕</button></div>
    <div class="card" style="margin-bottom:14px;font-size:13px;line-height:1.5;">
      <div style="margin-bottom:10px;"><b>Исполнитель:</b> ${escHtml(CONFIG.recipientName)}<br><b>Статус:</b> Самозанятый (НПД)<br><b>ИНН:</b> <span style="font-family:monospace;">165047136409</span><br><b>Телефон:</b> ${escHtml(CONFIG.sbpPhone)}<br><b>Поддержка:</b> ${escHtml(CONFIG.email)} · Telegram: @${escHtml(CONFIG.tgUsername)}</div>
      <div style="background:var(--surface);border-radius:12px;padding:10px 12px;font-size:12px;color:var(--sub);line-height:1.45;"><b>Публичная оферта:</b> сервис предоставляет информационно-расчётные модули и документы по ипотеке. Расчёты носят справочный характер.<br><br><b>Срок предоставления:</b> доступ открывается мгновенно на сайте сразу после подтверждения оплаты.<br><b>Возврат:</b> при техническом сбое возврат средств осуществляется в течение 3–5 рабочих дней по обращению на ${escHtml(CONFIG.email)} или @${escHtml(CONFIG.tgUsername)}.</div>
    </div><button type="button" class="btn btn-green" style="width:100%;" onclick="closeModal()">Закрыть</button>`;
  document.getElementById('modalBg').classList.add('open');
}

function copyText(text, label) {
  const out = String(text || '');
  if (document.body.classList.contains('is-vk-miniapp') && window.vkBridge && typeof window.vkBridge.send === 'function') {
    window.vkBridge.send('VKWebAppCopyText', { text: out }).then(() => showToast(label + ' скопирован')).catch(() => fallbackCopy(out, label));
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(out).then(() => showToast(label + ' скопирован')).catch(() => fallbackCopy(out, label));
  else fallbackCopy(out, label);
}
function fallbackCopy(text, label) {
  try { const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); showToast(label + ' скопирован'); }
  catch (e) { showToast('Не удалось скопировать'); }
}
function copyUsdt(h) { const a = String(CONFIG.cryptoUsdt || '').trim(); if (!a) { showToast('Адрес USDT скоро будет добавлен'); return; } copyText(a, h ? `USDT-адрес (${h})` : 'USDT-адрес'); }
function closeModal() { document.getElementById('modalBg').classList.remove('open'); }
function showToast(msg) { const t = document.getElementById('toast'); t.innerText = msg; t.style.display = 'block'; clearTimeout(window._toastTimer); window._toastTimer = setTimeout(() => { t.style.display = 'none'; }, 2800); }
// === МОДУЛЬ ДЛЯ РИЭЛТОРОВ (ВИЗИТКА В PDF + СРАВНЕНИЕ 2–3 ВАРИАНТОВ) ===
function ensureRealtorState() {
  if (!state.realtor || typeof state.realtor !== 'object') {
    state.realtor = { enabled: false, name: '', role: '', phone: '', messenger: '', note: '' };
  }
  if (typeof state.realtorOpen !== 'boolean') state.realtorOpen = false;
  if (typeof state.realtorUse3 !== 'boolean') state.realtorUse3 = false;
  if (!Array.isArray(state.realtorVariants) || state.realtorVariants.length < 3) {
    state.realtorVariants = [
      { title: 'Вариант А (Семейная / Новостройка)', price: 8500000, down: 1700000, rate: 6.0, months: 360, repair: 1200000 },
      { title: 'Вариант Б (Вторичка с ремонтом)', price: 7200000, down: 1440000, rate: 18.2, months: 240, repair: 300000 },
      { title: 'Вариант В (Комфорт / Без ремонта)', price: 9400000, down: 1900000, rate: 14.5, months: 300, repair: 1500000 }
    ];
  }
}

function getRealtorPdfFooterHtml(tgClean, vkClean) {
  ensureRealtorState();
  const r = state.realtor;
  const hasRealtor = Boolean(r.enabled && (r.name.trim() || r.phone.trim() || r.messenger.trim()));
  if (hasRealtor) {
    const contacts = [
      r.phone.trim() ? `Тел.: <b>${escHtml(r.phone.trim())}</b>` : '',
      r.messenger.trim() ? `Мессенджер: <b>${escHtml(r.messenger.trim())}</b>` : ''
    ].filter(Boolean).join(' · ');
    return `
      <div style="margin-top:18px;padding:12px 14px;border-radius:12px;background:#F0FBF3;border:1.5px solid #229A41;">
        <div style="font-size:11px;font-weight:700;color:#197A32;text-transform:uppercase;letter-spacing:0.4px;">Ваш специалист по недвижимости и ипотеке</div>
        <div style="font-size:15px;font-weight:800;margin-top:2px;">${escHtml(r.name.trim() || 'Специалист по ипотеке')}${r.role.trim() ? ` <span style="font-size:12.5px;font-weight:600;color:#4B5B51;">· ${escHtml(r.role.trim())}</span>` : ''}</div>
        ${contacts ? `<div style="font-size:12.5px;margin-top:4px;">${contacts}</div>` : ''}
        ${r.note.trim() ? `<div style="font-size:11.5px;color:#4B5B51;margin-top:5px;padding-top:5px;border-top:1px dashed #B7E4C7;">${escHtml(r.note.trim())}</div>` : ''}
      </div>
      <div class="foot" style="margin-top:12px;">Расчёт выполнен по банковской методике (${escHtml(DAY_COUNT_LABELS[state.dayCount] || 'Actual/365–366')}) · Справочный расчёт</div>`;
  }
  return `
    <div class="foot">
      <div>Сформировано в «Ипотечный Стратег» • exkluzive88.github.io/ipoteka-strateg/ · База: ${escHtml(DAY_COUNT_LABELS[state.dayCount] || 'Actual/365–366')}</div>
      <div class="foot-contacts">
        <b>Экосистема AppLab:</b> Telegram: <a href="${escHtml(CONFIG.tgCommunityUrl)}">${tgClean}</a> ·
        ВКонтакте: <a href="${escHtml(CONFIG.vkLink)}">${vkClean}</a> ·
        Почта: <a href="mailto:${escHtml(CONFIG.email)}">${escHtml(CONFIG.email)}</a>
      </div>
    </div>`;
}

function toggleRealtorPanel() {
  ensureRealtorState();
  state.realtorOpen = !state.realtorOpen;
  syncRealtorPanelUI();
  saveState();
}

function openRealtorPanel() {
  ensureRealtorState();
  state.realtorOpen = true;
  syncRealtorPanelUI();
  saveState();
  document.getElementById('realtorSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function syncRealtorPanelUI() {
  const sec = document.getElementById('realtorSection');
  const btn = document.getElementById('realtorToggleBtn');
  if (sec) sec.classList.toggle('open', Boolean(state.realtorOpen));
  if (btn) btn.innerText = state.realtorOpen ? 'Свернуть ▴' : 'Открыть ▾';
  updateRealtorPdfBtnLabel();
}

function updateRealtorPdfBtnLabel() {
  const lbl = document.getElementById('realtorPdfBtnLabel');
  if (lbl) lbl.innerText = isPdfUnlocked() ? 'Сравнение в PDF (открыто)' : `Сравнение в PDF · ${MODULE_PRICES.pdf} ₽`;
}

function hydrateRealtorCardInputs() {
  ensureRealtorState();
  const r = state.realtor;
  const chk = document.getElementById('realtorEnabledChk');
  if (chk) chk.checked = Boolean(r.enabled);
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setVal('rNameIn', r.name);
  setVal('rRoleIn', r.role);
  setVal('rPhoneIn', r.phone);
  setVal('rMsgIn', r.messenger);
  setVal('rNoteIn', r.note);
}

function onRealtorCardInput() {
  ensureRealtorState();
  state.realtor = {
    enabled: Boolean(document.getElementById('realtorEnabledChk')?.checked),
    name: document.getElementById('rNameIn')?.value ?? '',
    role: document.getElementById('rRoleIn')?.value ?? '',
    phone: document.getElementById('rPhoneIn')?.value ?? '',
    messenger: document.getElementById('rMsgIn')?.value ?? '',
    note: document.getElementById('rNoteIn')?.value ?? ''
  };
  saveState();
}

function renderRealtorVariantInputs() {
  ensureRealtorState();
  const wrap = document.getElementById('realtorVarsInputs');
  const btn3 = document.getElementById('rToggle3Btn');
  if (!wrap) return;

  const count = state.realtorUse3 ? 3 : 2;
  wrap.className = 'realtor-vars-grid ' + (count === 3 ? 'cols-3' : 'cols-2');
  if (btn3) btn3.innerText = state.realtorUse3 ? '− Убрать вариант В' : '＋ Добавить вариант В';

  const letters = ['А', 'Б', 'В'];
  const badges = ['', 'b', 'c'];

  wrap.innerHTML = state.realtorVariants.slice(0, count).map((v, i) => `
    <div class="r-var-box" id="rVarCard_${i}">
      <div class="r-var-head">
        <span class="r-var-badge ${badges[i]}">Вариант ${letters[i]}</span>
        <span style="font-size:11px;color:var(--sub);font-weight:700;" id="rVarDownPct_${i}"></span>
      </div>
      <div class="mini-field" style="margin-bottom:6px;"><label>Название объекта / программы</label><input type="text" id="rvTitle_${i}" value="${escHtml(v.title)}" oninput="onRealtorVarInput(${i})"></div>
      <div class="row-2" style="margin-bottom:6px;">
        <div class="mini-field"><label>Цена (₽)</label><input type="number" id="rvPrice_${i}" value="${v.price}" step="100000" oninput="onRealtorVarInput(${i})"></div>
        <div class="mini-field"><label>ПВ (₽)</label><input type="number" id="rvDown_${i}" value="${v.down}" step="50000" oninput="onRealtorVarInput(${i})"></div>
      </div>
      <div class="row-2" style="margin-bottom:6px;">
        <div class="mini-field"><label>Ставка (%)</label><input type="number" id="rvRate_${i}" value="${v.rate}" step="0.1" oninput="onRealtorVarInput(${i})"></div>
        <div class="mini-field"><label>Срок (мес.)</label><input type="number" id="rvMonths_${i}" value="${v.months}" step="12" oninput="onRealtorVarInput(${i})"></div>
      </div>
      <div class="mini-field"><label>Ремонт / расходы до ключей (₽)</label><input type="number" id="rvRepair_${i}" value="${v.repair}" step="50000" oninput="onRealtorVarInput(${i})"></div>
    </div>`).join('');

  renderRealtorComparisonTable();
}

function toggleRealtorVar3() {
  ensureRealtorState();
  state.realtorUse3 = !state.realtorUse3;
  saveState();
  renderRealtorVariantInputs();
}

function fillVarFromCalc(idx) {
  ensureRealtorState();
  const downEst = Math.round(state.debt * 0.25);
  const priceEst = Math.round(state.debt + downEst);
  state.realtorVariants[idx] = {
    title: `${BANK_META[state.bank]?.shortName || 'Ипотека'} (${state.rate}%)`,
    price: priceEst,
    down: downEst,
    rate: state.rate,
    months: state.months,
    repair: state.realtorVariants[idx]?.repair || 0
  };
  saveState();
  renderRealtorVariantInputs();
  showToast('Параметры из калькулятора перенесены в Вариант А');
}

function onRealtorVarInput(idx) {
  ensureRealtorState();
  const v = state.realtorVariants[idx];
  if (!v) return;
  v.title = document.getElementById(`rvTitle_${idx}`)?.value ?? v.title;
  v.price = Math.max(0, numOr(document.getElementById(`rvPrice_${idx}`)?.value, 0));
  v.down = Math.max(0, numOr(document.getElementById(`rvDown_${idx}`)?.value, 0));
  v.rate = Math.max(0.1, Math.min(40, numOr(document.getElementById(`rvRate_${idx}`)?.value, 18)));
  v.months = Math.max(1, Math.min(480, Math.round(numOr(document.getElementById(`rvMonths_${idx}`)?.value, 240))));
  v.repair = Math.max(0, numOr(document.getElementById(`rvRepair_${idx}`)?.value, 0));
  saveState();
  renderRealtorComparisonTable();
}

function calcVariantMetrics(v) {
  const price = Math.max(0, numOr(v.price, 0));
  const down = Math.min(price, Math.max(0, numOr(v.down, 0)));
  const loan = Math.max(0, price - down);
  const loanKop = rubToKop(loan);
  const rate = Math.max(0.1, numOr(v.rate, 18));
  const months = Math.max(1, Math.min(480, Math.round(numOr(v.months, 240))));
  const repair = Math.max(0, numOr(v.repair, 0));
  const rnd = state.rounding || 'HALF_UP';

  const pmtKop = loanKop > 0n ? calcAnnuityKop(loanKop, rate, months, rnd) : 0n;
  let bal = loanKop, totalInt = 0n, int5y = 0n, paid5y = 0n, bal5y = loanKop;
  const rMicro = rateToMicro(rate);

  for (let m = 1; m <= months && bal > 0n; m++) {
    const mInt = divRoundBigInt(bal * rMicro, 1_000_000n * 12n, rnd);
    let mPrin = pmtKop > mInt ? (pmtKop - mInt) : 0n;
    if (mPrin > bal || m === months) mPrin = bal;
    bal -= mPrin;
    totalInt += mInt;
    if (m <= 60) {
      int5y += mInt;
      paid5y += (mInt + mPrin);
      bal5y = bal;
    }
  }
  if (months < 60) bal5y = 0n;

  const downPct = price > 0 ? Math.round((down / price) * 100) : 0;
  const pmtRub = kopToRub(pmtKop);
  const totalIntRub = kopToRub(totalInt);
  const int5yRub = kopToRub(int5y);
  const bal5yRub = kopToRub(bal5y);
  const startCash = down + repair;
  const fullCost = price + repair + totalIntRub;
  const cost5y = startCash + int5yRub;
  const recIncome = Math.round(pmtRub * 2);

  return {
    title: String(v.title || 'Вариант'),
    price, down, downPct, loan, rate, months, repair,
    pmtRub, totalIntRub, int5yRub, bal5yRub, startCash, fullCost, cost5y, recIncome
  };
}

function renderRealtorComparisonTable() {
  ensureRealtorState();
  const out = document.getElementById('realtorCompareOut');
  if (!out) return;

  const count = state.realtorUse3 ? 3 : 2;
  const items = state.realtorVariants.slice(0, count).map(calcVariantMetrics);

  items.forEach((m, i) => {
    const dp = document.getElementById(`rVarDownPct_${i}`);
    if (dp) dp.innerText = `ПВ ${m.downPct}% · Кредит ${fmt(m.loan)}`;
  });

  const minPmt = Math.min(...items.map(x => x.pmtRub));
  const minInt5 = Math.min(...items.map(x => x.int5yRub));
  const minFull = Math.min(...items.map(x => x.fullCost));
  const minStart = Math.min(...items.map(x => x.startCash));

  items.forEach((m, i) => {
    document.getElementById(`rVarCard_${i}`)?.classList.toggle('win-pay', m.pmtRub === minPmt && items.length > 1);
  });

  const bestPayIdx = items.findIndex(x => x.pmtRub === minPmt);
  const bestFullIdx = items.findIndex(x => x.fullCost === minFull);
  const letters = ['А', 'Б', 'В'];

  const cell = (val, isBest) => `<td class="${isBest ? 'best-cell' : ''}">${val}</td>`;
  const headers = items.map((m, i) => `<th>${letters[i]}: ${escHtml(m.title.slice(0, 22))}${m.title.length > 22 ? '…' : ''}</th>`).join('');

  out.innerHTML = `
    <div class="r-win-strip">
      <span class="r-win-pill">🏆 Минимальный платёж: Вариант ${letters[bestPayIdx]} (${fmt(minPmt)}/м)</span>
      <span class="r-win-pill">💎 Минимум переплаты + цена: Вариант ${letters[bestFullIdx]} (${fmt(minFull)})</span>
    </div>
    <div class="r-cmp-wrap">
      <table class="r-cmp-table">
        <thead><tr><th>Показатель</th>${headers}</tr></thead>
        <tbody>
          <tr><td>Цена / ставка / срок</td>${items.map(m => `<td>${fmt(m.price)} · ${m.rate}% · ${formatMonths(m.months)}</td>`).join('')}</tr>
          <tr><td>Сумма ипотеки</td>${items.map(m => `<td>${fmt(m.loan)}</td>`).join('')}</tr>
          <tr><td><b>Ежемесячный платёж</b></td>${items.map(m => cell(`<b>${fmt(m.pmtRub)}</b>`, m.pmtRub === minPmt)).join('')}</tr>
          <tr><td>Кэш на старте (ПВ + ремонт)</td>${items.map(m => cell(fmt(m.startCash), m.startCash === minStart)).join('')}</tr>
          <tr><td>Переплата % за первые 5 лет</td>${items.map(m => cell(fmt(m.int5yRub), m.int5yRub === minInt5)).join('')}</tr>
          <tr><td>Остаток долга через 5 лет</td>${items.map(m => `<td>${fmt(m.bal5yRub)}</td>`).join('')}</tr>
          <tr><td>Всего % за весь срок</td>${items.map(m => `<td>${fmt(m.totalIntRub)}</td>`).join('')}</tr>
          <tr><td><b>Полная стоимость (квартира + ремонт + %)</b></td>${items.map(m => cell(`<b>${fmt(m.fullCost)}</b>`, m.fullCost === minFull)).join('')}</tr>
          <tr><td>Комфортный доход (до 50% на платёж)</td>${items.map(m => `<td>от ${fmt(m.recIncome)}/м</td>`).join('')}</tr>
        </tbody>
      </table>
    </div>`;

  updateRealtorPdfBtnLabel();
}

function copyRealtorComparison() {
  ensureRealtorState();
  trackGoal('realtor_copy_compare');
  const count = state.realtorUse3 ? 3 : 2;
  const items = state.realtorVariants.slice(0, count).map(calcVariantMetrics);
  const letters = ['А', 'Б', 'В'];
  const lines = [`📊 Сравнение вариантов покупки в ипотеку (${new Date().toLocaleDateString('ru-RU')}):`, ''];

  items.forEach((m, i) => {
    lines.push(`🔹 Вариант ${letters[i]} — ${m.title}`);
    lines.push(`• Цена: ${fmt(m.price)} · ПВ: ${fmt(m.down)} (${m.downPct}%) · Ремонт: ${fmt(m.repair)}`);
    lines.push(`• Кредит: ${fmt(m.loan)} под ${m.rate}% на ${formatMonths(m.months)}`);
    lines.push(`• Платёж: ${fmt(m.pmtRub)}/мес. (доход от ${fmt(m.recIncome)}/мес.)`);
    lines.push(`• За 5 лет: проценты ${fmt(m.int5yRub)}, остаток долга ${fmt(m.bal5yRub)}`);
    lines.push(`• Итого с ремонтом и %: ${fmt(m.fullCost)}`);
    lines.push('');
  });

  const r = state.realtor;
  if (r.enabled && (r.name.trim() || r.phone.trim() || r.messenger.trim())) {
    lines.push(`👤 ${r.name.trim() || 'Ваш специалист'}${r.role.trim() ? ' · ' + r.role.trim() : ''}`);
    if (r.phone.trim()) lines.push(`📞 ${r.phone.trim()}`);
    if (r.messenger.trim()) lines.push(`💬 ${r.messenger.trim()}`);
    if (r.note.trim()) lines.push(r.note.trim());
  } else {
    lines.push('Расчёт: https://exkluzive88.github.io/ipoteka-strateg/');
  }
  copyText(lines.join('\n'), 'Сравнение вариантов для клиента');
}

function onRealtorPdfClick() {
  if (isPdfUnlocked()) {
    downloadRealtorComparisonPdf();
  } else {
    openPayModal('pdf', 'PDF-сравнение вариантов для клиента', MODULE_PRICES.pdf);
  }
}

function downloadRealtorComparisonPdf() {
  ensureRealtorState();
  trackGoal('realtor_download_pdf');
  const count = state.realtorUse3 ? 3 : 2;
  const items = state.realtorVariants.slice(0, count).map(calcVariantMetrics);
  const letters = ['А', 'Б', 'В'];
  const todayStr = escHtml(new Date().toLocaleDateString('ru-RU'));
  const minPmt = Math.min(...items.map(x => x.pmtRub));
  const minFull = Math.min(...items.map(x => x.fullCost));
  const minInt5 = Math.min(...items.map(x => x.int5yRub));
  const minStart = Math.min(...items.map(x => x.startCash));

  const ths = items.map((m, i) => `<th>Вариант ${letters[i]}<br><span style="font-weight:600;font-size:11px;color:#4B5B51;">${escHtml(m.title)}</span></th>`).join('');
  const td = (val, best) => `<td${best ? ' style="background:#F0FBF3;color:#197A32;font-weight:800;"' : ''}>${val}</td>`;

  const tgClean = escHtml(String(CONFIG.tgCommunityUrl || '').replace(/^https?:\/\//i, ''));
  const vkClean = escHtml(String(CONFIG.vkLink || '').replace(/^https?:\/\//i, ''));

  const html = `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>Сравнение вариантов ипотеки — ${todayStr}</title>
    <style>
      body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#18231C;margin:24px;line-height:1.45}
      .head{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #229A41;padding-bottom:10px;margin-bottom:16px}
      .brand{font-size:20px;font-weight:800;color:#197A32}
      table{width:100%;border-collapse:collapse;font-size:12px;margin-top:8px}
      th,td{padding:8px 10px;border:1px solid #DDE5DF;text-align:right;font-variant-numeric:tabular-nums}
      th:first-child,td:first-child{text-align:left;width:28%;background:#F8FAF8;font-weight:600;color:#4B5B51}
      th{background:#EEF4F0;color:#18231C;text-align:right;vertical-align:top}
      .foot{margin-top:16px;padding-top:10px;border-top:1px solid #DDE5DF;font-size:11px;color:#63756B;text-align:center}
      .foot-contacts{margin-top:8px;padding:9px 12px;background:#F3F7F4;border-radius:10px;color:#18231C;font-size:11.5px;line-height:1.5}
      .foot-contacts a{color:#197A32;font-weight:700;text-decoration:none}
      @media print{body{margin:12mm}}
    </style></head><body>
    <div class="head">
      <div><div class="brand">Сравнительный расчёт вариантов покупки</div><div style="font-size:12.5px;color:#63756B;">Платёж, переплата за 5 лет и полная стоимость с учётом ремонта</div></div>
      <div style="font-size:12px;color:#63756B;">Дата: ${todayStr}</div>
    </div>
    <table>
      <thead><tr><th>Параметр сравнения</th>${ths}</tr></thead>
      <tbody>
        <tr><td>Стоимость квартиры</td>${items.map(m => `<td>${fmt(m.price)}</td>`).join('')}</tr>
        <tr><td>Первоначальный взнос</td>${items.map(m => `<td>${fmt(m.down)} (${m.downPct}%)</td>`).join('')}</tr>
        <tr><td>Ремонт / расходы до ключей</td>${items.map(m => `<td>${fmt(m.repair)}</td>`).join('')}</tr>
        <tr><td><b>Кэш на старте (ПВ + ремонт)</b></td>${items.map(m => td(fmt(m.startCash), m.startCash === minStart)).join('')}</tr>
        <tr><td>Сумма ипотеки</td>${items.map(m => `<td>${fmt(m.loan)}</td>`).join('')}</tr>
        <tr><td>Ставка и срок</td>${items.map(m => `<td>${m.rate}% · ${formatMonths(m.months)}</td>`).join('')}</tr>
        <tr><td><b>Ежемесячный платёж</b></td>${items.map(m => td(`<b>${fmt(m.pmtRub)}</b>`, m.pmtRub === minPmt)).join('')}</tr>
        <tr><td>Комфортный доход (до 50% на платёж)</td>${items.map(m => `<td>от ${fmt(m.recIncome)}/мес.</td>`).join('')}</tr>
        <tr><td>Переплата % за первые 5 лет</td>${items.map(m => td(fmt(m.int5yRub), m.int5yRub === minInt5)).join('')}</tr>
        <tr><td>Остаток долга через 5 лет</td>${items.map(m => `<td>${fmt(m.bal5yRub)}</td>`).join('')}</tr>
        <tr><td>Всего процентов за весь срок</td>${items.map(m => `<td>${fmt(m.totalIntRub)}</td>`).join('')}</tr>
        <tr><td><b>Полная стоимость (жильё + ремонт + %)</b></td>${items.map(m => td(`<b>${fmt(m.fullCost)}</b>`, m.fullCost === minFull)).join('')}</tr>
      </tbody>
    </table>
    ${getRealtorPdfFooterHtml(tgClean, vkClean)}
    <script>window.onload=function(){window.print();};<\/script></body></html>`;

  const w = window.open('', '_blank');
  if (w) { try { w.opener = null; } catch (e) {} w.document.open(); w.document.write(html); w.document.close(); } else window.print();
}

function initRealtorModule() {
  ensureRealtorState();
  hydrateRealtorCardInputs();
  renderRealtorVariantInputs();
  syncRealtorPanelUI();
}
hydrateInputs();
renderCoopContacts();
updateDonateLabels();
onBankChange();
renderEarlyPayments();
recalc();
// === ИНИЦИАЛИЗАЦИЯ VK MINI APPS И TELEGRAM MINI APPS ===
function initMiniAppsBridge() {
  const qs = window.location.search || '';
  const hash = window.location.hash || '';
  const isVk = qs.includes('vk_app_id=') || qs.includes('vk_platform=');
  const isVkMobile = isVk && !qs.includes('vk_platform=desktop_web');

  if (isVk) {
    document.body.classList.add('is-vk-miniapp');
    if (isVkMobile) document.body.classList.add('is-vk-mobile');
    if (window.vkBridge && typeof window.vkBridge.send === 'function') {
      window.vkBridge.send('VKWebAppInit').catch(() => {});
      window.vkBridge.subscribe((e) => {
        if (e && e.detail && e.detail.type === 'VKWebAppViewRestore') {
          checkReturnedYooKassaOrder();
        }
      });
    }
  }

  const tg = window.Telegram && window.Telegram.WebApp;
  if (tg && (tg.initData || (tg.platform && tg.platform !== 'unknown') || qs.includes('tgWebAppPlatform=') || hash.includes('tgWebAppPlatform='))) {
    document.body.classList.add('is-tg-miniapp');
    try {
      tg.ready();
      tg.expand();
    } catch (e) {}
  }

  // Перехват внешних ссылок <a target="_blank"> внутри мини-приложений ВК и Telegram
  if (document.body.classList.contains('is-vk-miniapp') || document.body.classList.contains('is-tg-miniapp')) {
    document.addEventListener('click', (ev) => {
      const link = ev.target && ev.target.closest ? ev.target.closest('a[target="_blank"][href]') : null;
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && /^https?:\/\//i.test(href)) {
        ev.preventDefault();
        openInNewTab(href);
      }
    });
  }
}

initRealtorModule();
checkReturnedYooKassaOrder();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMiniAppsBridge);
} else {
  initMiniAppsBridge();
}
// === АВТО-ТРЕКИНГ ВОРОНКИ ДЛЯ ЯНДЕКС МЕТРИКИ (114958647) ===
(function initFunnelTracking() {
  let calcStarted = false;
  document.addEventListener('input', (e) => {
    if (!calcStarted && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) {
      calcStarted = true;
      trackGoal('calc_input');
    }
  });

  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('button, a') : null;
    if (!el) return;
    const txt = (el.innerText || el.textContent || '').toLowerCase();
    const href = (el.getAttribute('href') || '').toLowerCase();
    const oncl = (el.getAttribute('onclick') || '').toLowerCase();

    if (oncl.includes('downloadfullreport') || oncl.includes('downloadrealtorcomparisonpdf') || oncl.includes('downloadschedulecsv') || oncl.includes('downloaddoc')) {
      trackGoal('export_report');
    } else if (oncl.includes('sharecalculation') || oncl.includes('copyrealtorcomparison') || oncl.includes('copymagicaccesslink')) {
      trackGoal('share_calc');
    } else if (href.includes('t.me/') || oncl.includes('sendmagiclinktotelegram')) {
      trackGoal('go_telegram');
    } else if (href.includes('vk.ru/') || href.includes('vk.com/')) {
      trackGoal('go_vk');
    } else if (oncl.includes('openpaymodal') || oncl.includes('startyookassapayment')) {
      trackGoal('click_pay');
    }
  });
})();
