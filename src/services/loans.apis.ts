import Apis from "../utils/Apis"
import type { getLoan, postCreateLoan } from "../interface/loan"

const LoansServices = {
    getLoansByBorrower: function (borrowerId: number, params: string = "") {
        return Apis.Get(`/api/loans/borrower/${borrowerId}${params}`).then((res) => {
            return res as getLoan
        })
    },
    borrowItem: function (body: postCreateLoan) {
        return Apis.Post("/api/loans", body)
    },
    returnLoan: function (id: number, body: { returned_at?: string } = {}) {
        return Apis.Put(`/api/loans/${id}`, body)
    },
}

export default LoansServices
