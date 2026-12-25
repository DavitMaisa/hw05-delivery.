წევრი
PS C:\Users\Geodezia\Desktop\savarjisho\hw05-delivery> node .\delivery.js
Delivery is free. 
    Order: 42 GEL, 
    Final total: 42 GEL.

    დიდი შეკვეთა
    PS C:\Users\Geodezia\Desktop\savarjisho\hw05-delivery> node .\delivery.js
Delivery is free. 
    Order: 223 GEL, 
    Final total: 223 GEL.

    პატარა შეკვეთა შორს
    PS C:\Users\Geodezia\Desktop\savarjisho\hw05-delivery> node .\delivery.js
Delivery fee is 11 GEL. 
    Order: 38 GEL, 
    Final total: 49 GEL.

PS C:\Users\Geodezia\Desktop\savarjisho\hw05-delivery> node .\delivery.js
C:\Users\Geodezia\Desktop\savarjisho\hw05-delivery\delivery.js:16
const deliveryFee;
      ^^^^^^^^^^^

SyntaxError: Missing initializer in const declaration
    at internalCompileFunction (node:internal/vm:73:18)
    at wrapSafe (node:internal/modules/cjs/loader:1176:20)
    at Module._compile (node:internal/modules/cjs/loader:1218:27)
    at Module._extensions..js (node:internal/modules/cjs/loader:1308:10)
    at Module.load (node:internal/modules/cjs/loader:1117:32)
    at Module._load (node:internal/modules/cjs/loader:958:12)
    at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:81:12)
    at node:internal/main/run_main_module:23:47

    მქონდა: SyntaxError: Missing initializer in const declaration. თავიდან deliveryFee გამოვაცხადე const-ით და if / else - ში მისი მნიშვნელობის შეცვლა ვცადე.
    გამოვასწორე იმით რომ: const deliveryFee, შევცვალე let deliveryFee-ით.
