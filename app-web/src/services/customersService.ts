import { customersApi } from './api';
import type { Customer } from '../types';

export const customersService = {
    list: () => customersApi.get<Customer[]>('/customers').then((r) => r.data),
    get: (id: number) => customersApi.get<Customer>(`/customers/${id}`).then((r) => r.data),
    create: (customer: Customer) =>
        customersApi.post<Customer>('/customers', customer).then((r) => r.data),
    update: (id: number, customer: Customer) =>
        customersApi.put<Customer>(`/customers/${id}`, customer).then((r) => r.data),
    remove: (id: number) => customersApi.delete(`/customers/${id}`),
};
