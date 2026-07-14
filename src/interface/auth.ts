export interface userData {
    id: number
    name: string
    email: string
    created_at?: string
    updated_at?: string
}

export interface postLogin {
    email: string
    password: string
}

export interface postRegister {
    name: string
    email: string
    password: string
}

export interface getLogin {
    code: number
    status: string
    data: {
        token: string
        user: userData
    }
}
