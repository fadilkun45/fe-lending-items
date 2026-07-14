import { RouterProvider } from "react-router"
import { ToastContainer } from "react-toastify"
import router from "./router"
import Loading from "./components/utilities/Loading"

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" autoClose={3000} />
      <Loading />
    </>
  )
}

export default App
