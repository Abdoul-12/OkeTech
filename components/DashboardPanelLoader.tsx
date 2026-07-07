import PageLoader, { type LoaderVariant } from "./PageLoader"

export default function DashboardPanelLoader({ variant }: { variant: Exclude<LoaderVariant, "public" | "auth"> }) {
  return (
    <div className={`dashboard-panel-transition dashboard-panel-transition--${variant}`}>
      <PageLoader variant={variant} compact />
    </div>
  )
}
