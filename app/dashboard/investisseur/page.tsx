"use client"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardPanelLoader from "@/components/DashboardPanelLoader"
import DashboardMenuIcon, { type DashboardMenuIconName } from "@/components/DashboardMenuIcon"
import { lancerTransitionNavigation } from "@/lib/route-transition"

const menuInvestisseur: Array<{ id: string; icone: DashboardMenuIconName; label: string }> = [
    { id: "portfolio", icone: "portfolio", label: "Portfolio" },
    { id: "decouvrir", icone: "discover", label: "Découvrir" },
    { id: "discussions", icone: "messages", label: "Discussions" },
    { id: "analyses", icone: "analytics", label: "Analyses" },
]

export default function DashboardInvestisseur() {
    const router = useRouter()
    const [menuActif, setMenuActif] = useState("portfolio")
    const [chargementOnglet, setChargementOnglet] = useState(false)
    const minuterieOnglet = useRef<ReturnType<typeof setTimeout> | null>(null)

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

    function exporterInvestissements() {
        const contenu = [
            ["Projet", "Secteur", "Montant", "Statut"],
            ["Kobo360 Expansion", "Logistique", "50000 FCFA", "Financé"],
            ["Chipper Cash Series B", "Fintech", "150000 FCFA", "Due Diligence"],
            ["Yoco Pos Hardware", "Fintech", "25000 FCFA", "Contrat Signé"],
            ["Twiga Foods Supply", "Agritech", "75000 FCFA", "Négociation"],
        ].map((ligne) => ligne.join(";")).join("\n")
        const lien = document.createElement("a")
        lien.href = URL.createObjectURL(new Blob([contenu], { type: "text/csv;charset=utf-8" }))
        lien.download = "investissements-oketech.csv"
        lien.click()
        URL.revokeObjectURL(lien.href)
    }

    return (
        <div className="dashboard">

            {/* SIDEBAR */}
            <aside className="sidebar sidebar-modern sidebar-investisseur">
                <nav className="sidebar-navigation" aria-label="Navigation du dashboard investisseur">
                    <ul className="sidebar-menu">
                        {menuInvestisseur.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    className={menuActif === item.id ? "menu-item actif" : "menu-item"}
                                    onClick={() => item.id === "discussions" ? naviguer("/messagerie") : changerOnglet(item.id)}
                                >
                                    <span className="menu-item-icone"><DashboardMenuIcon name={item.icone} /></span>
                                    <span>{item.label}</span>
                                </button>
                            </li>
                        ))}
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
            <main className="dashboard-contenu dashboard-contenu-investisseur">
                {chargementOnglet && <DashboardPanelLoader variant="investisseur" />}
                <div className={`dashboard-panel${chargementOnglet ? " en-transition" : ""}`}>

                {/* En-tête */}
                <div className="dashboard-entete">
                    <div>
                        <h1>Tableau de bord Investisseur</h1>
                        <p>Gérez votre portefeuille et découvrez de nouvelles opportunités en Afrique.</p>
                    </div>
                    <div className="dashboard-actions">
                        <button className="btn-rapport" onClick={() => naviguer("/messagerie")}>💬 Discussions</button>
                        <button className="btn-nouveau-projet" onClick={() => naviguer("/projets")}>🔍 Explorer le catalogue</button>
                    </div>
                </div>

                {/* Cartes statistiques */}
                <div className="stats-grille-3">
                    <div className="stat-carte-dash">
                        <p className="stat-dash-titre">Capital Total Investi</p>
                        <p className="stat-dash-chiffre">420,500 FCFA</p>
                        <p className="stat-dash-badge">+12.5% ce mois</p>
                    </div>
                    <div className="stat-carte-dash">
                        <p className="stat-dash-titre">ROI Moyen Portefeuille</p>
                        <p className="stat-dash-chiffre">18.4%</p>
                        <p className="stat-dash-badge">+2.1% ce mois</p>
                    </div>
                    <div className="stat-carte-dash">
                        <p className="stat-dash-titre">Contrats Actifs</p>
                        <p className="stat-dash-chiffre">14</p>
                        <p className="stat-dash-badge stable">-1 ce mois</p>
                    </div>
                </div>

                {/* Recommandations */}
                <div className="section-dash">
                    <div className="section-dash-entete">
                        <h2>Recommandations pour vous <span className="badge-ia">IA Match</span></h2>
                    </div>
                    <div className="recommandations-grille">
                        <div className="recommandation-carte">
                            <span className="rec-secteur bleu">Fintech</span>
                            <div className="rec-image">💳</div>
                            <p className="rec-titre">PayAfrique API</p>
                            <p className="rec-score">→ 92/100</p>
                            <p className="rec-desc">Solution d&apos;agrégation de paiements mobiles pour l&apos;Afrique de l&apos;Ouest.</p>
                            <p className="rec-cible">CIBLE : <strong>250,000 FCFA</strong></p>
                            <button className="btn-details" onClick={() => naviguer("/projets/2")}>Détails →</button>
                        </div>
                        <div className="recommandation-carte">
                            <span className="rec-secteur vert">Agritech</span>
                            <div className="rec-image">🌱</div>
                            <p className="rec-titre">EcoFarm Senegal</p>
                            <p className="rec-score">→ 88/100</p>
                            <p className="rec-desc">Capteurs IoT pour l&apos;optimisation de l&apos;irrigation en zones arides.</p>
                            <p className="rec-cible">CIBLE : <strong>120,000 FCFA</strong></p>
                            <button className="btn-details" onClick={() => naviguer("/projets/1")}>Détails →</button>
                        </div>
                        <div className="recommandation-carte">
                            <span className="rec-secteur violet">Healthtech</span>
                            <div className="rec-image">🏥</div>
                            <p className="rec-titre">TeleDoc Kenya</p>
                            <p className="rec-score">→ 85/100</p>
                            <p className="rec-desc">Plateforme de téléconsultation multilingue accessible par SMS.</p>
                            <p className="rec-cible">CIBLE : <strong>500,000 FCFA</strong></p>
                            <button className="btn-details" onClick={() => naviguer("/projets/3")}>Détails →</button>
                        </div>
                    </div>
                </div>

                {/* Mes investissements et filtres */}
                <div className="dashboard-bas-grille">

                    <div className="section-dash">
                        <div className="section-dash-entete">
                            <h2>Mes Investissements</h2>
                            <button type="button" className="voir-tout" onClick={exporterInvestissements}>Exporter CSV</button>
                        </div>
                        <table className="contrats-table">
                            <thead>
                                <tr>
                                    <th>Projet</th>
                                    <th>Secteur</th>
                                    <th>Montant</th>
                                    <th>Statut</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Kobo360 Expansion</td>
                                    <td>Logistique</td>
                                    <td>50,000 FCFA</td>
                                    <td><span className="badge-statut signe">Financé</span></td>
                                </tr>
                                <tr>
                                    <td>Chipper Cash Series B</td>
                                    <td>Fintech</td>
                                    <td>150,000 FCFA</td>
                                    <td><span className="badge-statut attente">Due Diligence</span></td>
                                </tr>
                                <tr>
                                    <td>Yoco Pos Hardware</td>
                                    <td>Fintech</td>
                                    <td>25,000 FCFA</td>
                                    <td><span className="badge-statut signe">Contrat Signé</span></td>
                                </tr>
                                <tr>
                                    <td>Twiga Foods Supply</td>
                                    <td>Agritech</td>
                                    <td>75,000 FCFA</td>
                                    <td><span className="badge-statut negociation">Négociation</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="section-dash">
                        <div className="section-dash-entete">
                            <h2>Filtres Opportunités</h2>
                        </div>
                        <div className="filtres-inv">
                            <p className="filtre-label">ROI attendu (min)</p>
                            <div className="filtre-roi">
                                <input
                                    type="range"
                                    min={0}
                                    max={50}
                                    defaultValue={12}
                                    aria-label="ROI minimum attendu"
                                    title="ROI minimum attendu"
                                    className="filtre-range"
                                />
                                <span className="filtre-valeur">12%</span>
                            </div>
                            <p className="filtre-label" style={{ marginTop: "16px" }}>Secteurs privilégiés</p>
                            <div className="filtre-checkboxes">
                                <label>
                                    <input type="checkbox" defaultChecked aria-label="Fintech" /> Fintech
                                </label>
                                <label>
                                    <input type="checkbox" defaultChecked aria-label="Agritech" /> Agritech
                                </label>
                                <label>
                                    <input type="checkbox" aria-label="Healthtech" /> Healthtech
                                </label>
                                <label>
                                    <input type="checkbox" aria-label="Edutech" /> Edutech
                                </label>
                                <label>
                                    <input type="checkbox" aria-label="Clean Energy" /> Clean Energy
                                </label>
                            </div>
                            <button
                                className="btn-nouveau-projet"
                                style={{ width: "100%", marginTop: "16px" }}
                                onClick={() => naviguer("/messagerie")}
                            >
                                Contact Support Expert
                            </button>
                        </div>
                    </div>

                </div>

                </div>
            </main>
        </div>
    )
}
