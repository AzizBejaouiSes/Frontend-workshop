# Tableau de bord Marketing & Analyse Prédictive

Projet réalisé dans le cadre des **ateliers notés (Contrôle Continu)** — Workshop Frontend Tableau de Bord Marketing et Workshop Création d'un Tableau de Bord avec Framework JS et Machine Learning pour l'Analyse Prédictive.

**Stack :** React 18 + TypeScript, Vite, Recharts, Tailwind CSS, Lucide React, Axios.

---

## Objectifs atteints

### Workshop 1 — Tableau de bord Marketing

- **Vue d'ensemble** : résumé des KPI clés (visiteurs, conversions, taux de conversion, revenu, taux de rebond, CPA), indicateurs en temps réel, comparaison vs période précédente.
- **Analyse du trafic** : graphique d’évolution du trafic (ligne), répartition par canal (camembert), top pages visitées (barres horizontales).
- **Performance des campagnes** : ROI par campagne, coût d’acquisition, taux de conversion (tableau).
- **Engagement** : taux de rebond, durée moyenne de session, pages par session (intégrés aux KPI et tableaux).
- **Responsive** : adaptation mobile/tablette/desktop, menu hamburger sur mobile, disposition flexible.
- **Dataset** : structure conforme au sujet (`kpis`, `traffic`, `channels` + campagnes, sources, localisations).

### Workshop 2 — Framework JS et Machine Learning (Analyse Prédictive)

- **Analyse prédictive** : module de prévision du trafic par **régression linéaire** (méthode des moindres carrés) implémentée en JavaScript.
- Graphique **Réel vs Prédit** avec visualisation des 7 prochains jours.
- Intégration dans le même tableau de bord (Framework JS moderne + ML côté client).

---

## Structure du projet

```
src/
├── components/
│   ├── layout/        (Header, Sidebar)
│   └── dashboard/     (KpiCards, TrafficChart, ChannelChart, CampaignTable,
│                        SourceTable, LocationMap, TopPagesChart, PredictiveChart)
├── pages/              (Dashboard)
├── services/           (api.ts, marketingData.ts — dataset d'exemple)
├── styles/             (variables.css, global.css)
└── utils/              (predictiveML.ts — régression linéaire pour prédictions)
```

---

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

---

## Build production

```bash
npm run build
npm run preview
```

---

## Fonctionnalités techniques

- **Filtre par période** : Aujourd'hui, 7 / 30 / 90 derniers jours, personnalisé (UI prête).
- **Mode sombre** : bascule dans le header.
- **Sidebar** : repliable, menu hamburger sur mobile.
- **Données** : `src/services/marketingData.ts` — format conforme au sujet (kpis, traffic, channels, etc.).

Bon travail,  
Étudiant — Ateliers CC (02–03 février 2026)
