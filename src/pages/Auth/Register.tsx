import { useState } from "react"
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

    const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" })
    const [confirmError, setConfirmError] = useState("")

    const handleChange = (key: keyof typeof form, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }))
        if (key === "confirmPassword") setConfirmError("")
    }

    const handleSubmit = () => {
        if (form.password !== form.confirmPassword) {
            setConfirmError("Passwords do not match")
            return
        }
        setConfirmError("")
        setLoading(true)

        UsersServices.register({ name: form.name, email: form.email, password: form.password })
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

                    <div className="mt-8 flex flex-col gap-y-4">
                        <Input
                            id="name"
                            label="Name"
                            type="text"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            required
                        />
                        <Input
                            id="email"
                            label="Email"
                            type="email"
                            placeholder="you@mail.com"
                            value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            required
                        />
                        <PasswordInput
                            id="password"
                            label="Password"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={(e) => handleChange("password", e.target.value)}
                            required
                        />
                        <PasswordInput
                            id="confirm-password"
                            label="Confirm password"
                            placeholder="••••••••"
                            value={form.confirmPassword}
                            onChange={(e) => handleChange("confirmPassword", e.target.value)}
                            error={confirmError}
                            required
                        />
                        <Button type="button" onClick={handleSubmit} className="mt-2 w-full">
                            Create account
                        </Button>
                    </div>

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
