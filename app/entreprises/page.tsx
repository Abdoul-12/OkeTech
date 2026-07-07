import Link from "next/link"

export default function PageEntreprises() {
    return (
        <main>

            {/* HERO */}
            <section className="hero-entreprise">
                <div className="hero-ent-contenu">
                    <div className="hero-ent-tag">🏢 Espace Entreprises</div>
                    <h1>Trouvez les meilleurs <span>talents tech</span> africains</h1>
                    <p>
                        OkeTech vous connecte aux développeurs africains les plus compétents et vérifiés.
                        Recrutez, collaborez et construisez vos projets avec les meilleurs talents du continent.
                    </p>
                    <div className="hero-ent-btns">
                        <Link href="/inscription" className="btn-vert">Créer mon compte entreprise</Link>
                        <Link href="/profil" className="btn-contour">Voir les développeurs</Link>
                    </div>
                </div>
            </section>

            {/* CHIFFRES */}
            <section className="section-blanc">
                <p className="section-tag">Pourquoi OkeTech</p>
                <h2>Les meilleurs talents à portée de main</h2>
                <p className="section-desc">
                    Plus de 1000 développeurs africains vérifiés vous attendent sur OkeTech.
                    Trouvez le profil parfait pour votre projet en quelques minutes.
                </p>
                <div className="grille-4">
                    <div className="chiffre-carte">
                        <p className="chiffre-grand">1000+</p>
                        <p className="chiffre-label">Développeurs vérifiés</p>
                    </div>
                    <div className="chiffre-carte">
                        <p className="chiffre-grand">48h</p>
                        <p className="chiffre-label">Délai moyen de recrutement</p>
                    </div>
                    <div className="chiffre-carte">
                        <p className="chiffre-grand">95%</p>
                        <p className="chiffre-label">Taux de satisfaction</p>
                    </div>
                    <div className="chiffre-carte">
                        <p className="chiffre-grand">10+</p>
                        <p className="chiffre-label">Pays couverts</p>
                    </div>
                </div>
            </section>

            {/* AVANTAGES */}
            <section className="section-probleme">
                <p className="section-tag">Vos avantages</p>
                <h2>Tout ce qu&apos;il vous faut pour recruter les meilleurs</h2>
                <p className="section-desc">
                    OkeTech vous offre les outils pour trouver, évaluer et collaborer avec les meilleurs développeurs africains.
                </p>
                <div className="grille-3">
                    <div className="carte">
                        <div className="carte-icone vert">👥</div>
                        <h3>Talents vérifiés et scorés</h3>
                        <p>Chaque développeur possède un score de crédibilité basé sur ses projets, ses compétences et ses recommandations.</p>
                    </div>
                    <div className="carte">
                        <div className="carte-icone bleu">🎯</div>
                        <h3>Recherche ciblée</h3>
                        <p>Filtrez les développeurs par compétence, expérience, disponibilité, pays et score de crédibilité.</p>
                    </div>
                    <div className="carte">
                        <div className="carte-icone violet">📋</div>
                        <h3>Publication d&apos;offres simple</h3>
                        <p>Publiez vos offres de stages, collaborations et marchés en quelques clics et recevez des candidatures qualifiées.</p>
                    </div>
                    <div className="carte">
                        <div className="carte-icone vert">📣</div>
                        <h3>Offres sponsorisées</h3>
                        <p>Boostez la visibilité de vos offres pour toucher plus de développeurs qualifiés rapidement.</p>
                    </div>
                    <div className="carte">
                        <div className="carte-icone bleu">💬</div>
                        <h3>Messagerie sécurisée</h3>
                        <p>Communiquez directement avec les développeurs et gérez vos collaborations depuis un espace dédié.</p>
                    </div>
                    <div className="carte">
                        <div className="carte-icone violet">⭐</div>
                        <h3>Système de recommandations</h3>
                        <p>Après une collaboration réussie, laissez une recommandation qui valorise le développeur sur la plateforme.</p>
                    </div>
                </div>
            </section>

            {/* COMMENT ÇA MARCHE */}
            <section className="section-blanc">
                <p className="section-tag">Comment ça marche</p>
                <h2>Recruter sur OkeTech en 4 étapes</h2>
                <p className="section-desc">Un processus rapide et efficace pour trouver le talent qu&apos;il vous faut.</p>
                <div className="grille-4">
                    <div className="carte centre">
                        <div className="etape-num">1</div>
                        <h3>Créez votre compte</h3>
                        <p>Inscrivez-vous en tant qu&apos;entreprise et vérifiez votre identité.</p>
                    </div>
                    <div className="carte centre">
                        <div className="etape-num">2</div>
                        <h3>Publiez une offre</h3>
                        <p>Décrivez votre besoin — stage, collaboration ou marché — et les compétences requises.</p>
                    </div>
                    <div className="carte centre">
                        <div className="etape-num">3</div>
                        <h3>Trouvez le talent</h3>
                        <p>Explorez les profils, regardez les pitch vidéos et consultez les scores de crédibilité.</p>
                    </div>
                    <div className="carte centre">
                        <div className="etape-num">4</div>
                        <h3>Collaborez</h3>
                        <p>Contactez le développeur, signez un contrat officiel et démarrez la collaboration.</p>
                    </div>
                </div>
            </section>

            {/* TARIFS SPONSORING */}
            <section className="section-probleme">
                <p className="section-tag">Nos tarifs</p>
                <h2>Des offres adaptées à vos besoins</h2>
                <p className="section-desc">Choisissez la formule qui correspond à votre budget et vos objectifs de recrutement.</p>
                <div className="grille-3">
                    <div className="carte tarif-carte">
                        <p className="tarif-nom">Gratuit</p>
                        <p className="tarif-prix">0 FCFA</p>
                        <p className="tarif-periode">pour toujours</p>
                        <ul className="liste-avantages">
                            <li>✅ 1 offre publiée</li>
                            <li>✅ Accès au catalogue</li>
                            <li>✅ Messagerie basique</li>
                            <li>❌ Offres sponsorisées</li>
                            <li>❌ Support prioritaire</li>
                        </ul>
                        <Link href="/inscription" className="btn-contour-tarif">Commencer gratuitement</Link>
                    </div>
                    <div className="carte tarif-carte tarif-populaire">
                        <p className="tarif-badge">Le plus populaire</p>
                        <p className="tarif-nom">Starter</p>
                        <p className="tarif-prix">50,000 FCFA</p>
                        <p className="tarif-periode">par offre sponsorisée</p>
                        <ul className="liste-avantages">
                            <li>✅ Offres illimitées</li>
                            <li>✅ Placement prioritaire</li>
                            <li>✅ Badge Urgent exclusif</li>
                            <li>✅ Messagerie avancée</li>
                            <li>✅ Support prioritaire</li>
                        </ul>
                        <Link href="/inscription" className="btn-vert">Démarrer maintenant</Link>
                    </div>
                    <div className="carte tarif-carte">
                        <p className="tarif-nom">Enterprise</p>
                        <p className="tarif-prix">200,000 FCFA</p>
                        <p className="tarif-periode">par mois</p>
                        <ul className="liste-avantages">
                            <li>✅ Offres illimitées</li>
                            <li>✅ Visibilité maximale</li>
                            <li>✅ Account manager dédié</li>
                            <li>✅ Rapports de recrutement</li>
                            <li>✅ Contrats personnalisés</li>
                        </ul>
                        <Link href="/inscription" className="btn-contour-tarif">Nous contacter</Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-cta">
                <h2>Prêt à trouver les meilleurs talents tech africains ?</h2>
                <p>Rejoignez les entreprises qui font confiance à OkeTech pour leurs recrutements.</p>
                <div className="cta-boutons">
                    <Link href="/inscription" className="btn-blanc">Créer mon compte gratuitement</Link>
                    <Link href="/profil" className="btn-contour-blanc">Voir les développeurs</Link>
                </div>
            </section>

        </main>
    )
}