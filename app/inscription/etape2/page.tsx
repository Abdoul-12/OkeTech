"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { lancerTransitionNavigation } from "@/lib/route-transition"

export default function Etape2() {
    const [nom, setNom] = useState("")
    const [prenom, setPrenom] = useState("")
    const [email, setEmail] = useState("")
    const [telephone, setTelephone] = useState("")
    const [motDePasse, setMotDePasse] = useState("")
    const [confirmer, setConfirmer] = useState("")
    const [erreur, setErreur] = useState("")
    const router = useRouter()

    function handleContinuer(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        if (nom === "" || prenom === "" || email === "" || motDePasse === "") {
            setErreur("Veuillez remplir tous les champs obligatoires.")
            return
        }
        if (motDePasse !== confirmer) {
            setErreur("Les mots de passe ne correspondent pas.")
            return
        }
        if (motDePasse.length < 8) {
            setErreur("Le mot de passe doit contenir au moins 8 caractères.")
            return
        }
        setErreur("")
        const profil = new URLSearchParams(window.location.search).get("profil") || "developpeur"
        const destination = `/inscription/etape3?profil=${profil}`
        lancerTransitionNavigation(destination)
        router.push(destination)
    }

    return (
        <main className="page-auth">
            <div className="auth-carte">

                <h1 className="auth-titre">Vos informations</h1>
                <p className="auth-sous-titre">
                    Remplissez vos informations personnelles pour créer votre compte.
                </p>

                {/* Barre de progression */}
                <div className="progression">
                    <div className="progression-barre">
                        <div className="progression-active" style={{ width: "66%" }}></div>
                    </div>
                    <p className="progression-texte">Étape 2 sur 3</p>
                </div>

                {/* Message d'erreur */}
                {erreur && (
                    <div className="erreur-message">
                        ⚠️ {erreur}
                    </div>
                )}

                {/* Formulaire */}
                <form className="auth-formulaire" onSubmit={handleContinuer} id="formulaire-inscription-etape2">

                    <div className="champs-grille">
                        <div className="champ">
                            <label htmlFor="inscription-prenom">Prénom *</label>
                            <input
                                id="inscription-prenom" name="prenom" required autoComplete="given-name"
                                type="text"
                                placeholder="ex: Jean"
                                value={prenom}
                                onChange={(e) => setPrenom(e.target.value)}
                            />
                        </div>
                        <div className="champ">
                            <label htmlFor="inscription-nom">Nom *</label>
                            <input
                                id="inscription-nom" name="nom" required autoComplete="family-name"
                                type="text"
                                placeholder="ex: Dupont"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="champ">
                        <label htmlFor="inscription-email">Email *</label>
                        <input
                            id="inscription-email" name="email" required autoComplete="email"
                            type="email"
                            placeholder="ex: jean.dupont@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="champ">
                        <label htmlFor="inscription-telephone">Numéro de téléphone</label>
                        <input
                            id="inscription-telephone" name="telephone" autoComplete="tel"
                            type="tel"
                            placeholder="ex: +241 07 00 00 00"
                            value={telephone}
                            onChange={(e) => setTelephone(e.target.value)}
                        />
                    </div>

                    <div className="champ">
                        <label htmlFor="inscription-mot-de-passe">Mot de passe *</label>
                        <input
                            id="inscription-mot-de-passe" name="motDePasse" required minLength={8} autoComplete="new-password"
                            type="password"
                            placeholder="Minimum 8 caractères"
                            value={motDePasse}
                            onChange={(e) => setMotDePasse(e.target.value)}
                        />
                    </div>

                    <div className="champ">
                        <label htmlFor="inscription-confirmer">Confirmer le mot de passe *</label>
                        <input
                            id="inscription-confirmer" name="confirmer" required minLength={8} autoComplete="new-password"
                            type="password"
                            placeholder="Répétez votre mot de passe"
                            value={confirmer}
                            onChange={(e) => setConfirmer(e.target.value)}
                        />
                    </div>

                </form>

                {/* Navigation */}
                <div className="choix-navigation" style={{ marginTop: "24px" }}>
                    <Link href="/inscription" className="btn-retour">← Retour</Link>
                    <button type="submit" form="formulaire-inscription-etape2" className="btn-soumettre btn-continuer">
                        Continuer →
                    </button>
                </div>

                <p className="auth-bas">
                    Vous avez déjà un compte ?{" "}
                    <Link href="/connexion">Connectez-vous ici</Link>
                </p>

            </div>
        </main>
    )
}
