// Fiches ouvrages (section "Ouvrages"). Chaque fiche suit le même chemin en 4 cases :
// 1. le besoin  2. le modèle de calcul  3. le résultat  4. ce qui est construit.
// "model" et "result" : chemin d'une capture Robot nettoyée (sans cartouche), ou null tant qu'elle n'est pas fournie.
// Exemple : "model": { "src": "assets/img/structures/sleeper-modele.webp", "caption": { "fr": "...", "en": "..." } }
window.SITE = window.SITE || {};
window.SITE.structures = {
  "items": [
    {
      "id": "dryers",
      "project": {
        "fr": "Unité de séchage, Mzinda",
        "en": "Drying unit, Mzinda"
      },
      "title": {
        "fr": "Stockage de quatre dryers de 185 t",
        "en": "Storage of four 185 t dryers"
      },
      "need": {
        "fr": "Livrés avant leurs ossatures, les dryers doivent attendre des mois sur une dalle provisoire prévue pour un stockage court.",
        "en": "Delivered before their structures were ready, the dryers must wait for months on a temporary slab meant for short storage."
      },
      "facts": {
        "fr": [],
        "en": []
      },
      "codes": [
        "EC2",
        "EC3",
        "Robot",
        "STAAD",
        "Mat3D"
      ],
      "model": [
        {
          "src": "assets/img/structures/dry-modele.webp",
          "caption": {
            "fr": "Modèle Robot sous le poids du dryer",
            "en": "Robot model under the dryer weight"
          }
        }
      ],
      "result": [
        {
          "src": "assets/img/structures/dry-pression-sol.webp",
          "caption": {
            "fr": "Pression sur le sol (kN/m²)",
            "en": "Soil pressure (kN/m²)"
          }
        },
        {
          "src": "assets/img/structures/dry-deplacement.webp",
          "caption": {
            "fr": "Tassement du radier (mm)",
            "en": "Raft settlement (mm)"
          }
        },
        {
          "src": "assets/img/structures/dry-moment.webp",
          "caption": {
            "fr": "Moments dans le radier (kNm/m)",
            "en": "Bending moments in the raft (kNm/m)"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/dry-cartes-fr.webp",
            "en": "assets/img/structures/dry-cartes-en.webp"
          },
          "caption": {
            "fr": "Ferraillage calculé, les 4 cartes (cm²/m) · pics locaux sous les poteaux",
            "en": "Calculated reinforcement, all 4 maps (cm²/m) · local peaks under the columns"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/dry-charpente-fr.webp",
            "en": "assets/img/structures/dry-charpente-en.webp"
          },
          "caption": {
            "fr": "Taux de travail de la charpente",
            "en": "Steel frame utilisation"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/dry-coupe-fr.webp",
            "en": "assets/img/structures/dry-coupe-en.webp"
          },
          "caption": {
            "fr": "Coupe : charpente, radier armé et liaison à la dalle existante",
            "en": "Section: steel frame, reinforced raft and connection to the existing slab"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/dry-platine-fr.webp",
            "en": "assets/img/structures/dry-platine-en.webp"
          },
          "caption": {
            "fr": "Platine et ancrages des poteaux",
            "en": "Column base plate and anchors"
          }
        }
      ],
      "built": [
        {
          "src": "assets/img/structures/dry-revit.webp",
          "caption": {
            "fr": "Maquette Revit",
            "en": "Revit model"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/dry-ferraillage-fr.webp",
            "en": "assets/img/structures/dry-ferraillage-en.webp"
          },
          "caption": {
            "fr": "Ferraillage du radier",
            "en": "Raft reinforcement"
          }
        },
        {
          "src": "assets/img/structures/dry-photo-supports.webp",
          "caption": {
            "fr": "Photo du site : les dryers sur leurs supports existants, avant la solution",
            "en": "Site photo: the dryers on their existing supports, before the solution"
          }
        },
        {
          "src": "assets/img/projects/dry/ossature.webp",
          "caption": {
            "fr": "Un dryer sur sa charpente et son radier · schéma conceptuel",
            "en": "One dryer on its steel frame and raft · conceptual diagram"
          }
        }
      ],
      "needImg": {
        "src": "assets/img/structures/dry-principe.svg",
        "caption": {
          "fr": "Coupe de principe · en doré, l'ajout",
          "en": "Principle section · new parts in gold"
        }
      },
      "legend": [
        {
          "kind": "old",
          "label": {
            "fr": "Existant",
            "en": "Existing"
          }
        },
        {
          "kind": "new",
          "label": {
            "fr": "Ajouté : charpente et radier",
            "en": "Added: steel frame and raft"
          }
        }
      ],
      "figures": [
        {
          "value": "185 t",
          "label": {
            "fr": "par dryer",
            "en": "per dryer"
          }
        },
        {
          "value": "36 × 7 m",
          "label": {
            "fr": "radier neuf",
            "en": "new raft"
          }
        },
        {
          "value": "5",
          "label": {
            "fr": "portiques acier",
            "en": "steel frames"
          }
        }
      ],
      "notes": {
        "model": {
          "fr": "La charpente, le radier et le sol sont calculés ensemble, sous le poids du dryer.",
          "en": "The steel frame, the raft and the soil are analysed together, under the dryer's weight."
        },
        "result": {
          "fr": "Le poids est bien réparti : le sol travaille au quart de sa capacité et le radier descend de 2,4 mm au maximum.",
          "en": "The weight is well spread: the soil works at a quarter of its capacity and the raft settles 2.4 mm at most."
        },
        "built": {
          "fr": "Le radier neuf est coulé sur la dalle, sans la démolir, avec des réservations autour des supports en place.",
          "en": "The new raft is cast on top of the slab, without demolishing it, with openings around the supports already there."
        }
      },
      "bars": [
        {
          "label": {
            "fr": "Sol",
            "en": "Soil"
          },
          "pct": 24,
          "detail": {
            "fr": "23,7 sur 100 kN/m²",
            "en": "23.7 of 100 kN/m²"
          }
        },
        {
          "label": {
            "fr": "Charpente",
            "en": "Steel frame"
          },
          "pct": 50,
          "detail": {
            "fr": "taux maximal 0,50 sur 1,00 (EC3)",
            "en": "peak ratio 0.50 of 1.00 (EC3)"
          }
        },
        {
          "label": {
            "fr": "Poinçonnement du radier",
            "en": "Raft punching shear"
          },
          "pct": 25,
          "detail": {
            "fr": "0,34 sur 1,36 N/mm²",
            "en": "0.34 of 1.36 N/mm²"
          }
        }
      ],
      "specs": {
        "model": [
          {
            "k": {
              "fr": "Charge",
              "en": "Load"
            },
            "v": {
              "fr": "148 kN/m sur 5 appuis",
              "en": "148 kN/m on 5 supports"
            }
          },
          {
            "k": {
              "fr": "Profilés",
              "en": "Sections"
            },
            "v": "HEA360, HEA240"
          },
          {
            "k": {
              "fr": "Acier",
              "en": "Steel"
            },
            "v": "S275"
          },
          {
            "k": {
              "fr": "Raideur du sol",
              "en": "Soil stiffness"
            },
            "v": {
              "fr": "10 000 kN/m³",
              "en": "10,000 kN/m³"
            }
          }
        ],
        "built": [
          {
            "k": {
              "fr": "Radier",
              "en": "Raft"
            },
            "v": {
              "fr": "300 mm, béton C30",
              "en": "300 mm, C30 concrete"
            }
          },
          {
            "k": {
              "fr": "Armatures",
              "en": "Rebar"
            },
            "v": {
              "fr": "HA16 et HA12 / 175 mm",
              "en": "H16 and H12 / 175 mm"
            }
          },
          {
            "k": {
              "fr": "Platines",
              "en": "Base plates"
            },
            "v": "450 × 450 × 30 mm"
          },
          {
            "k": {
              "fr": "Ancrages",
              "en": "Anchors"
            },
            "v": {
              "fr": "M24, classe 8.8",
              "en": "M24, class 8.8"
            }
          }
        ]
      }
    },
    {
      "id": "sump",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Sump pits semi-enterrés (fosses de relevage)",
        "en": "Semi-buried sump pits"
      },
      "need": {
        "fr": "Recueillir les fuites, les eaux de lavage et les eaux de pluie chargées d'acide dans un sump pit semi-enterré et étanche, qui résiste à la poussée de la terre et du liquide.",
        "en": "Collect leaks, wash water and acid-laden rainwater in a semi-buried, watertight pit that resists soil and liquid pressure."
      },
      "facts": {
        "fr": [
          "Deux types : sump pit de la zone de pompage et sump pit standard du corridor",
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
        "fr": "Porter les pipes d'acide au-dessus des routes : de la charpente aux fondations.",
        "en": "Carry the acid pipes over the roads: from steelwork to foundations."
      },
      "facts": {
        "fr": [
          "Charges des pipes",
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
            "fr": "Portique support de pipes et sa fondation",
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
        "fr": "Porter les pipes entre les réservoirs et donner accès aux vannes. Même démarche : charpente, charges des pipes, profilés, puis réactions et fondations.",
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
            "fr": "Charges des pipes appliquées",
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
      "id": "sleeper",
      "project": {
        "fr": "Corridor Safi : site existant vers SPH",
        "en": "Safi corridor: existing site to SPH"
      },
      "title": {
        "fr": "Sleepers sous trois pipes d'acide",
        "en": "Sleepers under three acid pipes"
      },
      "need": {
        "fr": "Porter trois pipes d'acide phosphorique tous les 8 m, sur environ 6,5 km, sans que le support ne s'enfonce, ne glisse ni ne bascule quand les tuyaux se dilatent.",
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
        "fr": "Porter une ou deux pipes sur un simple poteau en T, sur une marne qui perd sa résistance quand elle se mouille.",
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
