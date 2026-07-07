export type Projet = {
  id: number
  titre: string
  titreLong: string
  secteur: string
  pays: string
  ville: string
  desc: string
  objectif: string
  leve: string
  progression: number
  score: number
  dev: string
  devInitiales: string
  devRole: string
  emoji: string
  probleme: string
  solution: string
  impact: string
  marche: string
}

export const projets: Projet[] = [
  {
    id: 1, titre: "AgriSmart Gabon", titreLong: "AgriSmart Gabon : Irrigation IA", secteur: "Agritech", pays: "Gabon", ville: "Libreville",
    desc: "Optimisation des rendements agricoles via capteurs IoT et Intelligence Artificielle.", objectif: "45,000,000 FCFA", leve: "29,250,000 FCFA", progression: 65, score: 94,
    dev: "Marcelle Zang", devInitiales: "MZ", devRole: "Ingénieure agronome & Développeuse Fullstack", emoji: "🌱",
    probleme: "Les agriculteurs perdent une part importante de leurs récoltes à cause d'une irrigation peu précise et du manque de données locales en temps réel.",
    solution: "Des capteurs solaires analysent le sol et transmettent leurs données à une application qui recommande et automatise l'irrigation.",
    impact: "Jusqu'à 35% de rendement supplémentaire et une consommation d'eau mieux maîtrisée.",
    marche: "La cible initiale regroupe les coopératives agricoles gabonaises avant une extension en Afrique centrale.",
  },
  {
    id: 2, titre: "EcoPay Africa", titreLong: "EcoPay Africa : Paiements interopérables", secteur: "Fintech", pays: "Sénégal", ville: "Dakar",
    desc: "Solution de paiement omnicanale permettant l'interopérabilité entre les wallets africains.", objectif: "120,000,000 FCFA", leve: "75,000,000 FCFA", progression: 75, score: 92,
    dev: "Amadou Diallo", devInitiales: "AD", devRole: "Architecte logiciel Fintech", emoji: "💳",
    probleme: "Les utilisateurs et commerçants doivent encore jongler entre plusieurs portefeuilles mobiles qui communiquent difficilement entre eux.",
    solution: "Une API unique relie les principaux opérateurs de paiement et offre aux commerçants un tableau de bord unifié.",
    impact: "Des paiements plus simples, moins d'échecs de transaction et une meilleure inclusion financière.",
    marche: "EcoPay cible d'abord les PME sénégalaises puis les marchés de l'UEMOA.",
  },
  {
    id: 3, titre: "HealthTrack Connect", titreLong: "HealthTrack Connect : Santé rurale", secteur: "Healthtech", pays: "Nigeria", ville: "Lagos",
    desc: "Plateforme de suivi médical connectée pour les zones rurales d'Afrique.", objectif: "80,000,000 FCFA", leve: "28,000,000 FCFA", progression: 35, score: 88,
    dev: "Chioma Okoro", devInitiales: "CO", devRole: "Développeuse Healthtech", emoji: "🏥",
    probleme: "Dans de nombreuses zones rurales, le suivi des patients est fragmenté et les médecins disposent de peu d'informations fiables.",
    solution: "Un dossier médical léger, utilisable avec une faible connexion, relie patients, agents communautaires et centres de santé.",
    impact: "Un meilleur suivi des traitements et une détection plus rapide des situations à risque.",
    marche: "La solution vise les cliniques rurales et les programmes de santé communautaire en Afrique de l'Ouest.",
  },
  {
    id: 4, titre: "SunPower Grid", titreLong: "SunPower Grid : Énergie communautaire", secteur: "Clean Energy", pays: "Maroc", ville: "Marrakech",
    desc: "Réseau de distribution d'énergie solaire pour les communautés rurales.", objectif: "200,000,000 FCFA", leve: "170,000,000 FCFA", progression: 85, score: 97,
    dev: "Youssef Alaoui", devInitiales: "YA", devRole: "Ingénieur énergie & IoT", emoji: "☀️",
    probleme: "Certaines communautés rurales restent dépendantes de sources d'énergie coûteuses et peu fiables.",
    solution: "Des micro-réseaux solaires connectés répartissent l'énergie et suivent la consommation en temps réel.",
    impact: "Une énergie plus stable, moins polluante et accessible aux petites activités économiques.",
    marche: "Le projet cible les villages et coopératives éloignés des réseaux électriques traditionnels.",
  },
  {
    id: 5, titre: "EduLink Portal", titreLong: "EduLink Portal : Apprendre partout", secteur: "Edutech", pays: "Ghana", ville: "Accra",
    desc: "Portail d'apprentissage en ligne adapté aux zones à faible connectivité.", objectif: "30,000,000 FCFA", leve: "6,000,000 FCFA", progression: 20, score: 85,
    dev: "Elowen Kwesi", devInitiales: "EK", devRole: "Product designer & Développeuse", emoji: "📚",
    probleme: "Les plateformes éducatives classiques consomment trop de données et excluent les apprenants disposant d'une connexion limitée.",
    solution: "Des cours compressés, téléchargeables et consultables hors ligne depuis un téléphone d'entrée de gamme.",
    impact: "Un accès plus régulier aux contenus et un meilleur suivi de la progression des apprenants.",
    marche: "EduLink vise les centres de formation, les lycées et les programmes d'insertion professionnelle.",
  },
  {
    id: 6, titre: "LogiTrans Sahel", titreLong: "LogiTrans Sahel : Transport intelligent", secteur: "Logistique", pays: "Mali", ville: "Bamako",
    desc: "Plateforme de gestion logistique pour les transporteurs de marchandises au Sahel.", objectif: "60,000,000 FCFA", leve: "33,000,000 FCFA", progression: 55, score: 90,
    dev: "Moussa Traoré", devInitiales: "MT", devRole: "Développeur systèmes logistiques", emoji: "🚛",
    probleme: "Les transporteurs perdent du temps et de l'argent à cause des trajets mal optimisés et du manque de visibilité sur les livraisons.",
    solution: "Une plateforme mobile organise les chargements, optimise les itinéraires et informe les clients en temps réel.",
    impact: "Moins de trajets à vide, des délais plus prévisibles et une meilleure rentabilité des véhicules.",
    marche: "La première cible rassemble les transporteurs et grossistes opérant entre les grandes villes du Sahel.",
  },
]

export function trouverProjet(id: string | number) {
  return projets.find((projet) => String(projet.id) === String(id))
}
