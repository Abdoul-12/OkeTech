"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
    const [menuOuvert, setMenuOuvert] = useState(false);

    const fermerMenu = () => setMenuOuvert(false);

    return (
        <nav className={menuOuvert ? "navbar menu-ouvert" : "navbar"}>

            {/* Logo */}
            <Link href="/" className="navbar-logo" onClick={fermerMenu}>
                <Image src="/logo.png" alt="OkeTech" width={153} height={64} priority className="navbar-logo-img" />
            </Link>

            <button
                type="button"
                className="navbar-menu-toggle"
                aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
                aria-expanded={menuOuvert}
                aria-controls="navigation-principale"
                onClick={() => setMenuOuvert((ouvert) => !ouvert)}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            {/* Liens */}
            <div className="navbar-liens" id="navigation-principale">
                <Link href="/projets" onClick={fermerMenu}>Projets</Link>
                <Link href="/developpeurs" onClick={fermerMenu}>Développeurs</Link>
                <Link href="/investisseurs" onClick={fermerMenu}>Investisseurs</Link>
                <Link href="/entreprises" onClick={fermerMenu}>Entreprises</Link>
                <Link href="/a-propos" onClick={fermerMenu}>À propos</Link>
            </div>

            {/* Boutons */}
            <div className="navbar-boutons">
                <Link href="/connexion" className="btn-connexion" onClick={fermerMenu}>Se connecter</Link>
                <Link href="/inscription" className="btn-inscription" onClick={fermerMenu}>S&apos;inscrire</Link>
            </div>

        </nav>
    );
}
