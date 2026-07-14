import { Link } from "react-router"
import Badge from "../../components/ui/Badge"
import Select from "../../components/ui/Select"
import EmptyState from "../../components/utilities/EmptyState"
import { dummyCategories, dummyItems } from "../../data/dummy"
import { helperFunctions } from "../../utils/helpers"

const categoryOptions = helperFunctions.formatOptionsDropdown(dummyCategories, "id", "name")

const ItemsList = () => {
    const items = dummyItems.filter((item) => item.status === "AVAILABLE" || item.status === "BORROWED")

    return (
        <div className="flex flex-col gap-y-6">
            <div>
                <h1 className="text-xl font-semibold text-gray-900">Browse Items</h1>
                <p className="text-sm text-gray-500">Find items shared by other people.</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    type="text"
                    placeholder="Search items..."
                    className="flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                />
                <div className="sm:w-56">
                    <Select
                        options={categoryOptions}
                        placeholder="All categories"
                        isClearable
                    />
                </div>
            </div>

            {items.length === 0 ? (
                <EmptyState title="No items found" description="Try a different search or category." />
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item) => (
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
                                <p>Condition: {item.condition}</p>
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
                    Page 1 of 1 — {items.length} total
                </p>
                <div className="flex gap-x-2">
                    <button
                        disabled
                        className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        disabled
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
