export type LoanStatus = 'BORROWED' | 'RETURNED'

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
    data: loanData[]
    page: number
    page_size: number
    total: number
}
