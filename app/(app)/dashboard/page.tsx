'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { StatsCard } from '@/components/stats-card'
import { CommitmentCard } from '@/components/commitment-card'
import { Commitment } from '@/lib/types'
import { api } from '@/lib/api'
import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'

export default function DashboardPage() {
  const [commitments, setCommitments] = useState<Commitment[]>([])
  const [stats, setStats] = useState({
    total_amount: 0,
    pending_count: 0,
    active_count: 0,
    overdue_count: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [commitmentsRes, statsRes] = await Promise.all([
          api.getCommitments(),
          api.getStats(),
        ])

        if (commitmentsRes.success && commitmentsRes.data) {
          setCommitments(commitmentsRes.data.slice(0, 6))
        }
        if (statsRes.success && statsRes.data) {
          setStats(statsRes.data)
        }
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Outstanding"
          value={`$${stats.total_amount.toLocaleString()}`}
          icon="💰"
          description="Active + Pending"
        />
        <StatsCard
          title="Pending Requests"
          value={stats.pending_count}
          icon="⏳"
          description="Awaiting acceptance"
        />
        <StatsCard
          title="Active Commitments"
          value={stats.active_count}
          icon="✓"
          description={`${stats.overdue_count} overdue`}
        />
        <StatsCard
          title="Overdue"
          value={stats.overdue_count}
          icon="🚨"
          description="Past due date"
        />
      </div>

      {/* Recent Commitments */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Commitments</h2>
          <Link href="/create">
            <Button size="sm">Create New</Button>
          </Link>
        </div>

        {commitments.length === 0 ? (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground">No commitments yet</p>
            <Link href="/create">
              <Button variant="outline" className="mt-4">
                Create your first commitment
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {commitments.map((commitment) => (
              <CommitmentCard key={commitment.id} commitment={commitment} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
