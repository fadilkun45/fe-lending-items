import { useEffect } from "react"
import type { ReactNode } from "react"
import { Navigate } from "react-router"
import { cookies } from "../../utils/cookies"
import UsersServices from "../../services/users.apis"
import profileStore from "../../store/ProfileStore"

interface AuthGuardProps {
    children: ReactNode
}

const AuthGuard = ({ children }: AuthGuardProps) => {
    const token = cookies.getCookie(import.meta.env.VITE_APP_BEARER_TOKEN_KEY)
    const profile = profileStore((state) => state.profile)
    const setProfile = profileStore((state) => state.setProfile)

    useEffect(() => {
        if (token && !profile) {
            UsersServices.getMe()
                .then((user) => setProfile(user))
                .catch(() => {
                   
                })
        }
    }, [])

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return <>{children}</>
}

export default AuthGuard
