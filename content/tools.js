// Outils sur l'API Robot (section "Outils").
// "live" : outils en usage au bureau d'études, présentés en fiche complète.
// "video" : chemin d'une vidéo MP4 (ex. "assets/video/footing-loads.mp4") ou lien YouTube ; laisser "" tant qu'elle n'est pas prête.
// "dev" : outils en cours d'amélioration, affichés par leur nom et leur fiche technique.
// "kind" : "macro" (Macro VBA), "dynamo" (Script Dynamo) ou "plugin" (Plug-in) ; "host" : logiciel hôte.
// "order" : ordre d'affichage des cartes (par "id") ; "status": "soon" affiche "Fiche en préparation".
// "date" et "version" : laisser "" si inconnu, la case ne s'affiche pas.
// "pfe" : JESA Takeoffs, projet de fin d'études ; "images" à compléter avec les visuels retraités.
window.SITE = window.SITE || {};
window.SITE.tools = {
  "live": [
    {
      "id": "wallfdn",
      "name": "Wall Tank Foundation",
      "kind": "dynamo",
      "host": "Robot",
      "date": "2024 - 2026",
      "version": "",
      "badge": {
        "fr": "Développé chez JESA",
        "en": "Built at JESA"
      },
      "subtitle": {
        "fr": "Fondation paramétrique d'un réservoir : radier et voiles, du réservoir au modèle Robot",
        "en": "Parametric tank foundation: raft and walls, from the tank to the Robot model"
      },
      "capture": "assets/img/tools/wallfdn/navis.webp",
      "captureLabel": {
        "fr": "Le réservoir sur sa fondation (maquette 3D)",
        "en": "The tank on its foundation (3D model)"
      },
      "problem": {
        "fr": "Chaque réservoir a sa fondation : un radier raidi par des voiles. Le modèle Robot se refaisait à la main à partir des charges du fournisseur, jusqu'à 2 400 t et 10 600 kN·m de moment sismique.",
        "en": "Every tank has its own foundation: a raft stiffened by walls. The Robot model was rebuilt by hand from the vendor loads, up to 2,400 t and a 10,600 kN·m seismic moment."
      },
      "steps": {
        "fr": [
          [
            "Entrées",
            "Réservoir, voiles, radier, sol."
          ],
          [
            "Génération",
            "Dynamo + Python : modèle créé dans Robot par l'API."
          ],
          [
            "Chargement",
            "Charges du réservoir ; vent et séisme par liaisons rigides."
          ],
          [
            "Résultats",
            "Moments, effort tranchant, ferraillage."
          ]
        ],
        "en": [
          [
            "Inputs",
            "Tank, walls, raft, soil."
          ],
          [
            "Generation",
            "Dynamo + Python: model created in Robot through the API."
          ],
          [
            "Loading",
            "Tank loads; wind and seismic through rigid links."
          ],
          [
            "Results",
            "Moments, shear, reinforcement."
          ]
        ]
      },
      "gains": {
        "fr": [
          "Un lancement : modèle prêt et chargé.",
          "Un paramètre change : le modèle se régénère.",
          "Même méthode pour chaque réservoir."
        ],
        "en": [
          "One run: model ready and loaded.",
          "A parameter changes: the model regenerates.",
          "Same method for every tank."
        ]
      },
      "stages": [
        {
          "label": {
            "fr": "Le besoin",
            "en": "The need"
          },
          "images": [
            {
              "src": "assets/img/tools/wallfdn/navis.webp",
              "caption": {
                "fr": "Le réservoir sur sa fondation, maquette 3D",
                "en": "The tank on its foundation, 3D model"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/donnees-reservoir.webp",
              "caption": {
                "fr": "Données techniques du réservoir (API 650, vent NV65, séisme RPS)",
                "en": "Tank technical data (API 650, NV65 wind, RPS seismic)"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/charges-reservoir.webp",
              "caption": {
                "fr": "Charges du fournisseur à la base du réservoir",
                "en": "Vendor loads at the tank base"
              }
            }
          ]
        },
        {
          "label": {
            "fr": "Mon script",
            "en": "My script"
          },
          "images": [
            {
              "src": "assets/img/tools/wallfdn/entrees.webp",
              "caption": {
                "fr": "Entrées : réservoir, voiles, radier",
                "en": "Inputs: tank, walls, raft"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/script.webp",
              "caption": {
                "fr": "Vue d'ensemble du script Dynamo",
                "en": "Dynamo script overview"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/creation-analytique.webp",
              "caption": {
                "fr": "Création du modèle analytique",
                "en": "Analytical model creation"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/api-robotom.webp",
              "caption": {
                "fr": "Extrait : l'appel à l'API Robot (RobotOM) depuis Python",
                "en": "Excerpt: calling the Robot API (RobotOM) from Python"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/python-epaisseur.webp",
              "caption": {
                "fr": "Nœud Python : épaisseurs choisies par l'utilisateur",
                "en": "Python node: user-defined thicknesses"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/generation.webp",
              "caption": {
                "fr": "Dynamo et Robot côte à côte : le modèle est généré",
                "en": "Dynamo and Robot side by side: the model is generated"
              }
            }
          ]
        },
        {
          "label": {
            "fr": "Les résultats",
            "en": "The results"
          },
          "images": [
            {
              "src": "assets/img/tools/wallfdn/modele-robot.webp",
              "caption": {
                "fr": "Modèle de calcul dans Robot",
                "en": "Analysis model in Robot"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/chargement.webp",
              "caption": {
                "fr": "Cas de charge et combinaisons",
                "en": "Load cases and combinations"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/moment-base.webp",
              "caption": {
                "fr": "Moment à la base transmis par liaisons rigides",
                "en": "Base moment carried by rigid links"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/moments-radier.webp",
              "caption": {
                "fr": "Moments dans le radier",
                "en": "Raft moments"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/moments-voiles.webp",
              "caption": {
                "fr": "Moments dans les voiles",
                "en": "Wall moments"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/tranchant-voiles.webp",
              "caption": {
                "fr": "Effort tranchant dans les voiles",
                "en": "Wall shear"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/ferraillage-radier.webp",
              "caption": {
                "fr": "Ferraillage du radier",
                "en": "Raft reinforcement"
              }
            },
            {
              "src": "assets/img/tools/wallfdn/ferraillage-voiles.webp",
              "caption": {
                "fr": "Ferraillage des voiles",
                "en": "Wall reinforcement"
              }
            }
          ]
        }
      ],
      "stack": [
        "Dynamo",
        "Python",
        "RobotOM",
        "Robot"
      ],
      "video": "",
      "doesLabel": {
        "fr": "Ce que fait mon script",
        "en": "What my script does"
      }
    },
    {
      "id": "footing",
      "name": "Footing Loads",
      "kind": "macro",
      "host": "Robot",
      "date": "2026",
      "version": "v3.1",
      "subtitle": {
        "fr": "Semelle filante sous voile sismique",
        "en": "Strip footing under a seismic wall"
      },
      "capture": "assets/img/tools/footing-pilotage.png",
      "problem": {
        "fr": "Sous un voile sismique, la semelle reçoit un effort normal et deux moments, dans le plan et hors plan. Le module natif de Robot traite mal ce cas : les efforts réduits étaient relevés voile par voile, puis recombinés à la main dans Excel.",
        "en": "Under a seismic wall, the footing takes an axial force and two moments, in-plane and out-of-plane. Robot's native module handles this poorly: reduced forces were read wall by wall, then recombined by hand in Excel."
      },
      "steps": {
        "fr": [
          [
            "Read model",
            "Indiquer le bloc, la liste des panneaux et les cas de charge : l'outil lit le modèle Robot ouvert."
          ],
          [
            "Extract loads",
            "Les efforts réduits à la base de chaque voile sont relevés, pour chaque cas de charge."
          ],
          [
            "Footing design loads",
            "Les cas sont triés (permanents, exploitation, thermiques, sismiques), les excentricités repérées, et les charges de dimensionnement de chaque semelle calculées."
          ],
          [
            "Export & Backups",
            "Tableaux prêts pour la note de calcul, et copie datée des données."
          ]
        ],
        "en": [
          [
            "Read model",
            "Enter the block, the panel list and the load cases: the tool reads the open Robot model."
          ],
          [
            "Extract loads",
            "Reduced forces at the base of each wall are read, for every load case."
          ],
          [
            "Footing design loads",
            "Cases are sorted (dead, live, thermal, seismic), eccentricities flagged, and each footing's design loads computed."
          ],
          [
            "Export & Backups",
            "Tables ready for the calculation note, plus a dated copy of the data."
          ]
        ]
      },
      "gains": {
        "fr": [
          "Plus de relevé manuel voile par voile.",
          "Un tableau de contrôle : voiles demandés, traités, cas non reconnus, voiles sans résultat. Rien ne passe en silence.",
          "Des données figées et datées : la note de calcul se refait et se vérifie."
        ],
        "en": [
          "No more reading forces wall by wall.",
          "A control panel: walls requested, processed, unrecognised cases, walls without results. Nothing slips through.",
          "Frozen, dated data: the calculation note can be rerun and checked."
        ]
      },
      "stack": [
        "Robot API",
        "VBA",
        "Excel"
      ],
      "video": ""
    },
    {
      "id": "raft",
      "name": "Raft Loads Foundation",
      "kind": "macro",
      "host": "Robot",
      "date": "2026",
      "version": "v1.3",
      "subtitle": {
        "fr": "Des réactions d'appui aux actions sur le radier",
        "en": "From support reactions to raft actions"
      },
      "capture": "assets/img/tools/raft-pilotage.png",
      "problem": {
        "fr": "Pour dimensionner un radier sous un groupe de voiles, on ne refait pas tout le modèle sismique : on isole une sous-structure et on y applique les réactions d'appui, signe inversé. À la main, c'est un report nœud par nœud et cas par cas.",
        "en": "To design a raft under a group of walls, you don't rebuild the whole seismic model: you isolate a substructure and apply the support reactions with reversed sign. By hand, that means copying node by node, case by case."
      },
      "steps": {
        "fr": [
          [
            "Extraction",
            "Saisir la liste des voiles et des poteaux, et la plage des cas de charge (nœuds d'appui facultatifs)."
          ],
          [
            "Get Data from model",
            "L'outil retrouve les nœuds d'appui et lit toutes les réactions du modèle complet."
          ],
          [
            "Transfert",
            "Les réactions sont stockées puis appliquées comme actions sur le radier de la sous-structure."
          ]
        ],
        "en": [
          [
            "Extraction",
            "Enter the list of walls and columns, and the load case range (support nodes optional)."
          ],
          [
            "Get Data from model",
            "The tool finds the support nodes and reads every reaction from the full model."
          ],
          [
            "Transfer",
            "Reactions are stored, then applied as actions on the substructure raft."
          ]
        ]
      },
      "example": {
        "fr": "Exemple d'utilisation réelle : 4 voiles et 2 poteaux, 44 nœuds d'appui, 14 cas de charge, soit 616 lignes de réactions lues en un clic.",
        "en": "Real use case: 4 walls and 2 columns, 44 support nodes, 14 load cases, i.e. 616 reaction lines read in one click."
      },
      "gains": {
        "fr": [
          "Plus de report nœud par nœud.",
          "Le signe et l'ordre des cas sont gérés par l'outil.",
          "Un état de lecture daté : nœuds, cas et réactions comptés."
        ],
        "en": [
          "No more node-by-node copying.",
          "Sign and case order handled by the tool.",
          "A dated read status: nodes, cases and reactions counted."
        ]
      },
      "stack": [
        "Robot API",
        "VBA",
        "Excel"
      ],
      "video": ""
    },
    {
      "id": "panel",
      "name": "Transfer Slab Cut",
      "kind": "macro",
      "host": "Robot",
      "date": "2026",
      "version": "v2.0",
      "subtitle": {
        "fr": "Coupes sur panneaux : effort tranchant et poinçonnement",
        "en": "Cuts on shell panels: shear and punching"
      },
      "capture": "assets/img/tools/panel-pilotage.png",
      "problem": {
        "fr": "Robot donne des cartographies. Mais pour vérifier l'effort tranchant le long d'une ligne, ou le poinçonnement d'une dalle de transfert sous un voile, il faut tracer chaque coupe à la main, au bon endroit et à la bonne distance, puis relire les résultats.",
        "en": "Robot gives contour maps. But to check shear along a line, or punching of a transfer slab under a wall, each cut has to be drawn by hand, at the right place and distance, and its results read back."
      },
      "steps": {
        "fr": [
          [
            "Modèle",
            "Choisir l'enveloppe (ELU statique ou accidentelle sismique) et la hauteur utile d de la dalle."
          ],
          [
            "Coupe à réaliser",
            "Choisir le type de coupe (poteau-poteau, bout de voile, angle de voile…) et sélectionner les éléments dans Robot."
          ],
          [
            "Cal Coupe / Créer Coupe",
            "L'outil place la coupe à la distance réglementaire, en multiples de d (EC2 6.4), et la crée dans le modèle."
          ],
          [
            "Résultat",
            "Effort Q1-2 total, moyen et maximal par segment, contrôle des périmètres de poinçonnement, historique exportable."
          ]
        ],
        "en": [
          [
            "Model",
            "Choose the envelope (static ULS or seismic accidental) and the slab effective depth d."
          ],
          [
            "Cut to make",
            "Choose the cut type (column-to-column, wall end, wall corner…) and select the elements in Robot."
          ],
          [
            "Compute / Create cut",
            "The tool places the cut at the code distance, in multiples of d (EC2 6.4), and creates it in the model."
          ],
          [
            "Result",
            "Total, mean and maximum Q1-2 force per segment, punching perimeter checks, exportable history."
          ]
        ]
      },
      "gains": {
        "fr": [
          "Des coupes toujours placées selon les règles de l'EC2.",
          "Une vérification de poinçonnement qui ne dépend plus du tracé à la main.",
          "Un historique exportable : chaque coupe reste traçable."
        ],
        "en": [
          "Cuts always placed according to EC2 rules.",
          "Punching checks no longer depend on hand-drawn cuts.",
          "An exportable history: every cut stays traceable."
        ]
      },
      "stack": [
        "Robot API",
        "VBA",
        "EC2"
      ],
      "video": ""
    }
  ],
  "order": ["analytix", "wallfdn", "raft", "pump", "footing", "panel", "seismic", "takeoffs", "vertical", "beam"],
  "dev": [
    { "id": "analytix", "name": "CAP Analytix", "kind": "plugin", "host": "Revit", "date": "2026", "version": "v1.1", "status": "soon",
      "line": { "fr": "Crée et contrôle le modèle analytique à partir du modèle physique", "en": "Creates and checks the analytical model from the physical model" } },
    { "id": "pump", "name": "Pump Foundation Design", "kind": "dynamo", "host": "Robot", "date": "2025", "version": "", "status": "soon" },
    { "id": "seismic", "name": "Seismic Check", "kind": "macro", "host": "Robot", "date": "2026", "version": "v1.0" },
    { "id": "vertical", "name": "Vertical Design", "kind": "macro", "host": "Robot", "date": "2026", "version": "v0.2" },
    { "id": "beam", "name": "Beam Design", "kind": "macro", "host": "Robot", "date": "", "version": "" }
  ],
  "pfe": {
    "id": "takeoffs",
    "name": "JESA Takeoffs",
    "kind": "plugin",
    "host": "Revit",
    "date": "2024",
    "version": "",
    "line": {
      "fr": "Projet de fin d'études chez JESA : extension Revit qui lit la maquette et sort les métrés en Excel.",
      "en": "Final-year project at JESA: a Revit add-in that reads the model and exports quantities to Excel."
    },
    "stack": [
      "Revit API",
      "pyRevit",
      "Python"
    ],
    "images": []
  }
};
