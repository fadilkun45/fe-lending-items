import type { ReactNode } from "react"

interface Column<T> {
    title: string
    cell: (row: T, index: number) => ReactNode
}

interface TablePaginateProps<T> {
    data: T[]
    columns: Column<T>[]
    page: number
    pageSize: number
    total: number
    onChangePage?: (page: number) => void
}

const TablePaginate = <T,>({ data, columns, page, pageSize, total, onChangePage }: TablePaginateProps<T>) => {
    const totalPages = Math.max(1, Math.ceil(total / pageSize))

    return (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            {/* Desktop: table */}
            <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                            {columns.map((col) => (
                                <th key={col.title} className="px-4 py-3 font-medium">
                                    {col.title}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                        {data.map((row, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                                {columns.map((col) => (
                                    <td key={col.title} className="px-4 py-3">
                                        {col.cell(row, i)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile: card list */}
            <div className="divide-y divide-gray-100 md:hidden">
                {data.map((row, i) => (
                    <div key={i} className="flex flex-col gap-y-2 p-4">
                        {columns.map((col) => (
                            <div key={col.title} className="flex items-center justify-between gap-x-3">
                                <p className="text-xs uppercase text-gray-400">{col.title}</p>
                                <div className="text-right text-sm text-gray-700">{col.cell(row, i)}</div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 text-sm text-gray-600">
                <p>
                    Page {page} of {totalPages} — {total} total
                </p>
                <div className="flex gap-x-2">
                    <button
                        disabled={page <= 1}
                        onClick={() => onChangePage?.(page - 1)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Prev
                    </button>
                    <button
                        disabled={page >= totalPages}
                        onClick={() => onChangePage?.(page + 1)}
                        className="rounded-lg border border-gray-300 px-3 py-1.5 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TablePaginate
