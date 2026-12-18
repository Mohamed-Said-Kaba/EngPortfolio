// Section "Appels d'offres" : le cycle d'un package, les chiffres, et ce que j'ai fait sur chaque projet.
// Les chiffres viennent des cartouches (rédacteur) et des tableaux d'analyse ; ne rien ajouter sans source.
window.SITE = window.SITE || {};
window.SITE.tenders = {
  "steps": [
    {
      "id": "frame",
      "label": {
        "fr": "Cadrer",
        "en": "Frame"
      },
      "line": {
        "fr": "Base et critères de conception, conditions de site, plan des livrables",
        "en": "Design basis and criteria, site conditions, deliverables plan"
      }
    },
    {
      "id": "describe",
      "label": {
        "fr": "Décrire",
        "en": "Describe"
      },
      "line": {
        "fr": "Réquisitions : scope of work, spécifications, limites de prestation",
        "en": "Requisitions: scope of work, specifications, battery limits"
      }
    },
    {
      "id": "quantify",
      "label": {
        "fr": "Quantifier",
        "en": "Quantify"
      },
      "line": {
        "fr": "Métrés et bordereaux des quantités",
        "en": "Take-offs and bills of quantities"
      }
    },
    {
      "id": "choose",
      "label": {
        "fr": "Choisir",
        "en": "Select"
      },
      "line": {
        "fr": "Clarifications et analyse technique des offres",
        "en": "Clarifications and technical bid analysis"
      }
    },
    {
      "id": "control",
      "label": {
        "fr": "Contrôler",
        "en": "Control"
      },
      "line": {
        "fr": "Revue des notes et plans des fournisseurs et contractants (EPC), suivi des livrables",
        "en": "Review of supplier and EPC contractor notes and drawings, deliverables follow-up"
      }
    }
  ],
  "kpis": [
    {
      "value": "21",
      "label": {
        "fr": "réquisitions rédigées, génie civil, charpente et prestations",
        "en": "requisitions written: civil, steel and services"
      }
    },
    {
      "value": "8",
      "label": {
        "fr": "projets du groupe OCP",
        "en": "OCP Group projects"
      }
    },
    {
      "value": "14",
      "label": {
        "fr": "offres analysées techniquement",
        "en": "bids technically assessed"
      }
    },
    {
      "value": "23",
      "label": {
        "fr": "documents fournisseurs revus sur un seul package",
        "en": "supplier documents reviewed on one package"
      }
    }
  ],
  "rows": [
    {
      "project": {
        "fr": "Corridor de pipes de Safi (Existing site Safi to SPH Corridor)",
        "en": "Existing site Safi to SPH Corridor"
      },
      "steps": [
        "describe",
        "quantify",
        "choose"
      ],
      "note": {
        "fr": "8 réquisitions · 10 offres analysées sur deux packages",
        "en": "8 requisitions · 10 bids assessed on two packages"
      }
    },
    {
      "project": {
        "fr": "AHF1 Infra OSBL, Jorf Lasfar",
        "en": "AHF1 Infra OSBL, Jorf Lasfar"
      },
      "steps": [
        "frame",
        "describe",
        "quantify",
        "choose"
      ],
      "note": {
        "fr": "Base de conception et réquisitions · réponses aux soumissionnaires",
        "en": "Design basis and requisitions · answers to bidders"
      }
    },
    {
      "project": {
        "fr": "Jorf Lasfar : extension du stockage aval",
        "en": "Jorf Lasfar: downstream storage extension"
      },
      "steps": [
        "frame",
        "describe",
        "quantify"
      ],
      "note": {
        "fr": "Package convoyeurs · métré de classe 2 (environ 750 m³ de béton, 60 t d'acier)",
        "en": "Conveyor package · class 2 take-off (about 750 m³ of concrete, 60 t of steel)"
      }
    },
    {
      "project": {
        "fr": "Extension de la mine de Boucraa",
        "en": "Boucraa mine extension"
      },
      "steps": [
        "frame",
        "describe",
        "quantify",
        "choose"
      ],
      "note": {
        "fr": "Package manutention · offres de 4 laboratoires géotechniques",
        "en": "Handling package · bids from 4 geotechnical labs"
      }
    },
    {
      "project": {
        "fr": "Pipeline d'acide phosphorique (PA Acid Pipeline: MPH to SPH)",
        "en": "PA Acid Pipeline: MPH to SPH"
      },
      "steps": [
        "describe",
        "control"
      ],
      "note": {
        "fr": "Réquisition du package EPC · revue du basic design",
        "en": "EPC package requisition · basic design review"
      }
    },
    {
      "project": {
        "fr": "TSP Handling & Storage, Jorf Lasfar",
        "en": "TSP Handling & Storage, Jorf Lasfar"
      },
      "steps": [
        "describe",
        "control"
      ],
      "note": {
        "fr": "Suivi topographique · revue de 23 documents de fondations",
        "en": "Topographic survey · review of 23 foundation documents"
      }
    },
    {
      "project": {
        "fr": "Unité de séchage (MPH Drying unit)",
        "en": "MPH Drying unit"
      },
      "steps": [
        "describe"
      ],
      "note": {
        "fr": "Clôture de la zone de stockage",
        "en": "Fence of the storage area"
      }
    },
    {
      "project": {
        "fr": "Unité d'acide sulfurique (MPH SAP)",
        "en": "MPH SAP (Sulfuric Acid Plant)"
      },
      "steps": [
        "control"
      ],
      "note": {
        "fr": "Intérim du chef de projet génie civil : suivi des livrables fournisseurs",
        "en": "Acting civil lead: follow-up of supplier deliverables"
      }
    }
  ]
};
