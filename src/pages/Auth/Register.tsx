import type { FormEvent } from "react"
import { Link, useNavigate } from "react-router"
import Button from "../../components/ui/Button"
import Input from "../../components/ui/Input"
import hero from "../../assets/hero.png"

const Register = () => {
    const navigate = useNavigate()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        navigate("/login")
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
                        <Input id="name" label="Name" type="text" placeholder="Your name" required />
                        <Input id="email" label="Email" type="email" placeholder="you@mail.com" required />
                        <Input id="password" label="Password" type="password" placeholder="••••••••" required />
                        <Input id="confirm-password" label="Confirm password" type="password" placeholder="••••••••" required />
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
