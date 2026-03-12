import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Commitment } from '@/lib/types'
import { StatusBadge } from './status-badge'

interface CommitmentTableProps {
  commitments: Commitment[]
}

export function CommitmentTable({ commitments }: CommitmentTableProps) {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {commitments.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-6">
                No commitments found
              </TableCell>
            </TableRow>
          ) : (
            commitments.map((commitment) => (
              <TableRow key={commitment.id}>
                <TableCell className="font-medium">{commitment.debtor_name}</TableCell>
                <TableCell>${commitment.amount.toLocaleString()}</TableCell>
                <TableCell>
                  {new Date(commitment.due_date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </TableCell>
                <TableCell>
                  <StatusBadge status={commitment.status} />
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(commitment.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
