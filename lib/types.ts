export type CommitmentStatus = 'pending' | 'active' | 'paid' | 'overdue' | 'settled' | 'rejected'

export interface Commitment {
  id: string
  creditor_id: string
  debtor_id: string
  creditor_name: string
  debtor_name: string
  amount: number
  description: string
  due_date: string
  status: CommitmentStatus
  created_at: string
  updated_at: string
  settlement_date?: string
}

export interface CreateCommitmentRequest {
  debtor_name: string
  amount: number
  description: string
  due_date: string
}

export interface UpdateCommitmentStatusRequest {
  status: CommitmentStatus
  settlement_date?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
