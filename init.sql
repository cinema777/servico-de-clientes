DROP TABLE IF EXISTS clients;

CREATE TABLE IF NOT EXISTS clients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO clients (name, email, phone) VALUES
('Cliente Exemplo', 'exemplo@email.com', '19999999000'),
('Cliente Exemplo2', 'exemplo2@email.com', '19999999001'),
('Cliente Exemplo3', 'exemplo3@email.com', '19999999002');