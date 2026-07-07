import Link from "next/link"

export default function APropos() {
  return (
    <main>

      {/* HERO */}
      <section className="apropos-hero">
        <div className="apropos-hero-contenu">
          <span className="apropos-hero-tag">🌍 Notre histoire</span>
          <h1>
            Nous croyons que chaque talent africain
            <span> mérite d&apos;être vu.</span>
          </h1>
          <p>
            OkeTech est né au Gabon d&apos;une frustration réelle —
            celle d&apos;un développeur compétent mais invisible.
            Aujourd&apos;hui nous construisons le pont entre les talents
            tech africains et les opportunités qu&apos;ils méritent.
          </p>
          <div className="apropos-hero-btns">
            <Link href="/inscription" className="btn-vert">Rejoindre OkeTech</Link>
            <Link href="/projets" className="btn-contour">Voir les projets</Link>
          </div>
        </div>
        <div className="apropos-hero-visuel">
          <div className="apropos-hero-carte">
            <p className="apropos-hero-annee">2024</p>
            <p className="apropos-hero-lieu">Libreville, Gabon</p>
            <p className="apropos-hero-slogan">
              &quot;Élevons les développeurs africains au sommet&quot;
            </p>
            <div className="apropos-hero-stats">
              <div>
                <p className="apropos-stat-num">1000+</p>
                <p className="apropos-stat-label">Développeurs</p>
              </div>
              <div>
                <p className="apropos-stat-num">10+</p>
                <p className="apropos-stat-label">Pays</p>
              </div>
              <div>
                <p className="apropos-stat-num">500+</p>
                <p className="apropos-stat-label">Projets</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HISTOIRE */}
      <section className="apropos-histoire-section">
        <div className="apropos-histoire-gauche">
          <p className="section-tag" style={{textAlign:"left"}}>Notre histoire</p>
          <h2 style={{textAlign:"left", fontSize:"28px", fontWeight:"700", color:"#0F172A", marginBottom:"20px"}}>
            D&apos;une frustration à une révolution
          </h2>
          <p className="detail-texte">
            Tout a commencé avec un constat douloureux — au Gabon,
            des dizaines de développeurs compétents déposaient des dossiers
            dans des entreprises sans jamais recevoir de réponse. Ils postaient
            sur Facebook, personne ne répondait. Ils approchaient des investisseurs
            locaux, personne ne les prenait au sérieux.
          </p>
          <p className="detail-texte" style={{marginTop:"14px",}}>
            Les plateformes existantes comme LinkedIn ou AngelList étaient
            conçues pour l&apos;Occident — pas pour la réalité africaine.
            Pas de Mobile Money. Pas de contexte local. Pas d&apos;espace
            pour un développeur de Libreville ou de Cotonou de briller.
          </p>
          <p className="detail-texte" style={{marginTop:"14px"}}>
            <strong>OkeTech est la réponse à ce problème.</strong> Une plateforme
            pensée pour et par les Africains. Un espace où le talent prime
            sur les connexions. Où un développeur invisible devient crédible.
            Où un projet ambitieux trouve son financement.
          </p>
        </div>
        <div className="apropos-histoire-droite">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-point"></div>
              <div className="timeline-contenu">
                <p className="timeline-annee">2024</p>
                <p className="timeline-titre">Naissance de l&apos;idée</p>
                <p className="timeline-desc">Un développeur gabonais frustré décide de créer la solution qu&apos;il aurait voulu avoir.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-point"></div>
              <div className="timeline-contenu">
                <p className="timeline-annee">2024</p>
                <p className="timeline-titre">Lancement au Gabon</p>
                <p className="timeline-desc">OkeTech est lancé avec les premiers développeurs et investisseurs gabonais.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-point"></div>
              <div className="timeline-contenu">
                <p className="timeline-annee">2025</p>
                <p className="timeline-titre">Expansion africaine</p>
                <p className="timeline-desc">OkeTech s&apos;étend au Bénin, au Sénégal, au Nigeria et dans 6 autres pays.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-point actif"></div>
              <div className="timeline-contenu">
                <p className="timeline-annee">2026</p>
                <p className="timeline-titre">Vision continentale</p>
                <p className="timeline-desc">OkeTech vise à devenir l&apos;écosystème tech de référence pour toute l&apos;Afrique.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="apropos-mission">
        <p className="section-tag">Notre mission</p>
        <h2>Élevons les développeurs africains au sommet</h2>
        <p className="section-desc">
          Trois piliers fondamentaux guident tout ce que nous faisons chez OkeTech.
        </p>
        <div className="mission-grille">
          <div className="mission-carte">
            <div className="mission-numero">01</div>
            <div className="mission-icone">👁️</div>
            <h3>Visibilité</h3>
            <p>Donner à chaque développeur africain un espace professionnel pour montrer ses compétences et ses projets au monde entier.</p>
          </div>
          <div className="mission-carte mission-carte-centre">
            <div className="mission-numero">02</div>
            <div className="mission-icone">🤝</div>
            <h3>Connexion</h3>
            <p>Créer des ponts solides entre les talents tech africains, les investisseurs visionnaires et les entreprises qui recrutent.</p>
          </div>
          <div className="mission-carte">
            <div className="mission-numero">03</div>
            <div className="mission-icone">🚀</div>
            <h3>Élévation</h3>
            <p>Propulser les projets tech africains au sommet grâce à des financements sécurisés et des collaborations durables.</p>
          </div>
        </div>
      </section>

      {/* VALEURS */}
      <section className="section-blanc">
        <p className="section-tag">Nos valeurs</p>
        <h2>Ce en quoi nous croyons profondément</h2>
        <p className="section-desc">Ces valeurs guident chaque décision que nous prenons chez OkeTech.</p>
        <div className="valeurs-grille">
          <div className="valeur-item">
            <span className="valeur-emoji">💎</span>
            <div>
              <h3 className="valeur-titre">Crédibilité</h3>
              <p className="valeur-desc">La confiance se construit — nous vérifions chaque profil et chaque projet avant publication.</p>
            </div>
          </div>
          <div className="valeur-item">
            <span className="valeur-emoji">🌍</span>
            <div>
              <h3 className="valeur-titre">Africanité</h3>
              <p className="valeur-desc">OkeTech est conçu pour le contexte africain — Mobile Money, langues locales, réalités économiques.</p>
            </div>
          </div>
          <div className="valeur-item">
            <span className="valeur-emoji">🔒</span>
            <div>
              <h3 className="valeur-titre">Sécurité</h3>
              <p className="valeur-desc">Chaque transaction, contrat et échange est sécurisé sur notre plateforme pour protéger toutes les parties.</p>
            </div>
          </div>
          <div className="valeur-item">
            <span className="valeur-emoji">⚡</span>
            <div>
              <h3 className="valeur-titre">Innovation</h3>
              <p className="valeur-desc">Nous innovons constamment pour offrir les meilleurs outils aux développeurs et investisseurs africains.</p>
            </div>
          </div>
          <div className="valeur-item">
            <span className="valeur-emoji">🤝</span>
            <div>
              <h3 className="valeur-titre">Équité</h3>
              <p className="valeur-desc">Chaque talent mérite une chance — peu importe son pays, sa ville ou son background.</p>
            </div>
          </div>
          <div className="valeur-item">
            <span className="valeur-emoji">📈</span>
            <div>
              <h3 className="valeur-titre">Impact</h3>
              <p className="valeur-desc">Notre succès se mesure à l&apos;impact créé — des projets financés, des vies transformées.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CHIFFRES */}
      <section className="apropos-chiffres">
        <div className="apropos-chiffres-grille">
          <div className="apropos-chiffre-item">
            <p className="apropos-chiffre-num">1000+</p>
            <p className="apropos-chiffre-label">Développeurs attendus</p>
          </div>
          <div className="apropos-chiffre-separateur"></div>
          <div className="apropos-chiffre-item">
            <p className="apropos-chiffre-num">150+</p>
            <p className="apropos-chiffre-label">Investisseurs partenaires</p>
          </div>
          <div className="apropos-chiffre-separateur"></div>
          <div className="apropos-chiffre-item">
            <p className="apropos-chiffre-num">500+</p>
            <p className="apropos-chiffre-label">Projets soumis</p>
          </div>
          <div className="apropos-chiffre-separateur"></div>
          <div className="apropos-chiffre-item">
            <p className="apropos-chiffre-num">10+</p>
            <p className="apropos-chiffre-label">Pays couverts</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta">
        <h2>Rejoignez la révolution tech africaine</h2>
        <p>Que vous soyez développeur, investisseur ou entreprise — OkeTech est fait pour vous.</p>
        <div className="cta-boutons">
          <Link href="/inscription" className="btn-blanc">Créer mon compte gratuitement</Link>
          <Link href="/projets" className="btn-contour-blanc">Découvrir les projets</Link>
        </div>
      </section>

    </main>
  )
}