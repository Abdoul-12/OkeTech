export default function FAQ() {
  const questions = [
    ["Qu'est-ce qu'OkeTech ?", "OkeTech met en relation les développeurs africains, les investisseurs et les entreprises autour de profils et de projets structurés."],
    ["Comment publier un projet ?", "Créez un compte développeur, ouvrez votre dashboard puis utilisez le bouton Nouveau Projet pour ajouter les informations, une bannière et vos documents."],
    ["Comment contacter un développeur ?", "Ouvrez son profil ou son projet puis utilisez le bouton de messagerie. La version actuelle simule ce parcours côté front-end."],
    ["Les paiements sont-ils réels ?", "Non. Le paiement présenté dans ce prototype est une simulation d'interface destinée à valider l'expérience utilisateur."],
    ["Comment les profils seront-ils vérifiés ?", "La version complète pourra contrôler l'identité, le portfolio, GitHub, les recommandations et les documents professionnels."],
  ]
  return (
    <main className="institution-page">
      <header className="institution-hero"><p className="section-tag">Aide</p><h1>Questions fréquentes</h1><p>Les réponses essentielles pour comprendre et utiliser OkeTech.</p></header>
      <div className="institution-contenu faq-liste">
        {questions.map(([question, reponse]) => <details key={question} className="faq-item"><summary>{question}</summary><p>{reponse}</p></details>)}
      </div>
    </main>
  )
}
