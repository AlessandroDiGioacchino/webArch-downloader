
# webArch Multi-Downloader

Estensione per Chrome e browser basati su Chromium che scarica in un unico
archivio ZIP il documento principale e gli allegati di un protocollo webArch.
Funziona nelle pagine di dettaglio dei protocolli in ingresso e in uscita
dell'istanza configurata nel manifest.

## Installazione

1. [Scarica il repository come ZIP](https://github.com/AlessandroDiGioacchino/webArch-downloader/archive/refs/heads/main.zip)
ed estrailo.
2. Apri `chrome://extensions` in Chrome oppure `edge://extensions` in Microsoft
Edge.
3. Attiva **Modalità sviluppatore** e scegli
**Carica estensione non pacchettizzata** (o l'opzione equivalente nel browser).
4. Seleziona la cartella estratta che contiene `manifest.json`.

JSZip è già incluso nel repository. Puoi caricare direttamente la cartella
estratta.

## Utilizzo

1. Accedi a webArch e apri il dettaglio di un protocollo in ingresso o in
uscita.
2. Accanto al pulsante per la stampa della segnatura, premi
**Scarica tutti (N)**. Il pulsante compare quando la pagina contiene almeno due
link di download. Il conteggio include il documento principale, se presente.
3. Conferma il download. Il browser salva l'archivio come
`Allegati prot. <numero protocollo>.zip`.

L'estensione usa la sessione webArch aperta nel browser e crea lo ZIP
localmente con JSZip. Se un nome è già presente nello ZIP, al file successivo
viene aggiunto il suffisso `-timbrato` prima dell'estensione.

## Problemi comuni

- **Il pulsante non compare.** Ricarica la pagina dopo aver installato
l'estensione. Verifica di essere nel dettaglio di un protocollo con almeno due
link di download e che l'URL corrisponda a uno dei percorsi in
[`manifest.json`](manifest.json). Per usare l'estensione su un'altra istanza di
webArch, adatta le corrispondenze in `content_scripts.matches` e ricarica
l'estensione.
- **Compare un avviso per una virgola.** Se il testo di uno dei link di
download contiene una virgola, l'estensione interrompe il download in blocco e
non salva lo ZIP. L'avviso indica il link che ha causato l'interruzione. Il
controllo gestisce un caso in cui Chromium può mostrare
`ERR_RESPONSE_HEADERS_MULTIPLE_CONTENT_DISPOSITION`.
- **Lo ZIP non viene creato dopo la conferma.** Apri la console degli strumenti
di sviluppo e cerca `Creazione ZIP fallita` per vedere l'errore registrato
durante il download o la compressione.
