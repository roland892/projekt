=========================================================================
ADMIN PANEL (app/(dashboard)/admin/page.tsx) - ELI5 MAGYARÁZAT
=========================================================================

Ez a "főnöki szoba". Ide csak a rendszer gazdája (az Admin) léphet be. A család többi tagja (akik csak sima "User" szerepkörrel rendelkeznek a Supabase-ben) nem láthatják ezt a menüpontot.

Mit kell ide írni a valódi kódban?

1. Rendszerszintű beállítások:
   - Itt állíthatod be például, hogy mennyi idő után záródjon be automatikusan a kapu, ha nyitva felejtetted (pl. 5 perc után küldjön egy automatikus zárási jelet a HiveMQ-nak).
   - Beállíthatod, hogy kapj-e figyelmeztetést (webhook vagy értesítés útján a Supabase segítségével), ha valaki nem megfelelő időpontban nyitotta ki a kaput.

2. Felhasználók listája és jogaik:
   - Itt láthatod, kik regisztráltak be a Supabase-en keresztül a rendszeredbe.
   - Megváltoztathatod a jogaikat (pl. egy családtagot átállíthatsz sima felhasználóból adminná, hogy ő is kezelhesse ezeket a beállításokat).
=========================================================================
