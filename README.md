# 🚩 Application de Démonstration Laravel Pennant

Cette application Laravel simplifiée démontre l'utilisation de **Laravel Pennant** pour gérer les feature flags (drapeaux de fonctionnalité) avec une interface visuelle interactive.

## 📖 Qu'est-ce que Laravel Pennant ?

**Laravel Pennant** est un package officiel Laravel qui permet de gérer les **feature flags** dans votre application. Les feature flags permettent de :

- ✅ Activer ou désactiver des fonctionnalités sans déployer de nouveau code
- 🎯 Tester de nouvelles fonctionnalités sur un sous-ensemble d'utilisateurs
- 🔄 Faire des déploiements progressifs (rollout progressif)
- 🛡️ Désactiver rapidement une fonctionnalité en cas de problème
- 🧪 Tester des fonctionnalités en production avec un groupe d'utilisateurs

## 🎯 Objectif de cette Application

Cette application a été **simplifiée au maximum** pour se concentrer uniquement sur la démonstration de Laravel Pennant. Elle permet de :

1. **Voir visuellement** l'impact des feature flags sur l'interface
2. **Activer/désactiver** des feature flags en temps réel
3. **Comprendre** comment implémenter des feature flags dans Laravel

## 🚀 Installation

### Prérequis

- PHP 8.2 ou supérieur
- Composer
- Base de données (SQLite, MySQL, PostgreSQL)

### Étapes d'installation

1. **Cloner le repository** (si nécessaire)
   ```bash
   git clone <repository-url>
   cd laravel-pennant
   ```

2. **Installer les dépendances**
   ```bash
   composer install
   npm install
   ```

3. **Configurer l'environnement**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Configurer la base de données**
   
   Éditez le fichier `.env` et configurez votre base de données :
   ```env
   DB_CONNECTION=sqlite
   # ou
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=laravel_pennant
   DB_USERNAME=root
   DB_PASSWORD=
   ```

5. **Exécuter les migrations**
   ```bash
   php artisan migrate
   ```

6. **Compiler les assets frontend**
   ```bash
   npm run build
   # ou pour le développement avec hot reload
   npm run dev
   ```

7. **Lancer le serveur de développement**
   ```bash
   php artisan serve
   ```

8. **Ouvrir dans le navigateur**
   ```
   http://localhost:8000
   ```

## 🎨 Feature Flags de Démonstration

Cette application inclut 4 feature flags de démonstration :

### 1. 🎨 `nouveau-design`
- **Effet** : Change la couleur du thème principal
- **Visuel** : Ajoute une bordure bleue aux sections et change la couleur du titre

### 2. ✨ `fonctionnalite-beta`
- **Effet** : Affiche/masque une section spéciale "Beta"
- **Visuel** : Une section avec un gradient violet apparaît/disparaît

### 3. 🌙 `mode-sombre`
- **Effet** : Active un thème sombre pour toute l'interface
- **Visuel** : Fond sombre, texte clair, sections avec fond sombre

### 4. 💎 `bouton-premium`
- **Effet** : Affiche/masque un bouton premium stylisé
- **Visuel** : Un bouton avec gradient rose apparaît/disparaît

## 💻 Structure du Code

### Définition des Feature Flags

Les feature flags sont définis dans `app/Providers/AppServiceProvider.php` :

```php
use Laravel\Pennant\Feature;

Feature::define('nouveau-design', function ($user) {
    return false; // Par défaut désactivé
});
```

### Utilisation dans le Contrôleur

Dans `app/Http/Controllers/PennantDemoController.php` :

```php
use Laravel\Pennant\Feature;

// Vérifier si un feature flag est actif
$isActive = Feature::for($user)->active('nouveau-design');

// Activer un feature flag
Feature::for($user)->activate('nouveau-design');

// Désactiver un feature flag
Feature::for($user)->deactivate('nouveau-design');
```

### Utilisation dans les Composants React

Dans `resources/js/pages/pennant-demo.tsx` :

```tsx
{features['mode-sombre'] && (
    <div>Contenu affiché uniquement si le mode sombre est activé</div>
)}
```

## 🔧 Configuration

### Configuration de Pennant

Le fichier de configuration se trouve dans `config/pennant.php`. Par défaut, Pennant utilise la base de données pour stocker les valeurs des feature flags.

### Table de Base de Données

Pennant crée une table `features` pour stocker les valeurs des feature flags. Cette table est créée automatiquement lors de l'exécution des migrations.

## 📁 Structure Simplifiée de l'Application

```
laravel-pennant/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── PennantDemoController.php  # Contrôleur principal
│   └── Providers/
│       └── AppServiceProvider.php          # Définition des feature flags
├── config/
│   └── pennant.php                         # Configuration de Pennant
├── database/
│   └── migrations/
│       └── *_create_features_table.php     # Migration de Pennant
├── resources/
│   └── js/
│       └── pages/
│           └── pennant-demo.tsx           # Composant React principal
└── routes/
    └── web.php                             # Routes simplifiées
```

## 🎓 Comment Utiliser l'Interface

1. **Accéder à l'application** : Ouvrez `http://localhost:8000` dans votre navigateur

2. **Voir l'état des feature flags** : La section "Contrôles des Feature Flags" affiche tous les feature flags avec leur état actuel

3. **Activer/Désactiver un feature flag** : Cliquez sur le bouton "Activer" ou "Désactiver" à côté de chaque feature flag

4. **Observer les changements visuels** : La "Zone de Démonstration" change immédiatement selon les feature flags activés

## 🔍 Exemples de Code

### Exemple 1 : Feature Flag Simple

```php
// Dans AppServiceProvider.php
Feature::define('nouvelle-fonctionnalite', function ($user) {
    return false; // Désactivé par défaut
});

// Dans un contrôleur
if (Feature::for($user)->active('nouvelle-fonctionnalite')) {
    // Code de la nouvelle fonctionnalité
}
```

### Exemple 2 : Feature Flag Conditionnel

```php
Feature::define('fonctionnalite-premium', function ($user) {
    // Actif uniquement pour les utilisateurs premium
    return $user && $user->is_premium;
});
```

### Exemple 3 : Feature Flag avec Rollout Progressif

```php
Feature::define('nouvelle-interface', function ($user) {
    // Actif pour 50% des utilisateurs
    return hash('sha256', $user->id) % 100 < 50;
});
```

## 🧹 Simplifications Apportées

Pour se concentrer sur Laravel Pennant, cette application a été simplifiée :

- ✅ **Pas d'authentification complexe** : Utilise un utilisateur de démonstration automatique
- ✅ **React avec Inertia** : Interface moderne et réactive avec React et Inertia.js
- ✅ **Une seule page** : Page de démonstration unique
- ✅ **Tailwind CSS** : Styles avec Tailwind pour une interface moderne
- ✅ **Base de données minimale** : Seulement la table `features` de Pennant

## 📚 Ressources

- [Documentation officielle de Laravel Pennant](https://laravel.com/docs/pennant)
- [Laravel Documentation](https://laravel.com/docs)

## 🤝 Contribution

Cette application est une démonstration simplifiée. N'hésitez pas à l'étendre avec vos propres feature flags et fonctionnalités !

## 📝 Licence

Cette application de démonstration est fournie à titre éducatif.
