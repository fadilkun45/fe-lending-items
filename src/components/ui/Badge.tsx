import type { ItemStatus } from "../../interface/item"
import type { LoanStatus } from "../../interface/loan"

interface BadgeProps {
    status: ItemStatus | LoanStatus
}

const colors: Record<ItemStatus | LoanStatus, string> = {
    AVAILABLE: "bg-green-100 text-green-800",
    BORROWED: "bg-amber-100 text-amber-800",
    SUSPEND: "bg-gray-200 text-gray-700",
    REMOVE: "bg-red-100 text-red-800",
    ACTIVE: "bg-amber-100 text-amber-800",
    RETURNED: "bg-green-100 text-green-800",
}

const Badge = ({ status }: BadgeProps) => {
    return (
        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[status]}`}>
            {status}
        </span>
    )
}

export default Badge
