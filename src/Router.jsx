import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import About from './sections/About'
import Contact from './sections/Contact'
import OutletComponent from './components/OutletComponent'

const router = createBrowserRouter([
    {
        path: '/',
        element: <OutletComponent />,
        children: [
            {
                index: 'true',
                element: <Home />
            },
            {
                path: '/about',
                element: <About />
            },
            {
                path: '/contact',
                element: <Contact />
            }
        ]
    },
]);

const Router = () => {
    return <RouterProvider router={router} />
}

export default Router