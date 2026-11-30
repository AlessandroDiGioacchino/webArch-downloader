
window.addEventListener( 'load', () => {
  const numProtocollo = document.querySelector(
    '#protocollo > div.top > table > tbody > tr > td.top_left > strong'
  ).innerText;

  const segnaturaBtn = document.querySelector(
    'input[name="btnStampaSegnaturaProtocollo"]'
  );

  const downloadSelector = 'a[href*="downloadDocumentoPrincipale"],' +
    'a[href*="downloadAllegatoId"]';

  const links = document.querySelectorAll( downloadSelector );

  if ( links.length <= 1 ) return;

  const downloadAllBtn = document.createElement( 'input' );
  downloadAllBtn.type = 'button';
  downloadAllBtn.value = `Scarica tutti (${links.length})`;
  downloadAllBtn.className = 'submit';  // Come `visualizzaAllegato` di webArch
  downloadAllBtn.style.marginLeft = '5px';
  downloadAllBtn.style.backgroundColor = '#2ecc71';
  downloadAllBtn.style.color = 'white';

  segnaturaBtn.parentNode.insertBefore(
    downloadAllBtn, segnaturaBtn.nextSibling
  );

  downloadAllBtn.addEventListener( 'click', async () => {
    if ( !confirm( `Vuoi scaricare ${links.length} allegati?` ) ) return;

    downloadAllBtn.disabled = true;

    try {
      const zip = new JSZip();

      for ( const link of links ) {
        if ( link.innerText.includes( ',' ) ) {
          alert(
            `Virgola in ${link.innerText}: `
            + 'non è possibile procedere al download degli allegati'
          );

          return;
        }

        const attachment = await fetchAttachment( link );
        if ( zip.file( attachment.name ) ) {
          attachment.name = changeDuplicatedFilename( attachment.name );
        }
        zip.file( attachment.name, attachment.blob );
      }

      const archive = await zip.generateAsync({
        type: 'blob',
        compression: 'DEFLATE'
      });

      downloadBlob( archive, `Allegati prot. ${numProtocollo}.zip` );
    } catch ( error ) {
      console.error( 'Creazione ZIP fallita:', error );
    } finally {
      downloadAllBtn.disabled = false;
    }
  } );
} );

async function fetchAttachment( link ) {
  const response = await fetch( link.href );

  if ( !response.ok ) {
    throw new Error(
      `Download fallito: HTTP ${response.status}`
    );
  }

  const blob = await response.blob();

  const contentDisposition = (
    response.headers.get( 'Content-Disposition' ).split( ';' )
  );

  const filename = getFilename( contentDisposition );

  return {
    name: filename,
    blob
  };
}

function getFilename( contentDisposition ) {
  const filenameToTrim = contentDisposition.find(
    s => s.includes( 'filename' )
  );

  const filenameArray = filenameToTrim.split( '=' );
  return filenameArray[ 1 ];
}

function changeDuplicatedFilename( attachmentName ) {
  const lastDotIndex = attachmentName.lastIndexOf( '.' );
  let filename = attachmentName.slice( 0, lastDotIndex );
  const extension = attachmentName.slice( lastDotIndex );

  filename += '-timbrato';
  const newAttachmentName = filename + extension;
  return newAttachmentName;
}

function downloadBlob( blob, fileName ) {
  const url = URL.createObjectURL( blob );
  const anchor = document.createElement( 'a' );

  anchor.href = url;
  anchor.download = fileName;
  anchor.style.display = 'none';

  document.body.appendChild( anchor );
  anchor.click();
  anchor.remove();

  setTimeout( () => URL.revokeObjectURL( url ), 5_000 );
}
