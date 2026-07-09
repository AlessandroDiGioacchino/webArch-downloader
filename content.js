
window.addEventListener( 'load', () => {
  const tabellaAllegati = document.querySelector( 'table[id="row"]');
  const btnIndietro = document.querySelector(
    'input[name="btnIndietro"]'
  );

  const formOriginale = document.getElementById( 'emailForm' );
  console.log( 'Ciao' );

  if ( !tabellaAllegati || !btnIndietro ) {
    console.log( `Tabella allegati: ${tabellaAllegati}`);
    console.log( `Stampa Segnatura: ${btnIndietro}` );
    return;
  }

  const scaricaTuttiBtn = document.createElement( 'input' );
  scaricaTuttiBtn.type = 'button';
  scaricaTuttiBtn.value = 'Scarica tutti';
  scaricaTuttiBtn.className = 'submit';  // Come `visualizzaAllegato` di webArch
  scaricaTuttiBtn.style.marginLeft = '10px';
  scaricaTuttiBtn.style.backgroundColor = '#2ecc71';
  scaricaTuttiBtn.style.color = 'white';

  btnIndietro.parentNode.insertBefore(
    scaricaTuttiBtn, btnIndietro.nextSibling
  );

  scaricaTuttiBtn.addEventListener( 'click', async () => {
    const options = Array.from( selectAllegati.options );

    if ( options.length === 0 ) {
      alert( 'Nessun allegato trovato.');
      return;
    }

    if ( !confirm( `Vuoi scaricare ${options.length} allegati?` ) ) return;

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

    for ( let i = 0; i < options.length; i++ ) {
      const id = options[ i ].value;
      const nome = options[ i ].text.trim();

      console.log( `Richiedo file: ${nome}` );

      inviaFormMinimal( formOriginale, id );
      await new Promise( resolve => setTimeout( resolve, 2000 ) );
    }
  } )
} )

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

function inviaFormMinimal( formOriginale, idAllegato ) {
  const iframeName = 'ifrm_' + idAllegato + '_' + Date.now();
  const iframe = document.createElement( 'iframe' );
  iframe.name = iframeName;
  iframe.style.display = 'none';
  document.body.appendChild( iframe );

  const newForm = document.createElement( 'form' );
  newForm.method = 'POST';
  newForm.action = formOriginale.action;
  newForm.target = iframeName;
  newForm.style.display = 'none';

  const hiddenInputs = formOriginale.querySelectorAll( 'input[type="hidden"]');
  hiddenInputs.forEach( input => {
    const copy = document.createElement( 'input' );
    copy.type = 'hidden';
    copy.name = input.name;
    copy.value = input.value;
    newForm.appendChild( copy );
  } );

  const inputId = document.createElement( 'input' );
  inputId.type = 'hidden';
  inputId.name = 'docPrincipaleId';
  inputId.value = idAllegato;
  newForm.appendChild( inputId );


  const inputAction = document.createElement( 'input' );
  inputAction.type = 'hidden';
  inputAction.name = 'visualizzaAllegato';
  inputAction.value = 'Visualizza';
  newForm.appendChild( inputAction );

  document.body.appendChild( newForm );
  newForm.submit();

  setTimeout( () => {
    if ( document.body.contains( newForm ) )
      document.body.removeChild( newForm );

    if ( document.body.contains( iframe ) )
      document.body.removeChild( iframe );
  }, 15000 );
}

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
