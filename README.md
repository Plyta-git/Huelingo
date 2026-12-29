# Huelingo: nauka nazw kolorów

Strona do nauki nazw 109 kolorów po polsku i angielsku, z oryginalną nazwą, krótkim opisem, źródłami i zdjęciami.
Działa w całości w przeglądarce, bez serwera, kont i śledzenia.

## Co potrafi

- **Fiszki** z powtórkami rozłożonymi w czasie (algorytm SM-2, jak w Anki). Codziennie: zaległe powtórki i porcja nowych kolorów, od najłatwiejszego poziomu.
- **Quiz** w dwie strony: nazwa → próbka oraz próbka → nazwa. Trzy trudności: 4 wyraźnie różne, 6 mieszanych lub 8 podobnych odpowiedzi. Pomyłka na znanym kolorze przyspiesza jego powtórkę.
- **Biblioteka** z wyszukiwarką i filtrami (barwa, rodzaj, poziom, postęp).
- **Postęp** w `localStorage`, z eksportem i importem do pliku.

## Uruchomienie

Nie ma etapu budowania. Wystarczy dowolny serwer plików:

```bash
npm start
```

Testy (Node 20 lub nowszy):

```bash
npm test
```

## Dodawanie kolorów

Wpisy są w `data/colors.js`, zdjęcia w `data/images.js` i `img/`. Pierwsze źródło wpisu musi zawierać podaną wartość HEX.
Raz użytego `id` nie zmieniaj, bo wiąże się z nim zapisany postęp.

## Źródła i licencje

- Kolory i opisy: angielska i polska Wikipedia, Wikisłownik, [伝統色のいろは](https://irocore.com/) oraz A. Madeja, „Skąd pochodzą polskie nazwy kolorów”, *Postscriptum Polonistyczne* 2010, nr 2 (6). Linki są przy każdym kolorze.
- Nazwy, które są tłumaczeniem, a nie hasłem słownikowym, mają adnotację.
- Zdjęcia: Wikimedia Commons. Autor i licencja każdego są w `data/images.js` i pod zdjęciem na stronie.
- Krój pisma: Familjen Grotesk, licencja SIL OFL (`fonts/OFL.txt`).
