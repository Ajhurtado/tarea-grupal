import { authorsApi } from './api';
import type { Author } from '../types';

export const authorsService = {
    list: () => authorsApi.get<Author[]>('/authors').then((r) => r.data),
    get: (id: number) => authorsApi.get<Author>(`/authors/${id}`).then((r) => r.data),
    create: (author: Author) => authorsApi.post<Author>('/authors', author).then((r) => r.data),
    update: (id: number, author: Author) =>
        authorsApi.put<Author>(`/authors/${id}`, author).then((r) => r.data),
    remove: (id: number) => authorsApi.delete(`/authors/${id}`),
};
