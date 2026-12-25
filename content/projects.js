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
            "fr": "Marrakech, Maroc",
            "en": "Marrakech, Morocco"
          },
          "period": {
            "fr": "Depuis sept. 2026",
            "en": "Since Sept. 2026"
          },
          "summary": {
            "fr": "La Médina Royal Mansour est un grand ensemble à usages mixtes à Marrakech, en zone sismique : villas, résidences haut de gamme et commerces, en blocs de deux sous-sols et trois niveaux. Cap Ingénierie International assure les études techniques, structure et coordination BIM, du modèle de calcul aux plans d'exécution.",
            "en": "The Medina Royal Mansour is a large mixed-use development in Marrakech, in a seismic zone: villas, high-end residences and shops, in blocks of two basements and three levels. Cap Ingénierie International carries out the technical studies, structure and BIM coordination, from the analysis model to the construction drawings."
          },
          "role": {
            "fr": [
              "modèles sismiques sous Robot (RPS 2011) et dimensionnement en béton armé (Eurocode 2) ;",
              "fondations, notamment les grands radiers sous séisme, et dalles de transfert, avec le suivi de la variante post-tension auprès du bureau d'études spécialisé ;",
              "notes de calcul et plans d'exécution, en cohérence avec la maquette Revit et en lien avec les autres lots et les intervenants BIM ;",
              "amélioration des méthodes de calcul et développement d'outils sur mesure qui utilisent l'API de Robot, déployés auprès de l'équipe."
            ],
            "en": [
              "seismic models in Robot (RPS 2011) and reinforced concrete design (Eurocode 2);",
              "foundations, notably large raft foundations under seismic loads, and transfer slabs, following the post-tension variant with the specialist design office;",
              "calculation notes and construction drawings, consistent with the Revit model and coordinated with the other trades and BIM stakeholders;",
              "improving calculation methods and developing custom tools that use the Robot API, deployed across the team."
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
                "fr": "La Médina, vue d'ensemble · visuel d'illustration",
                "en": "The Medina, overall view · illustrative visual"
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
          "featured": true,
          "story": {
            "fr": "Je travaille aux côtés du chef de projet sur plusieurs blocs à la fois :",
            "en": "I work alongside the project manager on several blocks at once:"
          },
          "hyp": {
            "button": {
              "fr": "Données de conception",
              "en": "Design data"
            },
            "title": {
              "fr": "MRM : données de conception",
              "en": "MRM: design data"
            },
            "items": [
              {
                "k": {
                  "fr": "Durée d'utilisation",
                  "en": "Design working life"
                },
                "v": {
                  "fr": "100 ans",
                  "en": "100 years"
                }
              },
              {
                "k": {
                  "fr": "Règlement sismique",
                  "en": "Seismic code"
                },
                "v": {
                  "fr": "RPS 2000 version 2011",
                  "en": "RPS 2000, 2011 version"
                }
              },
              {
                "k": {
                  "fr": "Zone sismique",
                  "en": "Seismic zone"
                },
                "v": {
                  "fr": "Za = 4 (0,18 g sur 100 ans)",
                  "en": "Za = 4 (0.18 g over 100 years)"
                }
              },
              {
                "k": {
                  "fr": "Classe de la structure",
                  "en": "Structure class"
                },
                "v": {
                  "fr": "II, bâtiment du grand public (I = 1,20)",
                  "en": "II, public building (I = 1.20)"
                }
              },
              {
                "k": {
                  "fr": "Site et ductilité",
                  "en": "Site and ductility"
                },
                "v": {
                  "fr": "Site S2, ductilité faible (ND1)",
                  "en": "Site S2, low ductility (ND1)"
                }
              },
              {
                "k": {
                  "fr": "Contreventement",
                  "en": "Bracing system"
                },
                "v": {
                  "fr": "Voiles (K = 1,4)",
                  "en": "Shear walls (K = 1.4)"
                }
              },
              {
                "k": {
                  "fr": "Béton",
                  "en": "Concrete"
                },
                "v": {
                  "fr": "C35/45 en sous-sols et fondations, C30/37 en étages",
                  "en": "C35/45 in basements and foundations, C30/37 above"
                }
              },
              {
                "k": {
                  "fr": "Acier",
                  "en": "Steel"
                },
                "v": {
                  "fr": "HA 500 classe B",
                  "en": "Rebar 500 class B"
                }
              },
              {
                "k": {
                  "fr": "Sol et fondations",
                  "en": "Soil and foundations"
                },
                "v": {
                  "fr": "Fondations superficielles, 7 bars à l'ELS",
                  "en": "Shallow foundations, 7 bar at SLS"
                }
              },
              {
                "k": {
                  "fr": "Normes",
                  "en": "Standards"
                },
                "v": {
                  "fr": "Eurocodes et RPS 2011",
                  "en": "Eurocodes and RPS 2011"
                }
              }
            ]
          }
        }
      ],
      "role": {
        "fr": "Ingénieur Civil & Structure et Développement d'Outils · CDI · depuis sept. 2026",
        "en": "Civil & Structural Engineer and Tools Developer · Permanent contract · since Sept. 2026"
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
            "fr": "Corridor de pipes de Safi (Existing site Safi to SPH Corridor)",
            "en": "Existing site Safi to SPH Corridor"
          },
          "where": {
            "fr": "Programme SP2M · Safi",
            "en": "SP2M programme · Safi"
          },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Un corridor d'environ 7,5 km qui relie le site existant de Safi au nouveau hub (SPH, Safi Phosphate Hub) et porte les pipes d'acide phosphorique. J'ai calculé une partie des ouvrages : pipe bridges, sleepers, sump pits et supports.",
            "en": "A corridor of about 7.5 km linking the existing Safi site to the new hub (SPH, Safi Phosphate Hub), carrying the phosphoric acid pipes. I designed part of the structures: pipe bridges, sleepers, sump pits and supports."
          },
          "role": {
            "fr": [
              "Pipe bridges et pipe racks : modèle Robot de la charpente, charges des tuyauteries, dimensionnement des profilés, puis fondations (fûts sur radiers) à partir des réactions.",
              "Calcul des sleepers et des supports en T.",
              "Notes de calcul de sump pits semi-enterrés (poussée des terres, étanchéité).",
              "Rédaction de 8 dossiers d'appel d'offres : génie civil, charpente, clôture, décapage, topographie, laboratoire, géotechnique.",
              "Analyse technique de 10 offres sur deux packages."
            ],
            "en": [
              "Pipe bridges and pipe racks: Robot model of the steelwork, piping loads, member design, then foundations (pedestals on rafts) from the reactions.",
              "Design of sleepers and T-supports.",
              "Calculation notes for semi-buried sump pits (earth pressure, watertightness).",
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
                "fr": "Charges des pipes : cas du frottement",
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
                "fr": "Trois pipes sur sleepers · visuel d'illustration",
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
                "fr": "Sump pit et pompes · visuel d'illustration",
                "en": "Sump pit and pumps · illustrative visual"
              }
            }
          ],
          "story": {
            "fr": "J'ai modélisé sous Robot les pipe bridges et les pipe racks du corridor : charpente métallique, charges des pipes données par la discipline piping, dimensionnement des profilés, puis fondations (fûts sur radiers) à partir des réactions. J'ai aussi calculé les sleepers, les supports en T et les sump pits enterrés. Côté marchés, j'ai rédigé huit dossiers d'appel d'offres (génie civil, charpente, clôture, décapage, topographie, laboratoire, géotechnique) et analysé techniquement dix offres sur deux packages.",
            "en": "I modelled the corridor's pipe bridges and pipe racks in Robot: steel structure, pipe loads from the piping discipline, member design, then foundations (pedestals on rafts) from the reactions. I also designed the sleepers, the T-supports and the buried sump pits. On the procurement side, I wrote eight tender packages (civil, steel, fencing, stripping, survey, laboratory, geotechnics) and technically assessed ten bids on two packages."
          }
        },
        {
          "id": "sap",
          "icon": "truss",
          "title": {
            "fr": "Unité d'acide sulfurique (MPH SAP), Mzinda",
            "en": "MPH SAP (Sulfuric Acid Plant)"
          },
          "where": {
            "fr": "Programme SP2M · Mzinda Phosphate Hub",
            "en": "SP2M programme · Mzinda Phosphate Hub"
          },
          "period": "2024 - 2026",
          "summary": {
            "fr": "Pour fabriquer l'acide phosphorique à Mzinda, il faut de l'acide sulfurique, donc du soufre : ce projet couvre les unités d'acide sulfurique et le stockage du soufre liquide. J'ai conçu les ouvrages autour des réservoirs : plateformes, escaliers de franchissement, pipe rack, sump pit et fondations de pompes.",
            "en": "To make phosphoric acid at Mzinda, sulfuric acid is needed, so sulfur: this project covers the sulfuric acid units and liquid sulfur storage. I designed the structures around the tanks: platforms, crossover stairs, pipe rack, sump pit and pump foundations."
          },
          "role": {
            "fr": [
              "Rédacteur des notes de calcul : plateforme PTF01 (charpente et fondations), crossover, plateformes d'accès, pipe rack PR01, sump pit, fondation de pompe.",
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
                "fr": "Charges des pipes appliquées",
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
          ],
          "story": {
            "fr": "J'ai rédigé les notes de calcul des ouvrages autour des réservoirs : plateforme PTF01 (charpente et fondations), escalier de franchissement du mur de rétention, plateformes d'accès, pipe rack PR01, sump pit et fondation de pompe. J'ai aussi écrit les spécifications de construction et de peinture de la charpente pour l'appel d'offres. Pendant le congé du chef de projet génie civil, j'ai assuré son intérim : suivi des livrables des fournisseurs, vérification de leurs notes et plans, validation ou rejet.",
            "en": "I wrote the calculation notes for the structures around the tanks: PTF01 platform (steelwork and foundations), crossover stair over the containment wall, access platforms, PR01 pipe rack, sump pit and pump foundation. I also wrote the construction and painting specifications of the steelwork for the tender. While the civil project lead was on leave, I stood in for him: follow-up of supplier deliverables, review of their notes and drawings, approval or rejection."
          }
        },
        {
          "id": "dry",
          "icon": "beam",
          "title": {
            "fr": "Unité de séchage (MPH Drying unit) : stockage de 4 dryers",
            "en": "MPH Drying unit"
          },
          "where": {
            "fr": "Programme SP2M · Mzinda",
            "en": "SP2M programme · Mzinda"
          },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Une usine qui sèche le phosphate de Mzinda (7 millions de tonnes par an, 4 lignes). Quatre dryers de 185 tonnes, livrés avant leur montage, reposaient sur une dalle provisoire non armée déjà fissurée : il fallait les supporter sans risque.",
            "en": "A plant drying the phosphate at Mzinda (7 million tonnes a year, 4 lines). Four 185-tonne dryers, delivered before their erection, sat on an unreinforced temporary slab that was already cracked: they had to be supported safely."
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
                "fr": "Les quatre dryers sur charpente et radier · schéma conceptuel",
                "en": "The four dryers on steel frame and raft · conceptual diagram"
              }
            },
            {
              "src": "assets/img/projects/dry/ossature.webp",
              "kind": "concept",
              "caption": {
                "fr": "Ce qui porte un dryer : selles, charpente, radier · schéma conceptuel",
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
            },
            {
              "src": "assets/img/projects/dry/panneau.webp",
              "kind": "photo",
              "caption": {
                "fr": "Panneau du projet sur le site de Mzinda : les 4 lignes de séchage · photo redressée et nettoyée",
                "en": "Project sign at the Mzinda site: the 4 drying lines · photo straightened and cleaned"
              }
            }
          ],
          "story": {
            "fr": "J'ai conçu la solution de stockage des quatre dryers de 185 t et établi sa note de calcul jusqu'à l'IFC : une charpente métallique sous les selles, avec platines et ancrages, posée sur un radier neuf en béton armé coulé sur la dalle provisoire, et un appui ajouté à mi-portée de chaque dryer. J'ai aussi rédigé le dossier d'appel d'offres de la clôture de la zone de stockage.",
            "en": "I designed the storage solution for the four 185 t dryers and issued its calculation note up to IFC: a steel frame under the saddles, with base plates and anchors, on a new reinforced concrete raft cast over the temporary slab, plus an extra support at each dryer's mid-span. I also wrote the tender package for the storage area fence."
          }
        },
        {
          "id": "cms",
          "icon": "water",
          "title": {
            "fr": "Pipeline d'acide phosphorique (PA Acid Pipeline: MPH to SPH)",
            "en": "PA Acid Pipeline: MPH to SPH"
          },
          "where": {
            "fr": "Programme SP2M · phase 1 : station de pompage 1 vers le terminal SPH",
            "en": "SP2M programme · phase 1: pumping station 1 to the SPH terminal"
          },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Un pipeline d'acide phosphorique de Mzinda vers Safi, réalisé en deux phases. La phase 1, celle sur laquelle j'ai travaillé, part de la station de pompage 1 et arrive au terminal SPH. J'ai suivi sa conception, revu le basic design de génie civil et rédigé la réquisition du package EPC.",
            "en": "A phosphoric acid pipeline from Mzinda to Safi, built in two phases. Phase 1, the one I worked on, runs from pumping station 1 to the SPH terminal. I followed its design, reviewed the civil basic design and wrote the EPC package requisition."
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
                "fr": "Station de pompage et départ des pipes · visuel d'illustration",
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
          ],
          "story": {
            "fr": "Côté maître d'ouvrage, j'ai suivi la phase de conception : coordination avec les concepteurs, réunions, contrôle de la maquette 3D des stations. J'ai revu les plans de basic design de génie civil (vent, agressivité de l'acide, fondations de pompes), qui ont servi au premier bordereau de prix, puis rédigé la réquisition génie civil, structure et architecture du package EPC.",
            "en": "On the owner's side, I followed the design phase: coordination with the designers, meetings, control of the stations' 3D model. I reviewed the civil basic design drawings (wind, acid aggressiveness, pump foundations), which fed the first bill of quantities, then wrote the civil, structural and architectural requisition for the EPC package."
          }
        },
        {
          "id": "lph",
          "icon": "building",
          "title": {
            "fr": "Bâtiments du PFC Laâyoune (LPH Infra)",
            "en": "LPH Infra"
          },
          "where": {
            "fr": "Phosboucraa · bâtiments non process : clinique, caserne de pompiers, ateliers et vestiaires",
            "en": "Phosboucraa · non-process buildings: clinic, fire station, workshops and changing rooms"
          },
          "period": "2025",
          "summary": {
            "fr": "Un complexe industriel au port de Laâyoune a besoin de tous les bâtiments de service d'une usine. J'en ai traité trois, en béton armé, avec une charpente métallique pour la caserne.",
            "en": "An industrial complex at the port of Laayoune needs all the service buildings of a plant. I worked on three of them, in reinforced concrete, with a steel frame for the fire station."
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
          ],
          "story": {
            "fr": "J'ai modélisé sous Robot la clinique, la caserne de pompiers et les ateliers-vestiaires, et produit les carnets de ferraillage des poutres : plus de 500 pages, selon le BAEL et le RPS 2011. J'ai ensuite révisé l'ensemble des plans de structure : fondations, planchers, détails et charpente.",
            "en": "I modelled the clinic, the fire station and the workshops and changing rooms in Robot, and produced the beam reinforcement booklets: over 500 pages, to BAEL and RPS 2011. I then reviewed all the structural drawings: foundations, slabs, details and steel roof."
          }
        },
        {
          "id": "boucraa",
          "icon": "road",
          "title": {
            "fr": "Extension de la mine de Boucraa (Boucraa Mine Expansion, BOME)",
            "en": "Boucraa Mine Expansion (BOME)"
          },
          "where": {
            "fr": "Phosboucraa · phase conceptuelle et achats · convoyeurs et tours de transfert",
            "en": "Phosboucraa · conceptual phase and procurement · conveyors and transfer towers"
          },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Phosboucraa veut porter la mine à 4 millions de tonnes par an en exploitant la zone sud. JESA assure la gestion de projet et l'ingénierie conceptuelle, les entreprises réalisent en EPC.",
            "en": "Phosboucraa wants to raise the mine to 4 million tonnes a year by opening the southern zone. JESA handles project management and conceptual engineering, contractors deliver under EPC."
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
          ],
          "story": {
            "fr": "J'ai rédigé la réquisition et le bordereau du package génie civil et structure de la manutention, analysé techniquement les offres de la campagne géotechnique et planifié les tâches et livrables de la discipline (DTDP).",
            "en": "I wrote the requisition and bill of quantities for the material handling civil and structural package, technically assessed the geotechnical survey bids and planned the discipline's tasks and deliverables (DTDP)."
          }
        },
        {
          "id": "jorf",
          "icon": "truss",
          "title": {
            "fr": "Extension du stockage aval, Jorf Lasfar (Storage Capacity Increase Downstream)",
            "en": "Storage Capacity Increase Downstream"
          },
          "where": {
            "fr": "Complexe Maroc Phosphore III-IV · génie civil et charpente",
            "en": "Maroc Phosphore III-IV complex · civil and steel"
          },
          "period": "2025",
          "summary": {
            "fr": "Extension du stockage des produits finis de Jorf Lasfar, la plus grande plateforme d'engrais du groupe, avec les convoyeurs qui l'alimentent. Site côtier, vent extrême de 50 m/s.",
            "en": "Extension of the finished-product storage at Jorf Lasfar, the group's largest fertilizer platform, with the conveyors that feed it. Coastal site, extreme wind of 50 m/s."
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
          ],
          "story": {
            "fr": "J'ai préparé les dossiers d'appel d'offres génie civil et charpente du package convoyeurs : réquisitions, spécifications, limites de prestation et bordereaux. J'ai aussi établi le métré de classe 2 des fondations, soit environ 750 m³ de béton et 60 t d'acier.",
            "en": "I prepared the civil and steel tender packages for the conveyor package: requisitions, specifications, battery limits and bills of quantities. I also produced the class 2 take-off of the foundations, about 750 m³ of concrete and 60 t of steel."
          }
        },
        {
          "id": "tsp",
          "icon": "chart",
          "title": {
            "fr": "TSP Handling & Storage, Jorf Lasfar",
            "en": "TSP Handling & Storage, Jorf Lasfar"
          },
          "where": {
            "fr": "Jorf Lasfar · marché clé en main : convoyeurs, tours de transfert, silo béton de 4 500 t",
            "en": "Jorf Lasfar · turnkey contract: conveyors, transfer towers, 4,500 t concrete silo"
          },
          "period": "2025 - 2026",
          "summary": {
            "fr": "Le circuit qui amène le phosphate vers l'unité TSP, puis reprend et stocke l'engrais. Les convoyeurs sont conçus par le fournisseur, JESA contrôle leurs études de fondations.",
            "en": "The circuit that brings phosphate to the TSP unit, then takes and stores the fertilizer. The conveyors are designed by the supplier, JESA checks their foundation studies."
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
          ],
          "story": {
            "fr": "J'ai revu pour l'ingénierie les notes de vérification et les plans de fondations de trois convoyeurs, soit 23 documents du fournisseur, avec commentaires et statuts. J'ai aussi rédigé le dossier d'appel d'offres du suivi topographique.",
            "en": "I reviewed for the engineering team the check notes and foundation drawings of three conveyors, 23 supplier documents, with comments and statuses. I also wrote the tender package for the topographic survey."
          }
        },
        {
          "id": "ahf",
          "icon": "soil",
          "title": {
            "fr": "AHF1 Infra OSBL, Jorf Lasfar",
            "en": "AHF1 Infra OSBL, Jorf Lasfar"
          },
          "where": {
            "fr": "Fluoralpha · pipe racks, pipe bridges et fondations hors limites de batterie (OSBL)",
            "en": "Fluoralpha · pipe racks, pipe bridges and foundations outside battery limits (OSBL)"
          },
          "period": "2025",
          "summary": {
            "fr": "Fluoralpha transforme le fluor rejeté par les usines d'acide phosphorique en acide fluorhydrique anhydre (AHF). Les réseaux qui alimentent l'usine passent sur des pipe racks posés sur des fondations béton.",
            "en": "Fluoralpha turns the fluorine released by phosphoric acid plants into anhydrous hydrofluoric acid (AHF). The networks feeding the plant run on pipe racks set on concrete foundations."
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
          ],
          "story": {
            "fr": "J'ai posé la base et les critères de conception, puis préparé les dossiers d'appel d'offres génie civil et charpente, ainsi que les réquisitions géotechnique, géoscan, topographie et bureau de contrôle. J'ai établi les métrés des pipe racks et de leurs fondations et répondu aux questions des soumissionnaires.",
            "en": "I set the design basis and criteria, then prepared the civil and steel tender packages and the geotechnical, geoscan, survey and checking engineer requisitions. I produced the take-offs of the pipe racks and their foundations and answered the bidders' questions."
          }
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
            "fr": "SP2M (Central Axis) est le programme stratégique d'OCP qui construit de nouveaux sites miniers et industriels pour augmenter la production d'engrais phosphatés. Le Mzinda Phosphate Hub, près de Youssoufia, est relié au Safi Phosphate Hub et à son port par des pipelines et des corridors. JESA en assure une partie de l'ingénierie. J'ai travaillé sur quatre de ses projets, présentés ci-dessous.",
            "en": "SP2M (Central Axis) is OCP's strategic programme building new mining and industrial sites to increase phosphate fertiliser production. The Mzinda Phosphate Hub, near Youssoufia, is linked to the Safi Phosphate Hub and its port by pipelines and corridors. JESA provides part of its engineering. I worked on four of its projects, presented below."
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
          ],
          "intro": {
            "fr": "En dehors du programme SP2M, d'autres projets d'OCP sur lesquels j'ai travaillé.",
            "en": "Outside the SP2M programme, other OCP projects I worked on."
          }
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
        "fr": "Durant ma formation, j'ai effectué 5 stages en entreprise, en plus de mon projet de fin d'études.",
        "en": "During my studies, I completed 5 company internships, in addition to my final-year project."
      },
      "rows": [
        2,
        3
      ]
    }
  ]
};
