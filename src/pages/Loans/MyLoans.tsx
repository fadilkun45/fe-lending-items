import { useEffect, useState } from "react"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import TablePaginate from "../../components/utilities/TablePaginate"
import LoansServices from "../../services/loans.apis"
import profileStore from "../../store/ProfileStore"
import loadingStore from "../../store/LoadingStore"
import type { getLoan, loanData } from "../../interface/loan"

const PAGE_SIZE = 10

const MyLoans = () => {
    const profile = profileStore((state) => state.profile)
    const setLoading = loadingStore((state) => state.setLoading)

    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const [returnTarget, setReturnTarget] = useState<loanData | null>(null)
    const [submitting, setSubmitting] = useState(false)
    const [paramsFetch, setParamsFetch] = useState<getLoan>({
        page: 1,
        page_size: PAGE_SIZE,
        data: [],
        total: 0
    })

    const fetchLoans = () => {
        if (!profile) return

        setLoading(true)
        LoansServices.getLoansByBorrower(profile.id, `?page=${page}&page_size=${PAGE_SIZE}`)
            .then((res) => {
                console.log(res)
                setParamsFetch(res)
                setTotal(res.total)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    useEffect(() => {
        fetchLoans()
    }, [page, profile?.id])

    const handleReturn = () => {
        if (!returnTarget) return

        setSubmitting(true)
        LoansServices.returnLoan(returnTarget.id)
            .then(() => {
                toast.success(`"${returnTarget.item.name}" returned`)
                setReturnTarget(null)
                fetchLoans()
            })
            .catch((err) => {
                toast.error(err.response?.data?.message ?? "Failed to return item")
            })
            .finally(() => {
                setSubmitting(false)
            })
    }

    // Backend hanya punya satu endpoint gabungan (Active+Returned) dengan satu pagination.
    // Split Active/History dilakukan pada data per-halaman yang sama; kedua tabel berbagi satu paging.
    const activeLoans = paramsFetch.data.filter((loan) => loan.status === "BORROWED")
    const historyLoans = paramsFetch.data.filter((loan) => loan.status === "RETURNED")

    const activeColumns = [
        { title: "Item", cell: (row: loanData) => <span className="font-medium text-gray-900">{row.item.name}</span> },
        { title: "Borrowed at", cell: (row: loanData) => dayjs(row.borrowed_at).format("DD MMM YYYY") },
        { title: "Status", cell: (row: loanData) => <Badge status={row.status} /> },
        {
            title: "Actions",
            cell: (row: loanData) => (
                <Button variant="secondary" onClick={() => setReturnTarget(row)}>
                    Return
                </Button>
            ),
        },
    ]

    const historyColumns = [
        { title: "Item", cell: (row: loanData) => <span className="font-medium text-gray-900">{row.item.name}</span> },
        { title: "Borrowed at", cell: (row: loanData) => dayjs(row.borrowed_at).format("DD MMM YYYY") },
        {
            title: "Returned at",
            cell: (row: loanData) => (row.returned_at ? dayjs(row.returned_at).format("DD MMM YYYY") : "-"),
        },
        { title: "Status", cell: (row: loanData) => <Badge status={row.status} /> },
    ]

    return (
        <div className="flex flex-col gap-y-8">
            <div>
                <h1 className="text-xl font-semibold text-gray-900">My Loans</h1>
                <p className="text-sm text-gray-500">Items you are currently borrowing and your history.</p>
            </div>

            <section className="flex flex-col gap-y-3 mt-4">
                <h2 className="text-sm font-semibold uppercase text-gray-500">Active Loans</h2>
                {activeLoans.length === 0 ? (
                    <EmptyState title="No active loans" description="Borrow an item to see it here." />
                ) : (
                    <TablePaginate
                        data={activeLoans}
                        columns={activeColumns}
                        page={page}
                        pageSize={PAGE_SIZE}
                        total={total}
                        onChangePage={setPage}
                    />
                )}
            </section>

            <section className="flex flex-col gap-y-3 mt-4">
                <h2 className="text-sm font-semibold uppercase text-gray-500">History</h2>
                {historyLoans.length === 0 ? (
                    <EmptyState title="No loan history" description="Returned loans will appear here." />
                ) : (
                    <TablePaginate
                        data={historyLoans}
                        columns={historyColumns}
                        page={page}
                        pageSize={PAGE_SIZE}
                        total={total}
                        onChangePage={setPage}
                    />
                )}
            </section>

            <ModalCustom
                isOpen={returnTarget !== null}
                close={() => setReturnTarget(null)}
                title="Return item"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setReturnTarget(null)} disabled={submitting}>
                            Cancel
                        </Button>
                        <Button onClick={handleReturn} disabled={submitting}>
                            {submitting ? "Returning..." : "Confirm return"}
                        </Button>
                    </>
                }
            >
                <p className="text-sm text-gray-600">
                    Are you sure you want to return{" "}
                    <span className="font-medium text-gray-900">{returnTarget?.item.name}</span>?
                </p>
            </ModalCustom>
        </div>
    )
}

export default MyLoans
