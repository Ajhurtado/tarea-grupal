import { NavLink, Outlet } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Layout() {
    const { loading, error, clearError } = useAppStore();

    return (
        <div className="app-shell">
            <header className="topbar">
                <h1> Books App</h1>
                <nav>
                    <NavLink to="/" end>Dashboard</NavLink>
                    <NavLink to="/authors">Autores</NavLink>
                    <NavLink to="/books">Libros</NavLink>
                    <NavLink to="/customers">Clientes</NavLink>
                </nav>
            </header>

            {loading && <div className="loading-bar" role="status">Cargando…</div>}

            {error && (
                <div className="toast-error" role="alert">
                    <span>{error}</span>
                    <button onClick={clearError}>✕</button>
                </div>
            )}

            <main>
                <Outlet />
            </main>
        </div>
    );
}
