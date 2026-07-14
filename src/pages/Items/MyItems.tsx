import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import EmptyState from "../../components/utilities/EmptyState"
import ModalCustom from "../../components/utilities/ModalCustom"
import TablePaginate from "../../components/utilities/TablePaginate"
import { currentUser, dummyItems } from "../../data/dummy"
import type { itemData } from "../../interface/item"

const MyItems = () => {
    const navigate = useNavigate()
    const [deleteTarget, setDeleteTarget] = useState<itemData | null>(null)

    const myItems = dummyItems.filter((item) => item.owner_id === currentUser.id)

    const columnList = [
        {
            title: "Name",
            cell: (row: itemData) => <span className="font-medium text-gray-900">{row.name}</span>,
        },
        {
            title: "Serial",
            cell: (row: itemData) => row.serial_no,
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
                    <Button variant="danger" onClick={() => setDeleteTarget(row)}>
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

            {myItems.length === 0 ? (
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
                    data={myItems}
                    columns={columnList}
                    page={1}
                    pageSize={10}
                    total={myItems.length}
                />
            )}

            <ModalCustom
                isOpen={deleteTarget !== null}
                close={() => setDeleteTarget(null)}
                title="Delete item"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            onClick={() => {
                                toast.success(`"${deleteTarget?.name}" deleted`)
                                setDeleteTarget(null)
                            }}
                        >
                            Delete
                        </Button>
                    </>
                }
            >
                <p className="text-sm text-gray-600">
                    Are you sure you want to delete{" "}
                    <span className="font-medium text-gray-900">{deleteTarget?.name}</span>? This action cannot
                    be undone.
                </p>
            </ModalCustom>
        </div>
    )
}

export default MyItems
