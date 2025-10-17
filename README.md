# Extension-Chrome-APA7th
# Citateur APA 7 & Résumé IA - Extension Chrome

Cette extension pour Google Chrome est un outil puissant conçu pour les étudiants, chercheurs et rédacteurs. Elle permet de sélectionner n'importe quel texte sur une page web pour générer instantanément une référence bibliographique au format APA 7ème édition et obtenir un résumé concis de la page, généré par une intelligence artificielle, afin de contextualiser la citation.

## ✨ Fonctionnalités

- **Citation Rapide** : Créez une référence APA 7 complète et une citation directe en un seul clic droit.
    
- **Résumé par IA** : Obtenez un résumé de la page web en 5 lignes maximum pour comprendre rapidement le contexte de votre source.
    
- **Panneau Latéral Intégré** : Toutes les informations (lien vers la source, résumé et citation) s'affichent dans un panneau latéral pratique.
    
- **Copie Automatique** : La référence et la citation sont automatiquement copiées dans votre presse-papiers, prêtes à être collées.
    
- **Détection Intelligente** : Tente de détecter automatiquement l'auteur et la date de publication à partir des métadonnées de la page.
    

## 🛠️ Installation

Pour utiliser cette extension, vous devez la charger manuellement dans Chrome en mode développeur. Suivez ces étapes attentivement.

### Étape 1 : Obtenir une clé d'API pour l'IA

L'extension utilise l'API de Google Gemini pour générer les résumés. Vous aurez besoin de votre propre clé d'API gratuite.

1. Rendez-vous sur [**Google AI Studio**](https://aistudio.google.com/ "null").
    
2. Connectez-vous avec votre compte Google.
    
3. Cliquez sur **"Get API key"** (Obtenir une clé API), puis sur **"Create API key in new project"**.
    
4. Copiez la clé API générée. **Conservez-la en lieu sûr et ne la partagez jamais.**
    

### Étape 2 : Configurer les fichiers de l'extension

1. Téléchargez ou clonez ce dépôt sur votre ordinateur.
    
2. Ouvrez le fichier `background.js` dans un éditeur de texte.
    
3. Repérez la ligne suivante (autour de la ligne 65) :
    
    ```
    const apiKey = "VOTRE_CLÉ_API_PERSONNELLE_A_COLLER_ICI";
    ```
    
4. Remplacez `"VOTRE_CLÉ_API_PERSONNELLE_A_COLLER_ICI"` par la clé API que vous avez copiée à l'étape 1.
    
5. Enregistrez le fichier `background.js`.
    

### Étape 3 : Charger l'extension dans Chrome

1. Ouvrez Google Chrome et accédez à l'adresse `chrome://extensions`.
    
2. Activez le **"Mode développeur"** en haut à droite de la page.
    
3. Cliquez sur le bouton **"Charger l'extension non empaquetée"**.
    
4. Sélectionnez le dossier complet de l'extension que vous avez téléchargé et configuré.
    
5. L'extension "Citateur APA 7" devrait maintenant apparaître dans votre liste d'extensions.
    

## 🚀 Utilisation

1. Naviguez sur n'importe quelle page web contenant l'information que vous souhaitez citer.
    
2. Surlignez le passage de texte exact avec votre souris.
    
3. Faites un clic droit sur le texte surligné.
    
4. Dans le menu qui apparaît, cliquez sur **"Créer une citation APA 7"**.
    

Le panneau latéral s'ouvrira automatiquement, affichant :

- Un lien cliquable vers la page source.
    
- Le résumé généré par l'IA.
    
- La référence et la citation complète, prêtes à être utilisées.
    

Une notification confirmera également que la citation a été copiée dans votre presse-papiers.

Fait avec ❤️ pour faciliter la recherche académique.