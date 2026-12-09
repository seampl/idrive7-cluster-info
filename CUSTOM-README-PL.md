# Cluster Info – cztery temperatury

Robocze wersje forka: Cluster Info 1.6.17, Cluster Centre 0.12.3. Zachowano oryginalne identyfikatory, autorstwo i licencje.

## Testy i instalacja

Dopiero po review i na postoju: dodaj fork do MGU Store, korzystaj wyłącznie z jednej kopii każdej aplikacji. Zapisz ustawienia i możliwość powrotu do upstream. Nie zmieniaj przy tym Maps on cluster ani Cluster Renderera.

- Cockpit+ 0.9.33: preferowane źródło świeżych temperatur. Cluster Centre nie jest wymagany.
- Opcjonalny Cluster Centre: Show in the cluster centre = Off, Share temperatures with Cluster Info = On (read-only diagnostics), Demo = Off.
- Cluster Info: Show the panel = Where the Waze map is; Panel position = Top; slot1 = oil, slot2 = coolant, slot3 = gearbox, slot4 = iat; jednostki Celsius; bez paska kW.

Nowe odczyty są domyślnie wyłączone. Brak danych oznacza --. Nie uruchamiaj konkurencyjnych aplikacji diagnostycznych. Porównaj temperatury z niezależnym odczytem; sprawdź zachowanie ostrzeżeń i uśpienie auta. W razie problemów wyłącz udostępnianie temperatur i przywróć wersje oryginalne. Nie konfiguruj podczas jazdy.

## Weryfikacja

`node kit/tools/test_cluster_info_overlay.js`, `node kit/tools/test_cluster_info.js`, `node tools/test_temperature_provider.js`, `node tools/test_temperature_poll.js`, `node tools/test_awake.js`, `node tools/test_shared.js`, `node tools/test_data.js`, `node tools/test_centre.js`, `node kit/tools/test_runtime.js`.

Testy symulacyjne nie zastępują testów na pojeździe. Nie zbudowano pakietu OAP ani nie zweryfikowano instalacji na MGU.

## Poza zakresem

Ograniczenia prędkości i manewry Waze wymagają osobnych zmian; CarPlay nie jest tutaj modyfikowany.

- Turbo cool-down (Cockpit+) = On: dynamiczny piąty element po dużym obciążeniu, OK przez 5 s i automatyczne ukrycie.

- High-resolution FullView panel = On: dwukrotnie większa tekstura, bez zmiany rozmiaru widżetu. Opcję można wyłączyć.
