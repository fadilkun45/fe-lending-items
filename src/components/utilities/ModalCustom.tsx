import type { ReactNode } from "react"
import { XIcon } from "@phosphor-icons/react"

interface ModalCustomProps {
    isOpen: boolean
    close: () => void
    title: string
    children: ReactNode
    footer?: ReactNode
}

const ModalCustom = ({ isOpen, close, title, children, footer }: ModalCustomProps) => {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/50" onClick={close} />
            <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                    <button
                        onClick={close}
                        className="text-gray-400 hover:text-gray-600"
                        aria-label="Close"
                    >
                        <XIcon size={18} />
                    </button>
                </div>
                <div className="mt-4">{children}</div>
                {footer && <div className="mt-6 flex justify-end gap-x-3">{footer}</div>}
            </div>
        </div>
    )
}

export default ModalCustom
