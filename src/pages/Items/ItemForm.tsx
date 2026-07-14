import type { FormEvent } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import { dummyCategories, dummyItems } from "../../data/dummy"
import type { ItemStatus } from "../../interface/item"

const statusOptions: ItemStatus[] = ["AVAILABLE", "BORROWED", "SUSPEND", "REMOVE"]

const ItemForm = () => {
    const { id } = useParams()
    const navigate = useNavigate()

    const isEdit = Boolean(id)
    const item = isEdit ? dummyItems.find((it) => it.id === Number(id)) : undefined

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        toast.success(isEdit ? "Item updated" : "Item created")
        navigate("/my-items")
    }

    return (
        <div className="flex flex-col gap-y-6">
            <Link to="/my-items" className="text-sm text-gray-500 hover:text-gray-900">
                ← Back to my items
            </Link>

            <div className="max-w-xl rounded-xl border border-gray-200 bg-white p-6">
                <h1 className="text-xl font-semibold text-gray-900">
                    {isEdit ? "Edit Item" : "Add Item"}
                </h1>
                <p className="text-sm text-gray-500">
                    {isEdit ? "Update your item details." : "List a new item for others to borrow."}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-y-4">
                    <Input
                        id="name"
                        label="Name"
                        type="text"
                        placeholder="e.g. Cordless Drill"
                        defaultValue={item?.name}
                        required
                    />
                    <Input
                        id="serial_no"
                        label="Serial number"
                        type="text"
                        placeholder="e.g. DRL-2201"
                        defaultValue={item?.serial_no}
                        required
                    />
                    <Input
                        id="condition"
                        label="Condition"
                        type="text"
                        placeholder="e.g. Good, Like new"
                        defaultValue={item?.condition}
                        required
                    />

                    <div className="flex flex-col gap-y-1.5">
                        <label htmlFor="category" className="text-sm font-medium text-gray-700">
                            Category
                        </label>
                        <select
                            id="category"
                            defaultValue={item?.category_id ?? ""}
                            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-gray-900 focus:outline-none"
                            required
                        >
                            <option value="" disabled>
                                Select a category
                            </option>
                            {dummyCategories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {isEdit && (
                        <div className="flex flex-col gap-y-1.5">
                            <label htmlFor="status" className="text-sm font-medium text-gray-700">
                                Status
                            </label>
                            <select
                                id="status"
                                defaultValue={item?.status}
                                className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-gray-900 focus:outline-none"
                            >
                                {statusOptions.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div className="mt-2 flex justify-end gap-x-3">
                        <Link to="/my-items">
                            <Button type="button" variant="secondary">
                                Cancel
                            </Button>
                        </Link>
                        <Button type="submit">{isEdit ? "Save changes" : "Create item"}</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ItemForm
