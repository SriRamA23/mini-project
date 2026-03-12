import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const supabase = await createClient()
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  try {
    let query = supabase.from('commitments').select('*')

    if (status) {
      query = query.eq('status', status)
    }

    const { data, error } = await query.order('created_at', {
      ascending: false,
    })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const supabase = await createClient()

  try {
    const { debtor_name, amount, description, due_date } =
      await request.json()

    // In a real app, you'd get the actual user ID from auth
    // For demo purposes, we'll use a fixed ID
    const creditor_id = 'demo-user-123'

    const { data, error } = await supabase
      .from('commitments')
      .insert({
        creditor_id,
        debtor_name,
        debtor_id: `debtor-${Date.now()}`,
        creditor_name: 'You',
        amount,
        description,
        due_date,
        status: 'pending',
      })
      .select()

    if (error) throw error

    return NextResponse.json(data[0], { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
