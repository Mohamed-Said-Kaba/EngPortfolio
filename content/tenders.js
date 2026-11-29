// Section "Appels d'offres" : le cycle d'un package, les chiffres, et ce que j'ai fait sur chaque projet.
// Les chiffres viennent des cartouches (rédacteur) et des tableaux d'analyse ; ne rien ajouter sans source.
window.SITE = window.SITE || {};
window.SITE.tenders = {
  "steps": [
    { "id": "frame", "label": { "fr": "Cadrer", "en": "Frame" }, "line": { "fr": "Base et critères de conception, conditions de site, plan des livrables", "en": "Design basis and criteria, site conditions, deliverables plan" } },
    { "id": "describe", "label": { "fr": "Décrire", "en": "Describe" }, "line": { "fr": "Réquisitions : périmètre, spécifications, limites de prestation", "en": "Requisitions: scope, specifications, battery limits" } },
    { "id": "quantify", "label": { "fr": "Quantifier", "en": "Quantify" }, "line": { "fr": "Bordereaux des prix et métrés", "en": "Bills of quantities and take-offs" } },
    { "id": "choose", "label": { "fr": "Choisir", "en": "Select" }, "line": { "fr": "Clarifications et analyse technique des offres", "en": "Clarifications and technical bid analysis" } },
    { "id": "control", "label": { "fr": "Contrôler", "en": "Control" }, "line": { "fr": "Revue des notes et plans des fournisseurs, suivi des livrables", "en": "Review of supplier notes and drawings, deliverables follow-up" } }
  ],
  "kpis": [
    { "value": "21", "label": { "fr": "réquisitions rédigées, génie civil, charpente et prestations", "en": "requisitions written: civil, steel and services" } },
    { "value": "8", "label": { "fr": "projets du groupe OCP", "en": "OCP Group projects" } },
    { "value": "14", "label": { "fr": "offres analysées techniquement", "en": "bids technically assessed" } },
    { "value": "23", "label": { "fr": "documents fournisseurs revus sur un seul package", "en": "supplier documents reviewed on one package" } }
  ],
  "rows": [
    { "project": { "fr": "Corridor Safi : site existant vers SPH", "en": "Safi corridor: existing site to SPH" }, "steps": ["describe", "quantify", "choose"], "note": { "fr": "8 réquisitions (génie civil, charpente, clôture, décapage, topographie, laboratoire) · 10 offres analysées sur deux packages", "en": "8 requisitions (civil, steel, fencing, stripping, survey, laboratory) · 10 bids assessed on two packages" } },
    { "project": { "fr": "AHF1 Infra OSBL, Jorf Lasfar", "en": "AHF1 Infra OSBL, Jorf Lasfar" }, "steps": ["frame", "describe", "quantify", "choose"], "note": { "fr": "Base et critères de conception · génie civil, charpente, géotechnique, géoscan, topographie, bureau de contrôle · réponses aux soumissionnaires", "en": "Design basis and criteria · civil, steel, geotechnical, geoscan, survey, checking engineer · replies to bidders" } },
    { "project": { "fr": "Jorf Lasfar : extension du stockage aval", "en": "Jorf Lasfar: downstream storage extension" }, "steps": ["frame", "describe", "quantify"], "note": { "fr": "Package convoyeurs, génie civil et charpente · métré de classe 2 : environ 750 m³ de béton et 60 t d'acier", "en": "Conveyor package, civil and steel · class 2 take-off: about 750 m³ of concrete and 60 t of steel" } },
    { "project": { "fr": "Extension de la mine de Boucraa", "en": "Boucraa mine extension" }, "steps": ["frame", "describe", "quantify", "choose"], "note": { "fr": "Package manutention (convoyeurs, tours de transfert) · offres de 4 laboratoires géotechniques · plan des livrables de la discipline", "en": "Handling package (conveyors, transfer towers) · bids from 4 geotechnical labs · discipline deliverables plan" } },
    { "project": { "fr": "Pipeline d'acide Mzinda - Safi", "en": "Mzinda - Safi acid pipeline" }, "steps": ["describe", "control"], "note": { "fr": "Réquisition génie civil, structure et architecture du package EPC · revue du basic design", "en": "Civil, structural and architectural requisition for the EPC package · basic design review" } },
    { "project": { "fr": "TSP Handling & Storage, Jorf Lasfar", "en": "TSP Handling & Storage, Jorf Lasfar" }, "steps": ["describe", "control"], "note": { "fr": "Suivi topographique · revue des fondations de trois convoyeurs (23 documents)", "en": "Topographic survey · review of three conveyors' foundations (23 documents)" } },
    { "project": { "fr": "Unité de séchage, Mzinda", "en": "Drying unit, Mzinda" }, "steps": ["describe"], "note": { "fr": "Clôture métallique et poste de garde de la zone de stockage", "en": "Steel fence and guard post for the storage area" } },
    { "project": { "fr": "Unité d'acide sulfurique, Mzinda", "en": "Sulfuric acid plant, Mzinda" }, "steps": ["control"], "note": { "fr": "Intérim du chef de projet génie civil : suivi, validation ou rejet des livrables des fournisseurs", "en": "Acting civil lead: follow-up, approval or rejection of supplier deliverables" } }
  ]
};
