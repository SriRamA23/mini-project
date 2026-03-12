import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { id } = await params
  const { action, settlement_date } = await request.json()

  try {
    const updateData: Record<string, unknown> = {}

    switch (action) {
      case 'accept':
        updateData.status = 'active'
        break
      case 'reject':
        updateData.status = 'rejected'
        break
      case 'paid':
        updateData.status = 'paid'
        break
      case 'settle':
        updateData.status = 'settled'
        if (settlement_date) {
          updateData.settlement_date = settlement_date
        }
        break
      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }

    const { data, error } = await supabase
      .from('commitments')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
