=========================================================================
MQTT API VÉGPONT (app/api/mqtt/route.ts) - ELI5 MAGYARÁZAT
=========================================================================

Ez egy titkos alagút a háttérben (a szervereden). 

Miért van rá szükség?
Nem biztonságos, ha a böngészőből közvetlenül küldesz üzeneteket a HiveMQ-nak a titkos jelszavakkal, mert egy ügyes hacker kiolvashatná a jelszavadat a böngészőből és kinyithatná a kapudat. 

Ezért csinálunk egy API végpontot (mint egy belső postahivatal):

1. Hogyan működik a kapunyitás ezen keresztül?
   - Amikor megnyomod a gombot a weboldalon, a böngésző nem a HiveMQ-nak küld jelet, hanem ennek az API végpontnak: "Kérlek, nyisd ki a kaput!".
   - Ez az API végpont a háttérben fut (a Vercel szerverén). 
   - Ez a szerver biztonságosan előveszi a jelszót a titkos széfből (`.env.local`), és ő küldi el a parancsot a HiveMQ-nak, hogy: "Hé HiveMQ, a tulajdonos kéri a kapu nyitását, küldd el az ESP-nek!".
   - Így a titkos HiveMQ jelszavad soha nem hagyja el a biztonságos szervert, a hackerek pedig hoppon maradnak.
=========================================================================
