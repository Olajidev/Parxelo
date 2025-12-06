// Custom SVG icons for Parxelo sidebar

export function DashboardIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="6" y="6" width="5" height="5" fill="currentColor" />
      <rect x="13" y="6" width="5" height="5" fill="currentColor" />
      <rect x="6" y="13" width="5" height="5" fill="currentColor" />
      <rect x="13" y="13" width="5" height="5" fill="currentColor" />
    </svg>
  )
}

export function VerificationsIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" />
      <path d="M9 12.5L11 14.5L15 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function AgentsIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      {/* Top left circle */}
      <circle cx="7" cy="7" r="3.5" fill="currentColor" />
      {/* Top right circle */}
      <circle cx="17" cy="7" r="3.5" fill="currentColor" />
      {/* Bottom left circle */}
      <circle cx="8" cy="16" r="3.5" fill="currentColor" />
      {/* Bottom right circle */}
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
    </svg>
  )
}

export function CompaniesIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" fill="currentColor" />
      <rect x="3" y="4" width="18" height="3" fill="currentColor" />
      <rect x="14" y="11" width="6" height="6" fill="white" />
    </svg>
  )
}

export function DeliveriesIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor" />
      <rect x="11" y="12" width="6" height="6" fill="white" />
    </svg>
  )
}

export function MessagesIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        d="M3 5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V14C21 15.1046 20.1046 16 19 16H7L3 20V5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function WalletIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="3" y="6" width="18" height="12" rx="2" fill="currentColor" />
      <path d="M3 10H21" stroke="white" strokeWidth="1" />
      <circle cx="18" cy="14" r="1.5" fill="white" />
    </svg>
  )
}

export function SettingsIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="12" cy="12" r="2" fill="white" />
      <path
        d="M12 2V4M12 20V22M22 12H20M4 12H2M19.07 4.93L17.65 6.35M6.35 17.65L4.93 19.07M19.07 19.07L17.65 17.65M6.35 6.35L4.93 4.93"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
