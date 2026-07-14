import { useState } from "react"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import TablePaginate from "../../components/utilities/TablePaginate"
import { dummyCategories } from "../../data/dummy"
import type { categoryData } from "../../interface/category"
import ModalAdd from "./ModalAdd"

const Categories = () => {
    const [showModalAdd, setShowModalAdd] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [detailData, setDetailData] = useState<categoryData | null>(null)
    const [deleteTarget, setDeleteTarget] = useState<categoryData | null>(null)

    const handleEdit = (row: categoryData) => {
        setIsEdit(true)
        setDetailData(row)
        setShowModalAdd(true)
    }

    const handleSubmit = () => {
        setShowModalAdd(false)
        toast.success(isEdit ? "Category updated" : "Category created")
    }

    const columnList = [
        {
            title: "Name",
            cell: (row: categoryData) => <span className="font-medium text-gray-900">{row.name}</span>,
        },
        {
            title: "Owner",
            cell: (row: categoryData) => row.user?.name ?? "-",
        },
        {
            title: "Created",
            cell: (row: categoryData) => dayjs(row.created_at).format("DD MMM YYYY"),
        },
        {
            title: "Actions",
            cell: (row: categoryData) => (
                <div className="flex gap-x-2">
                    <Button variant="secondary" onClick={() => handleEdit(row)}>
                        Edit
                    </Button>
                    <Button variant="danger" onClick={() => setDeleteTarget(row)}>
                        Delete
                    </Button>
                </div>
            ),
        },
    ]

    return (
        <div className="flex flex-col gap-y-6">
            {showModalAdd && (
                <ModalAdd
                    isOpen={showModalAdd}
                    isEdit={isEdit}
                    obj={detailData}
                    close={() => setShowModalAdd(false)}
                    onSubmit={handleSubmit}
                />
            )}

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">Categories</h1>
                    <p className="text-sm text-gray-500">Manage categories for your items.</p>
                </div>
                <Button
                    onClick={() => {
                        setShowModalAdd(true)
                        setIsEdit(false)
                        setDetailData(null)
                    }}
                >
                    Add Category
                </Button>
            </div>

            {dummyCategories.length === 0 ? (
                <EmptyState
                    title="No categories yet"
                    description="Create a category to organize your items."
                />
            ) : (
                <TablePaginate
                    data={dummyCategories}
                    columns={columnList}
                    page={1}
                    pageSize={10}
                    total={dummyCategories.length}
                />
            )}

            <ModalCustom
                isOpen={deleteTarget !== null}
                close={() => setDeleteTarget(null)}
                title="Delete category"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            onClick={() => {
                                setDeleteTarget(null)
                                toast.success("Category deleted")
                            }}
                        >
                            Delete
                        </Button>
                    </>
                }
            >
                <p className="text-sm text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-gray-900">{deleteTarget?.name}</span>? Items in this
                    category will become uncategorized.
                </p>
            </ModalCustom>
        </div>
    )
}

export default Categories
