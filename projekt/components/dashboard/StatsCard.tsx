=========================================================================
STATISZTIKAI KÁRTYA (components/dashboard/StatsCard.tsx) - ELI5 MAGYARÁZAT
=========================================================================

Ez egy kis információs doboz (kártya) a műszerfaladon. Olyan, mint egy kis kijelző vagy műszer az autódban, ami mutatja a sebességet vagy az üzemanyagszintet.

Mivel ez egy újrahasznosítható sablon, ezt a dobozt többször is kirakhatjuk a műszerfalra más-más adatokkal.

Mit kell ide írni a valódi kódban?

A sablonnak el kell fogadnia az alábbi adatokat (Props):
1. Cím (Title): pl. "Kapu Státusza" vagy "WiFi Jel erősség".
2. Érték (Value): pl. "NYITVA" vagy "92%".
3. Ikon (Icon): egy kis kép vagy emoji a sarokban (pl. 🚪 vagy 📶).
4. Trend / Extra szöveg: pl. "Legutóbb frissítve: 2 perce".

Amikor a dashboard oldalon vagy, csak meghívod ezt a dobozkát az adatokkal, és ő szépen, formázva kirajzolja a képernyőre.
=========================================================================
