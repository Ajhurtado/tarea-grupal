import axios from 'axios';

const AUTHORS_BASE = import.meta.env.VITE_AUTHORS_API_URL ?? '/app-authors';
const BOOKS_BASE = import.meta.env.VITE_BOOKS_API_URL ?? '/app-books';
const CUSTOMERS_BASE = import.meta.env.VITE_CUSTOMERS_API_URL ?? '/app-customers';

function buildClient(baseURL: string) {
    const client = axios.create({ baseURL, timeout: 8000 });

    client.interceptors.response.use(
        (response) => response,
        (error) => {
            const message =
                error?.response?.data?.message ||
                error?.response?.statusText ||
                error?.message ||
                'Error de red desconocido';
            return Promise.reject(new Error(message));
        }
    );

    return client;
}

export const authorsApi = buildClient(AUTHORS_BASE);
export const booksApi = buildClient(BOOKS_BASE);
export const customersApi = buildClient(CUSTOMERS_BASE);
