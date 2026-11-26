# Study Planner

Планувальник навчальних завдань на React 19 + TypeScript + Vite.
Лабораторна робота №11: React Router 8 (Declarative Mode), форми на React Hook Form + Zod,
автентифікація та авторизація. Продовжує лабораторну №10 (REST API, Repository Pattern).

## Запуск

Потрібен Node.js 22.22 або новіший.

```bash
npm install
cp .env.example .env   # у PowerShell: Copy-Item .env.example .env
npm run dev
```

Скрипти: `npm run dev`, `npm run build`, `npm run lint`.

## Конфігурація

URL API береться зі змінної середовища (файл `.env` не додається до Git):

```
VITE_API_URL=https://dummyjson.com
```

Тестовий обліковий запис DummyJSON: `emilys` / `emilyspass`.

## Маршрути (Declarative Mode)

`BrowserRouter` у `main.tsx`, `Routes` і `Route` у `App.tsx`.

| Шлях | Сторінка | Доступ |
|---|---|---|
| `/` | редірект на `/tasks` | усі |
| `/tasks` | список, фільтри в query params (`?status=completed&priority=high`) | усі |
| `/tasks/:taskId` | деталі завдання (`useParams`) | усі |
| `/login` | форма входу (React Hook Form + Zod) | усі |
| `/profile` | профіль і Logout | лише авторизовані |
| `*` | NotFound | усі |

Спільний layout `AppLayout` (Header, навігація, `<Outlet />`). `/profile` захищено
компонентом `ProtectedRoute` (`src/routes/ProtectedRoute.tsx`): гостя перенаправляє на
`/login`, після входу він повертається на запитану сторінку.

Фільтри живуть лише в URL (`useTaskFilters`), без дубля в окремому state.

## Автентифікація та авторизація

- `AuthProvider` / `useAuth`: користувач, `accessToken`, `isAuthenticated`, `login`, `logout`.
- Login: `POST /auth/login`, потім `GET /auth/me` з `Authorization: Bearer <token>`.
- Токен зберігається лише в пам'яті (`src/api/tokenStore.ts`), не в `localStorage`:
  після перезавантаження сторінки потрібно увійти знову.
- Заголовок `Authorization` формується в одному місці: `request(..., { auth: true })`
  в `src/api/httpClient.ts`.
- Створення, редагування, зміна статусу та видалення завдань доступні лише авторизованим:
  - UI: хук `useRequireAuth` перекидає гостя на `/login`;
  - repository: `assertAuthenticated()` і Bearer у `create`, `update`, `delete`.
- Перегляд списку й деталей відкритий для всіх.

## TaskFormDialog

Один компонент для створення (кнопка «+» на `/tasks`) і редагування (кнопка «Редагувати»
на `/tasks/:taskId` та в картці списку). Режим і початкові дані передаються через props.
Нативний `<dialog>` + `showModal()`: фокус усередині вікна, закриття через Escape, кнопку
«Скасувати» та клік по затемненню. Валідація: Zod-схема `src/schemas/taskSchema.ts`.
Під час відправлення поля й кнопка заблоковані.

## API

Використовується [DummyJSON](https://dummyjson.com/docs).

| Метод | Endpoint | Призначення | Auth |
|---|---|---|---|
| GET | `/todos?limit=10&skip=0` | список із пагінацією | ні |
| GET | `/todos/:id` | одне завдання | ні |
| POST | `/todos/add` | створення | Bearer |
| PATCH | `/todos/:id` | оновлення (`title`, `completed`) | Bearer |
| DELETE | `/todos/:id` | видалення | Bearer |
| POST | `/auth/login` | логін, `accessToken` | ні |
| GET | `/auth/me` | поточний користувач | Bearer |

DummyJSON лише **симулює** POST, PATCH і DELETE: відповідь повертається, але сервер
нічого не зберігає. Тому після успішної операції клієнт сам оновлює свій state, а
`taskRepository` запам'ятовує зміни за поточну сесію. Поля `description`, `priority`,
`category`, `createdBy` і `createdAt` API не надає: це **client-owned metadata**
(позначено в `Task` і `taskMapper`).

## Архітектура

```
Сторінки / компоненти  →  hooks  →  repositories  →  httpClient  →  REST API
```

| Шар | Файл | Відповідальність |
|---|---|---|
| HTTP client | `src/api/httpClient.ts` | URL із `VITE_API_URL`, `fetch`, `HttpError`, `AbortSignal`, Bearer |
| Token | `src/api/tokenStore.ts` | токен у пам'яті для httpClient |
| Repository | `src/repositories/*` | endpoint-и, mapping DTO ↔ модель |
| Server state | `src/hooks/useTasks.ts`, `useTaskDetails.ts` | завантаження, CRUD, скасування запитів |
| URL state | `src/hooks/useTaskFilters.ts` | фільтри з query params |
| Auth | `src/context/AuthProvider.tsx`, `src/hooks/useRequireAuth.ts` | сесія та guard дій |
| UI state | `src/context/TaskProvider.tsx` | toast |
| Схеми | `src/schemas/*` | Zod-валідація форм |

## Стилі

SCSS із BEM: кожен компонент або сторінка має власний `.scss` файл поруч.

## Git

Лабораторна №11 виконана у гілці `feature/routing-auth`, коміти за Conventional Commits.