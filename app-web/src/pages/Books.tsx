import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { BookDto } from '../types';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY: Partial<BookDto> = { isbn: '', title: '', price: 0, authors: [] };

export default function Books() {
    // 1. Extraemos 'authors' y 'fetchAuthors' del estado global de Zustand
    const { books, authors, loading, fetchBooks, fetchAuthors, saveBook, deleteBook } = useAppStore();
    const [form, setForm] = useState<Partial<BookDto>>(EMPTY);
    const [editing, setEditing] = useState(false);
    const [toDelete, setToDelete] = useState<BookDto | null>(null);

    // Estado local para controlar el requerimiento de "Ver Detalle"
    const [selectedBook, setSelectedBook] = useState<BookDto | null>(null);

    useEffect(() => {
        fetchBooks();
        fetchAuthors(); // Carga los autores de la BD para tenerlos listos en el formulario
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
        setSelectedBook(null); // Cierra el detalle si se va a editar
    };

    // Manejador del cambio en el selector de autores
    const handleAuthorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        // Obtenemos los IDs numéricos seleccionados en el <select>
        const selectedIds = Array.from(e.target.selectedOptions, (option) => Number(option.value));

        // Filtramos y mapeamos garantizando que cumpla con la interfaz AuthorDto
        const selectedAuthors = authors
            .filter((a) => a.id !== undefined && selectedIds.includes(a.id))
            .map((a) => ({
                id: a.id!, // El modificador ! le asegura a TS que el id no es undefined
                name: a.name
            }));

        setForm({ ...form, authors: selectedAuthors });
    };

    return (
        <section>
            <h2>Libros</h2>

            {/* SECCIÓN REQUERIMIENTO 6.2: Ver Detalle */}
            {selectedBook && (
                <div className="card" style={{ textAlign: 'left', marginBottom: '1.5rem', borderLeft: '4px solid #2b6cb0' }}>
                    <h3>Detalle del Libro</h3>
                    <p><strong>ISBN:</strong> {selectedBook.isbn}</p>
                    <p><strong>Título:</strong> {selectedBook.title}</p>
                    <p><strong>Precio:</strong> ${selectedBook.price?.toFixed(2)}</p>
                    <p><strong>Autores:</strong> {selectedBook.authors?.map((a) => a.name).join(', ') || 'Sin autor asignado'}</p>
                    <p><strong>Inventario Vendido:</strong> {selectedBook.inventorySold ?? 0} unidades</p>
                    <p><strong>Inventario en Stock:</strong> {selectedBook.inventorySupplied ?? 0} unidades</p>
                    <button className="btn-secondary" onClick={() => setSelectedBook(null)}>Cerrar Detalle</button>
                </div>
            )}

            {/* FORMULARIO ACTUALIZADO: CRUD de Libros con Autores */}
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

                {/* Dropdown de Autores */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '14px', fontWeight: '500' }}>Seleccionar Autor(es):</label>
                    <select
                        multiple
                        style={{ padding: '0.4rem', borderRadius: '4px', border: '1px solid #ccc', minWidth: '180px' }}
                        value={form.authors?.map((a) => String(a.id)) ?? []}
                        onChange={handleAuthorChange}
                        required
                    >
                        {authors.map((a) => (
                            <option key={a.id} value={a.id}>
                                {a.name}
                            </option>
                        ))}
                    </select>
                    <small style={{ color: '#666' }}>Mantén Ctrl (o Cmd) para elegir varios autores.</small>
                </div>

                <div style={{ marginTop: 'auto' }}>
                    <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
                    {editing && (
                        <button type="button" className="btn-secondary" onClick={() => { setForm(EMPTY); setEditing(false); }}>
                            Cancelar
                        </button>
                    )}
                </div>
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
                            {/* Botón añadido para cumplir el requerimiento de Ver Detalle */}
                            <button className="btn-secondary" onClick={() => { setSelectedBook(b); setEditing(false); setForm(EMPTY); }}>Ver</button>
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
                        if (selectedBook?.isbn === toDelete.isbn) setSelectedBook(null); // Limpia el detalle si se elimina el libro activo
                    }}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </section>
    );
}