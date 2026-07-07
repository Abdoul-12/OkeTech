"use client"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardPanelLoader from "@/components/DashboardPanelLoader"
import DashboardMenuIcon, { type DashboardMenuIconName } from "@/components/DashboardMenuIcon"
import { lancerTransitionNavigation } from "@/lib/route-transition"

const offresData = [
  { id: 1, titre: "Senior Fullstack Developer", departement: "Engineering", candidats: 24, statut: "Ouvert", statut_class: "signe" },
  { id: 2, titre: "Product Designer (UI/UX)", departement: "Product", candidats: 12, statut: "Urgent", statut_class: "urgent" },
  { id: 3, titre: "Data Scientist", departement: "Data Intelligence", candidats: 8, statut: "Fermé", statut_class: "ferme" },
  { id: 4, titre: "Mobile Engineer (React Native)", departement: "Engineering", candidats: 15, statut: "Ouvert", statut_class: "signe" },
]

const talentsData = [
  { initiales: "JB", couleur: "bleu", nom: "Jean-Baptiste Koffi", titre: "Expert React & Node.js", score: 98, tags: ["TypeScript", "AWS", "Next.js"] },
  { initiales: "AD", couleur: "vert", nom: "Amara Diop", titre: "Senior UI/UX Designer", score: 92, tags: ["Figma", "Design Systems"] },
  { initiales: "SM", couleur: "violet", nom: "Samuel Mensah", titre: "Backend Engineer", score: 89, tags: ["Python", "Go", "PostgreSQL"] },
]

const menuEntreprise: Array<{ id: string; icone: DashboardMenuIconName; label: string }> = [
  { id: "offres", icone: "offers", label: "Mes Offres" },
  { id: "sourcing", icone: "sourcing", label: "Sourcing" },
  { id: "candidats", icone: "candidates", label: "Candidats" },
]

export default function DashboardEntreprise() {
  const [menuActif, setMenuActif] = useState("offres")
  const [modalPublier, setModalPublier] = useState(false)
  const [modalFiltres, setModalFiltres] = useState(false)
  const [offres, setOffres] = useState(offresData)
  const [nouvelleOffre, setNouvelleOffre] = useState({
    titre: "", departement: "", competences: "", duree: "", remuneration: ""
  })
  const [erreurOffre, setErreurOffre] = useState("")
  const [succesOffre, setSuccesOffre] = useState("")
  const [filtreStatut, setFiltreStatut] = useState("Tous")
  const [chargementOnglet, setChargementOnglet] = useState(false)
  const minuterieOnglet = useRef<ReturnType<typeof setTimeout> | null>(null)
  const router = useRouter()

  useEffect(() => {
    return () => {
      if (minuterieOnglet.current) clearTimeout(minuterieOnglet.current)
    }
  }, [])

  function changerOnglet(onglet: string) {
    if (onglet === menuActif || chargementOnglet) return
    setChargementOnglet(true)
    minuterieOnglet.current = setTimeout(() => {
      setMenuActif(onglet)
      setChargementOnglet(false)
    }, 460)
  }

  function naviguer(href: string) {
    lancerTransitionNavigation(href)
    router.push(href)
  }

  function handlePublierOffre() {
    if (!nouvelleOffre.titre || !nouvelleOffre.departement || !nouvelleOffre.competences) {
      setErreurOffre("Veuillez remplir tous les champs obligatoires.")
      return
    }
    setErreurOffre("")
    setOffres([...offres, {
      id: offres.length + 1,
      titre: nouvelleOffre.titre,
      departement: nouvelleOffre.departement,
      candidats: 0,
      statut: "Ouvert",
      statut_class: "signe",
    }])
    setSuccesOffre("Offre publiée avec succès !")
    setNouvelleOffre({ titre: "", departement: "", competences: "", duree: "", remuneration: "" })
    setTimeout(() => {
      setModalPublier(false)
      setSuccesOffre("")
    }, 2000)
  }

  const offresFiltrees = filtreStatut === "Tous"
    ? offres
    : offres.filter((o) => o.statut === filtreStatut)

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar sidebar-modern sidebar-entreprise">
        <nav className="sidebar-navigation" aria-label="Navigation du dashboard entreprise">
          <ul className="sidebar-menu">
            {menuEntreprise.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={menuActif === item.id ? "menu-item actif" : "menu-item"}
                  onClick={() => changerOnglet(item.id)}
                >
                  <span className="menu-item-icone"><DashboardMenuIcon name={item.icone} /></span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-bas">
          <button type="button" className="menu-item" onClick={() => naviguer("/contact")}>
            <span className="menu-item-icone"><DashboardMenuIcon name="settings" /></span>
            <span>Paramètres</span>
          </button>
          <button type="button" className="menu-item deconnexion" onClick={() => naviguer("/connexion")}>
            <span className="menu-item-icone"><DashboardMenuIcon name="logout" /></span>
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="dashboard-contenu dashboard-contenu-entreprise">
        {chargementOnglet && <DashboardPanelLoader variant="entreprise" />}
        <div className={`dashboard-panel${chargementOnglet ? " en-transition" : ""}`}>

        {/* Mes Offres */}
        {menuActif === "offres" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Bonjour, TechSolutions Ltd</h1>
                <p>Gérez vos recrutements et trouvez les meilleurs talents africains.</p>
              </div>
              <div className="dashboard-actions">
                <button
                  className="btn-rapport"
                  onClick={() => setModalFiltres(true)}
                >
                  🔽 Filtres
                </button>
                <button
                  className="btn-nouveau-projet"
                  onClick={() => setModalPublier(true)}
                >
                  + Publier une offre
                </button>
              </div>
            </div>

            <div className="stats-grille-4">
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Offres Actives</p>
                <p className="stat-dash-chiffre">{offres.filter(o => o.statut === "Ouvert" || o.statut === "Urgent").length}</p>
                <p className="stat-dash-badge">+15%</p>
              </div>
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Candidatures Totales</p>
                <p className="stat-dash-chiffre">{offres.reduce((acc, o) => acc + o.candidats, 0)}</p>
                <p className="stat-dash-badge">+8%</p>
              </div>
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Entretiens Prévus</p>
                <p className="stat-dash-chiffre">6</p>
                <p className="stat-dash-badge">3 aujourd&apos;hui</p>
              </div>
              <div className="stat-carte-dash"
                style={{cursor:"pointer"}}
                onClick={() => naviguer("/messagerie")}
              >
                <p className="stat-dash-titre">Messages Non-lus</p>
                <p className="stat-dash-chiffre">9</p>
                <p className="stat-dash-badge stable">Voir →</p>
              </div>
            </div>

            <div className="dashboard-bas-grille">
              <div className="section-dash">
                <div className="section-dash-entete">
                  <h2>Mes Offres Publiées</h2>
                  <button
                    className="voir-tout"
                    onClick={() => changerOnglet("sourcing")}
                  >
                    Voir tout
                  </button>
                </div>
                <table className="contrats-table">
                  <thead>
                    <tr>
                      <th>Intitulé du poste</th>
                      <th>Département</th>
                      <th>Candidats</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offresFiltrees.map((offre) => (
                      <tr key={offre.id}>
                        <td>
                          <p className="offre-titre">{offre.titre}</p>
                        </td>
                        <td>{offre.departement}</td>
                        <td>👥 {offre.candidats}</td>
                        <td><span className={`badge-statut ${offre.statut_class}`}>{offre.statut}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="section-dash sponsoring">
                <div className="sponsoring-entete">⚡</div>
                <h3 className="sponsoring-titre">Boostez vos annonces</h3>
                <p className="sponsoring-desc">
                  Multipliez par 5 la visibilité de vos offres auprès des profils les plus qualifiés.
                </p>
                <p className="sponsoring-item">✅ Placement prioritaire</p>
                <p className="sponsoring-item">✅ Badge &quot;Urgent&quot; exclusif</p>
                <p className="sponsoring-item">✅ Emails personnalisés aux talents</p>
                <button
                  className="btn-sponsoring"
                  onClick={() => setModalPublier(true)}
                >
                  Démarrer le Sponsoring
                </button>
              </div>
            </div>

            <div className="section-dash">
              <div className="section-dash-entete">
                <h2>Talents recommandés pour vous</h2>
                <button
                  className="voir-tout"
                  onClick={() => changerOnglet("sourcing")}
                >
                  Explorer le catalogue
                </button>
              </div>
              <div className="talents-grille">
                {talentsData.map((talent, i) => (
                  <div key={i} className="talent-carte">
                    <div className={`talent-avatar ${talent.couleur}`}>{talent.initiales}</div>
                    <div className="talent-score">Score: {talent.score}%</div>
                    <p className="talent-nom">{talent.nom}</p>
                    <p className="talent-titre">{talent.titre}</p>
                    <div className="talent-tags">
                      {talent.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    <button
                      className="btn-details"
                      style={{width:"100%"}}
                      onClick={() => naviguer("/profil")}
                    >
                      Voir Profil →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sourcing */}
        {menuActif === "sourcing" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Sourcing de Talents</h1>
                <p>Trouvez les meilleurs développeurs africains pour vos projets.</p>
              </div>
              <button
                className="btn-nouveau-projet"
                onClick={() => naviguer("/profil")}
              >
                Voir les profils
              </button>
            </div>
            <div className="talents-grille">
              {talentsData.map((talent, i) => (
                <div key={i} className="talent-carte">
                  <div className={`talent-avatar ${talent.couleur}`}>{talent.initiales}</div>
                  <div className="talent-score">Score: {talent.score}%</div>
                  <p className="talent-nom">{talent.nom}</p>
                  <p className="talent-titre">{talent.titre}</p>
                  <div className="talent-tags">
                    {talent.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <button
                    className="btn-details"
                    style={{width:"100%"}}
                    onClick={() => naviguer("/profil")}
                  >
                    Voir Profil →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Candidats */}
        {menuActif === "candidats" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Candidats</h1>
                <p>Gérez les candidatures reçues pour vos offres publiées.</p>
              </div>
            </div>
            <div className="section-dash">
              <div className="section-dash-entete">
                <h2>Candidatures reçues</h2>
                <div className="filtres-statut">
                  {["Tous", "Ouvert", "Urgent", "Fermé"].map((s) => (
                    <button
                      key={s}
                      className={filtreStatut === s ? "filtre-btn actif" : "filtre-btn"}
                      onClick={() => setFiltreStatut(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <table className="contrats-table">
                <thead>
                  <tr>
                    <th>Poste</th>
                    <th>Département</th>
                    <th>Candidats</th>
                    <th>Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {offresFiltrees.map((offre) => (
                    <tr key={offre.id}>
                      <td><p className="offre-titre">{offre.titre}</p></td>
                      <td>{offre.departement}</td>
                      <td>👥 {offre.candidats}</td>
                      <td><span className={`badge-statut ${offre.statut_class}`}>{offre.statut}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        </div>
      </main>

      {/* MODAL PUBLIER UNE OFFRE */}
      {modalPublier && (
        <div className="modal-overlay" onClick={() => setModalPublier(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-fermer" onClick={() => setModalPublier(false)}>✕</button>
            <h3 className="modal-titre">Publier une offre</h3>
            <p className="modal-desc">Remplissez les informations de votre offre pour attirer les meilleurs talents.</p>

            {erreurOffre && <div className="erreur-message">⚠️ {erreurOffre}</div>}
            {succesOffre && <div className="succes-message">✅ {succesOffre}</div>}

            <div className="auth-formulaire">
              <div className="champ">
                <label>Intitulé du poste *</label>
                <input
                  type="text"
                  placeholder="ex: Senior React Developer"
                  value={nouvelleOffre.titre}
                  onChange={(e) => setNouvelleOffre({...nouvelleOffre, titre: e.target.value})}
                />
              </div>
              <div className="champs-grille">
                <div className="champ">
                  <label>Département *</label>
                  <input
                    type="text"
                    placeholder="ex: Engineering"
                    value={nouvelleOffre.departement}
                    onChange={(e) => setNouvelleOffre({...nouvelleOffre, departement: e.target.value})}
                  />
                </div>
                <div className="champ">
                  <label>Durée</label>
                  <input
                    type="text"
                    placeholder="ex: 6 mois"
                    value={nouvelleOffre.duree}
                    onChange={(e) => setNouvelleOffre({...nouvelleOffre, duree: e.target.value})}
                  />
                </div>
              </div>
              <div className="champ">
                <label>Compétences requises *</label>
                <input
                  type="text"
                  placeholder="ex: React, Node.js, TypeScript"
                  value={nouvelleOffre.competences}
                  onChange={(e) => setNouvelleOffre({...nouvelleOffre, competences: e.target.value})}
                />
              </div>
              <div className="champ">
                <label>Rémunération (FCFA)</label>
                <input
                  type="text"
                  placeholder="ex: 500,000 FCFA/mois"
                  value={nouvelleOffre.remuneration}
                  onChange={(e) => setNouvelleOffre({...nouvelleOffre, remuneration: e.target.value})}
                />
              </div>
              <button className="btn-soumettre" onClick={handlePublierOffre}>
                Publier l&apos;offre →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FILTRES */}
      {modalFiltres && (
        <div className="modal-overlay" onClick={() => setModalFiltres(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-fermer" onClick={() => setModalFiltres(false)}>✕</button>
            <h3 className="modal-titre">Filtrer les offres</h3>
            <p className="modal-desc">Filtrez vos offres par statut.</p>
            <div className="rapport-options">
              {["Tous", "Ouvert", "Urgent", "Fermé"].map((s) => (
                <div
                  key={s}
                  className={`rapport-option ${filtreStatut === s ? "actif-option" : ""}`}
                  onClick={() => {
                    setFiltreStatut(s)
                    setModalFiltres(false)
                  }}
                >
                  <p className="rapport-option-titre">
                    {s === "Tous" ? "📋 Toutes les offres" :
                     s === "Ouvert" ? "✅ Offres ouvertes" :
                     s === "Urgent" ? "🔴 Offres urgentes" : "🔒 Offres fermées"}
                  </p>
                  <p className="rapport-option-desc">
                    {offres.filter(o => s === "Tous" || o.statut === s).length} offre{offres.filter(o => s === "Tous" || o.statut === s).length > 1 ? "s" : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
