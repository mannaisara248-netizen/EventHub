# EventHub

Application Angular 22 de gestion et de réservation des événements des clubs étudiants (mini-projet, ISET Radès, 2026-2027).

## Lancement

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200. Pour compiler : `npm run build`.

## Comptes de démonstration

| Rôle | E-mail | Mot de passe |
|---|---|---|
| Étudiant | etudiant@iset.tn | etudiant123 |
| Organisateur | club@iset.tn | club123 |

L'authentification est simulée côté client : elle ne constitue pas une sécurité réelle. Les données sont en mémoire et sont réinitialisées au rechargement de la page.

## Exigences

| Code | Fonctionnalité | État |
|---|---|---|
| EF-01 | Structure générale | Réalisé |
| EF-02 | Liste des événements | Réalisé |
| EF-03 | Recherche, filtres et tri | Réalisé |
| EF-04 | Détail d'un événement | Réalisé |
| EF-05 | Connexion et protection des routes | Réalisé |
| EF-06 | Réservation de places | Réalisé |
| EF-07 | Mes réservations | Réalisé |
| EF-08 | Création d'un événement | Réalisé |
| EF-09 | Page introuvable | Réalisé |
| EF-10 | Bonus | Non réalisé |

## Difficultés rencontrées

- Au début, j'ai eu des difficultés avec le routage : comprendre comment déclarer les routes et passer d'une page à l'autre. J'ai ensuite compris le rôle de `router-outlet`, des paramètres de route, du lazy loading et des guards.

## Captures d'écran

![Liste](docs/liste.png)
![Détail](docs/detail.png)
![Réservation](docs/reservation.png)
![Création](docs/creation.png)