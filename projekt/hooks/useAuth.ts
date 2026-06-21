=========================================================================
BEJELENTKEZÉS FIGYELŐ HOOK (hooks/useAuth.ts) - ELI5 MAGYARÁZAT
=========================================================================

Ez a fájl egy állandó "őrszem" vagy "figyelő" a böngészőben.

Mit csinál ez a figyelő?

1. Megnézi, ki van itt:
   Amikor megnyitod az oldalt, ez a kód azonnal megkérdezi a Supabase-t: "Hé, van érvényes belépőjegye ennek a látogatónak?". Ha van, megjegyzi a felhasználó adatait.

2. Folyamatosan fülel (onAuthStateChange):
   Figyeli a változásokat. Ha a felhasználó rákattint a "Kijelentkezés" gombra, az őrszem azonnal szól a weboldal összes részének: "Figyelem, a gazdi kijelentkezett, tessék eltüntetni a titkos adatokat a képernyőről és visszavinni őt a login oldalra!".

Miért jó ez?
Bármelyik komponensben (pl. a fejlécben vagy az oldalsávban) szeretnéd kiírni a felhasználó e-mail címét, nem kell újra megírnod ezt a figyelőt. Elég csak meghívnod ezt a hookot: `useAuth()`, és ő azonnal megmondja, ki van belépve.
=========================================================================
