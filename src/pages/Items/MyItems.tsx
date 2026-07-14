import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import TablePaginate from "../../components/utilities/TablePaginate"
import { type getItem, type itemData } from "../../interface/item"
import loadingStore from "../../store/LoadingStore"
import ItemsServices from "../../services/items.apis"
import profileStore from "../../store/ProfileStore"

const MyItems = () => {
    const navigate = useNavigate()
    const getProfile = profileStore((state) => state.profile)
    const setLoading = loadingStore((state) => state.setLoading)
    const [showModalDelete, setShowModalDelete] = useState(false)
    const [detailDelete, setDetailDelete] = useState<itemData | null>(null)
    const [paramsFetch, setParamsFetch] = useState<getItem>({
        page: 1,
        page_size: 10,
        data: [],
        total: 10
    })

      const fetchData = (page: number, page_size: number) => {
        setLoading(true)
        ItemsServices.getMyItems(`?ownerId=${getProfile?.id}&page=${page}&page_size=${page_size}`)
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

    useEffect(() => {
        fetchData(paramsFetch.page, paramsFetch.page_size)
    }, [getProfile])




    
    const handleDelete = () => {
        setLoading(true)
        ItemsServices.deleteItem(detailDelete?.id).then(() => {
            toast.success("Item deleted successfully")
            fetchData(paramsFetch.page, paramsFetch.page_size)
        }).finally(() => {
            setLoading(false)
        })
    }

    const columnList = [
        {
            title: "Name",
            cell: (row: itemData) => <span className="font-medium text-gray-900">{row.name}</span>,
        },
        {
            title: "Category",
            cell: (row: itemData) => row.category?.name ?? "-",
        },
        {
            title: "Condition",
            cell: (row: itemData) => row.condition,
        },
        {
            title: "Status",
            cell: (row: itemData) => <Badge status={row.status} />,
        },
        {
            title: "Actions",
            cell: (row: itemData) => (
                <div className="flex gap-x-2">
                    <Button variant="secondary" onClick={() => navigate(`/my-items/${row.id}/edit`)}>
                        Edit
                    </Button>
                    <Button variant="danger" onClick={() => {setDetailDelete(row);setShowModalDelete(true)}}>
                        Delete
                    </Button>
                </div>
            ),
        },
    ]

    return (
        <div className="flex flex-col gap-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-gray-900">My Items</h1>
                    <p className="text-sm text-gray-500">Items you have listed for lending.</p>
                </div>
                <Link to="/my-items/create">
                    <Button>Add Item</Button>
                </Link>
            </div>

            {paramsFetch.total === 0? (
                <EmptyState
                    title="You haven't listed any items yet"
                    description="Add your first item so others can borrow it."
                    action={
                        <Link to="/my-items/create">
                            <Button>Add Item</Button>
                        </Link>
                    }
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
                isOpen={showModalDelete}
                close={() => setShowModalDelete(false)}
                title="Delete item"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setShowModalDelete(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            onClick={handleDelete}
                        >
                            Delete
                        </Button>
                    </>
                }
            >
                <p className="text-sm text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-gray-900">{detailDelete?.name}</span>? This action cannot
                    be undone.
                </p>
            </ModalCustom>
        </div>
    )
}

export default MyItems
