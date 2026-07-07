"use client"

import { useState } from "react"

export default function ContactForm() {
  const [envoye, setEnvoye] = useState(false)
  const [enCours, setEnCours] = useState(false)

  function envoyer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formulaire = event.currentTarget
    setEnCours(true)
    window.setTimeout(() => {
      setEnCours(false)
      setEnvoye(true)
      formulaire.reset()
    }, 700)
  }

  return (
    <form className="contact-form" onSubmit={envoyer}>
      <div className="champs-grille">
        <div className="champ"><label htmlFor="contact-nom">Nom complet</label><input id="contact-nom" name="nom" required autoComplete="name" /></div>
        <div className="champ"><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" required autoComplete="email" /></div>
      </div>
      <div className="champ"><label htmlFor="contact-sujet">Sujet</label><input id="contact-sujet" name="sujet" required /></div>
      <div className="champ"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={6} required className="champ-textarea" /></div>
      {envoye && <div className="succes-message" role="status">✅ Votre message de démonstration a bien été enregistré.</div>}
      <button className="btn-soumettre" type="submit" disabled={enCours}>{enCours ? "Envoi en cours…" : "Envoyer le message"}</button>
    </form>
  )
}
