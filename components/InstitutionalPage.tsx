import Link from "next/link"

type Section = { titre: string; contenu: string }

export default function InstitutionalPage({ titre, introduction, sections }: { titre: string; introduction: string; sections: Section[] }) {
  return (
    <main className="institution-page">
      <header className="institution-hero">
        <p className="section-tag">OkeTech · Informations</p>
        <h1>{titre}</h1>
        <p>{introduction}</p>
      </header>
      <div className="institution-contenu">
        {sections.map((section) => (
          <section key={section.titre} className="institution-section">
            <h2>{section.titre}</h2>
            <p>{section.contenu}</p>
          </section>
        ))}
        <div className="institution-actions">
          <Link href="/contact" className="btn-vert">Nous contacter</Link>
          <Link href="/" className="btn-retour">← Retour à l&apos;accueil</Link>
        </div>
      </div>
    </main>
  )
}
