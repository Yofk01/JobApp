--CREATE DATABASE job_app;

DROP TABLE IF EXISTS contacts;
DROP TABLE IF EXISTS jobs;
DROP TABLE IF EXISTS companies;
DROP TABLE IF EXISTS employees;

CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name TINYTEXT,
    job_title TINYTEXT,
    city TINYTEXT,
    email TINYTEXT,
    available BIT DEFAULT 1,
    skills TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name TINYTEXT,
    city TINYTEXT,
    country TINYTEXT
);

CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title TINYTEXT,
    description TEXT,
    location TINYTEXT,
    company_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name TINYTEXT,
    email TINYTEXT,
    phone TINYTEXT,
    role TINYTEXT,
    relationship TINYTEXT,
    notes TEXT,
    company_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE SET NULL ON UPDATE CASCADE
);

INSERT INTO companies (name, city, country) VALUES
('Techify', 'Paris', 'France'),
('DataPulse', 'Lyon', 'France');

INSERT INTO jobs (title, description, location, company_id) VALUES
('Développeur Frontend', 'Vue.js/TypeScript sur produit SaaS', 'Paris', 1),
('Data Engineer', 'Pipeline data temps réel', 'Lyon', 2);

INSERT INTO employees (full_name, job_title, city, email, available, skills) VALUES
('Alice Martin', 'Développeuse Frontend', 'Paris', 'alice@example.com', 1, 'Vue.js,TypeScript,UI'),
('Bruno Dupont', 'Développeur Backend', 'Lyon', 'bruno@example.com', 1, 'Node.js,Prisma,MariaDB'),
('Claire Rossi', 'Product Designer', 'Marseille', 'claire@example.com', 0, 'Figma,UX,Prototypage');

INSERT INTO contacts (full_name, email, phone, role, relationship, notes, company_id) VALUES
('Sophie Lemaire', 'sophie@techify.com', '+33 6 11 22 33 44', 'CTO', 'ancienne collègue', 'Ok pour recommander', 1),
('Marc Petit', 'marc@datapulse.com', '+33 6 55 66 77 88', 'Engineering Manager', 'réseau meetup', 'Ouvert aux candidatures', 2);
