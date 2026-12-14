# Kroniki Cienia — plan systemu ilustracji postaci

## Status prac — 2026-12-14

- **Wdrożone:** etap 1.1.5 — lokalne ilustracje SVG bohaterów, przeciwników, bossów i lokacji; odświeżony interfejs i efekty walki.
- **Potwierdzone:** publiczna gra działa poprawnie po wdrożeniu.
- **Następny etap:** docelowe ilustracje malarskie (painted dark fantasy), zaczynając od Wojownika — Strażnika Popiołów.
- **Nie rozpoczęto publikacji assetów painted:** dotychczasowe materiały koncepcyjne nie są automatycznie zasobami produkcyjnymi.

## Decyzje zatwierdzone

- Kierunek artystyczny: **painted dark fantasy** — malarskie, szczegółowe ilustracje.
- Animacje postaci: **późniejszy etap**. Na tym etapie przygotowujemy statyczne ilustracje.
- Wzorzec jakości: **Wojownik — Strażnik Popiołów**.
- Każda klasa, obecna i przyszła, ma wariant męski i żeński.
- Warianty płci różnią się wyglądem i ilustracją, ale nie otrzymują automatycznie odrębnych statystyk ani przewag.
- Nie zmieniamy mechaniki, fabuły ani systemu zapisów w ramach prac graficznych.

## Kolejność realizacji

### 1. Zamknięcie wzorca artystycznego Wojownika — następny etap

Przygotować zestaw produkcyjny:
- pełna sylwetka w wysokiej rozdzielczości dla wariantu męskiego i żeńskiego;
- osobny portret twarzy dla każdego wariantu;
- kadr do karty wyboru klasy;
- prawdziwa przezroczystość alfa, bez szachownicy zapisanej w pikselach;
- wersja zoptymalizowana do użycia w grze oraz oryginał źródłowy.

Wojownik wyznacza standard szczegółowości, oświetlenia, faktur, proporcji i palety dla pozostałych postaci.

### 2. Pozostałe warianty obecnych klas

Przygotować warianty męskie i żeńskie dla:
- Wojownika;
- Maga;
- Łowcy Cieni.

Każdy wariant otrzymuje własny portret i pełną sylwetkę. Zachować czytelne różnice klasowe: pancerz i broń Wojownika, kostur i symbole arkaniczne Maga, lekki ekwipunek i ostrza Łowcy Cieni.

### 3. Przeciwnicy i bossowie

Po ukończeniu postaci grywalnych można odświeżyć ilustracje najważniejszych przeciwników i bossów w tym samym stylu. Zachować ich rozpoznawalność i istniejące identyfikatory używane przez grę oraz bestiariusz.

### 4. Integracja z interfejsem

- Dodać ilustracje jako lokalne zasoby repozytorium.
- Używać WebP dla zoptymalizowanych obrazów, a PNG jako źródła z kanałem alfa, jeśli będzie potrzebne.
- Zachować obecne SVG jako fallback.
- Nie uzależniać gry od zewnętrznych serwisów ani zdalnych adresów obrazów.
- Zachować responsywność i rozsądne rozmiary pobieranych plików.
- Nie zmieniać istniejących ID HTML ani publicznych interfejsów funkcji bez osobnego uzasadnienia.

### 5. Weryfikacja

Przetestować wybór klas, panel bohatera, walkę, bestiariusz, zmianę lokacji i ekrany wyników na komputerze oraz telefonie. Uruchomić istniejące testy regresji zapisów. Testy graficzne nie zastępują testów mechaniki.

## Zasady zgodności i bezpieczeństwa

- Nie modyfikować `save-system.js`, kluczy `localStorage`, formatu zapisów ani migracji w ramach etapu graficznego.
- Nie usuwać ani nie zmieniać identyfikatorów istniejących klas, przeciwników i przedmiotów.
- Nie wprowadzać nowych klas grywalnych ani nowych mechanik w tym etapie.
- Jeżeli przyszłe warianty płci będą wymagały zapisu wyboru, zaprojektować to jako osobne, opcjonalne pole z bezpieczną wartością domyślną dla starych zapisów — dopiero w osobnym etapie i po testach migracji.
- Zachować pracę na gałęzi roboczej i PR. Nie scalać ani nie publikować bez wyraźnej zgody użytkownika.

## Późniejsze rozszerzenia — poza bieżącym zakresem

- animacje postaci i przeciwników;
- nowe klasy (wstępne propozycje: Paladyn, Nekromanta, Łowca Bestii);
- osobne drzewka umiejętności, balans i zadania klasowe.

Te elementy wymagają osobnego projektu i akceptacji.
