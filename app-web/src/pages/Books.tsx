import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { BookDto } from '../types';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY: Partial<BookDto> = { isbn: '', title: '', price: 0 };

export default function Books() {
    const { books, loading, fetchBooks, saveBook, deleteBook } = useAppStore();
    const [form, setForm] = useState<Partial<BookDto>>(EMPTY);
    const [editing, setEditing] = useState(false);
    const [toDelete, setToDelete] = useState<BookDto | null>(null);

    useEffect(() => {
        fetchBooks();
    }, []);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveBook(form, editing);
        setForm(EMPTY);
        setEditing(false);
    };

    const edit = (book: BookDto) => {
        setForm(book);
        setEditing(true);
    };

    return (
        <section>
            <h2>Libros</h2>

            <form className="entity-form" onSubmit={submit}>
                <input
                    placeholder="ISBN"
                    value={form.isbn ?? ''}
                    disabled={editing}
                    onChange={(e) => setForm({ ...form, isbn: e.target.value })}
                    required
                />
                <input
                    placeholder="Título"
                    value={form.title ?? ''}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                />
                <input
                    type="number"
                    step="0.01"
                    placeholder="Precio"
                    value={form.price ?? 0}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    required
                />
                <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
                {editing && (
                    <button type="button" className="btn-secondary" onClick={() => { setForm(EMPTY); setEditing(false); }}>
                        Cancelar
                    </button>
                )}
            </form>

            {!loading && books.length === 0 && <p>No hay libros registrados.</p>}

            <table className="data-table">
                <thead>
                <tr><th>ISBN</th><th>Título</th><th>Precio</th><th>Autores</th><th>Inventario</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                {books.map((b) => (
                    <tr key={b.isbn}>
                        <td>{b.isbn}</td>
                        <td>{b.title}</td>
                        <td>${b.price?.toFixed(2)}</td>
                        <td>{b.authors?.map((a) => a.name).join(', ') || '—'}</td>
                        <td>{b.inventorySold ?? 0} vendidos / {b.inventorySupplied ?? 0} en stock</td>
                        <td>
                            <button onClick={() => edit(b)}>Editar</button>
                            <button className="btn-danger" onClick={() => setToDelete(b)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {toDelete && (
                <ConfirmDialog
                    message={`¿Eliminar el libro "${toDelete.title}"?`}
                    onConfirm={async () => {
                        await deleteBook(toDelete.isbn);
                        setToDelete(null);
                    }}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </section>
    );
}
