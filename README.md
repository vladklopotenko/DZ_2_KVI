# Cinema API — ДЗ №2 (PostgreSQL + TypeORM)

Продовження ДЗ №1: 17 маршрутів, NestJS, PostgreSQL, TypeORM, Swagger. Дані зберігаються між перезапусками. Бронювання та його місця створюються транзакційно; унікальний індекс захищає від подвійного бронювання навіть при паралельних запитах.

## Вимоги
Node.js 20+ (рекомендовано 22), npm, Docker Desktop / Docker Compose v2.

## Запуск
```bash
npm install
cp .env.example .env
docker compose up -d --wait
npm run migration:run
npm run seed
npm run start:dev
```

Swagger: http://localhost:3000/docs. API: http://localhost:3000.

## Конфігурація
Приклад `.env` є у `.env.example`:
```dotenv
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=cinema
DB_PASSWORD=cinema_dev_password
DB_NAME=cinema
```
Значення призначені для локальної розробки. Якщо порт 5432 зайнятий, зміни DB_PORT, наприклад на 5433. ConfigModule перевіряє обов’язкові параметри перед запуском.

## Міграції та seed
`npm run migration:show` — статус; `npm run migration:run` — застосувати; `npm run migration:revert` — відкотити останню міграцію (видаляє таблиці та дані). `synchronize` вимкнено. Розширення pgcrypto залишається після відкоту, бо може використовуватися іншими об’єктами БД. `npm run seed` створює 2 фільми, 2 зали, 4 майбутні сеанси та 1 бронювання з 2 місцями; повторний запуск не дублює набір.

## API
| Метод | Маршрут |
|---|---|
| POST / GET | /films |
| GET / PATCH / DELETE | /films/:id |
| POST / GET | /halls |
| GET / DELETE | /halls/:id |
| POST / GET | /showings |
| GET | /showings/:id |
| GET | /showings/:id/seats |
| POST / GET | /showings/:id/bookings |
| GET | /bookings |
| DELETE | /bookings/:id |

GET /showings приймає необов’язкові filmId, date (YYYY-MM-DD, UTC), page (за замовчуванням 1), limit (за замовчуванням 10, максимум 100). Повертає `{ "items": [], "total": 0, "page": 1, "limit": 10 }`. total — кількість усіх записів після фільтрації до пагінації. Сортування за startsAt, потім id. Значення параметрів пагінації обрані через відсутність конкретних меж у наданих скриншотах.

HTTP-помилки мають структуру `{ "statusCode": 409, "message": "At least one seat is already booked", "path": "/showings/.../bookings" }`. Валідація може повертати масив повідомлень. Ціни в копійках.

## Перевірка
Встанови VS Code REST Client, відкрий `requests.http` та виконуй запити зверху вниз. Ідентифікатори підставляються з відповідей. Для повторного повного прогону потрібна чиста база або нові назви тестових залів. Seed необов'язковий для requests.http. `npm run build` перевіряє компіляцію. На запущеному сервері `npm run test:smoke` перевіряє пагінацію, конфлікти, два одночасні бронювання, відсутність часткового запису та каскадне звільнення місць. Тест створює окремі фільм, зал і сеанс, які залишаються в базі.

Зупинити сервер Ctrl+C, базу — `docker compose down`. Для повного скидання локальної БД (видалить усі дані): `docker compose down -v`, потім підняти базу та застосувати міграції повторно.

## Здача
Створи окремий публічний репозиторій, гілка main. Не коміть `.env`, `node_modules`, `dist`. Архів назви ДЗ_2_ПІБ.zip.
