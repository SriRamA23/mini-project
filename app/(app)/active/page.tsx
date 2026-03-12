'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { CommitmentCard } from '@/components/commitment-card'
import { Commitment } from '@/lib/types'
import { api } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'
import { Skeleton } from '@/components/ui/skeleton'

export default function ActivePage() {
  const [commitments, setCommitments] = useState<Commitment[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    loadActiveCommitments()
  }, [])

  const loadActiveCommitments = async () => {
    try {
      const res = await api.getCommitmentsByStatus('active')
      if (res.success && res.data) {
        setCommitments(res.data)
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load active commitments',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsPaid = async (id: string) => {
    setUpdating(id)
    try {
      const res = await api.markAsPaid(id)
      if (res.success) {
        toast({
          title: 'Success',
          description: 'Commitment marked as paid',
        })
        setCommitments((prev) => prev.filter((c) => c.id !== id))
      } else {
        toast({
          title: 'Error',
          description: res.error || 'Failed to mark as paid',
          variant: 'destructive',
        })
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'An unexpected error occurred',
        variant: 'destructive',
      })
    } finally {
      setUpdating(null)
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-64" />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Active Commitments</h2>
        <p className="text-muted-foreground">
          {commitments.length} active commitment{commitments.length !== 1 ? 's' : ''}
        </p>
      </div>

      {commitments.length === 0 ? (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">No active commitments</p>
          <p className="text-sm text-muted-foreground mt-2">
            Active commitments will appear here once accepted.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {commitments.map((commitment) => {
            const dueDate = new Date(commitment.due_date)
            const isOverdue = dueDate < new Date()

            return (
              <CommitmentCard
                key={commitment.id}
                commitment={commitment}
                actions={
                  <Button
                    size="sm"
                    className="w-full"
                    onClick={() => handleMarkAsPaid(commitment.id)}
                    disabled={updating === commitment.id}
                    variant={isOverdue ? 'destructive' : 'default'}
                  >
                    Mark as Paid
                  </Button>
                }
              />
            )
          })}
        </div>
      )}
    </div>
  )
}
