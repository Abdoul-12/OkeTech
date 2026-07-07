"use client"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import DashboardPanelLoader from "@/components/DashboardPanelLoader"
import DashboardMenuIcon, { type DashboardMenuIconName } from "@/components/DashboardMenuIcon"
import { lancerTransitionNavigation } from "@/lib/route-transition"

const projetsData = [
  {
    id: 1,
    titre: "E-commerce Mobile App",
    statut: "En cours",
    statut_class: "en-cours",
    echeance: "15 Oct 2024",
    progression: 65,
    financement: "4,500,000 FCFA",
    banniere: "",
    documents: 0,
  },
  {
    id: 2,
    titre: "AgriTech Dashboard",
    statut: "En cours",
    statut_class: "en-cours",
    echeance: "22 Déc 2024",
    progression: 40,
    financement: "12,000,000 FCFA",
    banniere: "",
    documents: 0,
  },
  {
    id: 3,
    titre: "FinTech API Integration",
    statut: "Brouillon",
    statut_class: "brouillon",
    echeance: "05 Nov 2024",
    progression: 10,
    financement: "2,800,000 FCFA",
    banniere: "",
    documents: 0,
  },
]

export default function DashboardDeveloppeur() {
  const [menuActif, setMenuActif] = useState("vue-ensemble")
  const [modalNouveauProjet, setModalNouveauProjet] = useState(false)
  const [modalRapport, setModalRapport] = useState(false)
  const [nouveauProjet, setNouveauProjet] = useState({
    titre: "", secteur: "", pays: "", budget: "", description: ""
  })
  const [erreurProjet, setErreurProjet] = useState("")
  const [succes, setSucces] = useState("")
  const [projets, setProjets] = useState(projetsData)
  const [banniereProjet, setBanniereProjet] = useState<File | null>(null)
  const [bannierePreview, setBannierePreview] = useState("")
  const [documentsProjet, setDocumentsProjet] = useState<File[]>([])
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

  function fermerModalProjet() {
    setModalNouveauProjet(false)
    setErreurProjet("")
    setSucces("")
  }

  function handleBanniereChange(event: React.ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0]
    if (!fichier) return

    if (!fichier.type.startsWith("image/")) {
      setErreurProjet("La bannière doit être une image au format JPG, PNG ou WebP.")
      return
    }

    if (fichier.size > 5 * 1024 * 1024) {
      setErreurProjet("La bannière ne doit pas dépasser 5 Mo.")
      return
    }

    const lecteur = new FileReader()
    lecteur.onload = () => {
      setBanniereProjet(fichier)
      setBannierePreview(String(lecteur.result))
      setErreurProjet("")
    }
    lecteur.readAsDataURL(fichier)
  }

  function handleDocumentsChange(event: React.ChangeEvent<HTMLInputElement>) {
    const fichiers = Array.from(event.target.files ?? [])
    if (fichiers.length === 0) return

    if (fichiers.length > 5) {
      setErreurProjet("Vous pouvez ajouter au maximum 5 documents.")
      return
    }

    if (fichiers.some((fichier) => fichier.size > 10 * 1024 * 1024)) {
      setErreurProjet("Chaque document doit peser moins de 10 Mo.")
      return
    }

    setDocumentsProjet(fichiers)
    setErreurProjet("")
  }

  function handleSoumettreProjet() {
    if (!nouveauProjet.titre || !nouveauProjet.secteur || !nouveauProjet.budget || !nouveauProjet.description) {
      setErreurProjet("Veuillez remplir tous les champs obligatoires.")
      return
    }
    if (!banniereProjet) {
      setErreurProjet("Ajoutez une bannière pour présenter visuellement votre projet.")
      return
    }
    setErreurProjet("")
    setProjets([...projets, {
      id: projets.length + 1,
      titre: nouveauProjet.titre,
      statut: "Brouillon",
      statut_class: "brouillon",
      echeance: "À définir",
      progression: 0,
      financement: nouveauProjet.budget + " FCFA",
      banniere: bannierePreview,
      documents: documentsProjet.length,
    }])
    setSucces("Projet soumis avec succès !")
    setNouveauProjet({ titre: "", secteur: "", pays: "", budget: "", description: "" })
    setBanniereProjet(null)
    setBannierePreview("")
    setDocumentsProjet([])
    setTimeout(() => {
      fermerModalProjet()
    }, 2000)
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar sidebar-modern sidebar-developpeur">
        <nav className="sidebar-navigation" aria-label="Navigation du dashboard développeur">
          <ul className="sidebar-menu">
          {([
            { id: "vue-ensemble", icone: "overview", label: "Vue d'ensemble" },
            { id: "mes-projets", icone: "projects", label: "Mes Projets" },
            { id: "opportunites", icone: "opportunities", label: "Opportunités" },
            { id: "messagerie", icone: "messages", label: "Messagerie" },
            { id: "verification", icone: "verification", label: "Vérification" },
          ].map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={menuActif === item.id ? "menu-item actif" : "menu-item"}
                onClick={() => item.id === "messagerie" ? naviguer("/messagerie") : changerOnglet(item.id)}
              >
                <span className="menu-item-icone"><DashboardMenuIcon name={item.icone as DashboardMenuIconName} /></span>
                <span>{item.label}</span>
              </button>
            </li>
          ))) }
          </ul>
        </nav>
        <div className="sidebar-bas">
          <button type="button" className="menu-item" onClick={() => naviguer("/profil")}>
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
      <main className="dashboard-contenu dashboard-contenu-developpeur">
        {chargementOnglet && <DashboardPanelLoader variant="developpeur" />}
        <div className={`dashboard-panel${chargementOnglet ? " en-transition" : ""}`}>

        {/* Vue d'ensemble */}
        {menuActif === "vue-ensemble" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Bonjour, Mamadou 👋</h1>
                <p>Voici ce qui se passe sur votre profil aujourd&apos;hui.</p>
              </div>
              <div className="dashboard-actions">
                <button
                  className="btn-rapport"
                  onClick={() => setModalRapport(true)}
                >
                  📄 Générer Rapport
                </button>
                <button
                  className="btn-nouveau-projet"
                  onClick={() => setModalNouveauProjet(true)}
                >
                  + Nouveau Projet
                </button>
              </div>
            </div>

            <div className="stats-grille">
              <div className="stat-carte-dash">
                <div className="stat-dash-entete">
                  <p className="stat-dash-titre">Score de Crédibilité</p>
                </div>
                <div className="score-cercle">
                  <p className="score-chiffre">85%</p>
                  <p className="score-niveau">NIVEAU EXPERT</p>
                </div>
                <div className="score-ameliorer">
                  <p className="score-ameliorer-titre">AMÉLIORER VOTRE SCORE :</p>
                  <p className="score-item">✅ Identité vérifiée</p>
                  <p
                    className="score-item lien"
                    onClick={() => setModalNouveauProjet(true)}
                  >
                    + Ajouter une vidéo de pitch
                  </p>
                  <p className="score-item lien">+ Connecter GitHub</p>
                </div>
              </div>
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Vues Profil</p>
                <p className="stat-dash-badge">+12.5%</p>
                <p className="stat-dash-chiffre">1,284</p>
              </div>
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Invitations</p>
                <p className="stat-dash-badge">+4.2%</p>
                <p className="stat-dash-chiffre">24</p>
              </div>
              <div className="stat-carte-dash">
                <p className="stat-dash-titre">Projets Actifs</p>
                <p className="stat-dash-badge stable">Stable</p>
                <p className="stat-dash-chiffre">{projets.length}</p>
              </div>
            </div>

            <div className="section-dash">
              <div className="section-dash-entete">
                <h2>Mes Projets Actifs <span className="badge-count">{projets.length}</span></h2>
                <button
                  className="voir-tout"
                    onClick={() => changerOnglet("mes-projets")}
                >
                  Voir tout →
                </button>
              </div>
              <div className="projets-grille">
                {projets.slice(0, 3).map((projet) => (
                  <div key={projet.id} className="projet-carte-dash">
                    {projet.banniere && (
                      <div className="projet-carte-banniere">
                        <Image
                          src={projet.banniere}
                          alt={`Bannière du projet ${projet.titre}`}
                          width={640}
                          height={320}
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="projet-dash-entete">
                      <p className="projet-dash-titre">{projet.titre}</p>
                      <span className={`badge-statut ${projet.statut_class}`}>{projet.statut}</span>
                    </div>
                    <p className="projet-dash-date">⏱ Échéance : {projet.echeance}</p>
                    <div className="projet-progression">
                      <div className="progression-barre">
                        <div className="progression-active" style={{ width: projet.progression + "%" }}></div>
                      </div>
                      <p className="progression-pct">{projet.progression}%</p>
                    </div>
                    <p className="projet-financement">
                      Financement : <strong>{projet.financement}</strong>
                    </p>
                    {projet.documents > 0 && (
                      <p className="projet-documents">📎 {projet.documents} document{projet.documents > 1 ? "s" : ""}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-bas-grille">
              <div className="section-dash">
                <div className="section-dash-entete">
                  <h2>Opportunités Recommandées</h2>
                  <button
                    className="voir-tout"
                    onClick={() => naviguer("/projets")}
                  >
                    Explorer le catalogue
                  </button>
                </div>
                <div className="opportunites-liste">
                  {[
                    { logo: "M", couleur: "bleu", titre: "Sénior React Dev", source: "MTN Tech · Il y a 2h", salaire: "1.2M FCFA/mois", type: "Full-time" },
                    { logo: "D", couleur: "vert", titre: "Fullstack Consultant", source: "Digital Africa · Il y a 5h", salaire: "75,000 FCFA/h", type: "Freelance" },
                    { logo: "S", couleur: "violet", titre: "Lead Architect", source: "Seedstars · Hier", salaire: "Investissement Seed", type: "Investment" },
                  ].map((opp, i) => (
                    <div key={i} className="opportunite-item">
                      <div className={`opportunite-logo ${opp.couleur}`}>{opp.logo}</div>
                      <div className="opportunite-info">
                        <p className="opportunite-titre">{opp.titre}</p>
                        <p className="opportunite-source">{opp.source}</p>
                      </div>
                      <span className="opportunite-salaire">{opp.salaire}</span>
                      <span className="badge-type">{opp.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="section-dash">
                <div className="section-dash-entete">
                  <h2>Contrats &amp; Engagements <span className="badge-count">3 en cours</span></h2>
                </div>
                <table className="contrats-table">
                  <thead>
                    <tr>
                      <th>Titre</th>
                      <th>Client</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Contrat Service Web - OCP</td>
                      <td>OCP Group</td>
                      <td><span className="badge-statut signe">Signé</span></td>
                    </tr>
                    <tr>
                      <td>Maintenance App - Orange</td>
                      <td>Orange Mali</td>
                      <td><span className="badge-statut attente">En attente</span></td>
                    </tr>
                  </tbody>
                </table>
                <div className="validation-requise">
                  ℹ️ Votre contrat avec Digital Africa attend votre signature.
                  <button
                    className="btn-signer"
                    onClick={() => naviguer("/messagerie")}
                  >
                    Signer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mes Projets */}
        {menuActif === "mes-projets" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Mes Projets</h1>
                <p>Gérez et suivez tous vos projets en cours.</p>
              </div>
              <button
                className="btn-nouveau-projet"
                onClick={() => setModalNouveauProjet(true)}
              >
                + Nouveau Projet
              </button>
            </div>
            <div className="projets-grille">
              {projets.map((projet) => (
                <div key={projet.id} className="projet-carte-dash">
                  {projet.banniere && (
                    <div className="projet-carte-banniere">
                      <Image
                        src={projet.banniere}
                        alt={`Bannière du projet ${projet.titre}`}
                        width={640}
                        height={320}
                        unoptimized
                      />
                    </div>
                  )}
                  <div className="projet-dash-entete">
                    <p className="projet-dash-titre">{projet.titre}</p>
                    <span className={`badge-statut ${projet.statut_class}`}>{projet.statut}</span>
                  </div>
                  <p className="projet-dash-date">⏱ Échéance : {projet.echeance}</p>
                  <div className="projet-progression">
                    <div className="progression-barre">
                      <div className="progression-active" style={{ width: projet.progression + "%" }}></div>
                    </div>
                    <p className="progression-pct">{projet.progression}%</p>
                  </div>
                  <p className="projet-financement">
                    Financement : <strong>{projet.financement}</strong>
                  </p>
                  {projet.documents > 0 && (
                    <p className="projet-documents">📎 {projet.documents} document{projet.documents > 1 ? "s" : ""}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Opportunités */}
        {menuActif === "opportunites" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Opportunités</h1>
                <p>Découvrez les meilleures opportunités pour votre profil.</p>
              </div>
              <button
                className="btn-nouveau-projet"
                onClick={() => naviguer("/projets")}
              >
                Explorer le catalogue
              </button>
            </div>
            <div className="section-dash">
              <div className="opportunites-liste">
                {[
                  { logo: "M", couleur: "bleu", titre: "Sénior React Dev", source: "MTN Tech · Il y a 2h", salaire: "1.2M FCFA/mois", type: "Full-time" },
                  { logo: "D", couleur: "vert", titre: "Fullstack Consultant", source: "Digital Africa · Il y a 5h", salaire: "75,000 FCFA/h", type: "Freelance" },
                  { logo: "S", couleur: "violet", titre: "Lead Architect", source: "Seedstars · Hier", salaire: "Investissement Seed", type: "Investment" },
                  { logo: "A", couleur: "bleu", titre: "Backend Engineer", source: "AfricaTech · Il y a 1j", salaire: "800,000 FCFA/mois", type: "Full-time" },
                  { logo: "T", couleur: "vert", titre: "Mobile Developer", source: "TechHub · Il y a 2j", salaire: "60,000 FCFA/h", type: "Freelance" },
                ].map((opp, i) => (
                  <div key={i} className="opportunite-item">
                    <div className={`opportunite-logo ${opp.couleur}`}>{opp.logo}</div>
                    <div className="opportunite-info">
                      <p className="opportunite-titre">{opp.titre}</p>
                      <p className="opportunite-source">{opp.source}</p>
                    </div>
                    <span className="opportunite-salaire">{opp.salaire}</span>
                    <span className="badge-type">{opp.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vérification */}
        {menuActif === "verification" && (
          <div>
            <div className="dashboard-entete">
              <div>
                <h1>Vérification</h1>
                <p>Completez la verification de votre identite pour booster votre credibilite.</p>
              </div>
            </div>
            <div className="section-dash">
              <div className="verification-liste">
                {[
                  { label: "Email verifie", fait: true },
                  { label: "Numero de telephone", fait: true },
                  { label: "Piece d'identite", fait: false },
                  { label: "Video de pitch", fait: false },
                  { label: "Compte GitHub connecte", fait: false },
                ].map((item, i) => (
                  <div key={i} className="verification-item">
                    <span className={item.fait ? "verif-check fait" : "verif-check"}>
                      {item.fait ? "✅" : "⏳"}
                    </span>
                    <p className="verif-label">{item.label}</p>
                    {!item.fait && (
                      <button className="btn-verifier" onClick={() => naviguer("/profil")}>Vérifier →</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        </div>
      </main>

      {/* MODAL NOUVEAU PROJET */}
      {modalNouveauProjet && (
        <div className="modal-overlay modal-projet-overlay" onClick={fermerModalProjet}>
          <div className="modal modal-projet" onClick={(e) => e.stopPropagation()}>
            <button className="modal-fermer" onClick={fermerModalProjet} aria-label="Fermer le formulaire">✕</button>

            <div className="modal-projet-entete">
              <span className="modal-projet-icone">🚀</span>
              <div>
                <h3 className="modal-titre">Soumettre un nouveau projet</h3>
                <p className="modal-desc">Présentez clairement votre solution et ajoutez les éléments qui aideront les investisseurs à la comprendre.</p>
              </div>
            </div>

            <div className="projet-formulaire">
              {erreurProjet && <div className="erreur-message">⚠️ {erreurProjet}</div>}
              {succes && <div className="succes-message">✅ {succes}</div>}

              <section className="form-section">
                <div className="form-section-entete">
                  <span className="form-section-numero">1</span>
                  <div>
                    <h4>Informations essentielles</h4>
                    <p>Les informations visibles sur votre fiche projet.</p>
                  </div>
                </div>

                <div className="form-champs">
                  <div className="champ">
                    <label htmlFor="projet-titre">Titre du projet *</label>
                    <input
                      id="projet-titre"
                      type="text"
                      placeholder="ex: AgriSmart Gabon"
                      value={nouveauProjet.titre}
                      onChange={(e) => setNouveauProjet({ ...nouveauProjet, titre: e.target.value })}
                    />
                  </div>
                  <div className="champs-grille">
                    <div className="champ">
                      <label htmlFor="projet-secteur">Secteur *</label>
                      <input
                        id="projet-secteur"
                        type="text"
                        placeholder="ex: Agritech"
                        value={nouveauProjet.secteur}
                        onChange={(e) => setNouveauProjet({ ...nouveauProjet, secteur: e.target.value })}
                      />
                    </div>
                    <div className="champ">
                      <label htmlFor="projet-pays">Pays</label>
                      <input
                        id="projet-pays"
                        type="text"
                        placeholder="ex: Gabon"
                        value={nouveauProjet.pays}
                        onChange={(e) => setNouveauProjet({ ...nouveauProjet, pays: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="champ">
                    <label htmlFor="projet-budget">Budget recherché (FCFA) *</label>
                    <input
                      id="projet-budget"
                      type="text"
                      inputMode="numeric"
                      placeholder="ex: 5,000,000"
                      value={nouveauProjet.budget}
                      onChange={(e) => setNouveauProjet({ ...nouveauProjet, budget: e.target.value })}
                    />
                  </div>
                  <div className="champ">
                    <label htmlFor="projet-description">Description du projet *</label>
                    <textarea
                      id="projet-description"
                      placeholder="Décrivez le problème, votre solution et son impact..."
                      value={nouveauProjet.description}
                      onChange={(e) => setNouveauProjet({ ...nouveauProjet, description: e.target.value })}
                      className="champ-textarea"
                      rows={5}
                    />
                  </div>
                </div>
              </section>

              <section className="form-section">
                <div className="form-section-entete">
                  <span className="form-section-numero">2</span>
                  <div>
                    <h4>Visuel et documents</h4>
                    <p>Ajoutez une bannière professionnelle et vos documents de présentation.</p>
                  </div>
                </div>

                <div className="upload-grille">
                  <div className="champ">
                    <label>Illustration ou bannière *</label>
                    <label className={`upload-zone upload-banniere ${bannierePreview ? "avec-apercu" : ""}`}>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="upload-input"
                        onChange={handleBanniereChange}
                        aria-label="Importer une bannière de projet"
                      />
                      {bannierePreview ? (
                        <>
                          <Image
                            src={bannierePreview}
                            alt="Aperçu de la bannière du projet"
                            width={1200}
                            height={630}
                            className="upload-apercu-image"
                            unoptimized
                          />
                          <span className="upload-remplacer">Changer l&apos;image</span>
                        </>
                      ) : (
                        <div className="upload-contenu">
                          <span className="upload-icone">🖼️</span>
                          <strong>Importer la bannière</strong>
                          <span>JPG, PNG ou WebP · 5 Mo maximum</span>
                          <small>Format recommandé : 1200 × 630 px</small>
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="champ">
                    <label>Documents complémentaires</label>
                    <label className="upload-zone upload-documents">
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip"
                        multiple
                        className="upload-input"
                        onChange={handleDocumentsChange}
                        aria-label="Importer des documents de projet"
                      />
                      <div className="upload-contenu">
                        <span className="upload-icone">📎</span>
                        <strong>Ajouter des documents</strong>
                        <span>Business plan, présentation, budget ou archive</span>
                        <small>5 fichiers maximum · 10 Mo par fichier</small>
                      </div>
                    </label>

                    {documentsProjet.length > 0 && (
                      <div className="fichiers-selectionnes">
                        <div className="fichiers-entete">
                          <span>{documentsProjet.length} fichier{documentsProjet.length > 1 ? "s" : ""} sélectionné{documentsProjet.length > 1 ? "s" : ""}</span>
                          <button type="button" onClick={() => setDocumentsProjet([])}>Tout retirer</button>
                        </div>
                        {documentsProjet.map((fichier) => (
                          <div key={`${fichier.name}-${fichier.size}`} className="fichier-item">
                            <span>📄</span>
                            <p>{fichier.name}</p>
                            <small>{(fichier.size / (1024 * 1024)).toFixed(1)} Mo</small>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </section>

              <div className="form-actions">
                <button type="button" className="btn-annuler" onClick={fermerModalProjet}>Annuler</button>
                <button type="button" className="btn-soumettre" onClick={handleSoumettreProjet}>
                  Soumettre le projet →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL RAPPORT */}
      {modalRapport && (
        <div className="modal-overlay" onClick={() => setModalRapport(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-fermer" onClick={() => setModalRapport(false)}>✕</button>
            <h3 className="modal-titre">Générer un rapport</h3>
            <p className="modal-desc">Choisissez le type de rapport à générer.</p>
            <div className="rapport-options">
              <div className="rapport-option" onClick={() => setModalRapport(false)}>
                <p className="rapport-option-titre">📊 Rapport d&apos;activité</p>
                <p className="rapport-option-desc">Résumé de vos vues de profil, invitations et projets actifs.</p>
              </div>
              <div className="rapport-option" onClick={() => setModalRapport(false)}>
                <p className="rapport-option-titre">📁 Rapport de projets</p>
                <p className="rapport-option-desc">Liste détaillée de tous vos projets et leur statut.</p>
              </div>
              <div className="rapport-option" onClick={() => setModalRapport(false)}>
                <p className="rapport-option-titre">📄 Rapport de contrats</p>
                <p className="rapport-option-desc">Historique de tous vos contrats signés sur OkeTech.</p>
              </div>
            </div>
            <div className="validation-requise" style={{ marginTop: "16px" }}>
              ℹ️ La generation de rapports PDF sera disponible avec la base de donnees.
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
