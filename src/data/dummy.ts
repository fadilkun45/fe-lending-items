import type { userData } from "../interface/auth"
import type { categoryData } from "../interface/category"
import type { itemData } from "../interface/item"
import type { loanData } from "../interface/loan"

export const currentUser: userData = {
    id: 1,
    name: "Faldi",
    email: "faldi@mail.com",
}

export const dummyUsers: userData[] = [
    currentUser,
    { id: 2, name: "Budi Santoso", email: "budi@mail.com" },
    { id: 3, name: "Siti Rahma", email: "siti@mail.com" },
]

export const dummyCategories: categoryData[] = [
    { id: 1, name: "Electronics", owner_id: 1, user: dummyUsers[0], created_at: "2026-06-01T09:00:00Z", updated_at: "2026-06-01T09:00:00Z" },
    { id: 2, name: "Books", owner_id: 2, user: dummyUsers[1], created_at: "2026-06-03T10:30:00Z", updated_at: "2026-06-03T10:30:00Z" },
    { id: 3, name: "Tools", owner_id: 1, user: dummyUsers[0], created_at: "2026-06-05T14:15:00Z", updated_at: "2026-06-10T08:00:00Z" },
    { id: 4, name: "Sports", owner_id: 3, user: dummyUsers[2], created_at: "2026-06-08T16:45:00Z", updated_at: "2026-06-08T16:45:00Z" },
]

export const dummyItems: itemData[] = [
    { id: 1, name: "Cordless Drill", serial_no: "DRL-2201", condition: "Good", status: "AVAILABLE", category_id: 3, category: dummyCategories[2], owner_id: 1, owner: dummyUsers[0], created_at: "2026-06-10T09:00:00Z" },
    { id: 2, name: "Mechanical Keyboard", serial_no: "KBD-8842", condition: "Like new", status: "BORROWED", category_id: 1, category: dummyCategories[0], owner_id: 1, owner: dummyUsers[0], created_at: "2026-06-11T11:20:00Z" },
    { id: 3, name: "Clean Code (Book)", serial_no: "BK-0031", condition: "Worn", status: "AVAILABLE", category_id: 2, category: dummyCategories[1], owner_id: 2, owner: dummyUsers[1], created_at: "2026-06-12T13:00:00Z" },
    { id: 4, name: "Projector Mini", serial_no: "PRJ-5510", condition: "Good", status: "AVAILABLE", category_id: 1, category: dummyCategories[0], owner_id: 2, owner: dummyUsers[1], created_at: "2026-06-14T08:40:00Z" },
    { id: 5, name: "Badminton Racket", serial_no: "SPT-7719", condition: "Fair", status: "BORROWED", category_id: 4, category: dummyCategories[3], owner_id: 3, owner: dummyUsers[2], created_at: "2026-06-15T15:10:00Z" },
    { id: 6, name: "Ladder 3m", serial_no: "LDR-1104", condition: "Good", status: "SUSPEND", category_id: 3, category: dummyCategories[2], owner_id: 1, owner: dummyUsers[0], created_at: "2026-06-17T10:00:00Z" },
    { id: 7, name: "Action Camera", serial_no: "CAM-9920", condition: "Like new", status: "AVAILABLE", category_id: 1, category: dummyCategories[0], owner_id: 3, owner: dummyUsers[2], created_at: "2026-06-20T09:30:00Z" },
    { id: 8, name: "Old Monitor 19\"", serial_no: "MON-3305", condition: "Broken stand", status: "REMOVE", category_id: 1, category: dummyCategories[0], owner_id: 1, owner: dummyUsers[0], created_at: "2026-06-22T12:00:00Z" },
]

export const dummyLoans: loanData[] = [
    { id: 1, item: { id: 2, name: "Mechanical Keyboard" }, borrower: { id: 1, name: "Faldi", email: "faldi@mail.com" }, borrowed_at: "2026-07-01T09:00:00Z", returned_at: null, status: "ACTIVE" },
    { id: 2, item: { id: 5, name: "Badminton Racket" }, borrower: { id: 1, name: "Faldi", email: "faldi@mail.com" }, borrowed_at: "2026-07-05T14:00:00Z", returned_at: null, status: "ACTIVE" },
    { id: 3, item: { id: 3, name: "Clean Code (Book)" }, borrower: { id: 1, name: "Faldi", email: "faldi@mail.com" }, borrowed_at: "2026-06-10T10:00:00Z", returned_at: "2026-06-20T17:00:00Z", status: "RETURNED" },
    { id: 4, item: { id: 1, name: "Cordless Drill" }, borrower: { id: 1, name: "Faldi", email: "faldi@mail.com" }, borrowed_at: "2026-06-15T08:00:00Z", returned_at: "2026-06-18T09:30:00Z", status: "RETURNED" },
]
