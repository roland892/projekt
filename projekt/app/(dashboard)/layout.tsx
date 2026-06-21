=========================================================================
BELSŐ ELRENDEZÉS (app/(dashboard)/layout.tsx) - ELI5 MAGYARÁZAT
=========================================================================

Ez a képkeret kifejezetten a "belső", titkos szobáknak szól (mint a vezérlőpult, az eszközök listája és az admin panel). Ide csak bejelentkezett emberek léphetnek be.

Mit kell ide írni a valódi kódban?

1. Az oldalsó menü (Sidebar):
   Ide rajzolunk egy szép bal oldali sávot, amin rajta vannak a navigációs linkek:
   - 📊 Vezérlőpult (`/dashboard`)
   - 🔌 Eszközök (`/devices`)
   - ⚙️ Admin panel (`/admin`)
   - Valamint egy "Kijelentkezés" gomb a lap alján.
   Így nem kell minden oldalon újra és újra megrajzolni a menüt!

2. A fejléc (Header):
   Egy felső sáv, ami mutatja például, hogy a weboldal sikeresen kapcsolódott-e a HiveMQ-hoz és a kapunyitó ESP32 eszköz online van-e.

3. Tartalom elhelyezése:
   A jobb oldali nagy üres területre tölti be az éppen kiválasztott oldal tartalmát.
=========================================================================
