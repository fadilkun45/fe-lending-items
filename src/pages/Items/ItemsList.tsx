import { useEffect, useState } from "react"
import { Link } from "react-router"
import Badge from "../../components/ui/Badge"
import EmptyState from "../../components/utilities/EmptyState"
import ItemsServices from "../../services/items.apis"
import loadingStore from "../../store/LoadingStore"
import type { getItem, itemData } from "../../interface/item"

const PAGE_SIZE = 12

const ItemsList = () => {
    const setLoading = loadingStore((state) => state.setLoading)

    const [items, setItems] = useState<itemData[]>([])
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)

    useEffect(() => {
        setLoading(true)
        ItemsServices.getItems(`?page=${page}&page_size=${PAGE_SIZE}`)
            .then((res) => {
                const data = res as getItem
                setItems(data.data)
                setTotal(data.total)
            })
            .finally(() => {
                setLoading(false)
            })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page])

    const visibleItems = items.filter((item) => item.status === "AVAILABLE" || item.status === "BORROWED")
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

    return (
        <div className="flex flex-col gap-y-6">
            <div>
                <h1 className="text-xl font-semibold text-gray-900">Browse Items</h1>
                <p className="text-sm text-gray-500">Find items shared by other people.</p>
            </div>

            {visibleItems.length === 0 ? (
                <EmptyState title="No items found" description="There are no items to browse right now." />
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleItems.map((item) => (
                        <Link
                            key={item.id}
                            to={`/items/${item.id}`}
                            className="flex flex-col gap-y-3 rounded-xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md"
                        >
                            <div className="flex items-start justify-between gap-x-2">
                                <p className="font-medium text-gray-900">{item.name}</p>
                                <Badge status={item.status} />
                            </div>
                            <div className="flex flex-col gap-y-1 text-sm text-gray-500">
                                <p>Serial: {item.serial_no}</p>
                                <p>Category: {item.category?.name ?? "-"}</p>
                                {/* <p>Condition: {item.condition}</p> */}
                            </div>
                            <p className="mt-auto border-t border-gray-100 pt-3 text-xs text-gray-400">
                                Owned by {item.owner?.name ?? "-"}
                            </p>
                        </Link>
                    ))}
                </div>
            )}

            <div className="flex items-center justify-between text-sm text-gray-600">
                <p>
                    Page {page} of {totalPages} — {total} total
                </p>
                <div className="flex gap-x-2">
                    <button
                        disabled={page <= 1}
                        onClick={() => setPage((prev) => prev - 1)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage((prev) => prev + 1)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ItemsList
