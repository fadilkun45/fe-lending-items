import { useEffect, useState } from "react"
import dayjs from "dayjs"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import TablePaginate from "../../components/utilities/TablePaginate"
import type { categoryData, getCategory } from "../../interface/category"
import ModalAdd from "./ModalAdd"
import CategoriesServices from "../../services/categories.apis"
import loadingStore from "../../store/LoadingStore"

const Categories = () => {
    const [showModalAdd, setShowModalAdd] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [detailData, setDetailData] = useState<categoryData | null>(null)
    const [deleteTarget, setDeleteTarget] = useState<categoryData | null>(null)
    const [deleting, setDeleting] = useState(false)
    const setLoading = loadingStore((state) => state.setLoading)
    const [paramsFetch, setParamsFetch] = useState<getCategory>({
        page: 1,
        page_size: 10,
        data: [],
        total: 0,
    })

    const handleEdit = (row: categoryData) => {
        setIsEdit(true)
        setDetailData(row)
        setShowModalAdd(true)
    }

    const fetchData = (page: number, page_size: number) => {
        setLoading(true)
        CategoriesServices.getCategories(`?page=${page}&page_size=${page_size}`)
            .then((res) => {
                setParamsFetch(res)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleChange = (page: number) => {
        fetchData(page, paramsFetch.page_size)
    }

    const handleSubmit = () => {
        setShowModalAdd(false)
        fetchData(paramsFetch.page, paramsFetch.page_size)
    }

    const handleDelete = () => {
        if (!deleteTarget) return
        setDeleting(true)
        CategoriesServices.deleteCategories(String(deleteTarget.id))
            .then(() => {
                toast.success("Category deleted")
                setDeleteTarget(null)
                fetchData(paramsFetch.page, paramsFetch.page_size)
            })
            .catch(() => {
                toast.error("Failed to delete category")
            })
            .finally(() => {
                setDeleting(false)
            })
    }

    useEffect(() => {
        setLoading(true)
        fetchData(paramsFetch.page, paramsFetch.page_size)
    }, [])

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

            {paramsFetch.total === 0 ? (
                <EmptyState
                    title="No categories yet"
                    description="Create a category to organize your items."
                />
            ) : (
                <TablePaginate
                    data={paramsFetch.data}
                    columns={columnList}
                    page={paramsFetch.page}
                    pageSize={paramsFetch.page_size}
                    total={paramsFetch.total}
                    onChangePage={handleChange}
                />
            )}

            <ModalCustom
                isOpen={deleteTarget !== null}
                close={() => setDeleteTarget(null)}
                title="Delete category"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setDeleteTarget(null)} disabled={deleting}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={handleDelete} disabled={deleting}>
                            {deleting ? "Deleting..." : "Delete"}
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
