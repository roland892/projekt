=========================================================================
VEZÉRLŐPULT (app/(dashboard)/dashboard/page.tsx) - ELI5 MAGYARÁZAT
=========================================================================

Ez a te projekted legizgalmasabb része! Ez a "távirányító" a kapudhoz.

Mit kell ide írni a valódi kódban?

1. A nagy "KAPU NYITÁSA" gomb:
   - Amikor ezt a gombot megnyomod a telefonodon vagy a gépeden, a böngésződ futtat egy kódot.
   - Ez a kód küld egy MQTT jelet (pl. a "home/gate/control" csatornára "OPEN" üzenettel) a HiveMQ felhőn keresztül.
   - A HiveMQ bróker azonnal lesugározza ezt a jelet a garázsban lévő ESP mikrokontrollernek.
   - Az ESP érzékeli a jelet, működésbe hozza a relét (mintha megnyomnád a falon lévő fizikai gombot), és a kapu kinyílik!

2. Visszajelzés (Állapotjelző):
   - Ugyanitt látnod kell, hogy a kapu éppen Nyitva vagy Csukva van.
   - Amikor a kapu kinyílik, a rajta lévő mágneses érzékelő jelet küld vissza az ESP-nek.
   - Az ESP a HiveMQ-n keresztül küld egy üzenetet ("STATUS: OPEN").
   - A weboldalad ezt a háttérben azonnal meghallja, és a kijelzőn átvált a piros "Csukva" felirat zöld "Nyitva" feliratra.
=========================================================================
