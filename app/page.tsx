import {
  Phone,
  MessageCircle,
  Sparkles,
  ChevronRight,
  Star,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

export default function AstanaRestaurantTextileLanding() {
  const whatsappNumber = "77765005330";
  const whatsappText = encodeURIComponent(
    "Здравствуйте! Хочу узнать стоимость пошива текстиля для ресторана или кафе в Астане."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

  const services = [
    {
      title: "Пошив штор",
      text: "Шторы, тюль и текстильные решения для основного зала, VIP-комнат, террас и банкетных пространств.",
    },
    {
      title: "Скатерти и салфетки",
      text: "Износостойкий текстиль с аккуратной посадкой, красивой фактурой и удобством в ежедневной эксплуатации.",
    },
    {
      title: "Текстиль для банкетов",
      text: "Оформление банкетных залов, ресторанов при отелях, конференц-пространств и событийных площадок.",
    },
    {
      title: "Подбор ткани и замеры",
      text: "Подбираем материалы под концепцию заведения, бюджет, частоту стирок и желаемый визуальный уровень интерьера.",
    },
  ];

  const benefits = [
    "Индивидуальный пошив под ваш интерьер",
    "Ткани для коммерческой нагрузки",
    "Аккуратная подача и точная посадка",
    "Выезд на замер по Астане",
    "Согласование деталей до пошива",
    "Подходит для ресторанов, кафе и отелей",
  ];

  const portfolio = [
    {
      title: "Скатерти и сервировка для ресторана",
      image: "/mnt/data/IMG_1648.jpg",
    },
    {
      title: "Чехлы на стулья и праздничное оформление",
      image: "/mnt/data/IMG_20181215_123911.jpg",
    },
    {
      title: "Шторы и дорожка для торжественного зала",
      image: "/mnt/data/IMG_20191025_175121.jpg",
    },
    {
      title: "Банкетное оформление столов и стульев",
      image: "/mnt/data/IMG-20171106-WA0033.jpg",
    },
    {
      title: "Скатерти и салфетки для камерного зала",
      image: "/mnt/data/T1666.ithmb.jpg",
    },
    {
      title: "Шторы для летней террасы и кафе",
      image: "/mnt/data/T9295.ithmb.jpg",
    },
  ];

  

  const clients = [
    { name: "Ritz‑Carlton", logo: "https://logo.clearbit.com/ritzcarlton.com" },
    { name: "Hilton Astana", logo: "https://logo.clearbit.com/hilton.com" },
    { name: "Rixos President Astana", logo: "https://logo.clearbit.com/rixos.com" },
    { name: "Wyndham Garden", logo: "https://logo.clearbit.com/wyndhamhotels.com" },
    { name: "Ramada by Wyndham", logo: "https://logo.clearbit.com/ramada.com" },
    { name: "Hilton Garden", logo: "https://logo.clearbit.com/hiltongardeninn.com" },
    { name: "KazMunayGas", logo: "https://logo.clearbit.com/kmg.kz" },
    { name: "BI Group", logo: "https://logo.clearbit.com/bi.group" },
    { name: "Ailand", logo: "https://logo.clearbit.com/ailand.kz" },
    { name: "Baiterek Holding", logo: "https://logo.clearbit.com/baiterek.gov.kz" },
    { name: "Congress Center", logo: "https://logo.clearbit.com/astanacongress.kz" },
    { name: "Embassy of Canada", logo: "https://logo.clearbit.com/international.gc.ca" },
    { name: "Embassy of Belgium", logo: "https://logo.clearbit.com/diplomatie.belgium.be" },
  ];

  const clientRows = [
    clients.slice(0, 7),
    clients.slice(7),
  ];

  const faq = [
    {
      q: "Вы работаете только с ресторанами?",
      a: "Нет, также берём заказы для кафе, банкетных залов, гостиниц, террас, lounge-пространств и других коммерческих объектов.",
    },
    {
      q: "Можно ли заказать выезд на замер в Астане?",
      a: "Да, выезжаем на объект, снимаем размеры, обсуждаем стиль, ткани и даём рекомендации под формат заведения.",
    },
    {
      q: "Помогаете ли вы подобрать ткань под интерьер?",
      a: "Да, подбираем ткани под концепцию ресторана или кафе, уровень заведения, частоту эксплуатации и желаемый бюджет.",
    },
    {
      q: "Сколько времени занимает пошив?",
      a: "Срок зависит от объёма заказа, сложности и наличия выбранной ткани. Точные сроки сообщаем после обсуждения задачи и замеров.",
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-amber-200 selection:text-black">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full border border-white/10 bg-emerald-500 px-5 py-4 text-sm font-semibold text-white shadow-2xl shadow-emerald-500/30 transition hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp
      </a>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center">
              <svg width="46" height="46" viewBox="0 0 120 120" className="drop-shadow-lg" aria-label="Textilia logo">
                <rect x="6" y="6" width="108" height="108" rx="26" fill="#ffffff" />
                <rect x="6" y="6" width="36" height="108" rx="26" fill="#009246" />
                <rect x="78" y="6" width="36" height="108" rx="26" fill="#CE2B37" />
                <text
                  x="60"
                  y="76"
                  textAnchor="middle"
                  fontSize="56"
                  fontWeight="700"
                  fill="#111111"
                  fontFamily="Georgia, serif"
                >
                  T
                </text>
              </svg>
            </div>
            <div>
              <div className="text-base font-semibold tracking-[0.08em] text-white">Textilia</div>
              <div className="text-xs uppercase tracking-[0.22em] text-white/45">
                textilia.kz • Текстиль для ресторанов, кафе и баров
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 lg:flex">
            <a href="#services" className="transition hover:text-white">
              Услуги
            </a>
            <a href="#portfolio" className="transition hover:text-white">
              Портфолио
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
            <a href="#contact" className="transition hover:text-white">
              Контакты
            </a>
          </nav>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-emerald-500/20 transition hover:scale-105"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(135deg,#09090b_0%,#111827_45%,#1f2937_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,146,70,0.18)_0%,rgba(255,255,255,0.10)_50%,rgba(206,43,55,0.18)_100%)]" />
        <div className="absolute inset-0">
          <div className="absolute left-[-80px] top-16 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute right-[-60px] top-24 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-xl">
                <Sparkles className="h-4 w-4 text-amber-300" />
                Астана • Текстиль для ресторанов, кафе и баров
              </div>

              <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl md:leading-[1.05]">
                Пошив штор, скатертей и салфеток
                <span className="block bg-[linear-gradient(90deg,#fff,#f5d28b,#ffffff)] bg-clip-text text-transparent">
                  для ресторанов и кафе в Астане
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 md:text-xl">
                Создаём шторы, тюль, скатерти, салфетки и текстильное оформление, которое усиливает атмосферу заведения,
                подчёркивает уровень сервиса и делает интерьер визуально выразительным и завершённым.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#f6e0a4,#c89b3c)] px-6 py-4 text-base font-semibold text-black shadow-2xl shadow-amber-500/20 transition hover:-translate-y-0.5"
                >
                  Написать в WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur-xl transition hover:bg-white/10"
                >
                  Посмотреть услуги
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 text-sm text-white/70">
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  Пошив под размеры объекта
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  Выезд на замер
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  Работаем с HoReCa
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm">
                {[
                  "Шторы для ресторанов и кафе",
                  "Скатерти для кафе",
                  "Пошив штор Астана",
                  "Банкетный текстиль",
                  "Оформление для HoReCa",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-amber-100"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  ["10+", "лет опыта в пошиве текстиля"],
                  ["Текстиль", "акцент на красивую подачу"],
                  ["B2B", "решения для бизнеса и HoReCa"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl"
                  >
                    <div className="text-2xl font-semibold text-white">{value}</div>
                    <div className="mt-1 text-sm leading-6 text-white/60">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-[32px] bg-[linear-gradient(135deg,rgba(245,158,11,0.3),rgba(99,102,241,0.15),rgba(255,255,255,0.03))] blur-2xl" />
              <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="relative min-h-[460px] overflow-hidden rounded-[28px]">
                    <img
                      src="/mnt/data/IMG_1648.jpg"
                      alt="Интерьер ресторана с текстилем"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.15),rgba(0,0,0,0.6))]" />
                    <div className="absolute left-6 top-6 inline-flex rounded-full border border-white/15 bg-black/25 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white/85 backdrop-blur-md">
                      Наши работы • Рестораны • Кафе
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="max-w-md rounded-[24px] border border-white/10 bg-black/25 p-5 backdrop-blur-xl">
                        <div className="text-sm uppercase tracking-[0.22em] text-amber-200/80">
                          Пошив на заказ
                        </div>
                        <div className="mt-2 text-2xl font-semibold text-white">
                          Шторы и скатерти, которые делают интерьер завершённым
                        </div>
                        <p className="mt-3 text-sm leading-6 text-white/75">
                          Шторы, скатерти, салфетки, чехлы на стулья и оформление залов для ресторанов, кафе, банкетных пространств и отелей.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-black/5 bg-[linear-gradient(180deg,#fff_0%,#f8f5ef_100%)] p-7 text-neutral-900">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
                          Textile collection
                        </div>
                        <div className="mt-2 text-2xl font-semibold">Какие изделия мы изготавливаем</div>
                      </div>
                      <div className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                        Под заказ
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      {[
                        "Шторы и тюль",
                        "Скатерти и салфетки",
                        "Банкетный текстиль",
                        "Оформление VIP-зон",
                      ].map((item) => (
                        <div
                          key={item}
                          className="group flex items-center justify-between rounded-2xl border border-neutral-200 bg-white/80 px-4 py-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                        >
                          <span className="font-medium text-neutral-800">{item}</span>
                          <ChevronRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-1" />
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 rounded-2xl bg-neutral-950 p-5 text-white">
                      <div className="flex items-center gap-2 text-sm text-amber-300">
                        <Star className="h-4 w-4 fill-current" />
                        Подходит для рекламы в Google
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/70">
                        Красивый первый экран, живая фотография и быстрый переход в WhatsApp помогают удержать внимание и увеличить заявки.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <div className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-200/80">
            Услуги
          </div>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
            Оформление тканями, которое улучшает интерьер заведения
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/60">
            Шьём не просто красиво, а под реальные задачи ресторана или кафе: ежедневная эксплуатация, стабильный внешний вид,
            аккуратная подача и соответствие концепции интерьера.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl transition hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex items-center gap-1 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                <Star className="h-3 w-3" />
              </div>
              <div className="text-xl font-semibold">{service.title}</div>
              <p className="mt-3 leading-7 text-white/65">{service.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.25)] backdrop-blur-xl md:p-10"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              Преимущества
            </div>
            <h3 className="mt-3 text-3xl font-semibold">Почему выбирают индивидуальный пошив</h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/10 p-4 text-white/85"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#171717,#101114)] p-8 md:p-10"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/50">
              Как мы работаем
            </div>
            <div className="mt-6 space-y-5">
              {[
                "Вы отправляете запрос в WhatsApp или оставляете заявку",
                "Мы уточняем стиль, размеры, сроки и бюджет",
                "Выезжаем на замер по Астане",
                "Согласовываем ткани, оттенки и детали",
                "Запускаем пошив и передаём готовый заказ",
              ].map((step, index) => (
                <div key={step} className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f6e0a4,#c89b3c)] text-sm font-bold text-black shadow-lg shadow-amber-500/10">
                    {index + 1}
                  </div>
                  <div className="pt-2 text-white/75">{step}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              Наши клиенты
            </div>
            <h3 className="mt-3 text-2xl font-semibold md:text-4xl">
              Нам доверяют известные компании и отели
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-white/55 md:text-lg">
              Нам доверяют более 30 ресторанов, отелей и компаний Астаны. Среди них — международные гостиничные бренды,
              крупные корпоративные клиенты и государственные организации.
            </p>
          </motion.div>

          <div className="relative mt-12 space-y-6 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0d0f14] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0d0f14] to-transparent" />

            {clientRows.map((row, rowIndex) => (
              <div key={rowIndex} className="overflow-hidden">
                <div
                  className={rowIndex === 0
                    ? "flex w-max animate-[scroll_32s_linear_infinite] gap-6"
                    : "flex w-max animate-[scrollReverse_36s_linear_infinite] gap-6"
                  }
                >
                  {[...row, ...row].map((client, i) => (
                    <div
                      key={`${client.name}-${i}`}
                      className="flex h-24 min-w-[220px] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-8 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/[0.07]"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        className="max-h-10 w-auto max-w-[150px] object-contain opacity-75 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              Портфолио
            </div>
            <h3 className="mt-3 text-3xl font-semibold md:text-4xl">
              Работы, которые усиливают доверие в рекламе
            </h3>
          </div>
          <p className="max-w-2xl text-white/55">
            В этом блоке уже добавлены ваши реальные работы: скатерти, салфетки, шторы, чехлы на стулья и банкетное оформление для ресторанов и кафе.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                    Проект {index + 1}
                  </div>
                  <div className="mt-3 text-lg font-semibold text-white">{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <div className="grid gap-6">

          <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#151515,#0f1013)] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.25)] md:p-10">
            <div className="flex items-center gap-3 text-amber-200/80">
              <ShieldCheck className="h-5 w-5" />
              <div className="text-sm font-semibold uppercase tracking-[0.25em]">Почему выбирают нас</div>
            </div>
            <div className="mt-8 grid gap-4">
              {[
                [
                  "Дизайн под концепцию",
                  "Подбираем текстиль так, чтобы он поддерживал уровень заведения и усиливал интерьер.",
                ],
                [
                  "Понятная коммуникация",
                  "Обсуждаем детали заранее: от ткани и оттенка до сроков и объёма заказа.",
                ],
                [
                  "Коммерческий подход",
                  "Учитываем, что текстиль должен быть не только красивым, но и практичным в эксплуатации.",
                ],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex items-center gap-3 text-white">
                    <Building2 className="h-5 w-5 text-amber-300" />
                    <div className="font-semibold">{title}</div>
                  </div>
                  <p className="mt-3 leading-7 text-white/65">{text}</p>
                </div>
              ))}
                          <a
                href="https://www.instagram.com/shtory_astana/"
                target="_blank"
                rel="noreferrer"
                className="mt-4 flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-pink-100 p-3 text-pink-600">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10zm-5 3.8A5.2 5.2 0 106.8 13 5.2 5.2 0 0012 7.8zm0 2A3.2 3.2 0 118.8 13 3.2 3.2 0 0112 9.8zm4.8-.9a1.2 1.2 0 101.2-1.2 1.2 1.2 0 00-1.2 1.2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-semibold">Instagram</div>
                    <div className="text-sm text-neutral-500">@shtory_astana</div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-neutral-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[linear-gradient(180deg,#0e1017_0%,#09090b_100%)] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:px-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-200/80">
              Для Google Ads
            </div>
            <h3 className="mt-3 text-3xl font-semibold md:text-4xl">
              Ключевые фразы под рекламную кампанию
            </h3>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "пошив штор для ресторана Астана",
                "ресторанный текстиль Астана",
                "скатерти для кафе на заказ",
                "пошив текстиля для отелей Астана",
                "салфетки и скатерти для ресторанов",
                "шторы для банкетного зала Астана",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur-xl"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div id="faq" className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
              <div className="text-sm font-semibold uppercase tracking-[0.25em] text-white/50">FAQ</div>
              <div className="mt-5 space-y-4">
                {faq.map((item) => (
                  <div key={item.q} className="rounded-2xl border border-white/10 bg-black/10 p-4">
                    <div className="font-semibold text-white">{item.q}</div>
                    <p className="mt-2 leading-7 text-white/65">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            id="contact"
            className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#fff,#f6f2e8)] p-8 text-neutral-900 shadow-[0_30px_120px_rgba(0,0,0,0.25)] md:p-10"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
              Контакты
            </div>
            <h3 className="mt-3 text-3xl font-semibold">Свяжитесь с нами в WhatsApp</h3>
            <p className="mt-3 leading-7 text-neutral-600">
              Самый быстрый способ получить расчёт — отправить сообщение в WhatsApp. Напишите, что именно нужно пошить, и мы ответим по стоимости и срокам.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-emerald-100 p-3 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-sm text-neutral-500">+7 776 500 53 30</div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-neutral-400" />
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4">
                <div className="rounded-full bg-amber-100 p-3 text-amber-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Телефон для связи</div>
                  <div className="text-sm text-neutral-500">+7 776 500 53 30</div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-neutral-950 p-4 text-sm leading-6 text-white/70">
              WhatsApp, телефон и Instagram подключены. Клиенты могут написать вам в чат или перейти в профиль Instagram и посмотреть ваши работы.
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between md:px-10">
          <div>© 2026 Textilia — пошив текстиля для ресторанов и кафе в Астане</div>
          <div>Шторы • Тюль • Скатерти • Салфетки • Банкетный текстиль</div>
        </div>
      </footer>
    </div>
  );
}
