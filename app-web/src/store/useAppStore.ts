import { create } from 'zustand';
import type { Author, BookDto, Customer } from '../types';
import { authorsService } from '../services/authorsService';
import { booksService } from '../services/booksService';
import { customersService } from '../services/customersService';

interface AppState {
    authors: Author[];
    books: BookDto[];
    customers: Customer[];
    loading: boolean;
    error: string | null;

    fetchAuthors: () => Promise<void>;
    fetchBooks: () => Promise<void>;
    fetchCustomers: () => Promise<void>;

    saveAuthor: (author: Author) => Promise<void>;
    deleteAuthor: (id: number) => Promise<void>;

    saveBook: (book: Partial<BookDto>, isEdit: boolean) => Promise<void>;
    deleteBook: (isbn: string) => Promise<void>;

    saveCustomer: (customer: Customer) => Promise<void>;
    deleteCustomer: (id: number) => Promise<void>;

    clearError: () => void;
}

async function guarded<T>(set: (s: Partial<AppState>) => void, action: () => Promise<T>) {
    set({ loading: true, error: null });
    try {
        return await action();
    } catch (err) {
        set({ error: err instanceof Error ? err.message : 'Error inesperado' });
        return undefined;
    } finally {
        set({ loading: false });
    }
}

export const useAppStore = create<AppState>((set, get) => ({
    authors: [],
    books: [],
    customers: [],
    loading: false,
    error: null,

    fetchAuthors: async () => {
        const data = await guarded(set, authorsService.list);
        if (data) set({ authors: data });
    },
    fetchBooks: async () => {
        const data = await guarded(set, booksService.list);
        if (data) set({ books: data });
    },
    fetchCustomers: async () => {
        const data = await guarded(set, customersService.list);
        if (data) set({ customers: data });
    },

    saveAuthor: async (author) => {
        await guarded(set, () =>
            author.id ? authorsService.update(author.id, author) : authorsService.create(author)
        );
        await get().fetchAuthors();
    },
    deleteAuthor: async (id) => {
        await guarded(set, () => authorsService.remove(id));
        await get().fetchAuthors();
    },

    saveBook: async (book, isEdit) => {
        await guarded(set, () =>
            isEdit && book.isbn ? booksService.update(book.isbn, book) : booksService.create(book)
        );
        await get().fetchBooks();
    },
    deleteBook: async (isbn) => {
        await guarded(set, () => booksService.remove(isbn));
        await get().fetchBooks();
    },

    saveCustomer: async (customer) => {
        await guarded(set, () =>
            customer.id ? customersService.update(customer.id, customer) : customersService.create(customer)
        );
        await get().fetchCustomers();
    },
    deleteCustomer: async (id) => {
        await guarded(set, () => customersService.remove(id));
        await get().fetchCustomers();
    },

    clearError: () => set({ error: null }),
}));
