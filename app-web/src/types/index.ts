export interface Author {
    id?: number;
    name: string;
}

export interface AuthorDto {
    id: number;
    name: string;
}

export interface BookDto {
    isbn: string;
    title: string;
    price: number;
    authors: AuthorDto[];
    inventorySold: number | null;
    inventorySupplied: number | null;
}

export interface Customer {
    id?: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    createdAt?: string;
}
