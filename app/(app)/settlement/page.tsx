'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { CommitmentCard } from '@/components/commitment-card'
import { Commitment } from '@/lib/types'
import { api } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function SettlementPage() {
  const [paidCommitments, setPaidCommitments] = useState<Commitment[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    loadPaidCommitments()
  }, [])

  const loadPaidCommitments = async () => {
    try {
      const res = await api.getCommitmentsByStatus('paid')
      if (res.success && res.data) {
        setPaidCommitments(res.data)
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load paid commitments',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSettle = async (id: string) => {
    setUpdating(id)
    try {
      const settlementDate = new Date().toISOString().split('T')[0]
      const res = await api.markAsSettled(id, settlementDate)
      if (res.success) {
        toast({
          title: 'Success',
          description: 'Commitment settled',
        })
        setPaidCommitments((prev) => prev.filter((c) => c.id !== id))
      } else {
        toast({
          title: 'Error',
          description: res.error || 'Failed to settle',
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
        <h2 className="text-2xl font-bold">Settlement Confirmation</h2>
        <p className="text-muted-foreground">
          Confirm settlement of paid commitments to finalize the record
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Settlement</CardTitle>
          <CardDescription>
            {paidCommitments.length} commitment{paidCommitments.length !== 1 ? 's' : ''} awaiting settlement confirmation
          </CardDescription>
        </CardHeader>
        <CardContent>
          {paidCommitments.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No commitments pending settlement</p>
              <p className="text-sm text-muted-foreground mt-2">
                Commitments marked as paid will appear here for final settlement.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paidCommitments.map((commitment) => (
                <CommitmentCard
                  key={commitment.id}
                  commitment={commitment}
                  actions={
                    <Button
                      size="sm"
                      className="w-full bg-green-600 hover:bg-green-700"
                      onClick={() => handleSettle(commitment.id)}
                      disabled={updating === commitment.id}
                    >
                      Confirm Settlement
                    </Button>
                  }
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
