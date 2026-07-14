import { createBrowserRouter, Navigate } from "react-router"
import Layout from "./components/Layout/Layout"
import Login from "./pages/Auth/Login"
import Register from "./pages/Auth/Register"
import ItemsList from "./pages/Items/ItemsList"
import ItemDetail from "./pages/Items/ItemDetail"
import MyItems from "./pages/Items/MyItems"
import ItemForm from "./pages/Items/ItemForm"
import Categories from "./pages/Categories/Categories"
import MyLoans from "./pages/Loans/MyLoans"

const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/",
        element: <Layout />,
        children: [
            { index: true, element: <Navigate to="/items" replace /> },
            { path: "items", element: <ItemsList /> },
            { path: "items/:id", element: <ItemDetail /> },
            { path: "my-items", element: <MyItems /> },
            { path: "my-items/create", element: <ItemForm /> },
            { path: "my-items/:id/edit", element: <ItemForm /> },
            { path: "categories", element: <Categories /> },
            { path: "loans", element: <MyLoans /> },
        ],
    },
])

export default router
