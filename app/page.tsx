"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"

function AnimatedNumber({ target, suffix = "" }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const duration = 2000
          const step = target / (duration / 16)
          const timer = setInterval(() => {
            start += step
            if (start >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <p className="grand-chiffre" ref={ref}>
      {count.toLocaleString()}{suffix}
    </p>
  )
}

export default function Home() {
  return (
    <main>

      {/* HERO */}
      <section className="hero">
        <div className="hero-gauche">
          <div className="hero-tag">🚀 La plateforme tech africaine</div>
          <h1>
            Élevons les talents <br />
            <span>africains</span> <br />
            au sommet
          </h1>
          <p className="hero-desc">
            OkeTech connecte les développeurs compétents aux investisseurs
            sérieux et aux entreprises qui recrutent. Ton talent mérite d&apos;être vu.
          </p>
          <div className="hero-boutons">
            <Link href="/inscription" className="btn-vert">Découvrir les projets</Link>
            <Link href="/inscription" className="btn-contour">Rejoindre la communauté</Link>
          </div>
          <div className="hero-membres">
            <div className="avatars">
              <div className="avatar" style={{background:"#2563EB"}}>AK</div>
              <div className="avatar" style={{background:"#0F8A7A"}}>MB</div>
              <div className="avatar" style={{background:"#534AB7"}}>DF</div>
              <div className="avatar" style={{background:"#D85A30"}}>SN</div>
            </div>
            <p><strong>+2k</strong> membres déjà actifs</p>
          </div>
        </div>

        <div className="hero-droite">
          <div className="hero-droite-grille">
            <div className="stat-carte haut-gauche">
              <p className="stat-label">🟢 Pays couverts</p>
              <p className="stat-num">10+</p>
            </div>
            <div className="stat-carte haut-droite">
              <p className="stat-label">🟢 Projets publiés</p>
              <p className="stat-num">500+</p>
            </div>
            <div className="afrique-centre">
              <svg viewBox="0 0 280 320" className="afrique-svg">
                <path
                  d="M108 10 L128 8 L148 12 L165 10 L175 18 L178 30 L185 38 L188 50 L182 58 L185 68 L190 78 L195 92 L198 108 L200 124 L202 138 L205 150 L208 162 L212 172 L218 182 L222 194 L225 208 L224 222 L220 236 L214 248 L206 260 L196 270 L184 278 L170 284 L156 288 L142 290 L128 288 L114 284 L100 278 L88 270 L78 260 L70 248 L64 234 L60 220 L58 206 L60 192 L64 178 L68 166 L70 154 L68 142 L64 130 L60 118 L58 106 L60 94 L64 82 L68 70 L66 58 L68 46 L72 36 L78 26 L88 16 L98 11 Z"
                  fill="#0F8A7A"
                  opacity="0.6"
                />
                <circle cx="140" cy="160" r="4" fill="#ffffff" opacity="0.9"/>
                <circle cx="110" cy="130" r="3" fill="#ffffff" opacity="0.7"/>
                <circle cx="165" cy="140" r="3" fill="#ffffff" opacity="0.7"/>
                <circle cx="130" cy="210" r="3" fill="#ffffff" opacity="0.6"/>
                <circle cx="155" cy="110" r="2.5" fill="#ffffff" opacity="0.6"/>
                <line x1="140" y1="160" x2="110" y2="130" stroke="#ffffff" strokeWidth="0.8" opacity="0.4"/>
                <line x1="140" y1="160" x2="165" y2="140" stroke="#ffffff" strokeWidth="0.8" opacity="0.4"/>
                <line x1="140" y1="160" x2="130" y2="210" stroke="#ffffff" strokeWidth="0.8" opacity="0.4"/>
                <line x1="140" y1="160" x2="155" y2="110" stroke="#ffffff" strokeWidth="0.8" opacity="0.4"/>
              </svg>
              <p className="afrique-label">Afrique <span>Tech</span></p>
            </div>
            <div className="stat-carte bas-gauche">
              <p className="stat-label">🟢 Développeurs</p>
              <p className="stat-num">1000+</p>
            </div>
            <div className="stat-carte bas-droite">
              <p className="stat-label">🟢 Investisseurs</p>
              <p className="stat-num">150+</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLÈME */}
      <section className="section-probleme">
        <p className="section-tag">Le problème</p>
        <h2>Pourquoi OkeTech existe</h2>
        <p className="section-desc">
          Des milliers de talents africains restent invisibles. Des millions de projets meurent faute de financement.
        </p>
        <div className="grille-3">
          <div className="carte">
            <div className="carte-icone bleu">👁️</div>
            <h3>Le développeur invisible</h3>
            <p>Tu es compétent mais personne ne te connaît. Tu postes sur Facebook, personne ne répond.</p>
          </div>
          <div className="carte">
            <div className="carte-icone vert">💸</div>
            <h3>Le projet sans financement</h3>
            <p>Tu as une idée brillante mais tu ne trouves pas d&apos;investisseur qui te prend au sérieux.</p>
          </div>
          <div className="carte">
            <div className="carte-icone violet">🔍</div>
            <h3>L&apos;investisseur sans visibilité</h3>
            <p>Tu veux investir dans la tech africaine mais tu ne sais pas où trouver des projets sérieux.</p>
          </div>
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section className="section-blanc">
        <p className="section-tag">Comment ça marche</p>
        <h2>Simple. Rapide. Efficace.</h2>
        <p className="section-desc">En 3 étapes, tu passes de l&apos;anonymat à la visibilité totale.</p>
        <div className="grille-3">
          <div className="carte centre">
            <div className="etape-num">1</div>
            <h3>Crée ton profil</h3>
            <p>Inscris-toi et construis un profil professionnel qui inspire confiance dès le premier regard.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">2</div>
            <h3>Présente ton projet</h3>
            <p>Soumets un dossier complet avec pitch vidéo et budget. Ton projet devient visible à tous.</p>
          </div>
          <div className="carte centre">
            <div className="etape-num">3</div>
            <h3>Trouve ton partenaire</h3>
            <p>Un investisseur te contacte via messagerie sécurisée. Vous signez un contrat officiel.</p>
          </div>
        </div>
      </section>

      {/* PROFILS */}
      <section className="section-probleme">
        <p className="section-tag">Nos profils</p>
        <h2>Une plateforme pour tous</h2>
        <p className="section-desc">
          Que tu sois développeur, investisseur ou entreprise — OkeTech a été conçu pour toi.
        </p>
        <div className="grille-3">
          <div className="carte profil-carte">
            <div className="carte-icone bleu">💻</div>
            <h3>Développeur</h3>
            <p>Montre tes compétences et attire les investisseurs qui croient en toi.</p>
            <ul className="liste-avantages">
              <li>✅ Profil crédible et vérifié</li>
              <li>✅ Vitrine de projets complète</li>
              <li>✅ Pitch vidéo intégré</li>
            </ul>
            <Link href="/inscription" className="btn-bleu">Je suis développeur</Link>
          </div>
          <div className="carte profil-carte">
            <div className="carte-icone vert">💰</div>
            <h3>Investisseur</h3>
            <p>Découvrez des projets tech africains sérieux et contactez les meilleurs développeurs.</p>
            <ul className="liste-avantages">
              <li>✅ Projets filtrés et vérifiés</li>
              <li>✅ Contrat officiel sécurisé</li>
              <li>✅ Tableau de bord complet</li>
            </ul>
            <Link href="/inscription" className="btn-vert">Je suis investisseur</Link>
          </div>
          <div className="carte profil-carte">
            <div className="carte-icone violet">🏢</div>
            <h3>Entreprise</h3>
            <p>Trouvez les meilleurs talents tech africains pour vos projets et collaborations.</p>
            <ul className="liste-avantages">
              <li>✅ Recherche de talents ciblée</li>
              <li>✅ Publication d&apos;offres simple</li>
              <li>✅ Offres sponsorisées</li>
            </ul>
            <Link href="/inscription" className="btn-violet">Je suis une entreprise</Link>
          </div>
        </div>
      </section>

      {/* CHIFFRES ANIMÉS */}
      <section className="section-chiffres">
        <p className="section-tag" style={{color:"#94A3B8"}}>Nos ambitions</p>
        <h2 style={{color:"#ffffff", fontSize:"28px", fontWeight:"700", textAlign:"center", marginBottom:"40px"}}>
          Des chiffres qui parlent
        </h2>
        <div className="grille-4">
          <div className="chiffre">
            <AnimatedNumber target={1000} suffix="+" />
            <p>Développeurs attendus</p>
          </div>
          <div className="chiffre">
            <AnimatedNumber target={150} suffix="+" />
            <p>Investisseurs partenaires</p>
          </div>
          <div className="chiffre">
            <AnimatedNumber target={500} suffix="+" />
            <p>Projets soumis</p>
          </div>
          <div className="chiffre">
            <AnimatedNumber target={10} suffix="+" />
            <p>Pays d&apos;Afrique couverts</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-cta">
        <h2>Ton talent mérite d&apos;être vu et financé</h2>
        <p>Rejoins OkeTech aujourd&apos;hui et fais partie de la révolution tech africaine.</p>
        <div className="cta-boutons">
          <Link href="/inscription" className="btn-blanc">Créer mon profil gratuitement</Link>
          <Link href="/projets" className="btn-contour-blanc">Découvrir les projets</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grille">
          <div>
            <div className="footer-logo">
              <Image src="/logo.png" alt="OkeTech" width={153} height={64} />
            </div>
            <p className="footer-desc">
              La plateforme qui connecte les développeurs africains aux investisseurs.
            </p>
          </div>
          <div>
            <p className="footer-titre">Plateforme</p>
            <Link href="/projets">Projets</Link>
            <Link href="/developpeurs">Développeurs</Link>
            <Link href="/investisseurs">Investisseurs</Link>
            <Link href="/entreprises">Entreprises</Link>
          </div>
          <div>
            <p className="footer-titre">Ressources</p>
            <Link href="/a-propos">Comment ça marche</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <p className="footer-titre">Légal</p>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
            <Link href="/cgu">CGU</Link>
          </div>
        </div>
        <div className="footer-bas">
          <p>© 2025 OkeTech. Tous droits réservés.</p>
          <p>Fait avec passion en Afrique 🌍</p>
        </div>
      </footer>

    </main>
  )
}
