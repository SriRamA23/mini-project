import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabase = await createClient()

  try {
    // Get all commitments
    const { data: commitments, error } = await supabase
      .from('commitments')
      .select('*')

    if (error) throw error

    // Calculate stats
    const stats = {
      total_amount: 0,
      pending_count: 0,
      active_count: 0,
      overdue_count: 0,
    }

    const now = new Date()

    commitments?.forEach((commitment) => {
      if (commitment.status === 'active' || commitment.status === 'pending') {
        stats.total_amount += commitment.amount
      }

      if (commitment.status === 'pending') {
        stats.pending_count++
      } else if (commitment.status === 'active') {
        stats.active_count++

        // Check if overdue
        const dueDate = new Date(commitment.due_date)
        if (dueDate < now) {
          stats.overdue_count++
        }
      }
    })

    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
