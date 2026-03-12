'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { CommitmentCard } from '@/components/commitment-card'
import { Commitment } from '@/lib/types'
import { api } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'
import { Skeleton } from '@/components/ui/skeleton'

export default function PendingPage() {
  const [commitments, setCommitments] = useState<Commitment[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    loadPendingCommitments()
  }, [])

  const loadPendingCommitments = async () => {
    try {
      const res = await api.getCommitmentsByStatus('pending')
      if (res.success && res.data) {
        setCommitments(res.data)
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load pending commitments',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAccept = async (id: string) => {
    setUpdating(id)
    try {
      const res = await api.acceptCommitment(id)
      if (res.success) {
        toast({
          title: 'Success',
          description: 'Commitment accepted',
        })
        setCommitments((prev) => prev.filter((c) => c.id !== id))
      } else {
        toast({
          title: 'Error',
          description: res.error || 'Failed to accept',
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

  const handleReject = async (id: string) => {
    setUpdating(id)
    try {
      const res = await api.rejectCommitment(id)
      if (res.success) {
        toast({
          title: 'Success',
          description: 'Commitment rejected',
        })
        setCommitments((prev) => prev.filter((c) => c.id !== id))
      } else {
        toast({
          title: 'Error',
          description: res.error || 'Failed to reject',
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
        <h2 className="text-2xl font-bold">Pending Requests</h2>
        <p className="text-muted-foreground">
          {commitments.length} commitment{commitments.length !== 1 ? 's' : ''} awaiting your response
        </p>
      </div>

      {commitments.length === 0 ? (
        <div className="text-center py-12 border rounded-lg">
          <p className="text-muted-foreground">No pending requests</p>
          <p className="text-sm text-muted-foreground mt-2">
            You're all caught up! New commitments will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {commitments.map((commitment) => (
            <CommitmentCard
              key={commitment.id}
              commitment={commitment}
              actions={
                <div className="flex gap-2 w-full pt-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleReject(commitment.id)}
                    disabled={updating === commitment.id}
                  >
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleAccept(commitment.id)}
                    disabled={updating === commitment.id}
                  >
                    Accept
                  </Button>
                </div>
              }
            />
          ))}
        </div>
      )}
    </div>
  )
}
