# 🚀 Instructions Déploiement - Hostinger

## 📋 Fichier d'Export
- **ZIP** : `hostinger-export-20260508-194031.zip` (3.8 GB)
- **Généré** : 8 mai 2026 à 19:40

## 📤 Étapes de Déploiement

### 1. **Accéder à Hostinger**
- Connectez-vous à votre compte Hostinger
- Allez à **File Manager** (Gestionnaire de fichiers)

### 2. **Préparer le Dossier**
- Accédez au dossier **`public_html`**
- ⚠️ **Important** : Si le dossier contient du contenu existant, créez d'abord une sauvegarde

### 3. **Télécharger et Extraire**
- Téléchargez le fichier `hostinger-export-20260508-194031.zip`
- Extrayez le ZIP directement dans `public_html`
- Tous les fichiers doivent se retrouver à la racine de `public_html`

### 4. **Vérification**
Une fois extrait, vous devriez avoir une structure comme :
```
public_html/
├── index.html
├── assets/
│   ├── index-B0hNaPmW.js
│   └── ... (autres assets)
├── images/
│   ├── tatianedefreitaslogo/
│   └── filos/
└── videos/
    ├── avocats/
    ├── carnet-couturiere/
    └── ... (autres vidéos)
```

### 5. **Test**
- Allez à votre domaine : `https://votre-domaine.com`
- Vérifiez que toutes les pages s'affichent correctement
- Testez les vidéos (Avocats, Carnet d'une Couturière, etc.)
- Vérifiez le formulaire de contact

## ⚙️ Configuration

### DNS/CNAME (si nécessaire)
- Assurez-vous que votre domaine pointe vers Hostinger
- Cela prend généralement 24-48h pour être opérationnel

### Cache Navigateur
Si vous voyez une ancienne version du site après mise à jour :
- Videz le cache navigateur : `Ctrl+Shift+Delete` (ou `Cmd+Shift+Delete` sur Mac)
- Ou accédez à votre site en mode incognito

## 🎥 Optimisations Vidéos (optionnel)

Si le site semble chargement lent en raison des vidéos (3.8 GB total) :
- Les vidéos avocats sont en haute résolution (1080p+)
- Les posters MP4 d'avocats sont générés automatiquement
- Envisagez de compresser légèrement en production si nécessaire

## 📞 Support

Pour tout problème :
1. Vérifiez que tous les fichiers se retrouvent dans `public_html`
2. Vérifiez que les chemins des vidéos/images sont accessibles
3. Consultez les logs du navigateur (F12 → Console) pour les erreurs

## 🔄 Mises à jour Futures

Lors de prochaines mises à jour :
1. Regénérez la build : `npm run export:hostinger`
2. Téléchargez le nouveau ZIP
3. Videz `public_html` complètement ou remplacez les fichiers
4. Extrayez le nouveau ZIP
5. Testez à nouveau

---

**Portfolio** : Côme Roche - Vidéaste & Créatif  
**Dernière mise à jour** : 8 mai 2026
