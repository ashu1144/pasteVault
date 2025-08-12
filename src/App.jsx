import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./components/Home"
import Paste from "./components/Paste"
import ViewPaste from "./components/ViewPaste"
import Navbar from "./components/Navbar"
import "./App.css";


const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <div className="home border-2 border-gray-500 max-w-[1280px] mx-auto mt-5 round rounded-3xl min-h-[100px] ">
          <Navbar/>
          <Home/>
      </div >
       <div className="float-right px-5">
       created by 🩷 Ashan
       </div>
      </div>
    },
    {
      path:"/pastes",
      element: <div className="border-2 border-gray-500 max-w-[1280px] mx-auto mt-5 round rounded-3xl">
      <Navbar/>
      <Paste/>
    </div>
    },
    {
      path:"/pastes/:id",
      element: <div >
      <Navbar/>
      <ViewPaste/>
    </div>,
    }
  ]
)

function App() {

  return (
    <RouterProvider router={router}/>
  )
}

export default App
