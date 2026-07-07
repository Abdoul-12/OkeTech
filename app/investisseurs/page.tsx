import Link from "next/link"

export default function PageInvestisseurs() {
  return (
    <main>

      {/* HERO */}
      <section className="hero-investisseur">
        <div className="hero-inv-contenu">
          <div className="hero-inv-tag">💰 Espace Investisseurs</div>
          <h1>Investissez dans les <span>meilleurs projets</span> tech africains</h1>
          <p>
            OkeTech vous donne accès à des centaines de projets tech vérifiés,
            portés par des développeurs crédibles et ambitieux d&apos;Afrique.
            Trouvez votre prochaine opportunité d&apos;investissement.
          </p>
          <div className="hero-inv-btns">
            <Link href="/inscription" className="btn-vert">Créer mon compte investisseur</Link>
            <Link href="/projets" className="btn-contour">Voir les projets</Link>
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="section-blanc">
        <p className="section-tag">Pourquoi OkeTech</p>
        <h2>Des opportunités vérifiées et sécurisées</h2>
        <p className="section-desc">
          Chaque projet sur OkeTech passe par un processus de vérification rigoureux avant d&apos;être visible par les investisseurs.
        </p>
        <div className="grille-4">
          <div className="chiffre-carte">
            <p className="chiffre-grand">500+</p>
            <p className="chiffre-label">Projets vérifiés</p>
          </div>
          <div className="chiffre-carte">
            <p className="chiffre-grand">92%</p>
            <p className="chiffre-label">Taux de satisfaction</p>
          </div>
          <div className="chiffre-carte">
            <p className="chiffre-grand">18%</p>
            <p className="chiffre-label">ROI moyen</p>
          </div>
          <div className="chiffre-carte">
            <p className="chiffre-grand">10+</p>
            <p className="chiffre-label">Pays couverts</p>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="section-probleme">
        <p className="section-tag">Vos avantages</p>
        <h2>Tout ce dont vous avez besoin pour investir sereinement</h2>
        <p className="section-desc">OkeTech vous offre les outils pour identifier, évaluer et financer les meilleurs projets tech africains.</p>
        <div className="grille-3">
          <div className="carte">
            <div className="carte-icone vert">🔍</div>
            <h3>Projets filtrés et vérifiés</h3>
            <p>Chaque développeur est vérifié — identité, compétences et historique de projets contrôlés avant publication.</p>
          </div>
          <div className="carte">
            <div className="carte-icone bleu">📄</div>
            <h3>Dossiers financiers complets</h3>
            <p>Accédez aux business plans, prévisions financières et roadmaps techniques pour prendre des décisions éclairées.</p>
          </div>
          <div className="carte">
            <div className="carte-icone violet">🔒</div>
            <h3>Contrats sécurisés</h3>
            <p>Tous les accords sont formalisés par des contrats numériques officiels signés électroniquement sur la plateforme.</p>
          </div>
          <div className="carte">
            <div className="carte-icone vert">💬</div>
            <h3>Messagerie sécurisée</h3>
            <p>Communiquez directement avec les développeurs via notre messagerie interne avec historique légal conservé.</p>
          </div>
          <div className="carte">
            <div className="carte-icone bleu">📊</div>
            <h3>Tableau de bord complet</h3>
            <p>Suivez vos investissements, votre ROI et vos contrats actifs depuis un espace personnel dédié.</p>
          </div>
          <div className="carte">
            <div className="carte-icone violet">🌍</div>
            <h3>Accès panafricain</h3>
            <p>Découvrez des projets dans plus de 10 pays africains — Gabon, Sénégal, Nigeria, Kenya et bien d&apos;autres.</p>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="section-blanc">
        <p className="section-tag">Comment ça marche</p>
        <h2>Investir sur OkeTech en 4 étapes</h2>
        <p className="section-desc">Un processus simple et sécurisé du début à la fin.</p>
        <div className="grille-4">
          <div className="carte centre">
            <div className="etape-num">1</div>
            <h3>Créez votre compte</h3>
            <p>Inscrivez-vous en tant qu&apos;investisseur et vérifiez votre identité.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">2</div>
            <h3>Explorez les projets</h3>
            <p>Filtrez par secteur, pays, budget et score de crédibilité.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">3</div>
            <h3>Accédez au dossier</h3>
            <p>Payez pour accéder au dossier financier complet du projet qui vous intéresse.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">4</div>
            <h3>Signez et investissez</h3>
            <p>Contactez le développeur, négociez et signez un contrat officiel sur la plateforme.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta">
        <h2>Prêt à découvrir les meilleures opportunités tech africaines ?</h2>
        <p>Rejoignez plus de 150 investisseurs qui font confiance à OkeTech.</p>
        <div className="cta-boutons">
          <Link href="/inscription" className="btn-blanc">Créer mon compte gratuitement</Link>
          <Link href="/projets" className="btn-contour-blanc">Voir les projets</Link>
        </div>
      </section>

    </main>
  )
}