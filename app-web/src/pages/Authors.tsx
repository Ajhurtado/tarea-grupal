import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { Author } from '../types';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY: Author = { name: '' };

export default function Authors() {
    const { authors, loading, fetchAuthors, saveAuthor, deleteAuthor } = useAppStore();
    const [form, setForm] = useState<Author>(EMPTY);
    const [editing, setEditing] = useState(false);
    const [toDelete, setToDelete] = useState<Author | null>(null);

    useEffect(() => {
        fetchAuthors();
    }, []);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveAuthor(form);
        setForm(EMPTY);
        setEditing(false);
    };

    const edit = (author: Author) => {
        setForm(author);
        setEditing(true);
    };

    return (
        <section>
            <h2>Autores</h2>

            <form className="entity-form" onSubmit={submit}>
                <input
                    placeholder="Nombre del autor"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                />
                <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
                {editing && (
                    <button type="button" className="btn-secondary" onClick={() => { setForm(EMPTY); setEditing(false); }}>
                        Cancelar
                    </button>
                )}
            </form>

            {!loading && authors.length === 0 && <p>No hay autores registrados.</p>}

            <table className="data-table">
                <thead>
                <tr><th>ID</th><th>Nombre</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                {authors.map((a) => (
                    <tr key={a.id}>
                        <td>{a.id}</td>
                        <td>{a.name}</td>
                        <td>
                            <button onClick={() => edit(a)}>Editar</button>
                            <button className="btn-danger" onClick={() => setToDelete(a)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {toDelete && (
                <ConfirmDialog
                    message={`¿Eliminar al autor "${toDelete.name}"?`}
                    onConfirm={async () => {
                        if (toDelete.id) await deleteAuthor(toDelete.id);
                        setToDelete(null);
                    }}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </section>
    );
}
