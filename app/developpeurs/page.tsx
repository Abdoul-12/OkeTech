import Link from "next/link"

export default function PageDeveloppeurs() {
  return (
    <main>

      {/* HERO */}
      <section className="hero-developpeur">
        <div className="hero-dev-contenu">
          <div className="hero-inv-tag">💻 Espace Développeurs</div>
          <h1>Rends ton talent <span>visible et financé</span></h1>
          <p>
            OkeTech te donne un espace professionnel pour présenter
            tes compétences, tes projets et attirer les investisseurs
            et entreprises qui cherchent exactement ton profil.
          </p>
          <div className="hero-inv-btns">
            <Link href="/inscription" className="btn-vert">Créer mon profil gratuitement</Link>
            <Link href="/projets" className="btn-contour">Voir les projets</Link>
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="section-blanc">
        <p className="section-tag">Pourquoi OkeTech</p>
        <h2>La plateforme faite pour toi</h2>
        <p className="section-desc">
          OkeTech est conçu pour résoudre le problème numéro un des développeurs africains — le manque de visibilité.
        </p>
        <div className="grille-4">
          <div className="chiffre-carte">
            <p className="chiffre-grand">150+</p>
            <p className="chiffre-label">Investisseurs actifs</p>
          </div>
          <div className="chiffre-carte">
            <p className="chiffre-grand">500+</p>
            <p className="chiffre-label">Projets financés</p>
          </div>
          <div className="chiffre-carte">
            <p className="chiffre-grand">98%</p>
            <p className="chiffre-label">Taux de satisfaction</p>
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
        <h2>Tout ce qu&apos;il te faut pour briller</h2>
        <p className="section-desc">
          OkeTech te donne tous les outils pour passer de l&apos;anonymat à la visibilité totale.
        </p>
        <div className="grille-3">
          <div className="carte">
            <div className="carte-icone bleu">👤</div>
            <h3>Profil professionnel crédible</h3>
            <p>Crée un profil vérifié avec tes compétences, ton stack technique et ton historique de projets.</p>
          </div>
          <div className="carte">
            <div className="carte-icone vert">🎥</div>
            <h3>Pitch vidéo intégré</h3>
            <p>Présente-toi en 2 minutes et crée la connexion humaine qui fait la différence avec les investisseurs.</p>
          </div>
          <div className="carte">
            <div className="carte-icone violet">⭐</div>
            <h3>Score de crédibilité</h3>
            <p>Un indicateur automatique qui mesure ta crédibilité et augmente avec chaque projet et recommandation.</p>
          </div>
          <div className="carte">
            <div className="carte-icone bleu">📁</div>
            <h3>Dossier projet complet</h3>
            <p>Présente tes projets comme un vrai dossier d&apos;investissement — problème, solution, budget, roadmap.</p>
          </div>
          <div className="carte">
            <div className="carte-icone vert">💬</div>
            <h3>Messagerie sécurisée</h3>
            <p>Reçois des messages d&apos;investisseurs directement sur la plateforme et signe des contrats officiels.</p>
          </div>
          <div className="carte">
            <div className="carte-icone violet">🏆</div>
            <h3>Recommandations</h3>
            <p>Les entreprises et investisseurs valident ton travail — chaque recommandation booste ton profil.</p>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="section-blanc">
        <p className="section-tag">Comment ça marche</p>
        <h2>De l&apos;anonymat à la visibilité en 3 étapes</h2>
        <p className="section-desc">Un processus simple pour commencer à attirer les investisseurs dès aujourd&apos;hui.</p>
        <div className="grille-3">
          <div className="carte centre">
            <div className="etape-num">1</div>
            <h3>Crée ton profil</h3>
            <p>Inscris-toi, vérifie ton identité et construis un profil professionnel complet en moins de 30 minutes.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">2</div>
            <h3>Soumets ton projet</h3>
            <p>Crée un dossier projet avec pitch vidéo, budget et objectifs. Ton projet devient visible à tous les investisseurs.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">3</div>
            <h3>Reçois des offres</h3>
            <p>Les investisseurs et entreprises te contactent directement. Tu négocies et signes un contrat officiel.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta">
        <h2>Ton talent mérite d&apos;être vu et financé</h2>
        <p>Rejoins plus de 1000 développeurs africains qui font confiance à OkeTech.</p>
        <div className="cta-boutons">
          <Link href="/inscription" className="btn-blanc">Créer mon profil gratuitement</Link>
          <Link href="/projets" className="btn-contour-blanc">Voir les projets</Link>
        </div>
      </section>

    </main>
  )
}