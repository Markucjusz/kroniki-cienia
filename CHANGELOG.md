# Changelog — Kroniki Cienia

## 2026-12-14 — Etap 1.1.5: odświeżenie oprawy graficznej
- **(DEPLOYED)** Scalono PR #2 do gałęzi `main` (Squash merge, commit `a31bbae7c281cba7f36a8be31d135627b377460f`).
- Dodano lokalne ilustracje SVG bohaterów, przeciwników, bossów i czterech lokacji.
- Odświeżono karty klas, panel bohatera, scenę walki, bestiariusz, modale i ekrany wyników.
- Dodano efekty wizualne ataków, obrażeń, magii, leczenia i trafień krytycznych z uwzględnieniem `prefers-reduced-motion`.
- Zachowano mechanikę, system zapisów, migracje i klucze `localStorage`.
- **(VERIFIED)** Test regresji zapisów dla commita wdrażanego PR zakończył się sukcesem; użytkownik potwierdził poprawne działanie publicznej gry.
- **(IN PROGRESS)** Docelowy zestaw malarskich ilustracji painted dark fantasy — najpierw Wojownik, następnie Mag i Łowca Cieni; warianty męskie i żeńskie.

## 2026-12-12 — Wersja 5.1.1: stabilizacja końcowa
- Wzmocniono walidację, migrację i odzyskiwanie zapisów.
- Dodano automatyczne testy regresji zapisów na Node.js 20, 22 i 24.
- Zabezpieczono odczyt metadanych bestiariusza i osiągnięć.
- Zachowano zgodność ze starszymi zapisami.
