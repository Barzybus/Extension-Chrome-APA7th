// Fichier : background.js - Logique principale de l'extension (mis à jour)

// --- 1. Installation et Configuration initiale ---
chrome.runtime.onInstalled.addListener(() => {
  // Création du menu contextuel qui n'apparaît que lors de la sélection de texte
  chrome.contextMenus.create({
    id: "apa-cite",
    title: "Créer une citation APA 7",
    contexts: ["selection"]
  });
});

// --- 2. Gérer l'ouverture du panneau latéral ---
// Ouvre le panneau latéral quand on clique sur l'icône de l'extension dans la barre d'outils
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});

// --- 3. Gérer le clic sur le menu contextuel ---
chrome.contextMenus.onClicked.addListener((info, tab) => {
  // On vérifie que c'est bien notre menu qui a été cliqué
  if (info.menuItemId === "apa-cite") {
    // On ouvre le panneau latéral...
    chrome.sidePanel.open({ windowId: tab.windowId }, () => {
      // ...et une fois qu'il est ouvert, on lance le processus de citation
      executeCitationProcess(info.selectionText, tab);
    });
  }
});

// --- 4. Processus principal de création de citation ---
function executeCitationProcess(selectedText, tab) {
  // On exécute les scripts pour récupérer les métadonnées ET le contenu de la page en parallèle
  Promise.all([
    runScripting(tab.id, getPageMetadata),
    runScripting(tab.id, getPageContentForSummary)
  ]).then((results) => {
    const metadata = results[0];
    const pageContent = results[1];

    // On génère la citation et le résumé
    const citation = generateAPACitation(selectedText, tab, metadata);
    const summary = generateSummary(pageContent);

    // On envoie toutes les données au script du panneau latéral (sidepanel.js)
    chrome.runtime.sendMessage({
      type: 'UPDATE_SIDEPANEL',
      data: {
        url: tab.url,
        title: tab.title,
        summary: summary,
        citation: citation
      }
    });

    // On copie aussi la citation dans le presse-papiers et on notifie l'utilisateur
    copyToClipboard(tab.id, citation);
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icon128.png',
      title: 'Citation Créée !',
      message: 'La référence a été copiée et le contexte est dans le panneau latéral.'
    });

  }).catch(error => {
    console.error("Erreur lors de la récupération des données de la page:", error);
  });
}

// Fonction utilitaire pour exécuter un script dans l'onglet actif
function runScripting(tabId, funcToInject) {
  return new Promise((resolve, reject) => {
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      function: funcToInject,
    }, (injectionResults) => {
      if (chrome.runtime.lastError) return reject(chrome.runtime.lastError);
      resolve(injectionResults[0].result);
    });
  });
}

// --- 5. Fonctions qui seront injectées dans la page web ---

// Récupère les métadonnées (auteur, date)
function getPageMetadata() {
  let author = null;
  let publishedDate = null;
  const authorTag = document.querySelector('meta[name="author"], meta[property="author"]');
  if (authorTag) author = authorTag.content;
  const dateTag = document.querySelector('meta[property="article:published_time"], time[datetime]');
  if (dateTag) publishedDate = new Date(dateTag.content || dateTag.getAttribute('datetime'));
  if (!publishedDate || isNaN(publishedDate)) publishedDate = new Date();
  return { author, publishedDate: publishedDate.toISOString() };
}

// Récupère le contenu textuel principal de la page pour le résumé
function getPageContentForSummary() {
    const mainContent = document.querySelector('article, main, .post-content, .entry-content');
    let text = '';
    if (mainContent) {
        text = mainContent.innerText;
    } else {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = document.body.innerHTML;
        tempDiv.querySelectorAll('script, style, nav, footer, header').forEach(el => el.remove());
        text = tempDiv.innerText;
    }
    return text.replace(/\s\s+/g, ' ').trim();
}

// --- 6. Fonctions Utilitaires du Service Worker ---

// Génère un résumé simple à partir du contenu
function generateSummary(content) {
    if (!content) return "Impossible de générer un résumé pour cette page.";
    const shortContent = content.substring(0, 500);
    const lastPeriod = shortContent.lastIndexOf('.');
    return lastPeriod > 0 ? shortContent.substring(0, lastPeriod + 1) : shortContent + '...';
}

// Génère la citation au format APA 7
function generateAPACitation(quote, tab, metadata) {
  const pageTitle = tab.title;
  const pageUrl = tab.url;
  const authorName = metadata.author ? formatAuthor(metadata.author) : new URL(pageUrl).hostname.replace('www.', '');
  const date = new Date(metadata.publishedDate);
  const dateString = !isNaN(date) ? `${date.getFullYear()}, ${date.getDate()} ${date.toLocaleString('fr-FR', { month: 'long' })}` : 's. d.';
  const siteName = new URL(pageUrl).hostname.replace('www.', '');
  const reference = `${authorName}. (${dateString}). *${pageTitle}*. ${siteName}. ${pageUrl}`;
  return `Référence :\n${reference}\n\nCitation directe :\n"${quote}"`;
}

// Formate le nom de l'auteur
function formatAuthor(fullName) {
    if (!fullName) return '';
    const parts = fullName.trim().split(' ');
    if (parts.length === 1) return parts[0];
    const lastName = parts.pop();
    const initials = parts.map(name => name[0].toUpperCase() + '.').join(' ');
    return `${lastName}, ${initials}`;
}

// Copie du texte dans le presse-papiers
function copyToClipboard(tabId, text) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    function: (textToCopy) => {
      const el = document.createElement('textarea');
      el.value = textToCopy;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    },
    args: [text]
  });
}