import test from "node:test"
import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import { resolve } from "node:path"

const racine = resolve(import.meta.dirname, "..")

const routesStatiques = [
  "app/page.tsx",
  "app/projets/page.tsx",
  "app/developpeurs/page.tsx",
  "app/investisseurs/page.tsx",
  "app/entreprises/page.tsx",
  "app/a-propos/page.tsx",
  "app/connexion/page.tsx",
  "app/inscription/page.tsx",
  "app/profil/page.tsx",
  "app/messagerie/page.tsx",
  "app/dashboard/developpeur/page.tsx",
  "app/dashboard/investisseur/page.tsx",
  "app/dashboard/entreprise/page.tsx",
  "app/faq/page.tsx",
  "app/contact/page.tsx",
  "app/cgu/page.tsx",
  "app/confidentialite/page.tsx",
  "app/mentions-legales/page.tsx",
]

test("toutes les routes essentielles possèdent une page", async () => {
  await Promise.all(routesStatiques.map((route) => access(resolve(racine, route))))
})

test("la route projet est dynamique et valide les identifiants", async () => {
  const page = await readFile(resolve(racine, "app/projets/[id]/page.tsx"), "utf8")
  assert.match(page, /await params/)
  assert.match(page, /trouverProjet\(id\)/)
  assert.match(page, /notFound\(\)/)
})

test("les liens de navigation ne contiennent plus de destination vide", async () => {
  const fichiers = [
    "app/connexion/page.tsx",
    "app/inscription/etape3/page.tsx",
    "app/dashboard/investisseur/page.tsx",
  ]
  const contenus = await Promise.all(fichiers.map((fichier) => readFile(resolve(racine, fichier), "utf8")))
  for (const contenu of contenus) assert.doesNotMatch(contenu, /href=["']#["']/)
})

test("les trois redirections de dashboard sont disponibles", async () => {
  const connexion = await readFile(resolve(racine, "app/connexion/page.tsx"), "utf8")
  assert.match(connexion, /dashboard\/developpeur/)
  assert.match(connexion, /dashboard\/investisseur/)
  assert.match(connexion, /dashboard\/entreprise/)
})
