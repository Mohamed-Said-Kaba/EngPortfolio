// Projets réels, classés par employeur. Textes bilingues { fr, en }.
// "role" : ce que j'ai fait moi-même (vérifié sur les cartouches des documents).
// "images" : à remplir plus tard avec des visuels retraités (aucun document client brut).
window.SITE = window.SITE || {};
window.SITE.projects = {
  "groups": [
    {
      "org": "Cap Ingénierie International",
      "line": { "fr": "Bureau d'études structure, Casablanca · depuis septembre 2026", "en": "Structural design office, Casablanca · since September 2026" },
      "items": [
        {
          "id": "mrm",
          "icon": "building",
          "title": { "fr": "Médina Royal Mansour, Marrakech", "en": "Medina Royal Mansour, Marrakech" },
          "where": { "fr": "Projet d'envergure à usages mixtes · plusieurs blocs béton armé", "en": "Large mixed-use development · several reinforced concrete blocks" },
          "period": { "fr": "Depuis sept. 2026", "en": "Since Sept. 2026" },
          "summary": {
            "fr": "Des bâtiments en béton armé conçus pour résister au séisme, suivis du modèle de calcul jusqu'aux plans d'exécution et au chantier.",
            "en": "Reinforced concrete buildings designed to withstand earthquakes, followed from the analysis model to execution drawings and the site."
          },
          "role": {
            "fr": [
              "Modèles sismiques RPS 2011 sous Robot, dimensionnement EC2 de plusieurs blocs en parallèle.",
              "Dalle de transfert : flexion, flèche et poinçonnement.",
              "Plans d'exécution, réponses aux remarques du bureau de contrôle avec le chef de projet.",
              "Cohérence entre la maquette Revit et le modèle de calcul, interfaces avec les autres lots."
            ],
            "en": [
              "RPS 2011 seismic models in Robot, EC2 design of several blocks in parallel.",
              "Transfer slab: bending, deflection and punching shear.",
              "Execution drawings, replies to the checking engineer's comments with the project manager.",
              "Consistency between the Revit model and the analysis model, interfaces with other trades."
            ]
          },
          "tags": ["RPS 2011", "EC2", "Robot", "Revit"]
        }
      ]
    },
    {
      "org": "JESA (OCP / Worley)",
      "line": { "fr": "Ingénierie du groupe OCP · août 2024 à juillet 2026", "en": "OCP Group engineering · August 2024 to July 2026" },
      "items": [
        {
          "id": "sph",
          "icon": "bridge",
          "title": { "fr": "Corridor Safi : site existant vers Safi Phosphate Hub", "en": "Safi corridor: existing site to Safi Phosphate Hub" },
          "where": { "fr": "Programme SP2M · Safi", "en": "SP2M programme · Safi" },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Un couloir de plusieurs kilomètres où passent les canalisations entre l'ancien site et le nouveau hub : ponts de tuyauteries, supports au sol, fosses de relevage.",
            "en": "A multi-kilometre corridor carrying pipelines between the existing site and the new hub: pipe bridges, ground supports, sump pits."
          },
          "role": {
            "fr": [
              "Modélisation, chargement et calcul sous Robot des pipe bridges, des sleepers et des supports en T.",
              "Notes de calcul de fosses de relevage enterrées (poussée des terres, étanchéité).",
              "Rédaction de 8 dossiers d'appel d'offres : génie civil, charpente, clôture, décapage, topographie, laboratoire, géotechnique.",
              "Analyse technique de 10 offres sur deux packages."
            ],
            "en": [
              "Modelling, loading and Robot analysis of pipe bridges, sleepers and T-supports.",
              "Calculation notes for buried sump pits (earth pressure, watertightness).",
              "Wrote 8 tender packages: civil, steel, fencing, stripping, survey, laboratory, geotechnics.",
              "Technical evaluation of 10 bids on two packages."
            ]
          },
          "tags": ["Pipe bridges", "Sleepers", "Robot", "EC2 / EC3", "ITB / TBE"]
        },
        {
          "id": "sap",
          "icon": "truss",
          "title": { "fr": "Zone de stockage de soufre (MPH SAP), Mzinda", "en": "Sulphur storage area (MPH SAP), Mzinda" },
          "where": { "fr": "Programme SP2M · Mzinda Phosphate Hub", "en": "SP2M programme · Mzinda Phosphate Hub" },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Les ouvrages autour des réservoirs de soufre : plateformes, escaliers de franchissement, pipe rack, fosse de relevage et fondation de pompe.",
            "en": "The structures around the sulphur tanks: platforms, crossover stairs, pipe rack, sump pit and pump foundation."
          },
          "role": {
            "fr": [
              "Rédacteur des notes de calcul : plateforme PTF01 (charpente et fondations), crossover, plateformes d'accès, pipe rack PR01, fosse de relevage, fondation de pompe.",
              "Spécifications de construction et de peinture de la charpente, annexes d'appel d'offres.",
              "Intérim du chef de projet génie civil : suivi des livrables des fournisseurs, vérification des notes et plans, validation ou rejet."
            ],
            "en": [
              "Author of the calculation notes: PTF01 platform (steel and foundations), crossover, access platforms, PR01 pipe rack, sump pit, pump foundation.",
              "Steel construction and painting specifications, tender annexes.",
              "Acting civil lead: followed suppliers' deliverables, checked their notes and drawings, approved or rejected them."
            ]
          },
          "tags": ["Pipe rack", "EC3", "EC2", "VDR"]
        },
        {
          "id": "dry",
          "icon": "beam",
          "title": { "fr": "Unité de séchage : stockage de 4 sécheurs rotatifs", "en": "Drying unit: storage of 4 rotary dryers" },
          "where": { "fr": "Programme SP2M · Mzinda", "en": "SP2M programme · Mzinda" },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Quatre cylindres de 185 tonnes devaient attendre leur montage sur une dalle provisoire non armée. Il fallait les supporter sans risque.",
            "en": "Four 185-tonne cylinders had to wait for erection on an unreinforced temporary slab. They had to be supported safely."
          },
          "role": {
            "fr": [
              "Auteur de la note de calcul (IFC) : charpente métallique sous les selles, platines et ancrages, radier en béton armé neuf.",
              "Rédaction du dossier d'appel d'offres de la clôture de la zone de stockage."
            ],
            "en": [
              "Author of the calculation note (IFC): steel frame under the saddles, base plates and anchors, new reinforced concrete mat.",
              "Wrote the tender package for the storage area fencing."
            ]
          },
          "tags": ["STAAD / Mat3D", "EC2 / EC3", "Ancrages"]
        },
        {
          "id": "cms",
          "icon": "water",
          "title": { "fr": "Pipeline d'acide phosphorique Mzinda - Safi", "en": "Mzinda - Safi phosphoric acid pipeline" },
          "where": { "fr": "Environ 96 km · stations de pompage, de vannes et terminale", "en": "About 96 km · pumping, valve and terminal stations" },
          "period": "2025 - 2026",
          "summary": {
            "fr": "L'un des plus grands projets du programme : une conduite enterrée qui transporte l'acide de Mzinda jusqu'à Safi.",
            "en": "One of the largest projects in the programme: a buried line carrying acid from Mzinda to Safi."
          },
          "role": {
            "fr": [
              "Conception conceptuelle côté maître d'ouvrage, suivi des concepteurs, réunions de coordination.",
              "Suivi et contrôle de la maquette 3D des stations.",
              "Revue des plans de basic design de génie civil (vent, agressivité acide, fondations de pompes), base du premier bordereau de prix.",
              "Rédaction de la réquisition génie civil, structure et architecture du package EPC."
            ],
            "en": [
              "Owner-side conceptual design, follow-up of the designers, coordination meetings.",
              "Follow-up and checking of the stations' 3D model.",
              "Review of the civil basic design drawings (wind, acid exposure, pump foundations), basis of the first bill of quantities.",
              "Wrote the civil, structural and architectural requisition for the EPC package."
            ]
          },
          "tags": ["Owner's engineer", "Basic design", "Navisworks", "EPC"]
        },
        {
          "id": "lph",
          "icon": "building",
          "title": { "fr": "Bâtiments du PFC Laâyoune", "en": "Laayoune PFC buildings" },
          "where": { "fr": "Phosboucraa · clinique, caserne de pompiers, ateliers et vestiaires", "en": "Phosboucraa · clinic, fire station, workshops and changing rooms" },
          "period": "2025",
          "summary": {
            "fr": "Les bâtiments de vie autour de l'usine, en béton armé, avec une charpente métallique pour la caserne.",
            "en": "The support buildings around the plant, in reinforced concrete, with a steel frame for the fire station."
          },
          "role": {
            "fr": [
              "Modélisation des trois bâtiments sous Robot.",
              "Carnets de ferraillage des poutres : plus de 500 pages (BAEL, RPS 2011).",
              "Révision de l'ensemble des plans structure : fondations, planchers, détails, charpente."
            ],
            "en": [
              "Robot models of the three buildings.",
              "Beam reinforcement books: over 500 pages (BAEL, RPS 2011).",
              "Revision of all structural drawings: foundations, floors, details, steel frame."
            ]
          },
          "tags": ["Robot", "BAEL", "RPS 2011", "Plans"]
        },
        {
          "id": "boucraa",
          "icon": "road",
          "title": { "fr": "Extension de la mine de Boucraa", "en": "Boucraa mine expansion" },
          "where": { "fr": "Phosboucraa · convoyeurs et tours de transfert", "en": "Phosboucraa · conveyors and transfer towers" },
          "period": "2025 - 2026",
          "summary": {
            "fr": "De nouvelles bandes transporteuses et tours de transfert pour acheminer le minerai, sur fondations béton et charpentes.",
            "en": "New conveyors and transfer towers to move the ore, on concrete foundations and steel frames."
          },
          "role": {
            "fr": [
              "Réquisition et bordereau du package génie civil et structure de la manutention.",
              "Analyse technique des offres géotechniques.",
              "Planification des tâches et livrables de la discipline (DTDP)."
            ],
            "en": [
              "Requisition and bill of quantities for the handling civil and structural package.",
              "Technical evaluation of the geotechnical bids.",
              "Planning of the discipline's tasks and deliverables (DTDP)."
            ]
          },
          "tags": ["ITB", "TBE", "DTDP"]
        },
        {
          "id": "jorf",
          "icon": "truss",
          "title": { "fr": "Jorf Lasfar : extension du stockage aval", "en": "Jorf Lasfar: downstream storage expansion" },
          "where": { "fr": "Package convoyeurs · génie civil et charpente", "en": "Conveyor package · civil and steel" },
          "period": "2025",
          "summary": {
            "fr": "Pour stocker plus de produit, de nouveaux convoyeurs et une tour de transfert, à confier à des entreprises.",
            "en": "To store more product, new conveyors and a transfer tower, to be awarded to contractors."
          },
          "role": {
            "fr": [
              "Dossiers d'appel d'offres génie civil et charpente : réquisitions, spécifications, limites de prestation, bordereaux.",
              "Métré de classe 2 des fondations : environ 750 m³ de béton et 60 t d'acier."
            ],
            "en": [
              "Civil and steel tender packages: requisitions, specifications, battery limits, bills of quantities.",
              "Class 2 take-off of the foundations: about 750 m³ of concrete and 60 t of rebar."
            ]
          },
          "tags": ["ITB", "BOQ", "MTO"]
        },
        {
          "id": "tsp",
          "icon": "chart",
          "title": { "fr": "TSP Handling & Storage, Jorf Lasfar", "en": "TSP Handling & Storage, Jorf Lasfar" },
          "where": { "fr": "Silos, tour de transfert, clôture", "en": "Silos, transfer tower, fencing" },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Le stockage et le transport de l'engrais TSP, conçus par des fournisseurs et vérifiés par l'ingénierie.",
            "en": "Storage and conveying of TSP fertiliser, designed by suppliers and checked by the engineering team."
          },
          "role": {
            "fr": [
              "Revue et commentaires des notes de calcul et plans des fournisseurs : silo, tour de transfert, clôture.",
              "Dossier d'appel d'offres du suivi topographique."
            ],
            "en": [
              "Review and comments on suppliers' calculation notes and drawings: silo, transfer tower, fencing.",
              "Tender package for the survey follow-up."
            ]
          },
          "tags": ["VDR", "ITB"]
        },
        {
          "id": "ahf",
          "icon": "soil",
          "title": { "fr": "AHF1 Infra OSBL, Jorf Lasfar", "en": "AHF1 Infra OSBL, Jorf Lasfar" },
          "where": { "fr": "Pipe racks et fondations autour d'une usine d'acide fluorhydrique", "en": "Pipe racks and foundations around a hydrofluoric acid plant" },
          "period": "2025",
          "summary": {
            "fr": "Les réseaux qui alimentent l'usine (vapeur, eau, matières premières) passent sur des pipe racks posés sur des fondations béton.",
            "en": "The networks feeding the plant (steam, water, raw materials) run on pipe racks set on concrete foundations."
          },
          "role": {
            "fr": [
              "Dossiers d'appel d'offres génie civil et charpente, critères et base de conception.",
              "Réquisitions géotechnique, géoscan, topographie et bureau de contrôle.",
              "Métrés des pipe racks et de leurs fondations, réponses aux questions des soumissionnaires."
            ],
            "en": [
              "Civil and steel tender packages, design criteria and basis of design.",
              "Geotechnical, geoscan, survey and checking-office requisitions.",
              "Take-offs of the pipe racks and their foundations, replies to bidders' questions."
            ]
          },
          "tags": ["Pipe racks", "ITB", "MTO", "RFC"]
        }
      ]
    }
  ]
};
