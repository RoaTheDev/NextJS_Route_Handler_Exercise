export type StudentType = {
    id: number,
    name: string,
    email: string
    gender: string,
    class: string
    status: string
    joinedDate: string
    phone: string
}

export type StudentRequest = {
    name: string
    email: string
    gender: string
    class: string
    phone: string
    status: string
    joinedDate: string
}

export type ApiRes<T> = {
    payload: T | null,
    status: number,
    message: string
}