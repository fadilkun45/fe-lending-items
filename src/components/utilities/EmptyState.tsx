import type { ReactNode } from "react"

interface EmptyStateProps {
    title: string
    description?: string
    action?: ReactNode
}

const EmptyState = ({ title, description, action }: EmptyStateProps) => {
    return (
        <div className="flex flex-col items-center justify-center gap-y-2 rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-gray-900">{title}</p>
            {description && <p className="text-sm text-gray-500">{description}</p>}
            {action && <div className="mt-2">{action}</div>}
        </div>
    )
}

export default EmptyState
