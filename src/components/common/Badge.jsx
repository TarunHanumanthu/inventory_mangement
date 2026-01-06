import { getStatusBadge } from '../../utils/helpers'

export default function Badge({ children, variant = 'info', className = '' }) {
  const variantClasses = {
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    neon: 'badge-neon',
  }

  return (
    <span className={`badge ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  )
}

export function StatusBadge({ status, className = '' }) {
  const badgeClass = getStatusBadge(status)
  return <Badge variant={badgeClass.replace('badge-', '')} className={className}>{status}</Badge>
}
