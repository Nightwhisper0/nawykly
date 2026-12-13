# Nawykly

Statyczny prototyp aplikacji do formowania nawyków, zbudowany w Vue 3 i serwowany przez Nginx w kontenerze Docker. Aplikacja nie ma backendu: nawyki, konto i znajomi są zapisywani w `localStorage` przeglądarki.

## Funkcje

- **Dzisiaj**: plan dnia, oznaczanie nawyków, serie i postęp.
- **Nawyki**: dodawanie, edycja i usuwanie nawyków, kolor, godzina i dni tygodnia.
- **Postępy**: statystyki, wykres 7 dni i mapa regularności z 10 tygodni.
- **Znajomi**: lokalna lista znajomych, porównanie postępów i proste wyzwania.
- **Konto**: lokalny profil bez prawdziwego uwierzytelniania.
- **Przypomnienia**: toast, powiadomienie systemowe i dźwięk Web Audio.
- **Bonsai 3D**: interaktywny model na stronie głównej.
- **Konfetti**: animacja po wykonaniu wszystkich nawyków dnia.

## Stack

- Vue 3 w wersji globalnej z CDN, bez etapu builda.
- HTML, CSS i JavaScript.
- Three.js, GLTFLoader i OrbitControls lokalnie w `assets/vendor/`.
- Model 3D `assets/bonsai.glb`.



## Jak działa aplikacja

Widoki:

- `index.html` lub `index.html?view=today` - Dzisiaj,
- `index.html?view=habits` - Nawyki,
- `index.html?view=progress` - Postępy,
- `index.html?view=friends` - Znajomi,
- `?view=history` jest aliasem widoku Postępy.

Dane w `localStorage`:

- `nawykly.habits.v2` - nawyki,
- `nawykly.notifications.v1` - preferencja powiadomień,
- `nawykly.user.v1` - lokalny profil,
- `nawykly.friends.v1` - znajomi.

Dane są przypisane do originu. Zmiana portu lub domeny oznacza osobny `localStorage` i pusty stan aplikacji.

Przypomnienia są sprawdzane co 20 sekund. Działają przy otwartej karcie, także w tle. Po zamknięciu przeglądarki potrzebny byłby Service Worker i backend.

Model 3D:

- ładowany jest z `assets/bonsai.glb`,
- obsługuje obrót, zoom, reset i klawiaturę,
- ma fallback przy braku WebGL lub błędzie ładowania,
- przy pierwszym uruchomieniu może ładować się dłużej, ponieważ ma około 36 MB.


## Struktura

```text
.
├── index.html          # szablon Vue i widoki
├── styles.css          # style aplikacji
├── app.js              # logika Vue, localStorage, przypomnienia
├── bonsai.js           # scena Three.js
├── assets/
│   ├── bonsai.glb
│   ├── brand-flower.svg
│   └── vendor/         # lokalny Three.js
└── README.md
```

## Ograniczenia

- Brak backendu, prawdziwego logowania i synchronizacji danych.
- Dane są przechowywane tylko w przeglądarce i nie są backupowane.
- Powiadomienia działają tylko przy otwartej karcie.
- Model 3D wymaga WebGL i serwera HTTP.
- Vue i fonty są pobierane z CDN; Three.js jest lokalny.
- Brak automatycznych testów i builda.
- Brak ścisłego CSP z powodu kompilatora szablonów Vue w wersji globalnej.

Projekt edukacyjny. Przed publikacją dodaj licencję i politykę prywatności.
