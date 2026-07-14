import { useState } from "react"
import type { ComponentProps } from "react"
import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react"

interface PasswordInputProps extends Omit<ComponentProps<'input'>, 'type'> {
    label?: string
    error?: string
}

const PasswordInput = ({ label, error, id, className = "", ...props }: PasswordInputProps) => {
    const [visible, setVisible] = useState(false)

    return (
        <div className="flex flex-col gap-y-1.5">
            {label && (
                <label htmlFor={id} className="text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    id={id}
                    type={visible ? "text" : "password"}
                    className={`w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden ${className}`}
                    {...props}
                />
                <button
                    type="button"
                    onClick={() => setVisible((prev) => !prev)}
                    className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-600"
                    aria-label={visible ? "Hide password" : "Show password"}
                    tabIndex={-1}
                >
                    {visible ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
                </button>
            </div>
            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    )
}

export default PasswordInput
