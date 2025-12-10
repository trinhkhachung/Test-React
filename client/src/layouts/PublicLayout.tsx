import { Outlet } from 'react-router-dom'
import AppHeader from '../components/Header'
import Footer from '#/components/Footer'

function PublicLayout() {
    return (
        <div className="layout public-layout">

            <AppHeader />
            <main className="layout__main">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default PublicLayout