import { useState } from "react"
import { useNavigate } from "react-router"
import { ListIcon, SignOutIcon } from "@phosphor-icons/react"
import profileStore from "../../store/ProfileStore"
import { cookies } from "../../utils/cookies"
import { helperFunctions } from "../../utils/helpers"

interface NavbarProps {
    onMenuClick: () => void
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
    const navigate = useNavigate()
    const profile = profileStore((state) => state.profile)
    const clearProfile = profileStore((state) => state.clearProfile)
    const [showDropdown, setShowDropdown] = useState(false)

    const initials = helperFunctions.getSingkatan(profile?.name ?? "?")

    const handleLogout = () => {
        setShowDropdown(false)
        cookies.deleteCookie(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)
        clearProfile()
        navigate("/login")
    }

    return (
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 md:px-6">
            <div className="flex items-center gap-x-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg border border-gray-300 p-2 text-gray-600 hover:bg-gray-50 md:hidden"
                    aria-label="Open menu"
                >
                    <ListIcon size={16} />
                </button>
                <p className="text-lg font-bold text-gray-900 md:hidden">LoanItems</p>
            </div>

            <div className="relative">
                <button
                    onClick={() => setShowDropdown((prev) => !prev)}
                    className="flex items-center gap-x-3 rounded-lg px-2 py-1 hover:bg-gray-50"
                    aria-label="Account menu"
                >
                    <div className="hidden text-right sm:block">
                        <p className="text-sm font-medium text-gray-900">{profile?.name ?? "Guest"}</p>
                        <p className="text-xs text-gray-500">{profile?.email ?? "-"}</p>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-900 text-xs font-semibold text-white">
                        {initials}
                    </div>
                </button>

                {showDropdown && (
                    <>
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setShowDropdown(false)}
                        />
                        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <div className="border-b border-gray-100 px-4 py-3 sm:hidden">
                                <p className="truncate text-sm font-medium text-gray-900">{profile?.name ?? "Guest"}</p>
                                <p className="truncate text-xs text-gray-500">{profile?.email ?? "-"}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex w-full items-center gap-x-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
                            >
                                <SignOutIcon size={16} />
                                Logout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </header>
    )
}

export default Navbar
