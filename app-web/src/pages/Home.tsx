import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Home() {
    const { authors, books, customers, fetchAuthors, fetchBooks, fetchCustomers } = useAppStore();

    useEffect(() => {
        fetchAuthors();
        fetchBooks();
        fetchCustomers();
    }, []);

    return (
        <section className="dashboard">
            <h2>Dashboard</h2>
            <div className="cards">
                <Link to="/authors" className="card">
                    <span className="card-number">{authors.length}</span>
                    <span>Autores</span>
                </Link>
                <Link to="/books" className="card">
                    <span className="card-number">{books.length}</span>
                    <span>Libros</span>
                </Link>
                <Link to="/customers" className="card">
                    <span className="card-number">{customers.length}</span>
                    <span>Clientes</span>
                </Link>
            </div>
        </section>
    );
}
