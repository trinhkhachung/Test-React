import { createBrowserRouter } from 'react-router-dom'
import App from '../App'
import PublicLayout from '../layouts/PublicLayout'
import PrivateLayouts from '../layouts/PrivateLayouts'
import Home from '../pages/homepage/Home'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                element: <PublicLayout />,
                children: [
                    {
                        index: true,
                        element: <Home />,
                    },
                ],
            },
            {
                path: '/dashboard',
                element: <PrivateLayouts />,
                children: [
                    {
                        index: true,
                        element: <div>Private dashboard</div>,
                    },
                ],
            },
        ],
    },
])

export default router

