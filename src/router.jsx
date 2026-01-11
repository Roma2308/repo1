import Layout from "./Layout/Layout";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Home from "./pages/Home/Home";
import { createBrowserRouter } from "react-router-dom"


export const myRouter = createBrowserRouter([{
    path:"/",
    element:<Layout/>,
    children: [
        {
        path:"/",
        element:<Home/>,
        },
    {
        path:"/about",
        element:<About/>,
    },
    {
        path:"/home",
        element:<Home/>,
    },
    {
        path:"/contact",
        element:<Contact/>,
    },
]
}])