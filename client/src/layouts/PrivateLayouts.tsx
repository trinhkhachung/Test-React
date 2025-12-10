import { NavLink, Outlet } from 'react-router-dom'

function PrivateLayouts() {
    return (
        <div className="layout private-layout">
            <header className="layout__header">
                <div className="layout__brand">Private Header</div>
                <nav className="layout__nav">
                    <NavLink
                        to="/dashboard"
                        end
                        className={({ isActive }: { isActive: boolean }) =>
                            isActive ? 'active' : undefined
                        }
                    >
                        Dashboard
                    </NavLink>
                </nav>
            </header>

            <main className="layout__main">
                <Outlet />
            </main>

            <footer className="layout__footer">Private Footer</footer>
        </div>
    )
}

export default PrivateLayouts