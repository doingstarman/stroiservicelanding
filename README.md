# НормативПро Landing

Отдельный Next.js-проект для деплоя лендинга на Vercel без API, базы, админки и чата.

## Локальный запуск

```bash
npm install
npm run dev
```

## Ссылка на сервис

CTA-кнопки берут URL из переменной окружения:

```bash
NEXT_PUBLIC_SERVICE_URL=https://your-service-domain.example.com/service
```

Если переменная не задана, локально используется `/service`.

## Vercel

В Vercel для этого репозитория выберите Root Directory:

```text
landing
```

Затем добавьте `NEXT_PUBLIC_SERVICE_URL` в Environment Variables.
