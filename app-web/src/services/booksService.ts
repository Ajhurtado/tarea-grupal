import { booksApi } from './api';
import type { BookDto } from '../types';

export const booksService = {
    list: () => booksApi.get<BookDto[]>('/books').then((r) => r.data),
    get: (isbn: string) => booksApi.get<BookDto>(`/books/${isbn}`).then((r) => r.data),
    create: (book: Partial<BookDto>) => booksApi.post<BookDto>('/books', book).then((r) => r.data),
    update: (isbn: string, book: Partial<BookDto>) =>
        booksApi.put<BookDto>(`/books/${isbn}`, book).then((r) => r.data),
    remove: (isbn: string) => booksApi.delete(`/books/${isbn}`),
};
