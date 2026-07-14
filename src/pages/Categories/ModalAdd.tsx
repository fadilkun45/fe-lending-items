import { useState } from "react"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import ModalCustom from "../../components/utilities/ModalCustom"
import type { categoryData } from "../../interface/category"
import CategoriesServices from "../../services/categories.apis"
import profileStore from "../../store/ProfileStore"

interface ModalAddProps {
    isOpen: boolean
    isEdit: boolean
    obj: categoryData | null
    close: () => void
    onSubmit: () => void
}

const ModalAdd = ({ isOpen, isEdit, obj, close, onSubmit }: ModalAddProps) => {
    const profile = profileStore((state) => state.profile)
    const [name, setName] = useState(obj?.name ?? "")
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = () => {
        if (!profile) return
        setSubmitting(true)

        const request = isEdit
            ? CategoriesServices.putCategories(String(obj?.id), { name, owner_id: profile.id })
            : CategoriesServices.postCategories({ name, owner_id: profile.id })

        request
            .then(() => {
                toast.success(isEdit ? "Category updated" : "Category created")
                onSubmit()
            })
            .catch(() => {
                toast.error(isEdit ? "Failed to update category" : "Failed to create category")
            })
            .finally(() => {
                setSubmitting(false)
            })
    }

    return (
        <ModalCustom isOpen={isOpen} close={close} title={isEdit ? "Edit Category" : "New Category"}>
            <div className="flex flex-col gap-y-4">
                <Input
                    id="category-name"
                    label="Name"
                    type="text"
                    placeholder="e.g. Electronics"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <div className="flex justify-end gap-x-3">
                    <Button type="button" variant="secondary" onClick={close} disabled={submitting}>
                        Cancel
                    </Button>
                    <Button type="button" onClick={handleSubmit} disabled={submitting || !name}>
                        {isEdit ? "Save changes" : "Create"}
                    </Button>
                </div>
            </div>
        </ModalCustom>
    )
}

export default ModalAdd
