import { NavLink } from "react-router"
import { MagnifyingGlassIcon, PackageIcon, TagIcon, HandCoinsIcon, XIcon } from "@phosphor-icons/react"

interface SidebarProps {
    isOpen: boolean
    close: () => void
}

const navItems = [
    { to: "/items", label: "Browse Items", icon: MagnifyingGlassIcon },
    { to: "/my-items", label: "My Items", icon: PackageIcon },
    { to: "/categories", label: "Categories", icon: TagIcon },
    { to: "/loans", label: "My Loans", icon: HandCoinsIcon },
]

const Sidebar = ({ isOpen, close }: SidebarProps) => {
    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-gray-900/50 md:hidden"
                    onClick={close}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-gray-200 bg-white transition-transform md:sticky md:top-0 md:translate-x-0 ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex items-center justify-between px-6 py-5">
                    <div>
                        <p className="text-lg font-bold text-gray-900">LoanItems</p>
                        <p className="text-xs text-gray-500">P2P item lending</p>
                    </div>
                    <button
                        onClick={close}
                        className="text-gray-400 hover:text-gray-600 md:hidden"
                        aria-label="Close menu"
                    >
                        <XIcon size={18} />
                    </button>
                </div>

                <nav className="flex flex-1 flex-col gap-y-1 px-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={close}
                            className={({ isActive }) =>
                                `flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                                    isActive
                                        ? "bg-gray-100 font-medium text-gray-900"
                                        : "text-gray-600 hover:bg-gray-50"
                                }`
                            }
                        >
                            <item.icon size={18} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    )
}

export default Sidebar
