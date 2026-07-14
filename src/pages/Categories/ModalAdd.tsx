import { useState } from "react"
import type { FormEvent } from "react"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import ModalCustom from "../../components/utilities/ModalCustom"
import type { categoryData } from "../../interface/category"

interface ModalAddProps {
    isOpen: boolean
    isEdit: boolean
    obj: categoryData | null
    close: () => void
    onSubmit: (name: string) => void
}

const ModalAdd = ({ isOpen, isEdit, obj, close, onSubmit }: ModalAddProps) => {
    const [name, setName] = useState(obj?.name ?? "")

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit(name)
    }

    return (
        <ModalCustom isOpen={isOpen} close={close} title={isEdit ? "Edit Category" : "New Category"}>
            <form onSubmit={handleSubmit} className="flex flex-col gap-y-4">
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
                    <Button type="button" variant="secondary" onClick={close}>
                        Cancel
                    </Button>
                    <Button type="submit">{isEdit ? "Save changes" : "Create"}</Button>
                </div>
            </form>
        </ModalCustom>
    )
}

export default ModalAdd
