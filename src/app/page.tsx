import Image from "next/image";
import Link from "next/link";
import blueprintImage from "../../public/architectural-blueprint.png";

const navItems = [
  { href: "#features", label: "Возможности" },
  { href: "#scenarios", label: "Сценарии" },
  { href: "#workflow", label: "Как работает" },
];

const features = [
  {
    title: "Точные источники",
    text: "Ответы идут с документом, пунктом и фрагментом нормы, чтобы решение можно было проверить.",
    icon: TargetIcon,
  },
  {
    title: "Поиск по документам",
    text: "СП, ГОСТ, СанПиН и внутренние регламенты находятся по смыслу, а не только по словам.",
    icon: SearchDocIcon,
  },
  {
    title: "Админ-база знаний",
    text: "Команда загружает свои PDF и поддерживает базу норм без участия разработчиков.",
    icon: DatabaseIcon,
  },
];

const scenarios = [
  "Проверить спорный пункт перед отправкой проекта на экспертизу.",
  "Найти норму для пояснительной записки или технического задания.",
  "Сравнить требования по нескольким документам без ручного поиска.",
  "Поднять внутренний регламент компании в общий контекст ответа.",
];

const steps = [
  {
    number: "01",
    title: "Задайте вопрос",
    text: "Опишите задачу обычным языком или вставьте фрагмент проектного решения.",
    icon: MessageIcon,
  },
  {
    number: "02",
    title: "Получите ответ",
    text: "Сервис подбирает релевантные нормы и показывает ссылки на конкретные источники.",
    icon: DocumentCheckIcon,
  },
  {
    number: "03",
    title: "Применяйте в работе",
    text: "Используйте ответ в переписке, обосновании, проверке документации или подготовке замечаний.",
    icon: CheckIcon,
  },
];

const serviceUrl = process.env.NEXT_PUBLIC_SERVICE_URL ?? "/service";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="НормативПро">
            <LogoIcon className="h-9 w-9 text-blue-700" />
            <span className="text-xl font-semibold tracking-normal text-slate-950">
              НормативПро
            </span>
          </Link>

          <nav className="hidden items-center gap-9 text-sm font-medium text-slate-600 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-blue-700">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={serviceUrl}
            aria-label="Открыть сервис"
            className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-md bg-blue-700 px-0 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2 sm:w-auto sm:px-4"
          >
            <span className="hidden sm:inline">Открыть сервис</span>
            <ExternalIcon className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-slate-50 to-transparent" aria-hidden />
        <Image
          src={blueprintImage}
          alt=""
          priority
          className="absolute bottom-0 left-0 h-[48%] w-[58%] object-cover object-left-bottom opacity-50"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 lg:min-h-[calc(100vh-240px)] lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:py-16">
          <div className="max-w-2xl">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
              Ответы по строительным нормам за секунды
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              ИИ-поиск по СП, ГОСТ, СанПиН и внутренним документам. НормативПро
              находит релевантные пункты и показывает источники для проверки.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={serviceUrl}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md bg-blue-700 px-6 text-base font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:ring-offset-2"
              >
                Открыть сервис
                <ExternalIcon className="h-5 w-5" />
              </a>
              <a
                href="#scenarios"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-md px-2 text-base font-semibold text-blue-700 transition hover:text-blue-900"
              >
                Посмотреть сценарии
                <ArrowRightIcon className="h-5 w-5" />
              </a>
            </div>
            <MobileProductPreview />
          </div>

          <div className="hidden min-w-0 sm:block">
            <ProductPreview />
          </div>
        </div>
      </section>

      <section id="features" className="bg-slate-50 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden border-y border-slate-200 bg-slate-200 px-5 sm:px-8 lg:grid-cols-3 lg:px-0">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="bg-slate-50 px-0 py-8 sm:px-8 lg:px-10">
                <Icon className="h-11 w-11 text-blue-700" />
                <h2 className="mt-5 text-xl font-semibold tracking-normal text-slate-950">
                  {feature.title}
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="scenarios" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl">
              Где сервис экономит время команды
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              НормативПро помогает на этапах проектирования, проверки, подготовки
              обоснований и работы с замечаниями экспертизы.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {scenarios.map((scenario) => (
              <div key={scenario} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <CheckIcon className="h-5 w-5 text-amber-600" />
                <p className="mt-4 text-sm leading-6 text-slate-700">{scenario}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="border-y border-slate-200 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-center text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            Как это работает
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.number} className="relative rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
                  <div className="flex items-start justify-between gap-6">
                    <span className="text-4xl font-semibold text-blue-700">{step.number}</span>
                    <div className="flex h-14 w-14 items-center justify-center rounded-md bg-slate-100 text-blue-700">
                      <Icon className="h-7 w-7" />
                    </div>
                  </div>
                  <h3 className="mt-10 text-xl font-semibold text-slate-950">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-950 p-8 text-white shadow-lg sm:p-12">
            <Image
              src={blueprintImage}
              alt=""
              className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-[0.18] lg:block"
            />
            <div className="relative max-w-xl">
              <h2 className="text-3xl font-semibold leading-tight tracking-normal sm:text-4xl">
                Сэкономьте время. Работайте с нормами уверенно.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Откройте сервис и проверьте вопрос по строительным нормам на
                реальной базе документов.
              </p>
              <a
                href={serviceUrl}
                className="mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Открыть сервис
                <ExternalIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductPreview() {
  return (
    <div className="relative min-w-0">
      <div className="absolute -inset-4 rounded-lg bg-blue-100/50 blur-2xl" aria-hidden />
      <div className="relative min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl shadow-slate-200">
        <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-7 w-7 text-blue-700" />
            <span className="text-sm font-semibold text-slate-950">Новый чат</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 max-[480px]:gap-2">
            <span>История</span>
            <span className="max-[480px]:hidden">Документы</span>
          </div>
        </div>

        <div className="grid min-h-[440px] grid-cols-[68px_minmax(0,1fr)] sm:min-h-[560px] sm:grid-cols-[88px_minmax(0,1fr)]">
          <aside className="border-r border-slate-200 bg-slate-50 px-3 py-5">
            {["Чат", "Док.", "База"].map((item, index) => (
              <div
                key={item}
                className={`mb-3 rounded-md px-2 py-2 text-xs font-semibold sm:px-3 ${
                  index === 0 ? "bg-blue-50 text-blue-700" : "text-slate-500"
                }`}
              >
                {item}
              </div>
            ))}
          </aside>

          <div className="min-w-0 bg-white p-4 sm:p-5">
            <div className="ml-auto max-w-md rounded-lg bg-blue-50 px-4 py-4 text-sm font-medium leading-6 text-blue-900 sm:px-5">
              Какая минимальная ширина лестничного марша в жилых зданиях?
            </div>

            <div className="mt-6 max-w-xl rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <p className="text-sm leading-6 text-slate-700">
                Минимальная ширина лестничного марша зависит от класса здания и
                эвакуационных требований. Для проверки применяются актуальные СП
                и связанные пожарные нормы.
              </p>
              <div className="mt-5 space-y-3">
                {[
                  ["СП 54.13330.2022", "п. 6.2.8"],
                  ["СП 1.13130.2020", "п. 7.2.1"],
                  ["ГОСТ Р 12.1.004-2019", "п. 4.3"],
                ].map(([doc, point]) => (
                  <div key={doc} className="flex min-w-0 items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-3 py-3 sm:px-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <DocumentIcon className="h-5 w-5 text-blue-700" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-950">{doc}</p>
                        <p className="text-xs text-slate-500">релевантный источник</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-blue-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-400">
              <SearchIcon className="h-5 w-5" />
              <span>Задайте вопрос по нормам и правилам...</span>
              <button className="ml-auto flex h-9 w-9 items-center justify-center rounded-md bg-blue-700 text-white" aria-label="Отправить">
                <ArrowUpIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileProductPreview() {
  return (
    <div className="mt-10 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg shadow-slate-200 sm:hidden">
      <div className="flex h-14 items-center justify-between border-b border-slate-200 px-4">
        <div className="flex min-w-0 items-center gap-3">
          <LogoIcon className="h-6 w-6 shrink-0 text-blue-700" />
          <span className="truncate text-sm font-semibold text-slate-950">Новый чат</span>
        </div>
        <span className="text-xs font-medium text-slate-500">История</span>
      </div>
      <div className="space-y-4 p-4">
        <div className="rounded-md bg-blue-50 px-4 py-3 text-sm font-medium leading-6 text-blue-900">
          Минимальная ширина лестничного марша?
        </div>
        <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm leading-6 text-slate-700">
            Ответ формируется с указанием документа, пункта и фрагмента нормы.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-md border border-slate-200 bg-white px-3 py-3">
            <span className="text-xs font-semibold text-slate-950">СП 54.13330.2022</span>
            <span className="text-xs font-semibold text-blue-700">п. 6.2.8</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M8 31V16.5L20 8l12 8.5V31" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M14 31V20h5v11M23 31V17h5v14" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

function ExternalIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M14 4h6v6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 14 20 4" strokeLinecap="round" />
      <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m12 19 0-14M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TargetIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="24" cy="24" r="9" />
      <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
      <path d="M24 3v9M24 36v9M3 24h9M36 24h9" strokeLinecap="round" />
    </svg>
  );
}

function SearchDocIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M13 5h16l7 7v13" strokeLinejoin="round" />
      <path d="M13 5v38h18" strokeLinejoin="round" />
      <path d="M29 5v8h8" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="6" />
      <path d="m37 37 5 5" strokeLinecap="round" />
    </svg>
  );
}

function DatabaseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <ellipse cx="24" cy="10" rx="14" ry="6" />
      <path d="M10 10v19c0 3.3 6.3 6 14 6s14-2.7 14-6V10" />
      <path d="M10 20c0 3.3 6.3 6 14 6s14-2.7 14-6" />
      <rect x="28" y="30" width="12" height="12" rx="2" fill="white" />
      <path d="M31 30v-2a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M10 13h28v19H20l-8 6v-6h-2z" strokeLinejoin="round" />
      <path d="M17 20h14M17 26h9" strokeLinecap="round" />
    </svg>
  );
}

function DocumentCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M14 5h15l7 7v31H14z" strokeLinejoin="round" />
      <path d="M29 5v8h7" strokeLinejoin="round" />
      <path d="M20 28l4 4 8-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 3h8l4 4v14H6z" strokeLinejoin="round" />
      <path d="M14 3v5h5M9 13h6M9 17h4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4 4" strokeLinecap="round" />
    </svg>
  );
}
