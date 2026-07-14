import { useEffect, useState } from "react"
import { Link } from "react-router"
import Badge from "../../components/ui/Badge"
import EmptyState from "../../components/utilities/EmptyState"
import ItemsServices from "../../services/items.apis"
import loadingStore from "../../store/LoadingStore"
import type { getItem, itemData } from "../../interface/item"
import TablePaginate from "../../components/utilities/TablePaginate"
import Button from "../../components/ui/Button"

const PAGE_SIZE = 12

const ItemsList = () => {
    const setLoading = loadingStore((state) => state.setLoading)

    const [paramsFetch, setParamsFetch] = useState<getItem>({
        page: 1,
        page_size: PAGE_SIZE,
        total: 0,
        data: [],
    })


    const fetchData = (page: number, page_size: number) => {
        setLoading(true)
        ItemsServices.getItems(`?page=${page}&page_size=${page_size}`)
            .then((res) => {
                console.log(res)
                setParamsFetch(res)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleChange = (page: number) => {
        fetchData(page, 10)
    }

    useEffect(() => {
        fetchData(paramsFetch.page, paramsFetch.page_size)
    }, [])


    const columnList = [
        {
            title: "Name",
            cell: (row: itemData) => row.name,
        },
        {
            title: "Serial No",
            cell: (row: itemData) => row.serial_no,
        },
        {
            title: "Category",
            cell: (row: itemData) => row.category?.name,
        },
        {
            title: "Status",
            cell: (row: itemData) => <Badge status={row.status} />,
        },
        {
            title: "Owner",
            cell: (row: itemData) => row.owner?.name,
        },
        {
            title: "Actions",
            cell: (row: itemData) => (
                <div className="flex gap-x-2">
                    <Link to={`/items/${row.id}`}>
                        <Button type="button" variant="secondary">
                            View
                        </Button>
                    </Link>
                </div>
            ),
        },
    ]



    return (
        <div className="flex flex-col gap-y-6">
            <div>
                <h1 className="text-xl font-semibold text-gray-900">Browse Items</h1>
                <p className="text-sm text-gray-500">Find items shared by other people.</p>
            </div>

            {
                paramsFetch.total === 0 ? <EmptyState
                    title="No items found"
                    description="There are no items to browse right now."
                /> :
                    <TablePaginate
                        data={paramsFetch.data}
                        columns={columnList}
                        page={paramsFetch.page}
                        pageSize={paramsFetch.page_size}
                        total={paramsFetch.total}
                        onChangePage={handleChange}
                    />
            }


        </div>
    )
}

export default ItemsList
