import { useEffect, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import type { Customer } from '../types';
import ConfirmDialog from '../components/ConfirmDialog';

const EMPTY: Customer = { firstName: '', lastName: '', email: '', phone: '', address: '' };

export default function Customers() {
    const { customers, loading, fetchCustomers, saveCustomer, deleteCustomer } = useAppStore();
    const [form, setForm] = useState<Customer>(EMPTY);
    const [editing, setEditing] = useState(false);
    const [toDelete, setToDelete] = useState<Customer | null>(null);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        await saveCustomer(form);
        setForm(EMPTY);
        setEditing(false);
    };

    const edit = (customer: Customer) => {
        setForm(customer);
        setEditing(true);
    };

    return (
        <section>
            <h2>Clientes</h2>

            <form className="entity-form" onSubmit={submit}>
                <input placeholder="Nombres" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
                <input placeholder="Apellidos" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
                <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <input placeholder="Teléfono" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <input placeholder="Dirección" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                <button type="submit">{editing ? 'Actualizar' : 'Crear'}</button>
                {editing && (
                    <button type="button" className="btn-secondary" onClick={() => { setForm(EMPTY); setEditing(false); }}>
                        Cancelar
                    </button>
                )}
            </form>

            {!loading && customers.length === 0 && <p>No hay clientes registrados.</p>}

            <table className="data-table">
                <thead>
                <tr><th>ID</th><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Dirección</th><th>Acciones</th></tr>
                </thead>
                <tbody>
                {customers.map((c) => (
                    <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.firstName} {c.lastName}</td>
                        <td>{c.email}</td>
                        <td>{c.phone}</td>
                        <td>{c.address}</td>
                        <td>
                            <button onClick={() => edit(c)}>Editar</button>
                            <button className="btn-danger" onClick={() => setToDelete(c)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {toDelete && (
                <ConfirmDialog
                    message={`¿Eliminar al cliente "${toDelete.firstName} ${toDelete.lastName}"?`}
                    onConfirm={async () => {
                        if (toDelete.id) await deleteCustomer(toDelete.id);
                        setToDelete(null);
                    }}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </section>
    );
}
