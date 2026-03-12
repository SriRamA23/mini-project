import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from './status-badge'
import { Commitment } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { ReactNode } from 'react'

interface CommitmentCardProps {
  commitment: Commitment
  actions?: ReactNode
  className?: string
}

export function CommitmentCard({
  commitment,
  actions,
  className,
}: CommitmentCardProps) {
  const dueDate = new Date(commitment.due_date)
  const isOverdue = dueDate < new Date() && commitment.status === 'active'

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg">${commitment.amount.toLocaleString()}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {commitment.debtor_name}
            </p>
          </div>
          <StatusBadge status={isOverdue ? 'overdue' : commitment.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground">Description</p>
            <p className="text-sm font-medium">{commitment.description}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Due Date</p>
            <p className="text-sm font-medium">
              {dueDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>
          {actions && <div className="flex gap-2 pt-2">{actions}</div>}
        </div>
      </CardContent>
    </Card>
  )
}
