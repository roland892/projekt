=========================================================================
ESZKÖZ FIGYELŐ HOOK (hooks/useDevices.ts) - ELI5 MAGYARÁZAT
=========================================================================

Ez a fájl egy "futár", aki a weboldalad és a Supabase adatbázis között rohangál.

Mit csinál ez a futár?

1. Elhozza a listát:
   Amikor belépsz a belső oldalra, ez a kód gyorsan elszalad a Supabase-hez, elkéri a regisztrált kapuk és eszközök listáját, majd odaadja a weboldalnak, hogy kirajzolja őket.

2. Valós idejű kapcsolat (Supabase Realtime):
   Ez a legfontosabb! A futár nem csak egyszer hozza el az adatokat, hanem nyitva hagy egy csatornát. 
   - Ha egy másik családtag a saját telefonjáról átnevezi a "Nagykaput" "Főkapura", a Supabase adatbázisban megváltozik a név.
   - A mi futárunk ezt a háttérben azonnal észreveszi, és frissíti a te képernyődet is, anélkül, hogy neked újra kellene töltened az oldalt!
=========================================================================
