import { useState } from "react"
import { Outlet } from "react-router"
import Sidebar from "./Sidebar"
import Navbar from "./Navbar"
import AuthGuard from "./AuthGuard"

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <AuthGuard>
            <div className="flex min-h-screen bg-gray-50">
                <Sidebar isOpen={sidebarOpen} close={() => setSidebarOpen(false)} />
                <main className="min-w-0 flex-1">
                    <Navbar onMenuClick={() => setSidebarOpen(true)} />
                    <div className="mx-auto max-w-6xl p-4 md:p-6">
                        <Outlet />
                    </div>
                </main>
            </div>
        </AuthGuard>
    )
}

export default Layout
