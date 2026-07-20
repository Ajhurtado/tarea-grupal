CREATE TABLE books_authors (
    book_isbn VARCHAR(20) NOT NULL,
    authors_id INTEGER NOT NULL,
    CONSTRAINT pk_books_authors PRIMARY KEY (book_isbn, authors_id),
    CONSTRAINT fk_books_authors_author FOREIGN KEY (authors_id) REFERENCES authors(id)
);

INSERT INTO books_authors (book_isbn, authors_id) VALUES
('9780307474728', 1),
('9788401352836', 2),
('9788437604947', 3);
