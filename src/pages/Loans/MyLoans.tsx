import { useState } from "react"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import { dummyLoans } from "../../data/dummy"
import type { loanData } from "../../interface/loan"

const MyLoans = () => {
    const [returnTarget, setReturnTarget] = useState<loanData | null>(null)

    const activeLoans = dummyLoans.filter((loan) => loan.status === "ACTIVE")
    const historyLoans = dummyLoans.filter((loan) => loan.status === "RETURNED")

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
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Item</th>
                                        <th className="px-4 py-3 font-medium">Borrowed at</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                        <th className="px-4 py-3 font-medium">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {activeLoans.map((loan) => (
                                        <tr key={loan.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium text-gray-900">{loan.item.name}</td>
                                            <td className="px-4 py-3">
                                                {dayjs(loan.borrowed_at).format("DD MMM YYYY")}
                                            </td>
                                            <td className="px-4 py-3">
                                                <Badge status={loan.status} />
                                            </td>
                                            <td className="px-4 py-3">
                                                <Button variant="secondary" onClick={() => setReturnTarget(loan)}>
                                                    Return
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile: card list */}
                        <div className="divide-y divide-gray-100 md:hidden">
                            {activeLoans.map((loan) => (
                                <div key={loan.id} className="flex flex-col gap-y-2 p-4">
                                    <div className="flex items-center justify-between gap-x-3">
                                        <p className="font-medium text-gray-900">{loan.item.name}</p>
                                        <Badge status={loan.status} />
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Borrowed at {dayjs(loan.borrowed_at).format("DD MMM YYYY")}
                                    </p>
                                    <Button
                                        variant="secondary"
                                        className="w-full"
                                        onClick={() => setReturnTarget(loan)}
                                    >
                                        Return
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <section className="flex flex-col gap-y-3 mt-4">
                <h2 className="text-sm font-semibold uppercase text-gray-500">History</h2>
                {historyLoans.length === 0 ? (
                    <EmptyState title="No loan history" description="Returned loans will appear here." />
                ) : (
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">Item</th>
                                        <th className="px-4 py-3 font-medium">Borrowed at</th>
                                        <th className="px-4 py-3 font-medium">Returned at</th>
                                        <th className="px-4 py-3 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-gray-700">
                                    {historyLoans.map((loan) => (
                                        <tr key={loan.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium text-gray-900">{loan.item.name}</td>
                                            <td className="px-4 py-3">
                                                {dayjs(loan.borrowed_at).format("DD MMM YYYY")}
                                            </td>
                                            <td className="px-4 py-3">
                                                {loan.returned_at
                                                    ? dayjs(loan.returned_at).format("DD MMM YYYY")
                                                    : "-"}
                                            </td>
                                            <td className="px-4 py-3">
                                                <Badge status={loan.status} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile: card list */}
                        <div className="divide-y divide-gray-100 md:hidden">
                            {historyLoans.map((loan) => (
                                <div key={loan.id} className="flex flex-col gap-y-2 p-4">
                                    <div className="flex items-center justify-between gap-x-3">
                                        <p className="font-medium text-gray-900">{loan.item.name}</p>
                                        <Badge status={loan.status} />
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Borrowed at {dayjs(loan.borrowed_at).format("DD MMM YYYY")}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Returned at{" "}
                                        {loan.returned_at
                                            ? dayjs(loan.returned_at).format("DD MMM YYYY")
                                            : "-"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <ModalCustom
                isOpen={returnTarget !== null}
                close={() => setReturnTarget(null)}
                title="Return item"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setReturnTarget(null)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={() => {
                                toast.success(`"${returnTarget?.item.name}" returned`)
                                setReturnTarget(null)
                            }}
                        >
                            Confirm return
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
