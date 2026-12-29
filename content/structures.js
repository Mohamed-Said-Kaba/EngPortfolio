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
        "fr": "Au point bas, une fosse étanche recueille les fuites et les eaux chargées d'acide phosphorique. L'agitateur mélange, la pompe renvoie le tout dans le circuit.",
        "en": "At the low point, a watertight pit collects leaks and water laden with phosphoric acid. The agitator mixes, the pump sends it all back into the circuit."
      },
      "facts": {
        "fr": [],
        "en": []
      },
      "codes": [
        "EC2",
        "EC3",
        "Robot",
        "Navisworks"
      ],
      "model": [
        {
          "src": "assets/img/structures/sump-modele.webp",
          "caption": {
            "fr": "Modèle Robot et charge sur la couverture",
            "en": "Robot model and load on the cover"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-charges-fr.webp",
            "en": "assets/img/structures/sump-charges-en.webp"
          },
          "caption": {
            "fr": "Efforts de la pompe et de l'agitateur sur la fosse",
            "en": "Pump and agitator loads on the pit"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-cas-fr.webp",
            "en": "assets/img/structures/sump-cas-en.webp"
          },
          "caption": {
            "fr": "Les 11 cas de charge et la poussée des terres",
            "en": "The 11 load cases and the earth pressure"
          }
        },
        {
          "src": "assets/img/structures/sump-pompe.webp",
          "caption": {
            "fr": "La pompe verticale : données du fournisseur",
            "en": "The vertical pump: supplier data"
          }
        },
        {
          "src": "assets/img/structures/sump-agitateur.webp",
          "caption": {
            "fr": "L'agitateur : données du fournisseur",
            "en": "The agitator: supplier data"
          }
        }
      ],
      "result": [
        {
          "src": {
            "fr": "assets/img/structures/sump-sol-fr.webp",
            "en": "assets/img/structures/sump-sol-en.webp"
          },
          "caption": {
            "fr": "Pression sur le sol et tassement",
            "en": "Soil pressure and settlement"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-verifs-fr.webp",
            "en": "assets/img/structures/sump-verifs-en.webp"
          },
          "caption": {
            "fr": "Toutes les vérifications, pour les deux types de fosse",
            "en": "All the checks, for both pit types"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-moments-fr.webp",
            "en": "assets/img/structures/sump-moments-en.webp"
          },
          "caption": {
            "fr": "Moments dans le radier et les voiles",
            "en": "Bending moments in the raft and walls"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-ferr-radier-fr.webp",
            "en": "assets/img/structures/sump-ferr-radier-en.webp"
          },
          "caption": {
            "fr": "Ferraillage du radier (cm²/m)",
            "en": "Raft reinforcement (cm²/m)"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-ferr-voiles-fr.webp",
            "en": "assets/img/structures/sump-ferr-voiles-en.webp"
          },
          "caption": {
            "fr": "Ferraillage des voiles (cm²/m) · pics locaux sous les poutres d'appui",
            "en": "Wall reinforcement (cm²/m) · local peaks under the support beams"
          }
        },
        {
          "src": "assets/img/structures/sump-elu.webp",
          "caption": {
            "fr": "Pression sur le sol et moments des voiles à l'ELU",
            "en": "Soil pressure and wall moments at ULS"
          }
        }
      ],
      "built": [
        {
          "src": {
            "fr": "assets/img/structures/sump-implantation-fr.webp",
            "en": "assets/img/structures/sump-implantation-en.webp"
          },
          "caption": {
            "fr": "Dans la zone des pompes · maquette Navisworks",
            "en": "In the pump area · Navisworks model"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/sump-coupes-fr.webp",
            "en": "assets/img/structures/sump-coupes-en.webp"
          },
          "caption": {
            "fr": "Coupes de coffrage et de ferraillage",
            "en": "Formwork and reinforcement sections"
          }
        },
        {
          "src": "assets/img/projects/sph/vue-7.webp",
          "caption": {
            "fr": "Sump pit et pompes · visuel d'illustration",
            "en": "Sump pit and pumps · illustrative visual"
          }
        }
      ],
      "portrait": true,
      "needImg": {
        "src": "assets/img/structures/sump-principe.svg",
        "caption": {
          "fr": "Coupe de principe",
          "en": "Principle section"
        }
      },
      "legend": [
        {
          "kind": "new",
          "label": {
            "fr": "Béton armé",
            "en": "Reinforced concrete"
          }
        },
        {
          "kind": "liquid",
          "label": {
            "fr": "Acide phosphorique",
            "en": "Phosphoric acid"
          }
        },
        {
          "kind": "soil",
          "label": {
            "fr": "Poussée des terres",
            "en": "Earth pressure"
          }
        }
      ],
      "figures": [
        {
          "value": "2",
          "label": {
            "fr": "types de fosse",
            "en": "pit types"
          }
        },
        {
          "value": {
            "fr": "2,20 m",
            "en": "2.20 m"
          },
          "label": {
            "fr": "de profondeur",
            "en": "deep"
          }
        },
        {
          "value": {
            "fr": "1,26 t",
            "en": "1.26 t"
          },
          "label": {
            "fr": "de pompe posée dessus",
            "en": "pump on top"
          }
        }
      ],
      "notes": {
        "model": {
          "fr": "La fosse est calculée avec tout ce qui la pousse : la terre, l'acide, la pompe et l'agitateur.",
          "en": "The pit is analysed with everything that pushes on it: soil, acid, pump and agitator."
        },
        "result": {
          "fr": "Le sol travaille à environ la moitié de sa limite et les fissures restent trois fois plus fines que le maximum admis.",
          "en": "The soil works at about half its limit and cracks stay three times finer than the maximum allowed."
        },
        "built": {
          "fr": "La fosse est à côté des pompes d'acide. Elle porte la pompe verticale et l'agitateur, sous une couverture en caillebotis.",
          "en": "The pit sits next to the acid pumps. It carries the vertical pump and the agitator, with a grating cover."
        }
      },
      "barsTitle": {
        "fr": "Part de la limite atteinte",
        "en": "Share of the limit reached"
      },
      "bars": [
        {
          "label": {
            "fr": "Pression sur le sol",
            "en": "Soil pressure"
          },
          "pct": 53,
          "detail": {
            "fr": "96 sur 180 kPa",
            "en": "96 of 180 kPa"
          }
        },
        {
          "label": {
            "fr": "Tassement",
            "en": "Settlement"
          },
          "pct": 16,
          "detail": {
            "fr": "3,1 sur 20 mm",
            "en": "3.1 of 20 mm"
          }
        },
        {
          "label": {
            "fr": "Fissures des voiles",
            "en": "Wall cracks"
          },
          "pct": 30,
          "detail": {
            "fr": "0,09 sur 0,3 mm",
            "en": "0.09 of 0.3 mm"
          }
        }
      ],
      "specs": {
        "model": [
          {
            "k": {
              "fr": "Radier",
              "en": "Raft"
            },
            "v": "300 mm"
          },
          {
            "k": {
              "fr": "Voiles",
              "en": "Walls"
            },
            "v": {
              "fr": "200 ou 250 mm",
              "en": "200 or 250 mm"
            }
          },
          {
            "k": {
              "fr": "Terres",
              "en": "Earth"
            },
            "v": {
              "fr": "jusqu'à 22,5 kN/m²",
              "en": "up to 22.5 kN/m²"
            }
          },
          {
            "k": {
              "fr": "Charges",
              "en": "Loads"
            },
            "v": {
              "fr": "11 cas",
              "en": "11 cases"
            }
          }
        ],
        "built": [
          {
            "k": {
              "fr": "Béton",
              "en": "Concrete"
            },
            "v": "C30/37"
          },
          {
            "k": {
              "fr": "Armatures",
              "en": "Rebar"
            },
            "v": {
              "fr": "B500, HA12 à HA16",
              "en": "B500, H12 to H16"
            }
          },
          {
            "k": {
              "fr": "Protection",
              "en": "Lining"
            },
            "v": {
              "fr": "briques antiacides",
              "en": "acid-proof bricks"
            }
          },
          {
            "k": {
              "fr": "Couverture",
              "en": "Cover"
            },
            "v": {
              "fr": "caillebotis 30 mm",
              "en": "30 mm grating"
            }
          }
        ]
      }
    },
    {
      "id": "pump",
      "project": {
        "fr": "Programme SP2M (Central Axis)",
        "en": "SP2M Central Axis Program"
      },
      "title": {
        "fr": "Fondations de pompes : du calcul statique à l'analyse dynamique",
        "en": "Pump foundations: from static design to dynamic analysis"
      },
      "need": {
        "fr": "Porter une pompe de 5,4 t sans que ses vibrations gênent l'installation.",
        "en": "Support a 5.4 t pump without its vibrations disturbing the plant."
      },
      "facts": {
        "fr": [],
        "en": []
      },
      "portrait": true,
      "ratio": "3/4",
      "needImg": [
        {
          "src": {
            "fr": "assets/img/structures/pump-deux-fr.webp",
            "en": "assets/img/structures/pump-deux-en.webp"
          },
          "caption": {
            "fr": "Les deux pompes étudiées",
            "en": "The two pumps studied"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/pump-pompe-fr.webp",
            "en": "assets/img/structures/pump-pompe-en.webp"
          },
          "caption": {
            "fr": "La pompe et son moteur",
            "en": "The pump and its motor"
          }
        }
      ],
      "legend": [
        {
          "kind": "new",
          "label": {
            "fr": "Massif en béton",
            "en": "Concrete block"
          }
        },
        {
          "kind": "soil",
          "label": {
            "fr": "Ressorts du sol",
            "en": "Soil springs"
          }
        },
        {
          "kind": "vib",
          "label": {
            "fr": "Vibrations",
            "en": "Vibrations"
          }
        }
      ],
      "figures": [
        {
          "value": {
            "fr": "5,4 t",
            "en": "5.4 t"
          },
          "label": {
            "fr": "pompe et moteur",
            "en": "pump and motor"
          }
        },
        {
          "value": "22 kN",
          "label": {
            "fr": "effort dynamique",
            "en": "dynamic load"
          }
        },
        {
          "value": {
            "fr": "1,20 m",
            "en": "1.20 m"
          },
          "label": {
            "fr": "de béton",
            "en": "of concrete"
          }
        }
      ],
      "codes": [
        "EC2",
        "ACI 351.3R",
        "Robot",
        "Dynamo",
        "Excel"
      ],
      "model": [
        {
          "src": "assets/img/structures/pump-maillage.webp",
          "caption": {
            "fr": "Massif volumique maillé, sur les ressorts du sol",
            "en": "Meshed solid block on its soil springs"
          }
        },
        {
          "src": "assets/img/structures/pump-donnees.webp",
          "caption": {
            "fr": "Données d'entrée : massif, ancrages, centre de gravité",
            "en": "Input data: block, anchors, centre of gravity"
          }
        },
        {
          "src": "assets/img/structures/pump-dynamo.webp",
          "caption": {
            "fr": "L'outil Dynamo : d'Excel au modèle Robot",
            "en": "The Dynamo tool: from Excel to the Robot model"
          }
        },
        {
          "src": "assets/img/structures/pump-sol.webp",
          "caption": {
            "fr": "Le sol modélisé par des ressorts",
            "en": "The soil modelled with springs"
          }
        },
        {
          "src": "assets/img/structures/pump-charges.webp",
          "caption": {
            "fr": "Poids de la pompe et effort dynamique",
            "en": "Pump weight and dynamic load"
          }
        }
      ],
      "result": [
        {
          "src": "assets/img/structures/pump-modal.webp",
          "caption": {
            "fr": "Analyse modale : comment le massif vibre",
            "en": "Modal analysis: how the block vibrates"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/pump-frequences-fr.webp",
            "en": "assets/img/structures/pump-frequences-en.webp"
          },
          "caption": {
            "fr": "Fréquences du massif et de la pompe",
            "en": "Block and pump frequencies"
          }
        },
        {
          "src": "assets/img/structures/pump-harmonique.webp",
          "caption": {
            "fr": "Analyse harmonique : amplitudes à 25 Hz",
            "en": "Harmonic analysis: amplitudes at 25 Hz"
          }
        },
        {
          "src": "assets/img/structures/pump-statique.webp",
          "caption": {
            "fr": "Analyse statique : tassement et contraintes",
            "en": "Static analysis: settlement and stresses"
          }
        },
        {
          "src": "assets/img/structures/pump-moments.webp",
          "caption": {
            "fr": "Contrôle par un modèle panneau : moments",
            "en": "Check with a slab model: bending moments"
          }
        },
        {
          "src": "assets/img/structures/pump-ferraillage.webp",
          "caption": {
            "fr": "Sections d'acier : le minimum suffit",
            "en": "Steel areas: the minimum is enough"
          }
        }
      ],
      "built": [
        {
          "src": {
            "fr": "assets/img/structures/pump-plans-fr.webp",
            "en": "assets/img/structures/pump-plans-en.webp"
          },
          "caption": {
            "fr": "Coffrage, ferraillage et résultats",
            "en": "Formwork, reinforcement and results"
          }
        },
        {
          "src": {
            "fr": "assets/img/structures/pump-maquette-fr.webp",
            "en": "assets/img/structures/pump-maquette-en.webp"
          },
          "caption": {
            "fr": "Les pompes sur leurs massifs · maquette 3D",
            "en": "The pumps on their blocks · 3D model"
          }
        }
      ],
      "notes": {
        "model": {
          "fr": "Le massif et le sol sont modélisés dans Robot à partir d'Excel, avec mon outil Dynamo.",
          "en": "The block and the soil are modelled in Robot from Excel, with my Dynamo tool."
        },
        "result": {
          "fr": "Le massif vibre entre 2,6 et 7,9 Hz, loin des 25 Hz de la pompe : pas de résonance.",
          "en": "The block vibrates between 2.6 and 7.9 Hz, far from the pump at 25 Hz: no resonance."
        },
        "built": {
          "fr": "Un second modèle, en panneau, confirme que l'acier minimal suffit sur les deux faces.",
          "en": "A second model, as a slab, confirms that minimum steel is enough on both faces."
        }
      },
      "barsTitle": {
        "fr": "Part de la limite atteinte",
        "en": "Share of the limit reached"
      },
      "bars": [
        {
          "label": {
            "fr": "Amplitude transversale",
            "en": "Transverse amplitude"
          },
          "pct": 50,
          "detail": {
            "fr": "0,10 sur 0,20 mm",
            "en": "0.10 of 0.20 mm"
          }
        },
        {
          "label": {
            "fr": "Amplitude verticale",
            "en": "Vertical amplitude"
          },
          "pct": 20,
          "detail": {
            "fr": "0,04 sur 0,20 mm",
            "en": "0.04 of 0.20 mm"
          }
        },
        {
          "label": {
            "fr": "Traction du béton",
            "en": "Concrete tension"
          },
          "pct": 3,
          "detail": {
            "fr": "0,08 sur 2,9 MPa",
            "en": "0.08 of 2.9 MPa"
          }
        }
      ],
      "specs": {
        "model": [
          {
            "k": {
              "fr": "Maillage",
              "en": "Mesh"
            },
            "v": {
              "fr": "0,25 m, 5 couches",
              "en": "0.25 m, 5 layers"
            }
          },
          {
            "k": {
              "fr": "Sol vertical",
              "en": "Vertical soil"
            },
            "v": {
              "fr": "6 860 kN/m³",
              "en": "6,860 kN/m³"
            }
          },
          {
            "k": {
              "fr": "Sol horizontal",
              "en": "Horizontal soil"
            },
            "v": {
              "fr": "3 430 kN/m³",
              "en": "3,430 kN/m³"
            }
          },
          {
            "k": {
              "fr": "Amortissement",
              "en": "Damping"
            },
            "v": {
              "fr": "5 %",
              "en": "5%"
            }
          }
        ],
        "built": [
          {
            "k": {
              "fr": "Massif",
              "en": "Block"
            },
            "v": {
              "fr": "3,60 × 1,80 m",
              "en": "3.60 × 1.80 m"
            }
          },
          {
            "k": {
              "fr": "Béton",
              "en": "Concrete"
            },
            "v": "C30/37"
          },
          {
            "k": {
              "fr": "Armatures",
              "en": "Rebar"
            },
            "v": {
              "fr": "HA20, deux faces",
              "en": "H20, both faces"
            }
          },
          {
            "k": {
              "fr": "Ancrages",
              "en": "Anchors"
            },
            "v": "6"
          }
        ]
      },
      "ratioNeed": "1300/2280"
    },
    {
      "id": "mrm",
      "project": {
        "fr": "Marrakech",
        "en": "Marrakech"
      },
      "title": {
        "fr": "Projet MRM",
        "en": "MRM Project"
      },
      "soon": {
        "fr": "Fiche en préparation",
        "en": "Coming soon"
      }
    },
    {
      "id": "sap",
      "project": {
        "fr": "Unité d'acide sulfurique (Sulfuric Acid Plant)",
        "en": "Sulfuric Acid Plant"
      },
      "title": {
        "fr": "Pipe rack et plateforme : structure métallique et fondations",
        "en": "Pipe rack and platform: steel structure and foundations"
      },
      "need": {
        "fr": "Porter les pipes d'acide entre quatre réservoirs et donner aux opérateurs un accès sûr aux vannes.",
        "en": "Carry the acid pipes between four tanks and give operators safe access to the valves."
      },
      "facts": {
        "fr": [],
        "en": []
      },
      "portrait": true,
      "ratio": "3/4",
      "needImg": [
        {
          "src": "assets/img/structures/st-principe.svg",
          "caption": {
            "fr": "Schéma de principe",
            "en": "Principle diagram"
          }
        },
        {
          "src": "assets/img/structures/st-01-tank-area.webp",
          "caption": {
            "fr": "La zone des réservoirs · en bleu, les deux ouvrages",
            "en": "The tank area · the two structures in blue"
          }
        },
        {
          "src": "assets/img/structures/st-03b-access-overview.webp",
          "caption": {
            "fr": "À quoi servent ces ouvrages",
            "en": "What the structures are for"
          }
        },
        {
          "src": "assets/img/structures/st-03c-access-use.webp",
          "caption": {
            "fr": "Accès aux vannes et à la tour",
            "en": "Access to the valves and the tower"
          }
        }
      ],
      "legend": [
        {
          "kind": "steel",
          "label": {
            "fr": "Charpente",
            "en": "Steelwork"
          }
        },
        {
          "kind": "pipe",
          "label": "Pipes"
        },
        {
          "kind": "new",
          "label": {
            "fr": "Fondations",
            "en": "Foundations"
          }
        }
      ],
      "figures": [
        {
          "value": "4",
          "label": {
            "fr": "réservoirs",
            "en": "tanks"
          }
        },
        {
          "value": "2",
          "label": {
            "fr": "ouvrages raccordés",
            "en": "connected structures"
          }
        },
        {
          "value": "6 m",
          "label": {
            "fr": "de hauteur",
            "en": "high"
          }
        }
      ],
      "codes": [
        "EC3",
        "EC2",
        "RPS 2011",
        "Robot",
        "Navisworks"
      ],
      "model": [
        {
          "src": "assets/img/structures/st-03-pipe-rack-platform.webp",
          "caption": {
            "fr": "De la maquette 3D aux modèles Robot",
            "en": "From the 3D model to the Robot models"
          }
        },
        {
          "src": "assets/img/structures/st-04-pipe-rack-model.webp",
          "caption": {
            "fr": "Pipe rack : charpente et profilés",
            "en": "Pipe rack: steelwork and sections"
          }
        },
        {
          "src": "assets/img/structures/st-05-platform-model.webp",
          "caption": {
            "fr": "Plateforme : charpente et profilés",
            "en": "Platform: steelwork and sections"
          }
        },
        {
          "src": "assets/img/structures/st-06-pipe-rack-loading.webp",
          "caption": {
            "fr": "Pipe rack : poids des pipes et vent",
            "en": "Pipe rack: pipe loads and wind"
          }
        },
        {
          "src": "assets/img/structures/st-07-platform-loading.webp",
          "caption": {
            "fr": "Plateforme : poids propre et friction des pipes",
            "en": "Platform: dead load and pipe friction"
          }
        },
        {
          "src": "assets/img/structures/st-08-load-transfer.webp",
          "caption": {
            "fr": "Du pipe rack à la plateforme : transfert des réactions",
            "en": "From pipe rack to platform: transfer of reactions"
          }
        },
        {
          "src": "assets/img/structures/st-05b-crossover.webp",
          "caption": {
            "fr": "Crossover : modèle de calcul et déplacements en tête de poteaux (ELS)",
            "en": "Crossover: calculation model and column head displacements (SLS)"
          }
        },
        {
          "src": "assets/img/structures/st-05c-tank-access.webp",
          "caption": {
            "fr": "Tank access : modèle de calcul et simulation",
            "en": "Tank access: calculation model and simulation"
          }
        }
      ],
      "result": [
        {
          "src": "assets/img/structures/st-13-platform-verification.webp",
          "caption": {
            "fr": "Plateforme : vérification de l'acier",
            "en": "Platform: steel verification"
          }
        },
        {
          "src": "assets/img/structures/st-12-pipe-rack-verification.webp",
          "caption": {
            "fr": "Pipe rack : vérification de l'acier",
            "en": "Pipe rack: steel verification"
          }
        },
        {
          "src": "assets/img/structures/st-09-pipe-rack-modal.webp",
          "caption": {
            "fr": "Pipe rack : analyse modale",
            "en": "Pipe rack: modal analysis"
          }
        },
        {
          "src": "assets/img/structures/st-10-platform-modal.webp",
          "caption": {
            "fr": "Plateforme : analyse modale",
            "en": "Platform: modal analysis"
          }
        },
        {
          "src": "assets/img/structures/st-11-pipe-rack-seismic.webp",
          "caption": {
            "fr": "Pipe rack : spectres sismiques RPS 2011",
            "en": "Pipe rack: RPS 2011 seismic spectra"
          }
        },
        {
          "src": "assets/img/structures/st-14-beam-column-connection.webp",
          "caption": {
            "fr": "Assemblage poutre-poteau",
            "en": "Beam to column connection"
          }
        },
        {
          "src": "assets/img/structures/st-15-column-base-check.webp",
          "caption": {
            "fr": "Pied de poteau et ancrages",
            "en": "Column base and anchors"
          }
        },
        {
          "src": "assets/img/structures/st-16-foundation-reactions.webp",
          "caption": {
            "fr": "Réactions d'appui",
            "en": "Support reactions"
          }
        },
        {
          "src": "assets/img/structures/st-18-footing-check.webp",
          "caption": {
            "fr": "Vérification d'une semelle",
            "en": "Footing check"
          }
        },
        {
          "src": "assets/img/structures/st-19-platform-footings.webp",
          "caption": {
            "fr": "Plateforme : semelles et ferraillage",
            "en": "Platform: footings and reinforcement"
          }
        }
      ],
      "built": [
        {
          "src": "assets/img/structures/st-02-structures.webp",
          "caption": {
            "fr": "Les ouvrages de la zone · maquette 3D",
            "en": "The structures of the area · 3D model"
          }
        },
        {
          "src": "assets/img/structures/st-17-foundation-design.webp",
          "caption": {
            "fr": "Fondations du pipe rack et de la plateforme",
            "en": "Foundations of the pipe rack and the platform"
          }
        },
        {
          "src": "assets/img/structures/st-20-details.webp",
          "caption": {
            "fr": "Détails : platine et ferraillage",
            "en": "Details: base plate and reinforcement"
          }
        }
      ],
      "notes": {
        "model": {
          "fr": "Deux ouvrages, une seule étude : les réactions du pipe rack deviennent des charges sur la plateforme.",
          "en": "Two structures, one study: the pipe rack reactions become loads on the platform."
        },
        "result": {
          "fr": "L'acier travaille au plus à 72 % de sa résistance et les déplacements restent sous la limite.",
          "en": "The steel works at 72% of its strength at most, and displacements stay below the limit."
        },
        "built": {
          "fr": "De la poutre à la semelle : charpente, assemblages, ancrages et fondations.",
          "en": "From beam to footing: steelwork, connections, anchors and foundations."
        }
      },
      "barsTitle": {
        "fr": "Part de la limite atteinte",
        "en": "Share of the limit reached"
      },
      "bars": [
        {
          "label": {
            "fr": "Acier du pipe rack",
            "en": "Pipe rack steel"
          },
          "pct": 72,
          "detail": {
            "fr": "taux maximal 0,72 sur 1,00",
            "en": "peak ratio 0.72 of 1.00"
          }
        },
        {
          "label": {
            "fr": "Acier de la plateforme",
            "en": "Platform steel"
          },
          "pct": 64,
          "detail": {
            "fr": "taux maximal 0,64 sur 1,00",
            "en": "peak ratio 0.64 of 1.00"
          }
        },
        {
          "label": {
            "fr": "Déplacement des poteaux",
            "en": "Column displacement"
          },
          "pct": 82,
          "detail": {
            "fr": "24,7 sur 30,1 mm",
            "en": "24.7 of 30.1 mm"
          }
        }
      ],
      "specs": {
        "model": [
          {
            "k": "Pipes",
            "v": {
              "fr": "14,5 à 15,7 kN",
              "en": "14.5 to 15.7 kN"
            }
          },
          {
            "k": {
              "fr": "Vent",
              "en": "Wind"
            },
            "v": {
              "fr": "0,25 kN/m",
              "en": "0.25 kN/m"
            }
          },
          {
            "k": {
              "fr": "Friction max",
              "en": "Max friction"
            },
            "v": {
              "fr": "20,7 kN",
              "en": "20.7 kN"
            }
          },
          {
            "k": {
              "fr": "Séisme",
              "en": "Seismic"
            },
            "v": "RPS 2011"
          }
        ],
        "built": [
          {
            "k": {
              "fr": "Profilés",
              "en": "Sections"
            },
            "v": "HEA, IPE, UPN"
          },
          {
            "k": {
              "fr": "Semelles",
              "en": "Footings"
            },
            "v": {
              "fr": "jusqu'à 2,7 × 2,5 m",
              "en": "up to 2.7 × 2.5 m"
            }
          },
          {
            "k": {
              "fr": "Armatures",
              "en": "Rebar"
            },
            "v": {
              "fr": "HA14 / 150 mm",
              "en": "H14 / 150 mm"
            }
          },
          {
            "k": {
              "fr": "Ancrages",
              "en": "Anchors"
            },
            "v": {
              "fr": "Ø20, classe 8.8",
              "en": "Ø20, class 8.8"
            }
          }
        ]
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
    }
  ]
};
