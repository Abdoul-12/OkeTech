import InstitutionalPage from "@/components/InstitutionalPage"
export default function MentionsLegales() { return <InstitutionalPage titre="Mentions légales" introduction="Informations relatives au prototype numérique OkeTech." sections={[
  { titre: "Éditeur", contenu: "OkeTech est un projet pédagogique développé à Libreville dans le cadre d'une formation aux métiers du numérique." },
  { titre: "Hébergement", contenu: "Les informations définitives d'hébergement seront renseignées lors de la mise en production publique." },
  { titre: "Propriété intellectuelle", contenu: "Les textes, interfaces, visuels et éléments de marque du projet ne peuvent être réutilisés sans autorisation." },
  { titre: "Responsabilité", contenu: "Les données et opérations visibles dans cette version sont fictives et destinées à la démonstration du front-end." },
]} /> }
