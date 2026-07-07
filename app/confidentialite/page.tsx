import InstitutionalPage from "@/components/InstitutionalPage"
export default function Confidentialite() { return <InstitutionalPage titre="Politique de confidentialité" introduction="Notre approche concernant les informations confiées à OkeTech." sections={[
  { titre: "Données concernées", contenu: "La future plateforme pourra traiter les coordonnées, informations professionnelles, projets et documents fournis volontairement." },
  { titre: "Finalités", contenu: "Ces données serviront à créer les profils, faciliter les mises en relation, sécuriser les comptes et améliorer le service." },
  { titre: "Conservation", contenu: "Les durées de conservation seront limitées aux besoins du service et aux obligations légales applicables." },
  { titre: "Vos droits", contenu: "Les utilisateurs pourront demander l'accès, la correction ou la suppression de leurs informations depuis leur compte ou auprès du support." },
]} /> }
