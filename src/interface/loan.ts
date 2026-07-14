export type LoanStatus = 'ACTIVE' | 'RETURNED'

export interface loanData {
    id: number
    item: {
        id: number
        name: string
    }
    borrower: {
        id: number
        name: string
        email: string
    }
    borrowed_at: string
    returned_at: string | null
    status: LoanStatus
}

export interface postCreateLoan {
    borrower_id: number
    item_id: number
}

export interface getLoan {
    code: number
    status: string
    data: loanData[]
    page: number
    page_size: number
    total: number
}
