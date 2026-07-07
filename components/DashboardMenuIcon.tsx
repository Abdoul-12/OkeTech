export type DashboardMenuIconName =
  | "overview"
  | "projects"
  | "opportunities"
  | "messages"
  | "verification"
  | "portfolio"
  | "discover"
  | "analytics"
  | "offers"
  | "sourcing"
  | "candidates"
  | "settings"
  | "logout"

export default function DashboardMenuIcon({ name }: { name: DashboardMenuIconName }) {
  const commonProps = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }

  if (name === "overview") {
    return (
      <svg {...commonProps}>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="4" rx="2" />
        <rect x="14" y="11" width="7" height="10" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
      </svg>
    )
  }

  if (name === "projects") {
    return (
      <svg {...commonProps}>
        <path d="M3.5 7.5V6a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1" />
        <path d="M3 9.5h18l-1.4 8.1a2 2 0 0 1-2 1.7H6.4a2 2 0 0 1-2-1.7L3 9.5Z" />
      </svg>
    )
  }

  if (name === "opportunities") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        <path d="m16 8 4-4M17 4h3v3" />
      </svg>
    )
  }

  if (name === "messages") {
    return (
      <svg {...commonProps}>
        <path d="M20.5 11.5a8 8 0 0 1-8 8H6l-3.5 2 1.2-4.2a8 8 0 1 1 16.8-5.8Z" />
        <path d="M8 11.5h8M8 15h5" />
      </svg>
    )
  }

  if (name === "verification") {
    return (
      <svg {...commonProps}>
        <path d="M12 2.8 19 6v5.3c0 4.5-2.8 8.1-7 9.9-4.2-1.8-7-5.4-7-9.9V6l7-3.2Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </svg>
    )
  }

  if (name === "portfolio") {
    return (
      <svg {...commonProps}>
        <path d="M4 8.5h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-10Z" />
        <path d="M8.5 8.5V6a2.5 2.5 0 0 1 2.5-2.5h2A2.5 2.5 0 0 1 15.5 6v2.5" />
        <path d="M4 12h16M10 12v2h4v-2" />
      </svg>
    )
  }

  if (name === "discover") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.7 8.3-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" />
        <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === "analytics") {
    return (
      <svg {...commonProps}>
        <path d="M4 19V5M4 19h16" />
        <path d="m7 15 3.2-3.5 3 2 5-6" />
        <circle cx="7" cy="15" r="1" fill="currentColor" stroke="none" />
        <circle cx="10.2" cy="11.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="13.2" cy="13.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="18.2" cy="7.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  if (name === "offers") {
    return (
      <svg {...commonProps}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 4.5V3h6v1.5M8.5 9h7M8.5 13h7M8.5 17h4" />
      </svg>
    )
  }

  if (name === "sourcing") {
    return (
      <svg {...commonProps}>
        <circle cx="10.5" cy="10.5" r="5.5" />
        <path d="m15 15 5 5" />
        <path d="M8 10.5h5M10.5 8v5" />
      </svg>
    )
  }

  if (name === "candidates") {
    return (
      <svg {...commonProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
        <circle cx="17" cy="9" r="2.3" />
        <path d="M15.5 14.5a4.5 4.5 0 0 1 5 4.5" />
      </svg>
    )
  }

  if (name === "settings") {
    return (
      <svg {...commonProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5" />
      <path d="m15 8 4 4-4 4M19 12H9" />
    </svg>
  )
}
