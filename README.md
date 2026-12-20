# Nawykly

Projekt do formowania nawyków. Frontend jest statyczną aplikacją Vue 3, a backend to NestJS z Prisma 7 i bazą PostgreSQL na Neon i kontraktem API w Swaggerze.

## Struktura

```text
.
├── frontend/                 # Vue 3, Asset 3D i style
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── bonsai.js
│   ├── assets/
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                  # NestJS + Prisma
│   ├── src/
│   ├── prisma/
│   ├── test/
│   ├── Dockerfile
│   └── package.json
├── .github/workflows/        # Pages i CI backendu
├── .env.example
├── neon.ts                   # konfiguracja Neon
├── package.json              # zależności @neon/config i @neon/env
├── render.yaml
└── README.md
```

Katalog `nawyklybrand/` zawiera źródła projektowe i nie jest publikowany na GitHub Pages ani kopiowany do obrazu frontu.

## Wymagania

- Node.js 24 i npm 11
- Python 3 lub dowolny serwer HTTP do uruchomienia frontu
- Docker, opcjonalnie do uruchomienia frontu i backendu
- Konto Neon z bazą PostgreSQL
- Konto Render do wdrożenia backendu

## Frontend lokalnie

```bash
cd frontend
python -m http.server 8080
```

Otwórz `http://localhost:8080`.

Frontend można też uruchomić w Dockerze:

```bash
docker build -t nawykly-frontend ./frontend
docker run --rm -p 8080:8080 nawykly-frontend
```

Nie otwieraj `index.html` przez `file://`, ponieważ model 3D wymaga serwera HTTP.

## Backend lokalnie

Projekt jest połączony z Neon:

```text
https://console.neon.tech/app/projects/wispy-wind-22240859/
```

`neon init` zapisał zmienne połączenia w `.env.local`. Backend czyta `.env.local` oraz `.env`. Do poleceń Prisma CLI potrzebny jest `backend/.env`:

```bash
cd backend
npm ci
cp ../.env.local .env
npx prisma generate
npm run start:dev
```

Pliki `.env` i `.env.local` są ignorowane przez Git. Nie kopiuj ich do repozytorium.

Adresy:

- API: `http://localhost:3000`
- Health check: `http://localhost:3000/health`
- Swagger: `http://localhost:3000/docs`

Migracja `20261219000000_init` została zastosowana na gałęzi `production` w Neon. Na etapie M0 endpointy zwracają przykładowe dane w docelowym formacie. Integracja z bazą, prawdziwe logowanie i płatności są zaplanowane w M2.

## Produkcja

- Frontend: `https://nightwhisper0.github.io/nawykly/`
- API: `https://nawykly-api-opes.onrender.com`
- Health check: `https://nawykly-api-opes.onrender.com/health`
- Swagger: `https://nawykly-api-opes.onrender.com/docs`
- Blueprint Render: `exs-dcjs34s0916s73bslm40`
- Usługa Render: `srv-dcjs3hrncjis73b0nleg`

Backend działa na planie free. Render może usypiać usługę po okresie bez ruchu, więc pierwsze żądanie może potrwać dłużej.

## Zmienne środowiskowe

Wszystkie wymagane nazwy są w `.env.example`:

| Zmienna | Opis |
|---|---|
| `NODE_ENV` | `development`, `test` lub `production` |
| `PORT` | Port backendu, domyślnie `3000` |
| `FRONTEND_ORIGIN` | Adres frontu dla CORS, np. `http://localhost:8080` |
| `DATABASE_URL` | Adres bazy Neon PostgreSQL |
| `JWT_SECRET` | Sekret do podpisywania tokenów JWT |
| `JWT_EXPIRES_IN` | Czas życia tokenu, np. `7d` |
| `STRIPE_SECRET_KEY` | Klucz Stripe w trybie testowym |
| `STRIPE_WEBHOOK_SECRET` | Sekret webhooka Stripe |
| `STRIPE_PRICE_PRO_MONTHLY` | Identyfikator ceny miesięcznej |
| `STRIPE_PRICE_PRO_YEARLY` | Identyfikator ceny rocznej |

Plik `.env` jest ignorowany przez Git. Nie dodawaj do repozytorium prawdziwych sekretów.

## API i Swagger

Kontrakt obejmuje:

- `auth`: rejestracja, logowanie i profil,
- `habits`: nawyki i odhaczenia,
- `friends`: znajomi, zaproszenia i ranking,
- `admin`: użytkownicy i ustawienia,
- `billing`: subskrypcja, checkout i webhook Stripe,
- `health`: `GET /health`.

Dokumentacja jest dostępna pod `/docs`, a JSON pod `/docs-json`. Wersja produkcyjna Swaggera jest pod `https://nawykly-api-opes.onrender.com/docs`.

## Testy i CI

```bash
cd backend
npm test
npm run test:e2e
npm run build
```

Workflow `.github/workflows/ci.yml` uruchamia się dla każdego pull requesta oraz dla pushy na `main`, gdy zmienia się backend. Uruchamia instalację, generowanie Prisma, walidację schematu, build, testy jednostkowe i testy e2e. Czerwony wynik blokuje merge do `main`.

## Docker i Render

Backend w Dockerze:

```bash
docker build -t nawykly-api ./backend
docker run --rm -p 3000:3000 --env-file backend/.env nawykly-api
```

Konfiguracja Render jest w `render.yaml`. Przed wdrożeniem ustaw w panelu Render:

- `DATABASE_URL` jako sekret,
- `JWT_SECRET` jako sekret,
- `FRONTEND_ORIGIN` na adres strony,
- ewentualny deploy hook lub automatyczny deploy z `main`.

Nie umieszczaj tych wartości w repozytorium.

## GitHub Pages

Frontend jest publikowany przez `.github/workflows/pages.yml` tylko z katalogu `frontend/`. Workflow uruchamia się po zmianach w plikach frontu i nie kopiuje `nawyklybrand/` ani plików backendu.

## Ograniczenia M0

- Backend zwraca dane przykładowe, bez zapisu do bazy.
- Logowanie, role, Stripe i integracja frontu z API są tematami M2.
- Migracja `20261219000000_init` została zastosowana na gałęzi `production` w Neon.
- Frontend nadal korzysta z `localStorage`.
- Wdrożenie Render wymaga uzupełnienia sekretów po stronie właściciela repozytorium.
