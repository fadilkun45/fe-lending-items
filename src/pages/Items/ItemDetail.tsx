import { useState } from "react"
import { Link, useParams } from "react-router"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import { dummyItems } from "../../data/dummy"

const ItemDetail = () => {
    const { id } = useParams()
    const [showBorrowModal, setShowBorrowModal] = useState(false)

    const item = dummyItems.find((it) => it.id === Number(id))

    if (!item) {
        return (
            <EmptyState
                title="Item not found"
                description="The item you are looking for does not exist."
                action={
                    <Link to="/items" className="text-sm font-medium text-gray-900 hover:underline">
                        Back to browse
                    </Link>
                }
            />
        )
    }

    const fields = [
        { label: "Serial number", value: item.serial_no },
        { label: "Condition", value: item.condition },
        { label: "Category", value: item.category?.name ?? "-" },
        { label: "Owner", value: item.owner?.name ?? "-" },
        { label: "Listed at", value: dayjs(item.created_at).format("DD MMM YYYY") },
    ]

    return (
        <div className="flex flex-col gap-y-6">
            <Link to="/items" className="text-sm text-gray-500 hover:text-gray-900">
                ← Back to browse
            </Link>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
                <div className="flex items-start justify-between gap-x-4">
                    <h1 className="text-xl font-semibold text-gray-900">{item.name}</h1>
                    <Badge status={item.status} />
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    {fields.map((field) => (
                        <div key={field.label}>
                            <dt className="text-xs uppercase text-gray-400">{field.label}</dt>
                            <dd className="mt-1 text-sm text-gray-900">{field.value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mt-8 border-t border-gray-100 pt-6">
                    <Button
                        disabled={item.status !== "AVAILABLE"}
                        onClick={() => setShowBorrowModal(true)}
                    >
                        Borrow this item
                    </Button>
                    {item.status !== "AVAILABLE" && (
                        <p className="mt-2 text-xs text-gray-400">
                            This item is not available to borrow right now.
                        </p>
                    )}
                </div>
            </div>

            <ModalCustom
                isOpen={showBorrowModal}
                close={() => setShowBorrowModal(false)}
                title="Borrow item"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setShowBorrowModal(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={() => {
                                setShowBorrowModal(false)
                                toast.success(`Borrow request for "${item.name}" submitted`)
                            }}
                        >
                            Confirm
                        </Button>
                    </>
                }
            >
                <p className="text-sm text-gray-600">
                    Are you sure you want to borrow <span className="font-medium text-gray-900">{item.name}</span>?
                </p>
            </ModalCustom>
        </div>
    )
}

export default ItemDetail
