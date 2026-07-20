DELETE FROM customers;

INSERT INTO customers (first_name, last_name, email, phone, address, created_at)
VALUES ('Ana', 'Torres', 'ana.torres@example.com', '0991111111', 'Av. Amazonas N34-12, Quito', NOW()),
       ('Luis', 'Pérez', 'luis.perez@example.com', '0992222222', 'Av. 6 de Diciembre N24-50, Quito', NOW()),
       ('María', 'Gómez', 'maria.gomez@example.com', '0993333333', 'Calle García Moreno S1-20, Quito', NOW()),
       ('Carlos', 'Ramírez', 'carlos.ramirez@example.com', '0994444444', 'Av. República E7-15, Quito', NOW()),
       ('Sofía', 'Vega', 'sofia.vega@example.com', '0995555555', 'Av. Naciones Unidas N45-10, Quito', NOW());
