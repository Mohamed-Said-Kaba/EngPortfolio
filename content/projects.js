// Projets réels, classés par employeur. Textes bilingues { fr, en }.
// "role" : ce que j'ai fait moi-même (vérifié sur les cartouches des documents).
// "images" : visuels retraités (kind : photo, render = visuel d'illustration, concept = schéma). La première sert de couverture.
window.SITE = window.SITE || {};
window.SITE.projects = {
  "groups": [
    {
      "org": "Cap Ingénierie International",
      "line": {
        "fr": "Bureau d'études Structure, MEP et BIM, Casablanca",
        "en": "Structural, MEP and BIM design office, Casablanca"
      },
      "items": [
        {
          "id": "mrm",
          "icon": "building",
          "title": {
            "fr": "Médina Royal Mansour, Marrakech",
            "en": "Medina Royal Mansour, Marrakech"
          },
          "where": {
            "fr": "Projet d'envergure à usages mixtes · plusieurs blocs béton armé",
            "en": "Large mixed-use development · several reinforced concrete blocks"
          },
          "period": {
            "fr": "Depuis sept. 2026",
            "en": "Since Sept. 2026"
          },
          "summary": {
            "fr": "Des bâtiments en béton armé conçus pour résister au séisme, suivis du modèle de calcul jusqu'aux plans d'exécution et au chantier.",
            "en": "Reinforced concrete buildings designed to withstand earthquakes, followed from the analysis model to execution drawings and the site."
          },
          "role": {
            "fr": [
              "Modèles sismiques RPS 2011 sous Robot, dimensionnement EC2 de plusieurs blocs en parallèle.",
              "Dalle de transfert : flexion, flèche et poinçonnement.",
              "Plans d'exécution, réponses aux remarques du bureau de contrôle avec le chef de projet.",
              "Cohérence entre la maquette Revit et le modèle de calcul, interfaces avec les autres lots.",
              "Sur le chantier : réception du ferraillage des voiles, poteaux et fondations avec l'ingénieur chantier."
            ],
            "en": [
              "RPS 2011 seismic models in Robot, EC2 design of several blocks in parallel.",
              "Transfer slab: bending, deflection and punching shear.",
              "Execution drawings, replies to the checking engineer's comments with the project manager.",
              "Consistency between the Revit model and the analysis model, interfaces with other trades.",
              "On site: inspection of wall, column and foundation reinforcement with the site engineer."
            ]
          },
          "tags": [
            "RPS 2011",
            "EC2",
            "Robot",
            "Revit"
          ],
          "images": [
            {
              "src": "assets/img/projects/mrm/vue-principale.webp",
              "kind": "render",
              "caption": {
                "fr": "L'extension de la Médina, vue d'ensemble · visuel d'illustration",
                "en": "The Medina extension, overall view · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/mrm/chantier-vue-aerienne.webp",
              "kind": "photo",
              "caption": {
                "fr": "Chantier en cours : fondations et premiers voiles",
                "en": "Site in progress: foundations and first walls"
              }
            },
            {
              "src": "assets/img/projects/mrm/reception-ferraillage.webp",
              "kind": "photo",
              "caption": {
                "fr": "Réception du ferraillage des voiles avec l'ingénieur chantier",
                "en": "Wall reinforcement inspection with the site engineer"
              }
            },
            {
              "src": "assets/img/projects/mrm/chantier-poteaux.webp",
              "kind": "photo",
              "caption": {
                "fr": "Attentes de poteaux et de voiles",
                "en": "Column and wall starter bars"
              }
            },
            {
              "src": "assets/img/projects/mrm/chantier-fondations.webp",
              "kind": "photo",
              "caption": {
                "fr": "Semelles et longrines",
                "en": "Footings and ground beams"
              }
            },
            {
              "src": "assets/img/projects/mrm/chantier-bloc.webp",
              "kind": "photo",
              "caption": {
                "fr": "Fondations d'un bloc",
                "en": "Foundations of one block"
              }
            },
            {
              "src": "assets/img/projects/mrm/voile-coule.webp",
              "kind": "photo",
              "caption": {
                "fr": "Voile coulé, ferraillage de la levée suivante",
                "en": "Cast wall, reinforcement for the next lift"
              }
            },
            {
              "src": "assets/img/projects/mrm/echafaudage-voile.webp",
              "kind": "photo",
              "caption": {
                "fr": "Voile en élévation",
                "en": "Wall rising"
              }
            },
            {
              "src": "assets/img/projects/mrm/chantier-ensemble.webp",
              "kind": "photo",
              "caption": {
                "fr": "Vue du chantier",
                "en": "Site view"
              }
            },
            {
              "src": "assets/img/projects/mrm/trait-dore.webp",
              "kind": "concept",
              "caption": {
                "fr": "Le plan masse en trait · schéma conceptuel",
                "en": "Site plan in line drawing · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/mrm/sur-le-chantier.webp",
              "kind": "photo",
              "caption": {
                "fr": "Sur le chantier, visite de réception",
                "en": "On site, inspection visit"
              }
            }
          ],
          "featured": true
        }
      ],
      "role": {
        "fr": "Ingénieur Structure & Développement d'Outils · CDI · depuis sept. 2026",
        "en": "Structural & Tools Development Engineer · Permanent contract · since Sept. 2026"
      }
    },
    {
      "org": "JESA S.A. (OCP / Worley)",
      "line": {
        "fr": "Ingénierie et gestion de projets du groupe OCP",
        "en": "Engineering and project management for the OCP Group"
      },
      "items": [
        {
          "id": "sph",
          "icon": "bridge",
          "title": {
            "fr": "Corridor Safi : site existant vers Safi Phosphate Hub",
            "en": "Safi corridor: existing site to Safi Phosphate Hub"
          },
          "where": {
            "fr": "Programme SP2M · Safi",
            "en": "SP2M programme · Safi"
          },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Un couloir de plusieurs kilomètres où passent les canalisations entre l'ancien site et le nouveau hub : ponts de tuyauteries, supports au sol, fosses de relevage.",
            "en": "A multi-kilometre corridor carrying pipelines between the existing site and the new hub: pipe bridges, ground supports, sump pits."
          },
          "role": {
            "fr": [
              "Pipe bridges et pipe racks : modèle Robot de la charpente, charges des tuyauteries, dimensionnement des profilés, puis fondations (fûts sur radiers) à partir des réactions.",
              "Calcul des sleepers et des supports en T.",
              "Notes de calcul de fosses de relevage enterrées (poussée des terres, étanchéité).",
              "Rédaction de 8 dossiers d'appel d'offres : génie civil, charpente, clôture, décapage, topographie, laboratoire, géotechnique.",
              "Analyse technique de 10 offres sur deux packages."
            ],
            "en": [
              "Pipe bridges and pipe racks: Robot model of the steelwork, piping loads, member design, then foundations (pedestals on rafts) from the reactions.",
              "Design of sleepers and T-supports.",
              "Calculation notes for buried sump pits (earth pressure, watertightness).",
              "Wrote 8 tender packages: civil, steel, fencing, stripping, survey, laboratory, geotechnics.",
              "Technical evaluation of 10 bids on two packages."
            ]
          },
          "tags": [
            "Pipe bridges",
            "Sleepers",
            "Robot",
            "EC2 / EC3",
            "ITB / TBE"
          ],
          "images": [
            {
              "src": "assets/img/structures/pb-navis.webp",
              "kind": "model",
              "caption": {
                "fr": "Pipe bridges sur fûts et radiers · maquette 3D Navisworks",
                "en": "Pipe bridges on pedestals and rafts · Navisworks 3D model"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-2.webp",
              "kind": "render",
              "caption": {
                "fr": "Le corridor et un pipe bridge au-dessus d'une route · visuel d'illustration",
                "en": "The corridor and a pipe bridge over a road · illustrative visual"
              }
            },
            {
              "src": "assets/img/structures/pb-positions.webp",
              "kind": "model",
              "caption": {
                "fr": "Position des ponts 1 à 4 le long du corridor · maquette 3D",
                "en": "Location of bridges 1 to 4 along the corridor · 3D model"
              }
            },
            {
              "src": "assets/img/structures/pb-modele.webp",
              "kind": "model",
              "caption": {
                "fr": "Pipe bridge et ses fondations · modèle de calcul Robot",
                "en": "Pipe bridge and its foundations · Robot calculation model"
              }
            },
            {
              "src": "assets/img/structures/pb-pipe-rack.webp",
              "kind": "model",
              "caption": {
                "fr": "Pipe rack du corridor · modèle de calcul Robot",
                "en": "Corridor pipe rack · Robot calculation model"
              }
            },
            {
              "src": "assets/img/structures/pb-charges-friction.webp",
              "kind": "model",
              "caption": {
                "fr": "Charges des tuyauteries : cas du frottement",
                "en": "Piping loads: friction case"
              }
            },
            {
              "src": "assets/img/structures/pb-reactions.webp",
              "kind": "model",
              "caption": {
                "fr": "Réactions en pied de poteau, reprises pour les fondations",
                "en": "Column base reactions, used for the foundations"
              }
            },
            {
              "src": "assets/img/structures/pb-pression-sol.webp",
              "kind": "model",
              "caption": {
                "fr": "Pression sur le sol sous les radiers",
                "en": "Soil pressure under the rafts"
              }
            },
            {
              "src": "assets/img/structures/pb-ferraillage.webp",
              "kind": "model",
              "caption": {
                "fr": "Ferraillage du radier",
                "en": "Raft reinforcement"
              }
            },
            {
              "src": "assets/img/projects/sph/schema.webp",
              "kind": "concept",
              "caption": {
                "fr": "Du site existant de Safi au SPH · schéma conceptuel",
                "en": "From the existing Safi site to SPH · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-1.webp",
              "kind": "render",
              "caption": {
                "fr": "Le tracé vers le nouveau hub · visuel d'illustration",
                "en": "The route to the new hub · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-3.webp",
              "kind": "render",
              "caption": {
                "fr": "Unité MP1 : réservoirs et zone de pompage · visuel d'illustration",
                "en": "MP1 unit: tanks and pumping area · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-4.webp",
              "kind": "render",
              "caption": {
                "fr": "Trois conduites sur sleepers · visuel d'illustration",
                "en": "Three pipes on sleepers · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-5.webp",
              "kind": "render",
              "caption": {
                "fr": "Pipe rack et traversée · visuel d'illustration",
                "en": "Pipe rack and crossing · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-6.webp",
              "kind": "render",
              "caption": {
                "fr": "Supports le long d'une route · visuel d'illustration",
                "en": "Supports along a road · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/sph/vue-7.webp",
              "kind": "render",
              "caption": {
                "fr": "Fosse de relevage et pompes · visuel d'illustration",
                "en": "Sump pit and pumps · illustrative visual"
              }
            }
          ]
        },
        {
          "id": "sap",
          "icon": "truss",
          "title": {
            "fr": "Unité d'acide sulfurique (MPH SAP), Mzinda",
            "en": "Sulfuric acid plant (MPH SAP), Mzinda"
          },
          "where": {
            "fr": "Programme SP2M · Mzinda Phosphate Hub",
            "en": "SP2M programme · Mzinda Phosphate Hub"
          },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Les ouvrages autour des réservoirs d'acide sulfurique : plateformes, escaliers de franchissement, pipe rack, fosse de relevage et fondation de pompe.",
            "en": "The structures around the sulfuric acid tanks: platforms, crossover stairs, pipe rack, sump pit and pump foundation."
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
          "tags": [
            "Pipe rack",
            "EC3",
            "EC2",
            "VDR"
          ],
          "images": [
            {
              "src": "assets/img/projects/sap/vue-reservoirs.webp",
              "kind": "render",
              "caption": {
                "fr": "Les réservoirs d'acide sulfurique et leurs structures · visuel d'illustration",
                "en": "Sulfuric acid tanks and their structures · illustrative visual"
              }
            },
            {
              "src": "assets/img/structures/pr-modele.webp",
              "kind": "model",
              "caption": {
                "fr": "Pipe rack, escalier et plateformes · modèle de calcul Robot",
                "en": "Pipe rack, stair and platforms · Robot calculation model"
              }
            },
            {
              "src": "assets/img/structures/pr-charges.webp",
              "kind": "model",
              "caption": {
                "fr": "Charges des tuyauteries appliquées",
                "en": "Applied piping loads"
              }
            },
            {
              "src": "assets/img/structures/pr-acier.webp",
              "kind": "model",
              "caption": {
                "fr": "Dimensionnement des profilés",
                "en": "Member design"
              }
            },
            {
              "src": "assets/img/structures/pr-reactions.webp",
              "kind": "model",
              "caption": {
                "fr": "Réactions transmises aux fondations",
                "en": "Reactions passed to the foundations"
              }
            },
            {
              "src": "assets/img/projects/sap/schema.webp",
              "kind": "concept",
              "caption": {
                "fr": "Les ouvrages autour des réservoirs · schéma conceptuel",
                "en": "The structures around the tanks · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "dry",
          "icon": "beam",
          "title": {
            "fr": "Unité de séchage : stockage de 4 sécheurs rotatifs",
            "en": "Drying unit: storage of 4 rotary dryers"
          },
          "where": {
            "fr": "Programme SP2M · Mzinda",
            "en": "SP2M programme · Mzinda"
          },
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
          "tags": [
            "STAAD / Mat3D",
            "EC2 / EC3",
            "Ancrages"
          ],
          "images": [
            {
              "src": "assets/img/projects/dry/ensemble.webp",
              "kind": "concept",
              "caption": {
                "fr": "Les quatre sécheurs sur charpente et radier · schéma conceptuel",
                "en": "The four dryers on steel frame and raft · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/dry/ossature.webp",
              "kind": "concept",
              "caption": {
                "fr": "Ce qui porte un sécheur : selles, charpente, radier · schéma conceptuel",
                "en": "What carries a dryer: saddles, steel frame, raft · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/dry/rapprochee.webp",
              "kind": "concept",
              "caption": {
                "fr": "Vue au ras du sol · schéma conceptuel",
                "en": "Ground-level view · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "cms",
          "icon": "water",
          "title": {
            "fr": "Pipeline d'acide phosphorique Mzinda - Safi",
            "en": "Mzinda - Safi phosphoric acid pipeline"
          },
          "where": {
            "fr": "Environ 96 km · stations de pompage, de vannes et terminale",
            "en": "About 96 km · pumping, valve and terminal stations"
          },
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
          "tags": [
            "Owner's engineer",
            "Basic design",
            "Navisworks",
            "EPC"
          ],
          "images": [
            {
              "src": "assets/img/projects/cms/station-pompage.webp",
              "kind": "render",
              "caption": {
                "fr": "Station de pompage et départ des conduites · visuel d'illustration",
                "en": "Pumping station and pipeline start · illustrative visual"
              }
            },
            {
              "src": "assets/img/projects/cms/systeme.webp",
              "kind": "concept",
              "caption": {
                "fr": "Le système, de la pompe à la station terminale · schéma conceptuel",
                "en": "The system, from pump to terminal · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/cms/depart.webp",
              "kind": "concept",
              "caption": {
                "fr": "Départ : pompes et pig launchers · schéma conceptuel",
                "en": "Start: pumps and pig launchers · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/cms/arrivee.webp",
              "kind": "concept",
              "caption": {
                "fr": "Arrivée : pig receivers et stockage · schéma conceptuel",
                "en": "Arrival: pig receivers and storage · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "lph",
          "icon": "building",
          "title": {
            "fr": "Bâtiments du PFC Laâyoune",
            "en": "Laayoune PFC buildings"
          },
          "where": {
            "fr": "Phosboucraa · clinique, caserne de pompiers, ateliers et vestiaires",
            "en": "Phosboucraa · clinic, fire station, workshops and changing rooms"
          },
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
          "tags": [
            "Robot",
            "BAEL",
            "RPS 2011",
            "Plans"
          ],
          "images": [
            {
              "src": "assets/img/projects/lph/plan-masse-conceptuel.webp",
              "kind": "concept",
              "caption": {
                "fr": "Les trois bâtiments dans le site · schéma conceptuel",
                "en": "The three buildings on site · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/lph/clinique_structure.webp",
              "kind": "concept",
              "caption": {
                "fr": "Clinique : ossature en béton armé · schéma conceptuel",
                "en": "Clinic: reinforced concrete frame · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/lph/caserne_structure.webp",
              "kind": "concept",
              "caption": {
                "fr": "Caserne : béton armé et charpente · schéma conceptuel",
                "en": "Fire station: concrete and steel · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/lph/ateliers-vestiaires_structure.webp",
              "kind": "concept",
              "caption": {
                "fr": "Ateliers et vestiaires · schéma conceptuel",
                "en": "Workshops and changing rooms · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "boucraa",
          "icon": "road",
          "title": {
            "fr": "Extension de la mine de Boucraa",
            "en": "Boucraa mine expansion"
          },
          "where": {
            "fr": "Phosboucraa · convoyeurs et tours de transfert",
            "en": "Phosboucraa · conveyors and transfer towers"
          },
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
          "tags": [
            "ITB",
            "TBE",
            "DTDP"
          ],
          "images": [
            {
              "src": "assets/img/projects/boucraa/geotechnique.webp",
              "kind": "concept",
              "caption": {
                "fr": "Campagne géotechnique sur le tracé des convoyeurs · schéma conceptuel",
                "en": "Geotechnical campaign along the conveyors · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/boucraa/coupe.webp",
              "kind": "concept",
              "caption": {
                "fr": "Sondages sous une tour de transfert · schéma conceptuel",
                "en": "Boreholes under a transfer tower · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "jorf",
          "icon": "truss",
          "title": {
            "fr": "Jorf Lasfar : extension du stockage aval",
            "en": "Jorf Lasfar: downstream storage expansion"
          },
          "where": {
            "fr": "Package convoyeurs · génie civil et charpente",
            "en": "Conveyor package · civil and steel"
          },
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
          "tags": [
            "ITB",
            "BOQ",
            "MTO"
          ],
          "images": [
            {
              "src": "assets/img/projects/jorf/convoyeurs.webp",
              "kind": "concept",
              "caption": {
                "fr": "Package convoyeurs : fondations et métré · schéma conceptuel",
                "en": "Conveyor package: foundations and take-off · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "tsp",
          "icon": "chart",
          "title": {
            "fr": "TSP Handling & Storage, Jorf Lasfar",
            "en": "TSP Handling & Storage, Jorf Lasfar"
          },
          "where": {
            "fr": "Convoyeurs, tours de transfert et silo d'engrais",
            "en": "Fertilizer conveyors, transfer towers and silo"
          },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Le stockage et le transport de l'engrais TSP, conçus par des fournisseurs et vérifiés par l'ingénierie.",
            "en": "Storage and conveying of TSP fertiliser, designed by suppliers and checked by the engineering team."
          },
          "role": {
            "fr": [
              "Revue des notes de vérification et des plans de fondations de trois convoyeurs : 23 documents du fournisseur.",
              "Dossier d'appel d'offres du suivi topographique."
            ],
            "en": [
              "Review of the supplier's foundation checks and drawings for three conveyors: 23 documents.",
              "Tender package for the topographic survey."
            ]
          },
          "tags": [
            "VDR",
            "ITB"
          ],
          "images": [
            {
              "src": "assets/img/projects/tsp/fondations-convoyeurs.webp",
              "kind": "concept",
              "caption": {
                "fr": "Fondations des convoyeurs revues · schéma conceptuel",
                "en": "Conveyor foundations reviewed · conceptual diagram"
              }
            }
          ]
        },
        {
          "id": "ahf",
          "icon": "soil",
          "title": {
            "fr": "AHF1 Infra OSBL, Jorf Lasfar",
            "en": "AHF1 Infra OSBL, Jorf Lasfar"
          },
          "where": {
            "fr": "Pipe racks et fondations autour d'une usine d'acide fluorhydrique",
            "en": "Pipe racks and foundations around a hydrofluoric acid plant"
          },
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
          "tags": [
            "Pipe racks",
            "ITB",
            "MTO",
            "RFC"
          ],
          "images": [
            {
              "src": "assets/img/projects/ahf/appel-d-offres.webp",
              "kind": "concept",
              "caption": {
                "fr": "Pipe racks OSBL et cycle d'appel d'offres · schéma conceptuel",
                "en": "OSBL pipe racks and tender cycle · conceptual diagram"
              }
            }
          ]
        }
      ],
      "role": {
        "fr": "Civil & Structural Engineer · CDD de 2 ans · août 2024 – juil. 2026 · Casablanca",
        "en": "Civil & Structural Engineer · 2-year fixed-term contract · Aug. 2024 – July 2026 · Casablanca"
      },
      "subs": [
        {
          "id": "sp2m",
          "label": {
            "fr": "Programme SP2M – Central Axis",
            "en": "SP2M – Central Axis programme"
          },
          "intro": {
            "fr": "Le grand programme d'OCP qui relie la mine et les nouvelles usines de Mzinda (Mzinda Phosphate Hub) au Safi Phosphate Hub et à son port, pour produire plus d'engrais.",
            "en": "OCP's major programme linking the mine and the new Mzinda plants (Mzinda Phosphate Hub) to the Safi Phosphate Hub and its port, to produce more fertiliser."
          },
          "items": [
            "sph",
            "sap",
            "dry",
            "cms"
          ]
        },
        {
          "id": "other",
          "label": {
            "fr": "Autres projets du groupe OCP : Laâyoune, Boucraa, Jorf Lasfar",
            "en": "Other OCP Group projects: Laayoune, Boucraa, Jorf Lasfar"
          },
          "items": [
            "lph",
            "boucraa",
            "jorf",
            "tsp",
            "ahf"
          ]
        }
      ]
    },
    {
      "org": {
        "fr": "Stages d'ingénieur",
        "en": "Engineering internships"
      },
      "line": {
        "fr": "2022 – 2023",
        "en": "2022 – 2023"
      },
      "stages": [
        "tgcc",
        "adm",
        "dome",
        "r4",
        "mep"
      ],
      "intro": {
        "fr": "Pendant ma formation, j'ai effectué 5 stages en entreprise, en plus de mon projet de fin d'études.",
        "en": "During my studies, I completed 5 company internships, in addition to my final-year project."
      },
      "rows": [
        2,
        3
      ]
    }
  ]
};
