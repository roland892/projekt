=========================================================================
ESZKÖZÖK KEZELÉSE (app/(dashboard)/devices/page.tsx) - ELI5 MAGYARÁZAT
=========================================================================

Ez az oldal a te "raktárad" vagy nyilvántartásod. Itt láthatod az összes olyan eszközt (kapunyitó, garázsajtó, kerti kapu), amit bekötöttél a házadba.

Mit kell ide írnyod a valódi kódban?

1. Eszközök listája:
   - Egy táblázat vagy kártyák csoportja, ami a Supabase `devices` nevű táblájából olvassa ki az adatokat.
   - Minden eszközhöz kiírja a nevét (pl. "Nagykapu"), típusát ("Relé/Kapunyitó"), a csatornát, amin kommunikál a HiveMQ-val (pl. "otthon/kapu1"), és azt, hogy éppen működik-e (Online/Offline).

2. "Új eszköz regisztrálása" űrlap:
   - Ha veszel egy új ESP32 chipet és felrakod a kerti kapura, itt tudod hozzáadni a rendszerhez.
   - Megadod a nevét, beírod az MQTT topicját, majd megnyomod a "Hozzáadás" gombot.
   - A kód ezt elmenti a Supabase adatbázisba, és az új kapu azonnal megjelenik a vezérlőpultodon is!
=========================================================================
