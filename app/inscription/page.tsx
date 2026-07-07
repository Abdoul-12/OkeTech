"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { lancerTransitionNavigation } from "@/lib/route-transition"

export default function Inscription() {
  const [profilChoisi, setProfilChoisi] = useState("")
  const [erreur, setErreur] = useState("")
  const router = useRouter()

  function handleContinuer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (profilChoisi === "") {
      setErreur("Veuillez choisir un profil pour continuer.")
      return
    }
    setErreur("")
    const destination = "/inscription/etape2?profil=" + profilChoisi
    lancerTransitionNavigation(destination)
    router.push(destination)
  }

  return (
    <main className="page-auth">
      <div className="auth-carte">

        <h1 className="auth-titre">Créer mon compte</h1>
        <p className="auth-sous-titre">
          Rejoignez l&apos;écosystème technologique africain en quelques étapes.
        </p>

        {/* Barre de progression */}
        <div className="progression">
          <div className="progression-barre">
            <div className="progression-active"></div>
          </div>
          <p className="progression-texte">Étape 1 sur 3</p>
        </div>

        {/* Message d'erreur */}
        {erreur && (
          <div className="erreur-message">
            ⚠️ {erreur}
          </div>
        )}

        <form onSubmit={handleContinuer}>
        <fieldset className="choix-fieldset">
        <legend className="choix-titre">Choisissez votre profil</legend>
        <div className="choix-grille">

          <button type="button"
            className={profilChoisi === "developpeur" ? "choix-carte active" : "choix-carte"}
            onClick={() => setProfilChoisi("developpeur")}
            aria-pressed={profilChoisi === "developpeur"}
          >
            <div className="choix-icone bleu">💻</div>
            <h3>Développeur</h3>
            <p>Accédez aux meilleurs projets, certifiez vos compétences et trouvez des opportunités de financement.</p>
          </button>

          <button type="button"
            className={profilChoisi === "investisseur" ? "choix-carte active" : "choix-carte"}
            onClick={() => setProfilChoisi("investisseur")}
            aria-pressed={profilChoisi === "investisseur"}
          >
            <div className="choix-icone vert">💰</div>
            <h3>Investisseur</h3>
            <p>Découvrez des projets technologiques à fort potentiel et soutenez les talents africains émergents.</p>
          </button>

          <button type="button"
            className={profilChoisi === "entreprise" ? "choix-carte active" : "choix-carte"}
            onClick={() => setProfilChoisi("entreprise")}
            aria-pressed={profilChoisi === "entreprise"}
          >
            <div className="choix-icone violet">🏢</div>
            <h3>Entreprise</h3>
            <p>Recrutez des développeurs qualifiés et collaborez avec les meilleures agences tech du continent.</p>
          </button>

        </div>
        </fieldset>

        {/* Navigation */}
        <div className="choix-navigation">
          <Link href="/connexion" className="btn-retour">← Retour</Link>
          <button type="submit" className="btn-soumettre btn-continuer">
            Continuer →
          </button>
        </div>
        </form>

        <p className="auth-bas">
          Vous avez déjà un compte ?{" "}
          <Link href="/connexion">Connectez-vous ici</Link>
        </p>

        <div className="auth-securite">
          <Link href="/contact">Aide &amp; Support</Link>
          <Link href="/cgu">Conditions Générales</Link>
          <Link href="/confidentialite">Politique de Confidentialité</Link>
        </div>

      </div>
    </main>
  )
}
