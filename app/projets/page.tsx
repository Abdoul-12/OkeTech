"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { lancerTransitionNavigation } from "@/lib/route-transition"
import { projets } from "@/lib/projects"

const secteurs = ["Tous", "Fintech", "Agritech", "Healthtech", "Edutech", "Clean Energy", "Logistique"]
const pays = ["Tous", "Gabon", "Sénégal", "Nigeria", "Maroc", "Ghana", "Mali"]

export default function Catalogue() {
  const router = useRouter()
  const [secteurActif, setSecteurActif] = useState("Tous")
  const [paysActif, setPaysActif] = useState("Tous")
  const [recherche, setRecherche] = useState("")

  const projetsFiltres = projets.filter((p) => {
    const matchSecteur = secteurActif === "Tous" || p.secteur === secteurActif
    const matchPays = paysActif === "Tous" || p.pays === paysActif
    const matchRecherche = p.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      p.desc.toLowerCase().includes(recherche.toLowerCase())
    return matchSecteur && matchPays && matchRecherche
  })

  return (
    <main className="catalogue-page">

      {/* En-tête */}
      <div className="catalogue-entete">
        <h1>Catalogue des Projets</h1>
        <p>Découvrez et investissez dans les meilleurs projets tech africains.</p>
      </div>

      <div className="catalogue-contenu">

        {/* SIDEBAR FILTRES */}
        <aside className="filtres-sidebar">
          <div className="filtres-header">
            <p className="filtres-titre">🔽 Filtres</p>
            <button
              className="filtres-reinitialiser"
              onClick={() => {
                setSecteurActif("Tous")
                setPaysActif("Tous")
                setRecherche("")
              }}
            >
              Réinitialiser
            </button>
          </div>

          <div className="filtre-groupe">
            <p className="filtre-groupe-titre">Secteurs</p>
            {secteurs.map((s) => (
              <label key={s} className="filtre-option">
                <input
                  type="radio"
                  name="secteur"
                  aria-label={s}
                  checked={secteurActif === s}
                  onChange={() => setSecteurActif(s)}
                />
                {s}
              </label>
            ))}
          </div>

          <div className="filtre-groupe">
            <p className="filtre-groupe-titre">Pays</p>
            {pays.map((p) => (
              <label key={p} className="filtre-option">
                <input
                  type="radio"
                  name="pays"
                  aria-label={p}
                  checked={paysActif === p}
                  onChange={() => setPaysActif(p)}
                />
                {p}
              </label>
            ))}
          </div>

          <div className="filtre-aide">
            <p>Besoin d&apos;aide ?</p>
            <p>Nos conseillers vous accompagnent dans le choix des projets stratégiques.</p>
            <button className="btn-expert" onClick={() => {
              lancerTransitionNavigation("/messagerie")
              router.push("/messagerie")
            }}>Contacter un Expert</button>
          </div>

        </aside>

        {/* CONTENU PRINCIPAL */}
        <div className="catalogue-principal">

          {/* Barre de recherche */}
          <div className="catalogue-recherche">
            <input
              type="text"
              placeholder="Rechercher un projet, une technologie ou un pays..."
              title="Rechercher un projet"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              className="recherche-input"
            />
          </div>

          {/* Résultats */}
          <p className="catalogue-resultats">
            {projetsFiltres.length} projet{projetsFiltres.length > 1 ? "s" : ""} trouvé{projetsFiltres.length > 1 ? "s" : ""}
          </p>

          {/* Grille de projets */}
          <div className="projets-catalogue-grille">
            {projetsFiltres.map((projet) => (
              <div key={projet.id} className="projet-catalogue-carte">
                <div className="projet-catalogue-image">
                  <span className="projet-catalogue-secteur">{projet.secteur}</span>
                  <span className="projet-catalogue-score">⭐ {projet.score}%</span>
                  <div className="projet-catalogue-emoji">{projet.emoji}</div>
                </div>
                <div className="projet-catalogue-corps">
                  <p className="projet-catalogue-titre">{projet.titre}</p>
                  <p className="projet-catalogue-pays">📍 {projet.pays}</p>
                  <p className="projet-catalogue-desc">{projet.desc}</p>
                  <div className="projet-catalogue-progression">
                    <div className="progression-barre">
                      <div
                        className="progression-active"
                        style={{width: projet.progression + "%"}}
                      ></div>
                    </div>
                    <p className="progression-pct">{projet.progression}%</p>
                  </div>
                  <div className="projet-catalogue-footer">
                    <div className="projet-catalogue-dev">
                      <div className="dev-avatar-small">
                        {projet.dev.charAt(0)}
                      </div>
                      <div>
                        <p className="dev-nom">{projet.dev}</p>
                        <p className="dev-role">Lead Developer</p>
                      </div>
                    </div>
                    <a href={"/projets/" + projet.id} className="btn-voir-dossier">
                      Voir le Dossier →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </main>
  )
}
