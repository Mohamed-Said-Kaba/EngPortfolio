// Fiches ouvrages (section "Ouvrages"). Chaque fiche suit le même chemin en 4 cases :
// 1. le besoin  2. le modèle de calcul  3. le résultat  4. ce qui est construit.
// "model" et "result" : chemin d'une capture Robot nettoyée (sans cartouche), ou null tant qu'elle n'est pas fournie.
// Exemple : "model": { "src": "assets/img/structures/sleeper-modele.webp", "caption": { "fr": "...", "en": "..." } }
window.SITE = window.SITE || {};
window.SITE.structures = {
  "items": [
    {
      "id": "sleeper",
      "project": { "fr": "Corridor Safi : site existant vers SPH", "en": "Safi corridor: existing site to SPH" },
      "title": { "fr": "Sleepers sous trois conduites d'acide", "en": "Sleepers under three acid pipes" },
      "need": {
        "fr": "Porter trois conduites d'acide phosphorique tous les 8 m, sur environ 6,5 km, sans que le support ne s'enfonce, ne glisse ni ne bascule quand les tuyaux se dilatent.",
        "en": "Carry three phosphoric acid pipes every 8 m over about 6.5 km, without the support sinking, sliding or overturning when the pipes expand."
      },
      "facts": {
        "fr": ["Voile 3,00 × 0,40 m sur semelle de 1,50 m, hauteur 1,70 m", "Tuyaux vides, en service et en essai hydraulique, frottement, points fixes", "Vent et séisme", "Note de calcul IFC et plan de ferraillage"],
        "en": ["3.00 × 0.40 m wall on a 1.50 m footing, 1.70 m high", "Pipes empty, in service and under hydrotest, friction, anchor points", "Wind and earthquake", "IFC calculation note and reinforcement drawing"]
      },
      "codes": ["EC2", "NV65", "RPS 2011", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/sph/vue-4.webp", "caption": { "fr": "Visuel d'illustration", "en": "Illustrative visual" } }
    },
    {
      "id": "bridges",
      "project": { "fr": "Corridor Safi : site existant vers SPH", "en": "Safi corridor: existing site to SPH" },
      "title": { "fr": "Fondations des pipe bridges", "en": "Pipe bridge foundations" },
      "need": {
        "fr": "Faire passer les conduites au-dessus des routes : les massifs des ponts de tuyauteries doivent rester stables sous le poids des tuyaux, le vent et le séisme, sans trop charger le sol.",
        "en": "Take the pipes over the roads: the pipe bridge foundations must stay stable under pipe weight, wind and earthquake, without overloading the soil."
      },
      "facts": {
        "fr": ["Ponts 1 à 4 du corridor", "Pression sur le sol, glissement, renversement", "Réactions aux pieds des poteaux", "Ferraillage des radiers"],
        "en": ["Corridor bridges 1 to 4", "Soil pressure, sliding, overturning", "Column base reactions", "Raft reinforcement"]
      },
      "codes": ["EC2", "RPS 2011", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/sph/vue-2.webp", "caption": { "fr": "Visuel d'illustration", "en": "Illustrative visual" } }
    },
    {
      "id": "sump",
      "project": { "fr": "Corridor Safi : site existant vers SPH", "en": "Safi corridor: existing site to SPH" },
      "title": { "fr": "Fosses de relevage enterrées", "en": "Buried sump pits" },
      "need": {
        "fr": "Recueillir les fuites, les eaux de lavage et les eaux de pluie chargées d'acide dans une fosse enterrée et étanche, qui résiste à la poussée de la terre et du liquide.",
        "en": "Collect leaks, wash water and acid-laden rainwater in a buried, watertight pit that resists soil and liquid pressure."
      },
      "facts": {
        "fr": ["Deux types : fosse de la zone de pompage et fosse standard du corridor", "Poussée des terres et du liquide sur les voiles", "Charges de l'agitateur fournies par le fournisseur", "Couverture avec trappes"],
        "en": ["Two types: pumping-area pit and standard corridor pit", "Soil and liquid pressure on the walls", "Agitator loads from the supplier", "Cover slab with hatches"]
      },
      "codes": ["EC2", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/sph/vue-7.webp", "caption": { "fr": "Visuel d'illustration", "en": "Illustrative visual" } }
    },
    {
      "id": "tposts",
      "project": { "fr": "Corridor Safi : site existant vers SPH", "en": "Safi corridor: existing site to SPH" },
      "title": { "fr": "Supports en T sur sol sensible", "en": "T-posts on sensitive soil" },
      "need": {
        "fr": "Porter une ou deux conduites sur un simple poteau en T, sur une marne qui perd sa résistance quand elle se mouille.",
        "en": "Carry one or two pipes on a simple T-shaped post, on a marl that loses strength when wet."
      },
      "facts": {
        "fr": ["Semelles isolées ancrées à 1,50 m minimum", "Contrainte au sol limitée à 1,5 bar", "Poteau acier, fût et semelle en béton armé", "Plan des tiges d'ancrage"],
        "en": ["Pad footings at least 1.50 m deep", "Soil pressure limited to 1.5 bar", "Steel post, concrete pedestal and footing", "Anchor bolt drawing"]
      },
      "codes": ["EC3", "EC2", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/sph/vue-6.webp", "caption": { "fr": "Visuel d'illustration", "en": "Illustrative visual" } }
    },
    {
      "id": "dryers",
      "project": { "fr": "Unité de séchage, Mzinda", "en": "Drying unit, Mzinda" },
      "title": { "fr": "Stockage de quatre sécheurs de 185 t", "en": "Storage of four 185 t dryers" },
      "need": {
        "fr": "Garder quatre sécheurs rotatifs d'environ 185 t chacun pendant des mois, sur une dalle provisoire non armée, sans risque de fissuration ni de tassement.",
        "en": "Keep four rotary dryers of about 185 t each for months on an unreinforced temporary slab, without risk of cracking or settlement."
      },
      "facts": {
        "fr": ["Dalle provisoire de 35 × 6 m sur grave compactée", "Charpente sous les selles et radier en béton armé neuf", "Appui ajouté à mi-portée de chaque sécheur", "Platines, tiges d'ancrage, vent"],
        "en": ["35 × 6 m temporary slab on compacted gravel", "Steel frame under the saddles and a new reinforced raft", "Extra support at each dryer's mid-span", "Base plates, anchor bolts, wind"]
      },
      "codes": ["EC2", "EC3", "STAAD", "Mat3D"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/dry/ossature.webp", "caption": { "fr": "Schéma conceptuel", "en": "Conceptual diagram" } }
    },
    {
      "id": "sap",
      "project": { "fr": "Unité d'acide sulfurique, Mzinda", "en": "Sulfuric acid plant, Mzinda" },
      "title": { "fr": "Plateformes, franchissement et pipe rack", "en": "Platforms, crossover and pipe rack" },
      "need": {
        "fr": "Permettre aux opérateurs d'atteindre les vannes et le haut des réservoirs, de franchir le mur de rétention, et porter les tuyauteries entre les réservoirs.",
        "en": "Let operators reach the valves and the tank tops, cross the containment wall, and carry the piping between the tanks."
      },
      "facts": {
        "fr": ["Plateforme à 6 m et ses fondations", "Quatre plateformes d'accès aux réservoirs, dimensionnées au vent", "Escalier de franchissement du mur de rétention", "Pipe rack : tuyaux pleins, dilatation, vent"],
        "en": ["6 m platform and its foundations", "Four tank access platforms, wind-governed", "Crossover stair over the containment wall", "Pipe rack: full pipes, expansion, wind"]
      },
      "codes": ["EC3", "EC2", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/sap/vue-reservoirs.webp", "caption": { "fr": "Visuel d'illustration", "en": "Illustrative visual" } }
    },
    {
      "id": "lph",
      "project": { "fr": "Bâtiments du PFC Laâyoune", "en": "Laâyoune PFC buildings" },
      "title": { "fr": "Trois bâtiments, poutre par poutre", "en": "Three buildings, beam by beam" },
      "need": {
        "fr": "Donner au chantier, pour chaque poutre, les armatures à poser dans trois bâtiments : clinique, caserne de pompiers, ateliers et vestiaires.",
        "en": "Give the site, for every beam, the reinforcement to place in three buildings: clinic, fire station, workshops and changing rooms."
      },
      "facts": {
        "fr": ["Modèles Robot des trois bâtiments", "Plus de 500 pages de carnets de ferraillage", "Charpente métallique pour la caserne", "Révision des plans structure"],
        "en": ["Robot models of the three buildings", "Over 500 pages of beam reinforcement booklets", "Steel roof for the fire station", "Structural drawing review"]
      },
      "codes": ["BAEL 91", "RPS 2011", "Robot"],
      "model": null,
      "result": null,
      "built": { "src": "assets/img/projects/lph/caserne_structure.webp", "caption": { "fr": "Schéma conceptuel", "en": "Conceptual diagram" } }
    }
  ]
};
