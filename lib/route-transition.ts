export function lancerTransitionNavigation(href: string) {
  if (typeof window === "undefined") return

  window.dispatchEvent(new CustomEvent("oketech:navigation-start", {
    detail: { href },
  }))
}
