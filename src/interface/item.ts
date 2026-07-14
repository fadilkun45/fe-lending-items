import type { userData } from "./auth"
import type { categoryData } from "./category"

export type ItemStatus = 'AVAILABLE' | 'BORROWED' | 'SUSPEND' | 'REMOVE'

export interface itemData {
    id: number
    name: string
    serial_no: string
    condition: string
    status: ItemStatus
    category_id: number
    category?: categoryData
    owner_id: number
    owner?: userData
    created_at: string
    updated_at?: string
}

export interface postCreateItem {
    name: string
    serial_no: string
    condition: string
    status: ItemStatus
    category_id: number
    owner_id: number
}

export interface getItem {
    code: number
    status: string
    data: itemData[]
    page: number
    page_size: number
    total: number
}
