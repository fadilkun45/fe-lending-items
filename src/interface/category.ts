import type { userData } from "./auth"

export interface categoryData {
    id: number
    name: string
    owner_id: number
    user?: userData
    created_at: string
    updated_at: string
}

export interface postCreateCategory {
    name: string
    owner_id: number
}

export interface Meta {
    page: number
    page_size: number
    total: number
}

export interface getCategory {
    code: number
    status: string
    data: categoryData[]
    page: number
    page_size: number
    total: number
}
