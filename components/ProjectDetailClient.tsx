"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Projet } from "@/lib/projects"
import { lancerTransitionNavigation } from "@/lib/route-transition"

export default function ProjectDetailClient({ projet }: { projet: Projet }) {
  const router = useRouter()
  const [paiementOuvert, setPaiementOuvert] = useState(false)
  const [paiementEnCours, setPaiementEnCours] = useState(false)
  const [paiementReussi, setPaiementReussi] = useState(false)

  useEffect(() => {
    if (!paiementOuvert) return
    const fermerAvecEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !paiementEnCours) setPaiementOuvert(false)
    }
    document.addEventListener("keydown", fermerAvecEchap)
    return () => document.removeEventListener("keydown", fermerAvecEchap)
  }, [paiementOuvert, paiementEnCours])

  function confirmerPaiement() {
    setPaiementEnCours(true)
    window.setTimeout(() => {
      setPaiementEnCours(false)
      setPaiementReussi(true)
    }, 900)
  }

  function contacterDeveloppeur() {
    lancerTransitionNavigation("/messagerie")
    router.push("/messagerie")
  }

  return (
    <main className="detail-page">
      <header className="detail-entete">
        <div className="detail-entete-gauche">
          <div className="detail-icone" aria-hidden="true">{projet.emoji}</div>
          <div>
            <p className="detail-secteur">{projet.secteur} · 📍 {projet.ville}, {projet.pays}</p>
            <h1 className="detail-titre">{projet.titreLong}</h1>
            <p className="detail-sous-titre">{projet.desc}</p>
          </div>
        </div>
        <div className="detail-objectif">
          <p className="detail-objectif-label">OBJECTIF DE LEVÉE</p>
          <p className="detail-objectif-chiffre">{projet.objectif}</p>
          <p className="detail-objectif-pct">{projet.progression}% complété</p>
        </div>
      </header>

      <div className="detail-contenu">
        <div className="detail-gauche">
          <div className="detail-video" aria-label={`Aperçu du pitch de ${projet.titre}`}>
            <div className="video-player">
              <div className="video-play" aria-hidden="true">▶</div>
              <div className="video-info"><span>Pitch Vidéo · 2:00</span><span>HD 1080p</span></div>
            </div>
          </div>

          <section className="detail-section">
            <h2 className="detail-section-titre">🎯 Le problème</h2>
            <p className="detail-texte">{projet.probleme}</p>
          </section>

          <section className="detail-section solution">
            <h2 className="detail-section-titre">💡 La solution</h2>
            <p className="detail-texte">{projet.solution}</p>
            <div className="solution-points">
              <div className="solution-point">
                <p className="solution-point-titre">📱 Expérience accessible</p>
                <p className="solution-point-desc">Une solution pensée pour les usages et contraintes locales.</p>
              </div>
              <div className="solution-point">
                <p className="solution-point-titre">📈 Impact attendu</p>
                <p className="solution-point-desc">{projet.impact}</p>
              </div>
            </div>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-titre">📊 Analyse du marché</h2>
            <p className="detail-texte">{projet.marche}</p>
          </section>

          <div className="detail-dev-profil">
            <div className="dev-profil-avatar">{projet.devInitiales}</div>
            <div className="dev-profil-info">
              <p className="dev-profil-nom">{projet.dev}</p>
              <p className="dev-profil-titre">{projet.devRole} · {projet.ville}</p>
              <p className="dev-profil-score">⭐ Score Crédibilité : {projet.score}%</p>
              <p className="dev-profil-projets">✅ Profil vérifié par OkeTech</p>
            </div>
            <Link href="/profil" className="btn-voir-profil">Voir le profil complet →</Link>
          </div>
        </div>

        <aside className="detail-droite">
          <div className="dossier-financier">
            <div className="dossier-icone" aria-hidden="true">🔒</div>
            <h2 className="dossier-titre">Dossier Financier Complet</h2>
            <p className="dossier-desc">Accédez aux détails stratégiques du projet.</p>
            <div className="dossier-items">
              <p className="dossier-item">✅ Business plan détaillé</p>
              <p className="dossier-item">✅ Prévisions financières sur 5 ans</p>
              <p className="dossier-item">✅ Architecture technique &amp; roadmap</p>
              <p className="dossier-item">✅ Analyse des risques</p>
            </div>
            <div className="dossier-prix"><p className="dossier-acces">Accès unique</p><p className="dossier-montant">25,000 FCFA</p></div>
            <p className="dossier-paiement-label">PAIEMENT SÉCURISÉ</p>
            <div className="dossier-paiement-btns">
              <button type="button" className="btn-airtel" onClick={() => setPaiementOuvert(true)}>Airtel Money</button>
              <button type="button" className="btn-moov" onClick={() => setPaiementOuvert(true)}>Moov Money</button>
            </div>
            <button type="button" className="btn-carte" onClick={() => setPaiementOuvert(true)}>💳 Carte Bancaire (Visa/MC)</button>
            <p className="dossier-securite">🔒 Démonstration front-end sécurisée</p>
          </div>

          <div className="contact-dev">
            <h2 className="contact-titre">Une question sur ce projet ?</h2>
            <p className="contact-desc">Contactez directement {projet.dev} pour discuter de l&apos;opportunité.</p>
            <button type="button" className="btn-message" onClick={contacterDeveloppeur}>✉️ Envoyer un message</button>
            <p className="contact-note">La prise de contact nécessite un compte investisseur vérifié.</p>
          </div>
        </aside>
      </div>

      {paiementOuvert && (
        <div className="modal-overlay" onClick={() => !paiementEnCours && setPaiementOuvert(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="titre-paiement" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="modal-fermer" aria-label="Fermer" onClick={() => setPaiementOuvert(false)}>✕</button>
            <h2 id="titre-paiement" className="modal-titre">Confirmer le paiement</h2>
            <p className="modal-desc">Accès au dossier financier complet de {projet.titre}.</p>
            <div className="modal-montant"><p>Montant à payer</p><p className="modal-prix">25,000 FCFA</p></div>
            {paiementReussi ? (
              <div className="succes-message" role="status">✅ Paiement simulé avec succès. Le dossier est maintenant accessible.</div>
            ) : (
              <button type="button" disabled={paiementEnCours} className="btn-nouveau-projet" style={{ width: "100%", marginTop: "16px" }} onClick={confirmerPaiement}>
                {paiementEnCours ? "Traitement en cours…" : "Confirmer et payer →"}
              </button>
            )}
            <button type="button" className="btn-rapport" style={{ width: "100%", marginTop: "8px" }} onClick={() => setPaiementOuvert(false)}>Fermer</button>
          </div>
        </div>
      )}
    </main>
  )
}
