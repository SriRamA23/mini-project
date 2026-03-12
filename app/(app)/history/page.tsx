'use client'

import { useEffect, useState } from 'react'
import { CommitmentTable } from '@/components/commitment-table'
import { Commitment } from '@/lib/types'
import { api } from '@/lib/api'
import { useToast } from '@/hooks/use-toast'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function HistoryPage() {
  const [commitments, setCommitments] = useState<Commitment[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const { toast } = useToast()

  useEffect(() => {
    loadCommitments()
  }, [])

  const loadCommitments = async () => {
    try {
      const res = await api.getCommitments()
      if (res.success && res.data) {
        setCommitments(res.data)
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load history',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const getFilteredCommitments = () => {
    if (activeTab === 'all') {
      return commitments
    }
    return commitments.filter((c) => c.status === activeTab)
  }

  if (loading) {
    return <Skeleton className="h-96" />
  }

  const filtered = getFilteredCommitments()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Commitment History</h2>
        <p className="text-muted-foreground">
          View all your commitments and their current status
        </p>
      </div>

      <Card>
        <CardHeader>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="paid">Paid</TabsTrigger>
              <TabsTrigger value="settled">Settled</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <CommitmentTable commitments={filtered} />
          {filtered.length === 0 && (
            <div className="text-center py-6 text-muted-foreground">
              No {activeTab !== 'all' ? activeTab : ''} commitments found
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
