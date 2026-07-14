import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import Select from "../../components/ui/Select"
import { dummyCategories, dummyItems } from "../../data/dummy"
import type { ItemStatus, postCreateItem } from "../../interface/item"
import { helperFunctions } from "../../utils/helpers"
import { currentUser } from "../../data/dummy"
import ItemsServices from "../../services/items.apis"
import CategoriesServices from "../../services/categories.apis"
import profileStore from "../../store/ProfileStore"

const statusOptions: ItemStatus[] = ["AVAILABLE", "BORROWED", "SUSPEND", "REMOVE"]
// const categoryOptions = helperFunctions.formatOptionsDropdown(dummyCategories, "id", "name")
const statusSelectOptions = statusOptions.map((status) => ({ value: status, label: status }))

const ItemForm = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [categoryOptions, setCategoryOptions] = useState([])
    const profile = profileStore((state) => state.profile)

    const isEdit = Boolean(id)
    const item = isEdit ? dummyItems.find((it) => it.id === Number(id)) : undefined

    const [form, setForm] = useState<postCreateItem>({
        name: item?.name ?? "",
        serial_no: item?.serial_no ?? "",
        condition: item?.condition ?? "",
        status: item?.status ?? "AVAILABLE",
        category_id: item?.category_id ?? 0,
        owner_id: profile.id,
    })

    const category = categoryOptions.find((opt) => opt.value === form.category_id) ?? null
    const status = statusSelectOptions.find((opt) => opt.value === form.status) ?? null

    const handleChange = (key: keyof postCreateItem, value: string | number) => {
        setForm((prev) => ({ ...prev, [key]: value }))
    }


    useEffect(() => {
            CategoriesServices.getCategories().then((res) => {
            setCategoryOptions(helperFunctions.formatOptionsDropdown(res.data, "id", "name"))
        })
    }, [])

    const handleSubmit = () => {
        if (isEdit) {
            ItemsServices.putItems(parseInt(id), form)
                .then(() => {
                    toast.success("Item updated")
                    navigate("/my-items")
                })
                .catch(() => {
                    toast.error("Failed to update item")
                })
        } else {
            ItemsServices.postItems(form)
                .then(() => {
                    toast.success("Item created")
                    navigate("/my-items")
                })
                .catch(() => {
                    toast.error("Failed to create item")
                })
        }

    }

    const handleDisabled = () => {
        if(!form.name || !form.category_id || !form.owner_id){
            return true
        }
        return false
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

                <div className="mt-6 flex flex-col gap-y-4">
                    <Input
                        id="name"
                        label="Name"
                        type="text"
                        placeholder="e.g. Cordless Drill"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        required
                    />
                    <Input
                        id="serial_no"
                        label="Serial number"
                        type="text"
                        placeholder="e.g. DRL-2201"
                        value={form.serial_no}
                        onChange={(e) => handleChange("serial_no", e.target.value)}
                        required
                    />
                    {/* <Input
                        id="condition"
                        label="Condition"
                        type="text"
                        placeholder="e.g. Good, Like new"
                        value={form.condition}
                        onChange={(e) => handleChange("condition", e.target.value)}
                        required
                    /> */}

                    <Select
                        id="category"
                        label="Category"
                        placeholder="Select a category"
                        options={categoryOptions}
                        value={category}
                        onChange={(opt) => handleChange("category_id", (opt as typeof category)?.value ?? 0)}
                    />

                    {isEdit && (
                        <Select
                            id="status"
                            label="Status"
                            options={statusSelectOptions}
                            value={status}
                            onChange={(opt) =>
                                handleChange("status", (opt as typeof status)?.value ?? "AVAILABLE")
                            }
                        />
                    )}

                    <div className="mt-2 flex justify-end gap-x-3">
                        <Link to="/my-items">
                            <Button type="button" variant="secondary">
                                Cancel
                            </Button>
                        </Link>
                        <Button type="button" onClick={handleSubmit} disabled={handleDisabled()}>
                            {isEdit ? "Save changes" : "Create item"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemForm
