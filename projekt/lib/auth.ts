=========================================================================
AUTENTIKÁCIÓS SEGÍTSÉG (lib/auth.ts) - ELI5 MAGYARÁZAT
=========================================================================

Ez a fájl a te "segéded", aki a bejelentkezett felhasználók ügyeit intézi. 

Ahelyett, hogy minden oldalon újra leírnád a bonyolult biztonsági ellenőrzéseket, ide gyűjtjük össze a leggyakoribb feladatokat, hogy a többi kódunk szép tiszta maradjon.

Mit kell ide írni a valódi kódban?

Olyan kis funkciókat (függvényeket), mint például:

1. "Ki az aktuális felhasználó?" (`getCurrentUser`):
   Megkérdezi a Supabase-t, hogy ki nyitotta meg a böngészőt. Visszaadja az e-mail címét és azonosítóját, ha be van lépve, vagy semmit, ha idegen.

2. "Kijelentkezés" (`signOutUser`):
   Kitörli a belépőjegyet (tokent) a böngészőből, és szól a Supabase-nek, hogy zárja le a munkamenetet.

3. "Ő egy admin?" (`isCurrentUserAdmin`):
   Megnézi az adatbázisban a felhasználó nevénél, hogy oda van-e írva: "admin". Ha igen, engedi, hogy belépjen a titkos beállításokhoz.
=========================================================================
