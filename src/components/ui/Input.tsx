import type { ComponentProps } from "react"

interface InputProps extends ComponentProps<'input'> {
    label?: string
    error?: string
}

const Input = ({ label, error, id, className = "", ...props }: InputProps) => {
    return (
        <div className="flex flex-col gap-y-1.5">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={`rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none ${className}`}
                {...props}
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    )
}

export default Input
