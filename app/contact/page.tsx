import ContactForm from "@/components/ContactForm"

export default function Contact() {
  return (
    <main className="institution-page">
      <header className="institution-hero"><p className="section-tag">Support</p><h1>Contactez OkeTech</h1><p>Une question, une proposition de partenariat ou un besoin d&apos;accompagnement ? Écrivez-nous.</p></header>
      <div className="institution-contenu contact-layout">
        <section className="institution-section"><h2>Nous sommes à votre écoute</h2><p>Libreville, Gabon</p><p>contact@oketech.af</p><p>Réponse prévue sous 48 heures ouvrées.</p></section>
        <ContactForm />
      </div>
    </main>
  )
}
