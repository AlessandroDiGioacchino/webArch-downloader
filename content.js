
window.addEventListener( 'load', () => {
  const btnSegnatura = document.querySelector(
    'input[name="btnStampaSegnaturaProtocollo"]'
  );

  const selettoreDownload = 'a[href*="downloadDocumentoPrincipale"],' +
    'a[href*="downloadAllegatoId"]';

  const links = document.querySelectorAll( selettoreDownload );

  if ( !links.length || !btnSegnatura ) {
    console.log( `Tabella allegati: ${tabellaAllegati}`);
    console.log( `Stampa Segnatura: ${btnSegnatura}` );
    return;
  }

  if ( links.length <= 1 ) return;

  const scaricaTuttiBtn = document.createElement( 'input' );
  scaricaTuttiBtn.type = 'button';
  scaricaTuttiBtn.value = `Scarica tutti (${links.length})`;
  scaricaTuttiBtn.className = 'submit';  // Come `visualizzaAllegato` di webArch
  scaricaTuttiBtn.style.marginLeft = '5px';
  scaricaTuttiBtn.style.backgroundColor = '#2ecc71';
  scaricaTuttiBtn.style.color = 'white';

  btnSegnatura.parentNode.insertBefore(
    scaricaTuttiBtn, btnSegnatura.nextSibling
  );

  scaricaTuttiBtn.addEventListener( 'click', async () => {
    if ( !confirm( `Vuoi scaricare ${links.length} allegati?` ) ) return;

    scaricaTuttiBtn.disabled = true;

    for ( const link of links ) {
      if ( link.innerText.includes( '[firmato' ) ) continue;

      scaricaAllegato( link );
      await new Promise( resolve => setTimeout( resolve, 800 ) );
    }

    scaricaTuttiBtn.disabled = false;
  } );
} );

function scaricaAllegato( linkOriginale ) {
  const anchor = document.createElement( 'a' );
  anchor.href = linkOriginale.href;
  anchor.style.display = 'none';

  const nomeFile = linkOriginale.innerText.trim();
  anchor.setAttribute( 'download', nomeFile );

  document.body.appendChild( anchor );
  anchor.click();

  document.body.removeChild( anchor );
}


/*
window.addEventListener( 'load', () => {
  const selectAllegati = document.querySelector( 'select[name="docPrincipaleId"]');
  const visualizzaBtn = document.querySelector( 'input[name="visualizzaAllegato"]' );
  const formOriginale = document.getElementById( 'emailForm' );

  if ( !selectAllegati || !visualizzaBtn ) return;

  const scaricaTuttiBtn = document.createElement( 'input' );
  scaricaTuttiBtn.type = 'button';
  scaricaTuttiBtn.value = 'Scarica tutti';
  scaricaTuttiBtn.className = 'submit';  // Come `visualizzaAllegato` di webArch
  scaricaTuttiBtn.style.marginLeft = '10px';
  scaricaTuttiBtn.style.backgroundColor = '#2ecc71';
  scaricaTuttiBtn.style.color = 'white';

  visualizzaBtn.parentNode.insertBefore( scaricaTuttiBtn, visualizzaBtn.nextSibling );

  scaricaTuttiBtn.addEventListener( 'click', async () => {
    const options = Array.from( selectAllegati.options );

    if ( options.length === 0 ) {
      alert( 'Nessun allegato trovato.');
      return;
    }

    if ( !confirm( `Vuoi scaricare ${options.length} allegati?` ) ) return;
    */
    /*
    for ( const option of options ) {
      const idAllegato = option.value;
      const nomeFile = option.text;

      console.log( `Inizio download: ${nomeFile} (ID: ${idAllegato})` );

      try {
        await scaricaAllegato( idAllegato, nomeFile );
        await new Promise( resolve => setTimeout( resolve, 800 ) );
      } catch ( err ) {
        console.error( `Errore nel download di ${nomeFile}:`, err );
      }
    }
    */
    /*
    for ( let i = 0; i < options.length; i++ ) {
      const id = options[ i ].value;
      const nome = options[ i ].text.trim();

      console.log( `Richiedo file: ${nome}` );

      inviaFormMinimal( formOriginale, id );
      await new Promise( resolve => setTimeout( resolve, 2000 ) );
    }
  } )
} )
*/

// Funziona, ma non sui file con la virgola (bug di webArch)
/*
async function scaricaAllegato( id, filename ) {
  const form = document.getElementById( 'emailForm' );
  if ( !form ) throw new Error( "Form 'emailForm' non trovato" );

  const url = form.action;

  const fData = new FormData( form );

  fData.set( 'docPrincipaleId', id );
  fData.set( 'visualizzaAllegato', 'Visualizza' );

  const params = new URLSearchParams();
  for ( const pair of fData.entries() ) {
    params.append( pair[ 0 ], pair[ 1 ] );
  }

  const response = await fetch( url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },

    body: params.toString()
  } );

  if ( !response.ok ) throw new Error( 'Download fallito' );

  const blob = await response.blob();
  const blobUrl = window.URL.createObjectURL( blob );

  const a = document.createElement( 'a' );
  a.href = blobUrl;
  a.download = filename.trim();
  document.body.appendChild( a );
  a.click();
  document.body.removeChild( a );
  window.URL.revokeObjectURL( blobUrl );
}
*/
