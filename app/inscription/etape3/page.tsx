"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { lancerTransitionNavigation } from "@/lib/route-transition"

export default function Etape3() {
  const [code, setCode] = useState("")
  const [erreur, setErreur] = useState("")
  const [succes, setSucces] = useState(false)
  const [codeRenvoye, setCodeRenvoye] = useState(false)
  const router = useRouter()

  function handleValider(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (code === "") {
      setErreur("Veuillez entrer le code de vérification.")
      return
    }
    if (code.length < 6) {
      setErreur("Le code doit contenir 6 chiffres.")
      return
    }
    setErreur("")
    setSucces(true)
    setTimeout(() => {
      const profil = new URLSearchParams(window.location.search).get("profil") || "developpeur"
      const destinations: Record<string, string> = { developpeur: "/dashboard/developpeur", investisseur: "/dashboard/investisseur", entreprise: "/dashboard/entreprise" }
      const destination = destinations[profil] || destinations.developpeur
      lancerTransitionNavigation(destination)
      router.push(destination)
    }, 2000)
  }

  return (
    <main className="page-auth">
      <div className="auth-carte">

        <h1 className="auth-titre">Vérification</h1>
        <p className="auth-sous-titre">
          Un code de vérification a été envoyé à votre email. Entrez-le ci-dessous pour activer votre compte.
        </p>

        {/* Barre de progression */}
        <div className="progression">
          <div className="progression-barre">
            <div className="progression-active" style={{width:"100%"}}></div>
          </div>
          <p className="progression-texte">Étape 3 sur 3</p>
        </div>

        {/* Message succès */}
        {succes && (
          <div className="succes-message">
            ✅ Compte créé avec succès ! Redirection en cours...
          </div>
        )}

        {/* Message erreur */}
        {erreur && (
          <div className="erreur-message">
            ⚠️ {erreur}
          </div>
        )}

        {/* Formulaire */}
        <form className="auth-formulaire" onSubmit={handleValider}>

          <div className="champ">
            <label htmlFor="code-verification">Code de vérification *</label>
            <input
              id="code-verification" name="code" required inputMode="numeric" pattern="[0-9]{6}"
              type="text"
              placeholder="ex: 123456"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-soumettre" disabled={succes}>
            Valider mon compte →
          </button>

        </form>

        <p className="auth-bas">
          Vous n&apos;avez pas reçu le code ?{" "}
          <button type="button" className="bouton-lien" onClick={() => setCodeRenvoye(true)}>Renvoyer le code</button>
        </p>
        {codeRenvoye && <p className="info-message" role="status">Un nouveau code de démonstration a été envoyé.</p>}

        <div className="choix-navigation" style={{marginTop:"16px"}}>
          <Link href="/inscription/etape2" className="btn-retour">← Retour</Link>
        </div>

      </div>
    </main>
  )
}
