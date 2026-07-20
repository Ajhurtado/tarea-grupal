CREATE TABLE books
(
    isbn    VARCHAR(20)    NOT NULL,
    title   VARCHAR(255)   NOT NULL,
    price   DOUBLE PRECISION,
    version INTEGER,
    CONSTRAINT pk_books PRIMARY KEY (isbn)
);

CREATE TABLE inventorys
(
    book_isbn VARCHAR(20) NOT NULL,
    sold      INTEGER,
    supplied  INTEGER,
    version   INTEGER,
    CONSTRAINT pk_inventorys PRIMARY KEY (book_isbn),
    CONSTRAINT fk_inventorys_book FOREIGN KEY (book_isbn) REFERENCES books (isbn)
);

INSERT INTO books (isbn, title, price, version) VALUES
                                                    ('9780307474728', 'Cien años de soledad', 15.50, 0),
                                                    ('9788401352836', 'La casa de los espíritus', 12.90, 0),
                                                    ('9788437604947', 'Rayuela', 14.00, 0);

INSERT INTO inventorys (book_isbn, sold, supplied, version) VALUES
                                                                ('9780307474728', 120, 200, 0),
                                                                ('9788401352836', 80, 150, 0),
                                                                ('9788437604947', 45, 100, 0);
