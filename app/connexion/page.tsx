"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { lancerTransitionNavigation } from "@/lib/route-transition"

export default function Connexion() {
    const [email, setEmail] = useState("")
    const [motDePasse, setMotDePasse] = useState("")
    const [erreur, setErreur] = useState("")
    const [information, setInformation] = useState("")
    const [connexionEnCours, setConnexionEnCours] = useState(false)
    const router = useRouter()

    function handleConnexion(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (email === "" || motDePasse === "") {
            setErreur("Veuillez remplir tous les champs.")
            return
        }
        if (motDePasse.length < 6) {
            setErreur("Mot de passe incorrect.")
            return
        }
        setErreur("")
        setInformation("")
        setConnexionEnCours(true)

        // Simulation de redirection selon le profil
        // Dans la vraie version avec Supabase, ce sera automatique
        let destination = "/dashboard/developpeur"
        if (email.includes("investisseur")) {
            destination = "/dashboard/investisseur"
        } else if (email.includes("entreprise")) {
            destination = "/dashboard/entreprise"
        }
        window.setTimeout(() => {
            lancerTransitionNavigation(destination)
            router.push(destination)
        }, 500)
    }

    function simulerConnexionSociale(service: string) {
        setErreur("")
        setInformation(`La connexion avec ${service} sera reliée au service d'authentification dans la version back-end.`)
    }

    return (
        <main className="page-auth">
            <div className="auth-carte">

                <h1 className="auth-titre">Bon retour parmi nous</h1>
                <p className="auth-sous-titre">
                    Veuillez entrer vos informations pour accéder à votre espace OkeTech.
                </p>

                {/* Connexion sociale */}
                <div className="auth-social">
                    <button type="button" className="btn-social" onClick={() => simulerConnexionSociale("Google")}>
                        <Image src="/google.svg" alt="" width={18} height={18} className="social-icone" />
                        Google
                    </button>
                    <button type="button" className="btn-social" onClick={() => simulerConnexionSociale("GitHub")}>
                        <Image src="/github.svg" alt="" width={18} height={18} className="social-icone" />
                        GitHub
                    </button>
                </div>

                <div className="auth-separateur">
                    <span>OU CONTINUER AVEC</span>
                </div>

                {/* Message d'erreur */}
                {erreur && (
                    <div className="erreur-message" role="alert">
                        ⚠️ {erreur}
                    </div>
                )}
                {information && <div className="info-message" role="status">ℹ️ {information}</div>}

                {/* Formulaire */}
                <form className="auth-formulaire" onSubmit={handleConnexion}>

                    <div className="champ">
                        <label htmlFor="connexion-email">Email ou numéro de téléphone</label>
                        <input
                            id="connexion-email"
                            name="identifiant"
                            type="text"
                            autoComplete="username"
                            required
                            placeholder="ex: jean.dupont@oketech.af"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="champ">
                        <div className="champ-header">
                            <label htmlFor="connexion-mot-de-passe">Mot de passe</label>
                            <button type="button" className="lien-oublie bouton-lien" onClick={() => setInformation("Un lien de récupération simulé vient d'être envoyé à votre adresse.")}>Mot de passe oublié ?</button>
                        </div>
                        <input
                            id="connexion-mot-de-passe"
                            name="motDePasse"
                            type="password"
                            autoComplete="current-password"
                            minLength={6}
                            required
                            placeholder="••••••••"
                            value={motDePasse}
                            onChange={(e) => setMotDePasse(e.target.value)}
                        />
                    </div>

                    <div className="champ-checkbox">
                        <input
                            type="checkbox"
                            id="souvenir"
                            aria-label="Se souvenir de moi"
                        />
                        <label htmlFor="souvenir">Se souvenir de moi</label>
                    </div>

                    <button
                        type="submit"
                        className="btn-soumettre"
                        disabled={connexionEnCours}
                    >
                        {connexionEnCours ? "Connexion en cours…" : "Se connecter →"}
                    </button>

                </form>

                <p className="auth-bas">
                    Pas encore de compte ?{" "}
                    <Link href="/inscription">Inscrivez-vous gratuitement</Link>
                </p>

                <div className="auth-securite">
                    <span>🔒 Centre d&apos;aide</span>
                    <span>🔒 Connexion sécurisée</span>
                </div>

            </div>
        </main>
    )
}
