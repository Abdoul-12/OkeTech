"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

const projetsExemple = [
  {
    titre: "NairaFlow",
    desc: "Une passerelle de paiement B2B sécurisée optimisée pour les marchés d'Afrique de l'Ouest. Réduction des frais de transaction de 40%.",
    tags: ["Next.js", "Stripe API", "Go", "Redis"],
    emoji: "💳",
    statut: "Financé",
    budget: "45,000,000 FCFA",
  },
  {
    titre: "EduConnect Africa",
    desc: "Plateforme de LMS supportant plus de 50 000 étudiants avec des fonctionnalités hors-ligne pour les zones à faible connectivité.",
    tags: ["React Native", "Firebase", "PWA"],
    emoji: "📚",
    statut: "En cours",
    budget: "20,000,000 FCFA",
  },
]

export default function ProfilDeveloppeur() {
  const [ongletActif, setOngletActif] = useState("projets")
  const [modalProjet, setModalProjet] = useState<typeof projetsExemple[0] | null>(null)
  const router = useRouter()

  return (
    <main className="profil-page">

      {/* EN-TÊTE PROFIL */}
      <div className="profil-entete">
        <div className="profil-entete-contenu">
          <div className="profil-avatar-zone">
            <div className="profil-avatar">CA</div>
            <div className="profil-disponible">🟢</div>
          </div>
          <div className="profil-info">
            <div className="profil-nom-ligne">
              <h1 className="profil-nom">Chidi Azikiwe</h1>
              <span className="badge-verifie">✅ Vérifié</span>
              <span className="badge-expert">Expert React</span>
            </div>
            <p className="profil-titre">Développeur Fullstack Sénior | Spécialiste FinTech</p>
            <div className="profil-meta">
              <span>📍 Lagos, Nigeria</span>
              <span>📅 Membre depuis Janvier 2023</span>
              <span>⚡ Disponible immédiatement</span>
            </div>
          </div>
          <button
            className="btn-contacter"
            onClick={() => router.push("/messagerie")}
          >
            Contacter Chidi
          </button>
        </div>
      </div>

      <div className="profil-contenu">

        {/* COLONNE GAUCHE */}
        <div className="profil-gauche">

          {/* Pitch vidéo */}
          <div className="profil-section">
            <h2 className="profil-section-titre">▶ Pitch Vidéo</h2>
            <div className="video-player" style={{height:"240px"}}>
              <div className="video-play">▶</div>
              <div className="video-label">
                <p>Mon expertise en 90 secondes</p>
                <p className="video-sous">Pourquoi mon profil est adapté à vos ambitions FinTech.</p>
              </div>
              <div className="video-info">
                <span>Pitch Vidéo · 1:30</span>
                <span>HD 1080p</span>
              </div>
            </div>
          </div>

          {/* Onglets */}
          <div className="profil-section">
            <div className="onglets">
              <button
                className={ongletActif === "projets" ? "onglet actif" : "onglet"}
                onClick={() => setOngletActif("projets")}
              >
                Projets Récents
              </button>
              <button
                className={ongletActif === "recommandations" ? "onglet actif" : "onglet"}
                onClick={() => setOngletActif("recommandations")}
              >
                Recommandations
              </button>
            </div>

            {/* Projets récents */}
            {ongletActif === "projets" && (
              <div className="projets-profil-grille">
                {projetsExemple.map((projet, i) => (
                  <div key={i} className="projet-profil-carte">
                    <div className="projet-profil-image">{projet.emoji}</div>
                    <p className="projet-profil-titre">{projet.titre}</p>
                    <p className="projet-profil-desc">{projet.desc}</p>
                    <div className="talent-tags">
                      {projet.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    <button
                      className="btn-voir-dossier"
                      onClick={() => setModalProjet(projet)}
                    >
                      ↗ Voir le projet
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Recommandations */}
            {ongletActif === "recommandations" && (
              <div className="recommandations-liste">
                <div className="recommandation-item">
                  <div className="rec-avatar">SM</div>
                  <div className="rec-info">
                    <p className="rec-nom">Sarah Mensah</p>
                    <p className="rec-poste">Managing Partner chez AfroVenture</p>
                    <div className="rec-etoiles">⭐⭐⭐⭐⭐</div>
                    <p className="rec-texte">
                      &quot;Chidi est l&apos;un des développeurs les plus rigoureux avec qui j&apos;ai
                      travaillé. Sa capacité à transformer des besoins métier complexes en solutions
                      scalables est remarquable.&quot;
                    </p>
                  </div>
                </div>
                <div className="recommandation-item">
                  <div className="rec-avatar">JK</div>
                  <div className="rec-info">
                    <p className="rec-nom">Jean-Paul Kamdem</p>
                    <p className="rec-poste">CTO, KoboPay</p>
                    <div className="rec-etoiles">⭐⭐⭐⭐⭐</div>
                    <p className="rec-texte">
                      &quot;Excellent esprit d&apos;équipe et maîtrise technique de pointe. Il a dirigé
                      la refonte de notre architecture microservices avec brio.&quot;
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* COLONNE DROITE */}
        <div className="profil-droite">

          {/* Score de crédibilité */}
          <div className="profil-widget">
            <p className="widget-titre">⭐ Jauge de Crédibilité</p>
            <div className="score-cercle-grand">
              <p className="score-chiffre-grand">92%</p>
              <p className="score-label">SCORE CONFIANCE</p>
            </div>
            <div className="score-details">
              <div className="score-detail-item">
                <p className="score-detail-label">IDENTITÉ</p>
                <p className="score-detail-valeur">Vérifiée</p>
              </div>
              <div className="score-detail-item">
                <p className="score-detail-label">PROJETS</p>
                <p className="score-detail-valeur">12 Terminés</p>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="profil-widget">
            <p className="widget-titre">Récompenses &amp; Badges</p>
            <div className="badges-grille">
              <span className="badge-item bleu">✅ Identity Verified</span>
              <span className="badge-item vert">⭐ Top Rated Plus</span>
              <span className="badge-item orange">🏆 Hackathon Winner 2023</span>
              <span className="badge-item gris">⚡ fast_responder</span>
            </div>
          </div>

          {/* Compétences */}
          <div className="profil-widget">
            <p className="widget-titre">Compétences Techniques</p>
            <p className="competences-categorie">FRONTEND</p>
            <div className="competence-item">
              <div className="competence-header">
                <span>React / Next.js</span>
                <span>95%</span>
              </div>
              <div className="progression-barre">
                <div className="progression-active" style={{width:"95%"}}></div>
              </div>
            </div>
            <div className="competence-item">
              <div className="competence-header">
                <span>Tailwind CSS</span>
                <span>98%</span>
              </div>
              <div className="progression-barre">
                <div className="progression-active" style={{width:"98%"}}></div>
              </div>
            </div>
            <p className="competences-categorie" style={{marginTop:"14px"}}>BACKEND &amp; CLOUD</p>
            <div className="competence-item">
              <div className="competence-header">
                <span>Node.js (NestJS)</span>
                <span>85%</span>
              </div>
              <div className="progression-barre">
                <div className="progression-active" style={{width:"85%"}}></div>
              </div>
            </div>
            <div className="competence-item">
              <div className="competence-header">
                <span>PostgreSQL</span>
                <span>82%</span>
              </div>
              <div className="progression-barre">
                <div className="progression-active" style={{width:"82%"}}></div>
              </div>
            </div>
          </div>

          {/* Disponibilité */}
          <div className="profil-widget disponibilite">
            <p className="widget-titre">Statut de Disponibilité</p>
            <p className="disponibilite-desc">
              Actuellement disponible pour de nouvelles missions à plein temps ou des contrats stratégiques.
            </p>
            <button
              className="btn-dispo"
              onClick={() => router.push("/messagerie")}
            >
              ⏱ Contacter pour une mission
            </button>
          </div>

        </div>

      </div>

      {/* MODAL PROJET */}
      {modalProjet && (
        <div className="modal-overlay" onClick={() => setModalProjet(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-fermer" onClick={() => setModalProjet(null)}>✕</button>
            <div style={{fontSize:"40px", marginBottom:"12px"}}>{modalProjet.emoji}</div>
            <h3 className="modal-titre">{modalProjet.titre}</h3>
            <p className="modal-desc">{modalProjet.desc}</p>
            <div className="modal-montant" style={{marginBottom:"12px"}}>
              <p>Statut</p>
              <p style={{fontWeight:"500", color:"#0F8A7A"}}>{modalProjet.statut}</p>
            </div>
            <div className="modal-montant" style={{marginBottom:"16px"}}>
              <p>Budget</p>
              <p className="modal-prix">{modalProjet.budget}</p>
            </div>
            <div className="talent-tags" style={{marginBottom:"16px"}}>
              {modalProjet.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <button
              className="btn-nouveau-projet"
              style={{width:"100%", marginBottom:"8px"}}
              onClick={() => {
                setModalProjet(null)
                router.push("/projets/1")
              }}
            >
              Voir le dossier complet →
            </button>
            <button
              className="btn-rapport"
              style={{width:"100%"}}
              onClick={() => {
                setModalProjet(null)
                router.push("/messagerie")
              }}
            >
              Contacter ce développeur
            </button>
          </div>
        </div>
      )}

    </main>
  )
}