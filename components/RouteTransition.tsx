"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import PageLoader, { type LoaderVariant } from "./PageLoader"

type TransitionState = {
  visible: boolean
  variant: LoaderVariant
}

function choisirVariante(href: string, origine: string): LoaderVariant {
  if (href.startsWith("/dashboard/developpeur")) return "developpeur"
  if (href.startsWith("/dashboard/investisseur")) return "investisseur"
  if (href.startsWith("/dashboard/entreprise")) return "entreprise"
  if (href.startsWith("/connexion") || href.startsWith("/inscription")) return "auth"

  if (href.startsWith("/messagerie")) {
    if (origine.startsWith("/dashboard/developpeur")) return "developpeur"
    if (origine.startsWith("/dashboard/investisseur")) return "investisseur"
    if (origine.startsWith("/dashboard/entreprise")) return "entreprise"
  }

  return "public"
}

export default function RouteTransition() {
  const pathname = usePathname()
  const [transition, setTransition] = useState<TransitionState>({ visible: false, variant: "public" })
  const securiteRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navigationEnCoursRef = useRef(false)

  useEffect(() => {
    function demarrer(href: string) {
      if (securiteRef.current) clearTimeout(securiteRef.current)
      navigationEnCoursRef.current = true
      setTransition({ visible: true, variant: choisirVariante(href, pathname) })
      securiteRef.current = setTimeout(() => {
        navigationEnCoursRef.current = false
        setTransition((etat) => ({ ...etat, visible: false }))
      }, 5000)
    }

    function gererClic(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const cible = event.target as Element | null
      const lien = cible?.closest("a") as HTMLAnchorElement | null
      if (!lien || lien.target === "_blank" || lien.hasAttribute("download")) return

      const hrefBrut = lien.getAttribute("href")
      if (!hrefBrut || hrefBrut.startsWith("#") || hrefBrut.startsWith("mailto:") || hrefBrut.startsWith("tel:")) return

      const url = new URL(lien.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname === pathname) return
      demarrer(`${url.pathname}${url.search}`)
    }

    function gererNavigationProgrammatique(event: Event) {
      const href = (event as CustomEvent<{ href?: string }>).detail?.href
      if (href) demarrer(href)
    }

    document.addEventListener("click", gererClic, true)
    window.addEventListener("oketech:navigation-start", gererNavigationProgrammatique)

    return () => {
      document.removeEventListener("click", gererClic, true)
      window.removeEventListener("oketech:navigation-start", gererNavigationProgrammatique)
      if (securiteRef.current) clearTimeout(securiteRef.current)
    }
  }, [pathname])

  useEffect(() => {
    if (!navigationEnCoursRef.current) return

    const fin = setTimeout(() => {
      navigationEnCoursRef.current = false
      setTransition((etat) => ({ ...etat, visible: false }))
    }, 680)

    return () => clearTimeout(fin)
  }, [pathname])

  return (
    <div className={`route-transition${transition.visible ? " visible" : ""}`} aria-hidden={!transition.visible}>
      <PageLoader variant={transition.variant} />
    </div>
  )
}
