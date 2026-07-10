import { createBrowserRouter, RouterProvider } from "react-router"


const App = () => {

  const router = [
    {
      path: '/',
      element: "Hello world"
    }
  ]

  return (
    <div>
      <RouterProvider router={createBrowserRouter(router)} />
    </div>
  )
}

export default App