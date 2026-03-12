import { Badge } from '@/components/ui/badge'
import { CommitmentStatus } from '@/lib/types'

interface StatusBadgeProps {
  status: CommitmentStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig: Record<CommitmentStatus, { label: string; variant: any }> = {
    pending: { label: 'Pending', variant: 'secondary' },
    active: { label: 'Active', variant: 'default' },
    paid: { label: 'Paid', variant: 'outline' },
    overdue: { label: 'Overdue', variant: 'destructive' },
    settled: { label: 'Settled', variant: 'secondary' },
    rejected: { label: 'Rejected', variant: 'destructive' },
  }

  const config = statusConfig[status]

  return (
    <Badge variant={config.variant} className={className}>
      {config.label}
    </Badge>
  )
}
