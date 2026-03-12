import {
  Commitment,
  CreateCommitmentRequest,
  UpdateCommitmentStatusRequest,
  ApiResponse,
} from './types'

const API_BASE = '/api'

async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error || 'An error occurred',
      }
    }

    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export const api = {
  // Commitments
  getCommitments: () =>
    fetchApi<Commitment[]>('/commitments', { method: 'GET' }),

  getCommitmentsByStatus: (status: string) =>
    fetchApi<Commitment[]>(`/commitments?status=${status}`, { method: 'GET' }),

  getCommitment: (id: string) =>
    fetchApi<Commitment>(`/commitments/${id}`, { method: 'GET' }),

  createCommitment: (data: CreateCommitmentRequest) =>
    fetchApi<Commitment>('/commitments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  updateCommitmentStatus: (id: string, data: UpdateCommitmentStatusRequest) =>
    fetchApi<Commitment>(`/commitments/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  acceptCommitment: (id: string) =>
    fetchApi<Commitment>(`/commitments/${id}/accept`, { method: 'POST' }),

  rejectCommitment: (id: string) =>
    fetchApi<Commitment>(`/commitments/${id}/reject`, { method: 'POST' }),

  markAsPaid: (id: string) =>
    fetchApi<Commitment>(`/commitments/${id}/paid`, { method: 'POST' }),

  markAsSettled: (id: string, settlementDate: string) =>
    fetchApi<Commitment>(`/commitments/${id}/settle`, {
      method: 'POST',
      body: JSON.stringify({ settlement_date: settlementDate }),
    }),

  getStats: () =>
    fetchApi<{
      total_amount: number
      pending_count: number
      active_count: number
      overdue_count: number
    }>('/stats', { method: 'GET' }),
}
