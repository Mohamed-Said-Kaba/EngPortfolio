// Fiches ouvrages (section "Ouvrages"). Chaque fiche suit le même chemin en 4 cases :
// 1. le besoin  2. le modèle de calcul  3. le résultat  4. ce qui est construit.
// "model" et "result" : chemin d'une capture Robot nettoyée (sans cartouche), ou null tant qu'elle n'est pas fournie.
// Exemple : "model": { "src": "assets/img/structures/sleeper-modele.webp", "caption": { "fr": "...", "en": "..." } }
window.SITE = window.SITE || {};
window.SITE.structures = {
  "items": [
    {
      "id": "sleeper",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Sleepers sous trois conduites d'acide",
        "en": "Sleepers under three acid pipes"
      },
      "need": {
        "fr": "Porter trois conduites d'acide phosphorique tous les 8 m, sur environ 6,5 km, sans que le support ne s'enfonce, ne glisse ni ne bascule quand les tuyaux se dilatent.",
        "en": "Carry three phosphoric acid pipes every 8 m over about 6.5 km, without the support sinking, sliding or overturning when the pipes expand."
      },
      "facts": {
        "fr": [
          "Voile 3,00 × 0,40 m sur semelle de 1,50 m, hauteur 1,70 m",
          "Tuyaux vides, en service et en essai hydraulique, frottement, points fixes",
          "Vent et séisme",
          "Note de calcul IFC et plan de ferraillage"
        ],
        "en": [
          "3.00 × 0.40 m wall on a 1.50 m footing, 1.70 m high",
          "Pipes empty, in service and under hydrotest, friction, anchor points",
          "Wind and earthquake",
          "IFC calculation note and reinforcement drawing"
        ]
      },
      "codes": [
        "EC2",
        "NV65",
        "RPS 2011",
        "Robot"
      ],
      "model": null,
      "result": null,
      "built": {
        "src": "assets/img/projects/sph/vue-4.webp",
        "caption": {
          "fr": "Visuel d'illustration",
          "en": "Illustrative visual"
        }
      }
    },
    {
      "id": "bridges",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Pipe bridges et pipe racks : de la charpente aux fondations",
        "en": "Pipe bridges and pipe racks: from steelwork to foundations"
      },
      "need": {
        "fr": "Porter les conduites d'acide au-dessus des routes : de la charpente aux fondations.",
        "en": "Carry the acid pipes over the roads: from steelwork to foundations."
      },
      "facts": {
        "fr": [
          "Charges des tuyauteries",
          "Charpente acier",
          "Fûts sur radiers"
        ],
        "en": [
          "Piping loads",
          "Steel structure",
          "Pedestals on rafts"
        ]
      },
      "codes": [
        "EC3",
        "EC2",
        "RPS 2011",
        "Robot"
      ],
      "model": [
        {
          "src": "assets/img/structures/pb-positions.webp",
          "caption": {
            "fr": "Position des ponts 1 à 4 le long du corridor · maquette 3D",
            "en": "Location of bridges 1 to 4 along the corridor · 3D model"
          }
        },
        {
          "src": "assets/img/structures/pb-modele.webp",
          "caption": {
            "fr": "Pipe bridge sur ses deux radiers · modèle Robot",
            "en": "Pipe bridge on its two rafts · Robot model"
          }
        },
        {
          "src": "assets/img/structures/pb-pont-type.webp",
          "caption": {
            "fr": "Pont type, ponts 1 à 4 · modèle Robot",
            "en": "Typical bridge, bridges 1 to 4 · Robot model"
          }
        },
        {
          "src": "assets/img/structures/pb-pipe-rack.webp",
          "caption": {
            "fr": "Pipe rack du corridor · modèle Robot",
            "en": "Corridor pipe rack · Robot model"
          }
        },
        {
          "src": "assets/img/structures/pb-portique.webp",
          "caption": {
            "fr": "Portique support de tuyauteries et sa fondation",
            "en": "Pipe support frame and its foundation"
          }
        },
        {
          "src": "assets/img/structures/pb-charges-dl.webp",
          "caption": {
            "fr": "Cas de charge : poids propre (dead load)",
            "en": "Load case: dead load"
          }
        },
        {
          "src": "assets/img/structures/pb-charges-friction.webp",
          "caption": {
            "fr": "Cas de charge : frottement des tuyaux (friction)",
            "en": "Load case: pipe friction"
          }
        },
        {
          "src": "assets/img/structures/pb-charges-hydrotest.webp",
          "caption": {
            "fr": "Cas de charge : essai hydraulique (hydrotest)",
            "en": "Load case: hydrotest"
          }
        }
      ],
      "result": [
        {
          "src": "assets/img/structures/pb-reactions.webp",
          "caption": {
            "fr": "Réactions en pied de poteau",
            "en": "Column base reactions"
          }
        },
        {
          "src": "assets/img/structures/pb-pression-sol.webp",
          "caption": {
            "fr": "Pression sur le sol sous les radiers",
            "en": "Soil pressure under the rafts"
          }
        },
        {
          "src": "assets/img/structures/pb-ferraillage.webp",
          "caption": {
            "fr": "Ferraillage du radier",
            "en": "Raft reinforcement"
          }
        }
      ],
      "built": {
        "src": "assets/img/structures/pb-navis.webp",
        "caption": {
          "fr": "Pipe bridges sur fûts et radiers · maquette 3D Navisworks",
          "en": "Pipe bridges on pedestals and rafts · Navisworks 3D model"
        }
      }
    },
    {
      "id": "sump",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Fosses de relevage enterrées",
        "en": "Buried sump pits"
      },
      "need": {
        "fr": "Recueillir les fuites, les eaux de lavage et les eaux de pluie chargées d'acide dans une fosse enterrée et étanche, qui résiste à la poussée de la terre et du liquide.",
        "en": "Collect leaks, wash water and acid-laden rainwater in a buried, watertight pit that resists soil and liquid pressure."
      },
      "facts": {
        "fr": [
          "Deux types : fosse de la zone de pompage et fosse standard du corridor",
          "Poussée des terres et du liquide sur les voiles",
          "Charges de l'agitateur fournies par le fournisseur",
          "Couverture avec trappes"
        ],
        "en": [
          "Two types: pumping-area pit and standard corridor pit",
          "Soil and liquid pressure on the walls",
          "Agitator loads from the supplier",
          "Cover slab with hatches"
        ]
      },
      "codes": [
        "EC2",
        "Robot"
      ],
      "model": null,
      "result": null,
      "built": {
        "src": "assets/img/projects/sph/vue-7.webp",
        "caption": {
          "fr": "Visuel d'illustration",
          "en": "Illustrative visual"
        }
      }
    },
    {
      "id": "tposts",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Supports en T sur sol sensible",
        "en": "T-posts on sensitive soil"
      },
      "need": {
        "fr": "Porter une ou deux conduites sur un simple poteau en T, sur une marne qui perd sa résistance quand elle se mouille.",
        "en": "Carry one or two pipes on a simple T-shaped post, on a marl that loses strength when wet."
      },
      "facts": {
        "fr": [
          "Semelles isolées ancrées à 1,50 m minimum",
          "Contrainte au sol limitée à 1,5 bar",
          "Poteau acier, fût et semelle en béton armé",
          "Plan des tiges d'ancrage"
        ],
        "en": [
          "Pad footings at least 1.50 m deep",
          "Soil pressure limited to 1.5 bar",
          "Steel post, concrete pedestal and footing",
          "Anchor bolt drawing"
        ]
      },
      "codes": [
        "EC3",
        "EC2",
        "Robot"
      ],
      "model": null,
      "result": null,
      "built": {
        "src": "assets/img/projects/sph/vue-6.webp",
        "caption": {
          "fr": "Visuel d'illustration",
          "en": "Illustrative visual"
        }
      }
    },
    {
      "id": "dryers",
      "project": {
        "fr": "Unité de séchage, Mzinda",
        "en": "Drying unit, Mzinda"
      },
      "title": {
        "fr": "Stockage de quatre sécheurs de 185 t",
        "en": "Storage of four 185 t dryers"
      },
      "need": {
        "fr": "Garder quatre sécheurs rotatifs d'environ 185 t chacun pendant des mois, sur une dalle provisoire non armée, sans risque de fissuration ni de tassement.",
        "en": "Keep four rotary dryers of about 185 t each for months on an unreinforced temporary slab, without risk of cracking or settlement."
      },
      "facts": {
        "fr": [
          "Dalle provisoire de 35 × 6 m sur grave compactée",
          "Charpente sous les selles et radier en béton armé neuf",
          "Appui ajouté à mi-portée de chaque sécheur",
          "Platines, tiges d'ancrage, vent"
        ],
        "en": [
          "35 × 6 m temporary slab on compacted gravel",
          "Steel frame under the saddles and a new reinforced raft",
          "Extra support at each dryer's mid-span",
          "Base plates, anchor bolts, wind"
        ]
      },
      "codes": [
        "EC2",
        "EC3",
        "STAAD",
        "Mat3D"
      ],
      "model": null,
      "result": null,
      "built": {
        "src": "assets/img/projects/dry/ossature.webp",
        "caption": {
          "fr": "Schéma conceptuel",
          "en": "Conceptual diagram"
        }
      }
    },
    {
      "id": "sap",
      "project": {
        "fr": "Unité d'acide sulfurique, Mzinda",
        "en": "Sulfuric acid plant, Mzinda"
      },
      "title": {
        "fr": "Pipe rack et plateformes de la zone des réservoirs",
        "en": "Pipe rack and platforms in the tank area"
      },
      "need": {
        "fr": "Porter les tuyauteries entre les réservoirs et donner accès aux vannes. Même démarche : charpente, charges des tuyauteries, profilés, puis réactions et fondations.",
        "en": "Carry the piping between the tanks and give access to the valves. Same approach: steelwork, piping loads, members, then reactions and foundations."
      },
      "facts": {
        "fr": [
          "Pipe rack : tuyaux pleins, dilatation, frottement, vent, séisme",
          "Plateforme à 6 m et quatre plateformes d'accès aux réservoirs",
          "Escalier de franchissement du mur de rétention",
          "Fondations : fûts sur semelles, ancrages"
        ],
        "en": [
          "Pipe rack: full pipes, expansion, friction, wind, seismic",
          "6 m platform and four tank access platforms",
          "Crossover stair over the containment wall",
          "Foundations: pedestals on footings, anchors"
        ]
      },
      "codes": [
        "EC3",
        "EC2",
        "RPS 2011",
        "Robot"
      ],
      "model": [
        {
          "src": "assets/img/structures/pr-modele.webp",
          "caption": {
            "fr": "Pipe rack, escalier et plateformes · modèle Robot",
            "en": "Pipe rack, stair and platforms · Robot model"
          }
        },
        {
          "src": "assets/img/structures/pr-charges.webp",
          "caption": {
            "fr": "Charges des tuyauteries appliquées",
            "en": "Applied piping loads"
          }
        },
        {
          "src": "assets/img/structures/pr-rendu.webp",
          "caption": {
            "fr": "Vue 3D de l'ensemble",
            "en": "3D view of the assembly"
          }
        }
      ],
      "result": [
        {
          "src": "assets/img/structures/pr-acier.webp",
          "caption": {
            "fr": "Dimensionnement des profilés",
            "en": "Member design"
          }
        },
        {
          "src": "assets/img/structures/pr-reactions.webp",
          "caption": {
            "fr": "Réactions transmises aux fondations",
            "en": "Reactions passed to the foundations"
          }
        }
      ],
      "built": {
        "src": "assets/img/projects/sap/vue-reservoirs.webp",
        "caption": {
          "fr": "Visuel d'illustration",
          "en": "Illustrative visual"
        }
      }
    },
    {
      "id": "lph",
      "project": {
        "fr": "Bâtiments du PFC Laâyoune",
        "en": "Laâyoune PFC buildings"
      },
      "title": {
        "fr": "Trois bâtiments, poutre par poutre",
        "en": "Three buildings, beam by beam"
      },
      "need": {
        "fr": "Donner au chantier, pour chaque poutre, les armatures à poser dans trois bâtiments : clinique, caserne de pompiers, ateliers et vestiaires.",
        "en": "Give the site, for every beam, the reinforcement to place in three buildings: clinic, fire station, workshops and changing rooms."
      },
      "facts": {
        "fr": [
          "Modèles Robot des trois bâtiments",
          "Plus de 500 pages de carnets de ferraillage",
          "Charpente métallique pour la caserne",
          "Révision des plans structure"
        ],
        "en": [
          "Robot models of the three buildings",
          "Over 500 pages of beam reinforcement booklets",
          "Steel roof for the fire station",
          "Structural drawing review"
        ]
      },
      "codes": [
        "BAEL 91",
        "RPS 2011",
        "Robot"
      ],
      "model": null,
      "result": null,
      "built": {
        "src": "assets/img/projects/lph/caserne_structure.webp",
        "caption": {
          "fr": "Schéma conceptuel",
          "en": "Conceptual diagram"
        }
      }
    }
  ]
};
