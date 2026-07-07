import { notFound } from "next/navigation"
import ProjectDetailClient from "@/components/ProjectDetailClient"
import { projets, trouverProjet } from "@/lib/projects"

export const dynamicParams = false

export function generateStaticParams() {
  return projets.map((projet) => ({ id: String(projet.id) }))
}

export default async function DetailProjet({ params }: PageProps<"/projets/[id]">) {
  const { id } = await params
  const projet = trouverProjet(id)

  if (!projet) notFound()

  return <ProjectDetailClient projet={projet} />
}
