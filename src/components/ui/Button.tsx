import type { ComponentProps } from "react"

interface ButtonProps extends ComponentProps<'button'> {
    variant?: 'primary' | 'secondary' | 'danger'
}

const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-700",
    secondary: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
    danger: "bg-red-600 text-white hover:bg-red-500",
}

const Button = ({ variant = 'primary', className = "", ...props }: ButtonProps) => {
    return (
        <button
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
            {...props}
        />
    )
}

export default Button
