# ⚔️ Kroniki Cienia — turowa gra przeglądarkowa RPG

Gra RPG w czystym HTML5, CSS3 i JavaScript ES6. Uruchom `index.html` lokalnie lub odwiedź [wersję online](https://markucjusz.github.io/kroniki-cienia/).

## Aktualny status — wersja 5.1.1 + etap oprawy 1.1.5

- **(DEPLOYED)** Etap 1.1.5 — odświeżenie oprawy graficznej: lokalne ilustracje SVG bohaterów, przeciwników, bossów i lokacji, ulepszony interfejs oraz efekty wizualne.
- **(VERIFIED)** Użytkownik potwierdził poprawne działanie publicznej gry po wdrożeniu.
- **(VERIFIED)** Testy regresji zapisów dla wdrażanego commita zakończyły się sukcesem.
- **(IN PROGRESS)** Przygotowanie docelowych ilustracji malarskich (painted dark fantasy), rozpoczynając od Wojownika — Strażnika Popiołów.
- **(PLANNED)** Warianty męskie i żeńskie wszystkich trzech klas, osobne portrety twarzy oraz dalsza integracja zestawu painted.
- Animacje postaci pozostają na późniejszym etapie.

## Pliki

- `index.html` — interfejs gry.
- `style.css` i `combat-visual-refresh.css` — wygląd, efekty i układ responsywny.
- `svg-assets.js` — bazowe grafiki wektorowe i zasoby zastępcze.
- `art-assets.js` — lokalne ilustracje SVG używane w odświeżonej oprawie.
- `sound.js` — efekty dźwiękowe Web Audio API.
- `save-system.js` — walidacja, migracja i odzyskiwanie lokalnych zapisów.
- `game.js` — walka, eksploracja, zadania, postęp i ekwipunek.
- `docs/character-art-roadmap.md` — zatwierdzony plan dalszych prac ilustracyjnych.

## Mechaniki

- Trzy klasy: Wojownik, Mag i Łowca Cieni; każda ma odrębną umiejętność.
- Turowa walka z zapowiedziami ataków, blokiem, krytykami i efektami statusu.
- Trzy krainy, strażnicy przejść, wydarzenia losowe oraz finałowy boss.
- Rozwój atrybutów, kuźnia, amulety, mikstury, zadania, bestiariusz i osiągnięcia.
- Automatyczny i ręczny zapis w `localStorage`.

## Wersja 5.1.1 — etap 1.1: stabilizacja końcowa

Etap 1.1 wzmacnia walidację pól zapisu (ekwipunek, amulety i pokonani bossowie), ogranicza nieprawidłowe wartości liczbowe oraz zabezpiecza odczyt i migrację przed błędem zapisu znormalizowanej kopii. Metadane bestiariusza i osiągnięć są odczytywane niezależnie od głównego zapisu; nieprawidłowe wpisy są filtrowane, a uszkodzony plik metadanych jest zachowywany diagnostycznie, jeśli przeglądarka pozwala na zapis.

## Etap 1 — stabilność zapisu i odzyskiwanie

Wersja 5.1.1 rozwija kontrolę poprawności zapisu, uzupełnianie brakujących pól w starszych zapisach oraz kopię zapasową przy usunięciu zapisu po porażce. Na ekranie porażki można wybrać **Odzyskaj ostatni zapis**; wczytany jest ostatni poprawny zapis (najczęściej ostatnia bezpieczna chwila przed walką), a nie stan z początku lub końca przegranej bitwy. Nieprawidłowy zapis jest zachowywany w osobnym kluczu przeglądarki, a nowa postać zastępuje kopię odzyskiwania.

Zapis jest lokalny dla przeglądarki i urządzenia. Czyszczenie danych strony może go usunąć; eksport/import zapisu i synchronizacja między urządzeniami pozostają przyszłym zadaniem.

## Plan dalszych etapów

1. **Oprawa graficzna (bieżący):** wdrożone SVG, następnie docelowe ilustracje painted dla wszystkich klas.
2. **Mechanika:** drzewka umiejętności, różnorodny ekwipunek, odporności przeciwników i bogatsze wydarzenia.
3. **Kampania:** rozgałęzione wybory, reputacja, nowe misje i zakończenia.
4. **Powtarzalność:** Nowa Gra+, wyzwania i dodatkowe warianty trudności.
5. **Jakość techniczna:** dalszy podział silnika na moduły oraz testy regresji mechanik.

## Test ręczny etapu 1.1

1. Wczytaj istniejącą postać z wersji 5.1 i sprawdź klasę, poziom, HP/MP, złoto, ekwipunek oraz amulet.
2. Zapisz grę, odśwież stronę i wybierz kontynuację.
3. Otwórz bestiariusz i osiągnięcia; sprawdź, czy dotychczasowe odkrycia są zachowane.
4. W osobnym profilu testowym sprawdź uszkodzone metadane oraz zapis z nieznanymi identyfikatorami przedmiotów.
5. Przetestuj odzyskiwanie po porażce i upewnij się, że nie zmienia ono prawidłowych zapisów.

## Test ręczny etapu 1

1. Rozpocznij grę, wybierz klasę i ręcznie zapisz postać.
2. Odśwież stronę i sprawdź, czy przycisk kontynuacji wczytuje postać.
3. Rozpocznij walkę i doprowadź postać do porażki — ekran powinien oferować odzyskanie ostatniego zapisu.
4. Wybierz odzyskiwanie i upewnij się, że wracasz do obozu z poprawnymi statystykami.
5. Sprawdź także zapis w trybie prywatnym/nowym profilu, gdzie żaden zapis nie istnieje.

## Uruchomienie

Projekt nie wymaga procesu budowania ani zależności zewnętrznych. Otwórz `index.html` w nowoczesnej przeglądarce; dla spójnego działania można użyć lokalnego serwera statycznego.

## Portfolio autora

Więcej aplikacji i projektów: [Project Lab — portfolio projektów](https://markucjusz.github.io/Project-Hub/).
