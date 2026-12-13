# Nawykly

Statyczny prototyp aplikacji do formowania nawyków, zbudowany w Vue 3. Aplikacja nie ma backendu: nawyki, konto i znajomi są zapisywani w `localStorage` przeglądarki.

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

## Uruchomienie

Aplikację uruchom przez serwer HTTP:

```bash
python -m http.server 8080
```

lub:

```bash
npx serve .
```

Następnie otwórz `http://localhost:8080`. Nie otwieraj `index.html` przez `file://`, ponieważ model 3D nie zostanie wczytany.

## Dane i zachowanie

- Dane są zapisywane w `localStorage` i przypisane do originu. Zmiana portu lub domeny oznacza osobny stan aplikacji.
- Przypomnienia działają przy otwartej karcie, także w tle.
- Model 3D wymaga WebGL i serwera HTTP. Ma około 36 MB, więc pierwsze ładowanie może być dłuższe.
- Przy braku WebGL lub błędzie ładowania modelu aplikacja pokazuje fallback i nadal działa.

## Ograniczenia

- Brak backendu, prawdziwego logowania i synchronizacji danych.
- Dane nie są backupowane poza przeglądarką.
- Powiadomienia wymagają otwartej karty.
- Vue i fonty są pobierane z CDN; Three.js jest lokalny.
- Brak automatycznych testów i builda.
- Brak ścisłego CSP z powodu kompilatora szablonów Vue w wersji globalnej.

Projekt edukacyjny. Przed publikacją dodaj licencję i politykę prywatności.
