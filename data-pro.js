// ⚠️ FICHIER GÉNÉRÉ AUTOMATIQUEMENT — ne pas éditer à la main.
// Événements professionnels de Nancy et de ses communes voisines (rayon 5 km).
// Sources : agendas publics des réseaux d'affaires, de la CCI, du MEDEF 54 et
// du Centre Prouvé (voir pro-sources.js / pro-scrape.js).
// Régénérer : node pro-scrape.js && node update-pro.js
// Généré le : 2026-12-10 — 10 événement(s) à venir.

const CATEGORIES = {
  "petit-dej": {
    "label": "Petits-déjeuners & déjeuners",
    "emoji": "☕"
  },
  "salon": {
    "label": "Salons & congrès",
    "emoji": "🏛️"
  },
  "formation": {
    "label": "Ateliers & formations",
    "emoji": "🛠️"
  },
  "afterwork": {
    "label": "Afterworks & networking",
    "emoji": "🥂"
  },
  "conference": {
    "label": "Conférences & tables rondes",
    "emoji": "🎤"
  }
};

const GENERATED_AT = "2026-12-10";

const RESEAUX = [
  {
    "key": "audacieux",
    "name": "Les Audacieux Nancy",
    "site": "https://les-audacieux.fr/",
    "agenda": "https://les-audacieux.fr/afterworks/",
    "blurb": "Club d'entrepreneurs et de commerciaux de la métropole : afterworks et petits-déjeuners ouverts à tous, membres ou curieux.",
    "logo": "affiches-pro/logos/audacieux.png",
    "logoOnDark": true,
    "frequency": "Un rendez-vous par mois environ",
    "membersOnly": false,
    "scrape": true,
    "count": 1
  },
  {
    "key": "cafesbusiness",
    "name": "Les Cafés Business",
    "site": "https://lescafesbusiness.fr/",
    "agenda": "https://lescafesbusiness.fr/nos-evenements-meurthe-moselle/",
    "blurb": "Petits-déjeuners de réseautage accueillis chaque fois par une entreprise différente, sur inscription (places limitées).",
    "logo": "affiches-pro/logos/cafesbusiness.png",
    "logoOnDark": false,
    "frequency": "Deux mardis par mois environ, à 9h",
    "membersOnly": false,
    "scrape": true,
    "count": 0
  },
  {
    "key": "adjan",
    "name": "Le 8/9 d'ADJAN",
    "site": "https://adjan.fr/le-8-9-adjan/",
    "agenda": "https://adjan.fr/le-8-9-adjan/",
    "blurb": "Petits-déjeuners de dirigeants autour d'un intervenant du monde du sport (8h à 9h), sur inscription.",
    "logo": "affiches-pro/logos/adjan.png",
    "logoOnDark": true,
    "frequency": "Un par mois environ",
    "membersOnly": false,
    "scrape": true,
    "count": 3
  },
  {
    "key": "medef54",
    "name": "MEDEF Meurthe-et-Moselle",
    "site": "https://www.medef-meurthe-moselle.fr/",
    "agenda": "https://www.medef-meurthe-moselle.fr/fr/agenda",
    "blurb": "Soirées Décryptages, Comex40, petits-déjeuners thématiques et formations. Certaines dates sont réservées aux adhérents.",
    "logo": "affiches-pro/logos/medef54.svg",
    "logoOnDark": false,
    "frequency": "Plusieurs rendez-vous par mois",
    "membersOnly": false,
    "scrape": true,
    "count": 1
  },
  {
    "key": "cci",
    "name": "CCI Grand Nancy Métropole",
    "site": "https://www.nancy.cci.fr/",
    "agenda": "https://www.nancy.cci.fr/evenements",
    "blurb": "Réunions d'information, ateliers, Repreneuriales, Nuit de la Création : l'agenda de la chambre de commerce.",
    "logo": "affiches-pro/logos/cci.svg",
    "logoOnDark": true,
    "frequency": "Plusieurs rendez-vous par mois",
    "membersOnly": false,
    "scrape": true,
    "count": 0
  },
  {
    "key": "prouve",
    "name": "Centre Prouvé & Parc Expo",
    "site": "https://www.destination-nancy.com/organiser-un-evenement-a-nancy/",
    "agenda": "https://www.destination-nancy.com/organiser-un-evenement-a-nancy/agenda-et-actualites/",
    "blurb": "Congrès, journées professionnelles et salons accueillis au centre de congrès et au parc des expositions.",
    "logo": "affiches-pro/logos/prouve.svg",
    "logoOnDark": false,
    "frequency": "Selon le calendrier des congrès",
    "membersOnly": false,
    "scrape": true,
    "count": 5
  },
  {
    "key": "sluc-business",
    "name": "SLUC Business Club",
    "site": "https://sluc-basket.fr/sluc-family/qui-sommes-nous-business-club",
    "agenda": "https://www.facebook.com/p/SLUC-Business-Club-100064875120666/",
    "blurb": "Le club des partenaires du SLUC Nancy Basket : plus de vingt rendez-vous par saison (afterworks, déjeuners, visites d'entreprise), réservés aux membres.",
    "logo": "affiches-pro/logos/sluc-business.png",
    "logoOnDark": false,
    "frequency": "Plus de 20 événements par saison",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  },
  {
    "key": "vnvb-business",
    "name": "VNVB Business Club",
    "site": "https://www.vnvb.fr/partenaires/",
    "agenda": "",
    "blurb": "Le réseau des partenaires du Vandœuvre Nancy Volley-Ball : déjeuners mensuels, soirées partenaires, afterworks.",
    "logo": "affiches-pro/logos/vnvb-business.png",
    "logoOnDark": false,
    "frequency": "Un déjeuner par mois et des soirées",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  },
  {
    "key": "gnvb-business",
    "name": "GNVB, partenaires",
    "site": "https://www.nancy-volley.fr/nos-partenaires/",
    "agenda": "",
    "blurb": "Le club des partenaires du Grand Nancy Volley-Ball, autour des matchs à domicile.",
    "logo": "affiches-pro/logos/gnvb-business.png",
    "logoOnDark": false,
    "frequency": "",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  },
  {
    "key": "dynabuy-boostees",
    "name": "Dynabuy Club Nancy, Les Boostées",
    "site": "https://www.clubsdaffaires.fr/club/nancy-les-boostees",
    "agenda": "https://www.linkedin.com/company/dynabuy-les-boostees/",
    "blurb": "Club d'affaires 100 % féminin du réseau Dynabuy (ex-Bouge ta Boîte Nancy) : déjeuners de club deux jeudis par mois à Office Station, et des soirées ouvertes annoncées sur LinkedIn.",
    "logo": "affiches-pro/logos/dynabuy-boostees.svg",
    "logoOnDark": false,
    "frequency": "Deux jeudis par mois, 12h15 à 14h",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  },
  {
    "key": "dynabuy-dynaffaires",
    "name": "Dynabuy Club Dynaffaires Nancy",
    "site": "https://www.clubsdaffaires.fr/club/dynaffaires-nancy",
    "agenda": "",
    "blurb": "Club d'affaires du réseau Dynabuy : réunions deux mercredis par mois, chez un membre ou ailleurs à Nancy.",
    "logo": "affiches-pro/logos/dynabuy-dynaffaires.svg",
    "logoOnDark": false,
    "frequency": "Deux mercredis par mois",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  },
  {
    "key": "vhb-family-business",
    "name": "Villers Handball, Family Business",
    "site": "https://villers-handball.com/accueil/family-business/les-evenements/",
    "agenda": "",
    "blurb": "Le réseau d'entreprises du Villers Handball : petits-déjeuners, déjeuners business, afterworks et soirées de gala, une vingtaine par saison.",
    "logo": "affiches-pro/logos/vhb-family-business.png",
    "logoOnDark": false,
    "frequency": "Une vingtaine d'événements par saison",
    "membersOnly": true,
    "scrape": false,
    "count": 0
  }
];

const EVENTS = [
  {
    "uuid": "pro-medef54-petit-dejeuner-preservez-votre-capital-sante-et-celui-de-vos-salaries",
    "title": "Petit-déjeuner : Préservez votre capital santé et celui de vos salariés",
    "category": "petit-dej",
    "subcats": [
      "MEDEF Meurthe-et-Moselle",
      "ouvert à tous"
    ],
    "date": "2026-12-10",
    "endDate": "2026-12-10",
    "dateText": "Jeudi 10 décembre 2026",
    "schedule": "",
    "place": "",
    "city": "Maxéville",
    "free": false,
    "reservation": true,
    "image": "https://www.medef-meurthe-moselle.fr/uploads/media/node/0002/09/372be726bbcd46f5d87287174f807a30d5437a49.png",
    "url": "https://erpmedef54-exh8a6h7gnfqd9gx.francecentral-01.azurewebsites.net/inscription/139",
    "source": "medef54",
    "addedAt": "2026-11-07",
    "network": "medef54",
    "organizer": "MEDEF Meurthe-et-Moselle",
    "membersOnly": false,
    "price": "",
    "description": "Bien manger pour sa santé, tout en respectant l'environnement, est-ce si compliqué ? Entre journées chargées, repas pris sur le pouce et conseils nutritionnels parfois contradictoires, pas toujours facile de savoir quoi mettre dans son assiette !"
  },
  {
    "uuid": "pro-prouve-journee-regionale-bien-vieillir-en-sante",
    "title": "Journée régionale Bien vieillir en santé en Grand Est",
    "category": "salon",
    "subcats": [
      "Centre Prouvé & Parc Expo",
      "Gratuit",
      "ouvert à tous"
    ],
    "date": "2026-12-11",
    "endDate": "2026-12-11",
    "dateText": "Vendredi 11 décembre 2026",
    "schedule": "",
    "place": "Centre Prouvé",
    "city": "Nancy",
    "free": true,
    "reservation": true,
    "image": "https://www.destination-nancy.com/app/uploads/iris-images/27774/ars-800x500-f50_50.webp",
    "url": "https://www.destination-nancy.com/temps-fort/journee-regionale-bien-vieillir-en-sante/",
    "source": "prouve",
    "addedAt": "2026-10-03",
    "network": "prouve",
    "organizer": "Centre Prouvé & Parc Expo",
    "membersOnly": false,
    "price": "Gratuit",
    "description": "Rencontre entre professionnels pour partager sur les initiatives locales dans les 10 départements pour faire face au défi du vieillissement dans le Grand Est d’ici à 2050. Localisation"
  },
  {
    "uuid": "pro-prouve-forum-masters-masteres-specialises-et-mba-en-france-et-a-linternational",
    "title": "Forum masters, mastères spécialisés et MBA, en France et à l’international",
    "category": "formation",
    "subcats": [
      "Centre Prouvé & Parc Expo",
      "Gratuit",
      "ouvert à tous"
    ],
    "date": "2026-12-12",
    "endDate": "2026-12-12",
    "dateText": "Samedi 12 décembre 2026",
    "schedule": "",
    "place": "Centre Prouvé",
    "city": "Nancy",
    "free": true,
    "reservation": true,
    "image": "https://www.destination-nancy.com/app/uploads/iris-images/28222/lorrup-1-800x500-f50_50.webp",
    "url": "https://www.destination-nancy.com/temps-fort/forum-masters-masteres-specialises-et-mba-en-france-et-a-linternational/",
    "source": "prouve",
    "addedAt": "2026-10-31",
    "network": "prouve",
    "organizer": "Centre Prouvé & Parc Expo",
    "membersOnly": false,
    "price": "Gratuit",
    "description": "Le Forum de l’Etudiant masters, mastères spécialisés et MBA, en France et à l’international à Nancy revient pour sa 2e édition le samedi 12 décembre 2026 au Centre Prouvé ! Un rendez-vous incontournable pour aider les jeunes à construire leur projet de poursuite d’études après un bac+3 et les guider parmi la diversité des formations,…"
  },
  {
    "uuid": "pro-audacieux-afterwork-de-noel-les-audacieux-madelein-2026-12-16",
    "title": "Afterwork de Noel les Audacieux – Madeleine",
    "category": "afterwork",
    "subcats": [
      "Les Audacieux Nancy",
      "30€",
      "ouvert à tous"
    ],
    "date": "2026-12-16",
    "endDate": "2026-12-16",
    "dateText": "Mercredi 16 décembre 2026",
    "schedule": "19h00",
    "place": "24 rue héré, Nancy",
    "city": "Nancy",
    "free": false,
    "reservation": true,
    "image": "affiches-pro/pro-audacieux-afterwork-de-noel-les-audacieux-madelein-2026--iu8xgm.svg",
    "url": "https://adsum.social/e/afterwork-les-auadacieux-madeleine-nancy",
    "source": "audacieux",
    "addedAt": "2026-11-19",
    "network": "audacieux",
    "organizer": "Les Audacieux Nancy",
    "membersOnly": false,
    "price": "30€",
    "description": "🗓️ Mercredi 16 décembre à 19h 📍Madeleine Nancy 🎟️ Entrée 30€ Limité à 30 places !! 🎄 Le dress code du soir ? Votre plus beau pull de Noël ! On compte sur vous pour jouer le jeu ! Le déroulement de la soirée : 19h00 – Accueil des participants. 19h45 – Mot de bienvenue et présentation de Madeleine. Menu de Noël : – Kir lorrain, vin blanc ou vin rouge – Jus d'orange aux nuances de fleurs d'oranger, nectar de mirabelle. **** – Mini pâté lorrain Sucette de saumon gravelax, chantilly à l'aneth – Macaron figue & foie gras – Croq' cheddar & jambon de dinde – Chou chèvre et fines herbes – Burger br",
    "autoPoster": true
  },
  {
    "uuid": "pro-prouve-les-rencontres-de-lelectrification-de-leconomie",
    "title": "Les rencontres de l’électrification de l’économie",
    "category": "salon",
    "subcats": [
      "Centre Prouvé & Parc Expo",
      "Gratuit",
      "ouvert à tous"
    ],
    "date": "2027-01-14",
    "endDate": "2027-01-14",
    "dateText": "Jeudi 14 janvier 2027",
    "schedule": "",
    "place": "Centre Prouvé",
    "city": "Nancy",
    "free": true,
    "reservation": true,
    "image": "https://www.destination-nancy.com/app/uploads/iris-images/28890/lorrup-3-800x500-f50_50.webp",
    "url": "https://www.destination-nancy.com/temps-fort/les-rencontres-de-lelectrification-de-leconomie/",
    "source": "prouve",
    "addedAt": "2026-12-04",
    "network": "prouve",
    "organizer": "Centre Prouvé & Parc Expo",
    "membersOnly": false,
    "price": "Gratuit",
    "description": "Une matinée construite comme un système : un cap, trois secteurs, un fil rouge — puis le temps des rencontres. Localisation"
  },
  {
    "uuid": "pro-adjan-2027-01-19-jerome-thoule",
    "title": "8/9 ADJAN avec Jérôme Thoule",
    "category": "petit-dej",
    "subcats": [
      "Le 8/9 d'ADJAN",
      "ouvert à tous"
    ],
    "date": "2027-01-19",
    "endDate": "2027-01-19",
    "dateText": "Mardi 19 janvier 2027",
    "schedule": "8h00–9h00",
    "place": "Campanile Nancy Centre Gare, Nancy",
    "city": "Nancy",
    "free": false,
    "reservation": true,
    "image": "https://adjan.fr/wp-content/uploads/2026/11/Card-evenement-site-7.png",
    "url": "https://2ed8yt.share-eu1.hsforms.com/2i3X8dmXOQ-abQhQf-Zc7mg",
    "source": "adjan",
    "addedAt": "2026-11-18",
    "network": "adjan",
    "organizer": "Le 8/9 d'ADJAN",
    "membersOnly": false,
    "price": "",
    "description": "Petit-déjeuner de dirigeants du réseau 8/9 d'ADJAN, de 8h à 9h, avec Jérôme THOULE comme intervenant."
  },
  {
    "uuid": "pro-adjan-2027-02-02-workshop-obligations",
    "title": "8/9 ADJAN avec Workshop - Obligations",
    "category": "petit-dej",
    "subcats": [
      "Le 8/9 d'ADJAN",
      "ouvert à tous"
    ],
    "date": "2027-02-02",
    "endDate": "2027-02-02",
    "dateText": "Mardi 2 février 2027",
    "schedule": "8h00–9h00",
    "place": "Campanile Nancy Centre Gare, Nancy",
    "city": "Nancy",
    "free": false,
    "reservation": true,
    "image": "https://adjan.fr/wp-content/uploads/2026/12/Card-evenement-site.png",
    "url": "https://2ed8yt.share-eu1.hsforms.com/2i3X8dmXOQ-abQhQf-Zc7mg",
    "source": "adjan",
    "addedAt": "2026-12-05",
    "network": "adjan",
    "organizer": "Le 8/9 d'ADJAN",
    "membersOnly": false,
    "price": "",
    "description": "Petit-déjeuner de dirigeants du réseau 8/9 d'ADJAN, de 8h à 9h, avec Workshop - Obligations comme intervenant."
  },
  {
    "uuid": "pro-prouve-seminaire-de-genetique-clinique",
    "title": "Séminaire de génétique clinique",
    "category": "conference",
    "subcats": [
      "Centre Prouvé & Parc Expo",
      "ouvert à tous"
    ],
    "date": "2027-02-04",
    "endDate": "2027-02-05",
    "dateText": "Du 4 au 5 février 2027",
    "schedule": "",
    "place": "Centre Prouvé",
    "city": "Nancy",
    "free": false,
    "reservation": true,
    "image": "https://www.destination-nancy.com/app/uploads/iris-images/28584/seminaire-genetique-800x500-f50_50.webp",
    "url": "https://www.destination-nancy.com/temps-fort/seminaire-de-genetique-clinique/",
    "source": "prouve",
    "addedAt": "2026-11-25",
    "network": "prouve",
    "organizer": "Centre Prouvé & Parc Expo",
    "membersOnly": false,
    "price": "",
    "description": "Pendant deux jours, la 35e édition du Séminaire de Génétique Clinique réunit à Nancy les spécialistes français du diagnostic des maladies rares. Médecins généticiens, biologistes, conseillers en génétique et jeunes chercheurs y confrontent leurs observations les plus complexes. C’est de cette mise en commun que naissent l’identification de nouvelles maladies génétiques et, pour des familles…"
  },
  {
    "uuid": "pro-adjan-2027-03-16-denis-brogniart",
    "title": "8/9 ADJAN avec Denis Brogniart",
    "category": "petit-dej",
    "subcats": [
      "Le 8/9 d'ADJAN",
      "ouvert à tous"
    ],
    "date": "2027-03-16",
    "endDate": "2027-03-16",
    "dateText": "Mardi 16 mars 2027",
    "schedule": "8h00–9h00",
    "place": "À confirmer",
    "city": "Nancy",
    "free": false,
    "reservation": true,
    "image": "https://adjan.fr/wp-content/uploads/2026/11/Card-evenement-site-10.png",
    "url": "https://2ed8yt.share-eu1.hsforms.com/2i3X8dmXOQ-abQhQf-Zc7mg",
    "source": "adjan",
    "addedAt": "2026-11-20",
    "network": "adjan",
    "organizer": "Le 8/9 d'ADJAN",
    "membersOnly": false,
    "price": "",
    "description": "Petit-déjeuner de dirigeants du réseau 8/9 d'ADJAN, de 8h à 9h, avec Denis BROGNIART comme intervenant."
  },
  {
    "uuid": "pro-prouve-le-salon-du-brasseur",
    "title": "Salon du Brasseur & de la Boisson",
    "category": "salon",
    "subcats": [
      "Centre Prouvé & Parc Expo",
      "ouvert à tous"
    ],
    "date": "2027-04-01",
    "endDate": "2027-04-02",
    "dateText": "Du 1 au 2 avril 2027",
    "schedule": "",
    "place": "Parc des Expositions",
    "city": "Vandœuvre-lès-Nancy",
    "free": false,
    "reservation": true,
    "image": "https://www.destination-nancy.com/app/uploads/iris-images/14345/credit-vincent-damarin-8-800x500-f50_50.webp",
    "url": "https://www.destination-nancy.com/temps-fort/le-salon-du-brasseur/",
    "source": "prouve",
    "addedAt": "2026-09-28",
    "network": "prouve",
    "organizer": "Centre Prouvé & Parc Expo",
    "membersOnly": false,
    "price": "",
    "description": "Chaque automne, Nancy devient le point de rencontre incontournable de toute la filière brassicole.Organisé au Parc Expo de Nancy, le Salon du Brasseur & de la Boisson s’impose comme le salon technique leader en France et l’un des rendez-vous de référence en Europe pour les brasseurs professionnels et amateurs, ainsi que pour l’ensemble des acteurs…"
  }
];
