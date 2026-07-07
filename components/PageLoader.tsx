export type LoaderVariant = "public" | "auth" | "developpeur" | "investisseur" | "entreprise"

const loaderContent: Record<LoaderVariant, { label: string; symbol: string }> = {
  public: { label: "Chargement de l’espace OkeTech", symbol: "O" },
  auth: { label: "Préparation de votre espace sécurisé", symbol: "◆" },
  developpeur: { label: "Compilation de votre espace développeur", symbol: "</>" },
  investisseur: { label: "Analyse de votre portefeuille", symbol: "↗" },
  entreprise: { label: "Organisation de votre espace entreprise", symbol: "▦" },
}

export default function PageLoader({
  variant = "public",
  compact = false,
}: {
  variant?: LoaderVariant
  compact?: boolean
}) {
  const content = loaderContent[variant]

  return (
    <div
      className={`page-loader page-loader--${variant}${compact ? " page-loader--compact" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={content.label}
    >
      <div className="page-loader-scene" aria-hidden="true">
        <span className="page-loader-orbite orbite-a"></span>
        <span className="page-loader-orbite orbite-b"></span>
        <span className="page-loader-symbole">{content.symbol}</span>
        <span className="page-loader-particule particule-a"></span>
        <span className="page-loader-particule particule-b"></span>
        <span className="page-loader-particule particule-c"></span>
      </div>
      <p>{content.label}</p>
      <div className="page-loader-progression" aria-hidden="true"><span></span></div>
    </div>
  )
}
