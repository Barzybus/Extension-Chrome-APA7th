// Fichier : sidepanel.js - Gère l'affichage dans le panneau latéral

// Écoute les messages venant du script d'arrière-plan (background.js)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // On s'assure que le message est bien pour nous
  if (message.type === 'UPDATE_SIDEPANEL') {
    const data = message.data;

    // Masquer le message d'accueil et afficher le contenu
    document.getElementById('placeholder').style.display = 'none';
    document.getElementById('content-wrapper').style.display = 'block';

    // Mettre à jour le lien hypertexte avec le titre et l'URL de la page
    const pageLink = document.getElementById('page-link');
    pageLink.href = data.url;
    pageLink.textContent = data.title;

    // Mettre à jour le paragraphe du résumé
    const pageSummary = document.getElementById('page-summary');
    pageSummary.textContent = data.summary;

    // Mettre à jour la zone de texte avec la citation complète
    const citationOutput = document.getElementById('citation-output');
    citationOutput.value = data.citation;
  }
});