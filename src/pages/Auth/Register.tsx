import { useState } from "react"
import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import { toast } from "react-toastify"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import PasswordInput from "../../components/ui/PasswordInput"
import hero from "../../assets/hero.png"
import UsersServices from "../../services/users.apis"
import loadingStore from "../../store/LoadingStore"

const Register = () => {
    const navigate = useNavigate()
    const setLoading = loadingStore((state) => state.setLoading)

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [confirmError, setConfirmError] = useState("")

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            setConfirmError("Passwords do not match")
            return
        }
        setConfirmError("")
        setLoading(true)

        UsersServices.register({ name, email, password })
            .then(() => {
                toast.success("Account created, please sign in")
                navigate("/login")
            })
            .catch((err) => {
                toast.error(err.response?.data?.message ?? "Registration failed")
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <div className="flex min-h-screen bg-white">
            <div className="hidden flex-1 items-center justify-center bg-gray-50 lg:flex">
                <img src={hero} alt="Illustration" className="max-w-sm" />
            </div>

            <div className="flex flex-1 items-center justify-center p-6">
                <div className="w-full max-w-sm">
                    <p className="text-2xl font-bold text-gray-900">Create account</p>
                    <p className="mt-1 text-sm text-gray-500">
                        Join LoanItems and start sharing items today.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-y-4">
                        <Input
                            id="name"
                            label="Name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            id="email"
                            label="Email"
                            type="email"
                            placeholder="you@mail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <PasswordInput
                            id="password"
                            label="Password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <PasswordInput
                            id="confirm-password"
                            label="Confirm password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => {
                                setConfirmPassword(e.target.value)
                                setConfirmError("")
                            }}
                            error={confirmError}
                            required
                        />
                        <Button type="submit" className="mt-2 w-full">
                            Create account
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link to="/login" className="font-medium text-gray-900 hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register
