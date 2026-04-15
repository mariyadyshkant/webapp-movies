const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'movies.db'));

// Crea le tabelle se non esistono
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS movies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    director TEXT,
    genre TEXT,
    release_year INTEGER,
    image TEXT,
    abstract TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    movie_id INTEGER NOT NULL,
    name TEXT,
    vote INTEGER,
    text TEXT,
    created_at DATETIME,
    FOREIGN KEY (movie_id) REFERENCES movies(id)
    );
`);

// Inserisci film di esempio se la tabella è vuota
const count = db.prepare('SELECT COUNT(*) as count FROM movies').get();
if (count.count === 0) {
    db.exec(`
    INSERT INTO movies (title, director, genre, release_year, abstract) VALUES
    ('The Godfather', 'Francis Ford Coppola', 'Crime', 1972, 'The aging patriarch of an organized crime dynasty transfers control to his son.'),
    ('Inception', 'Christopher Nolan', 'Sci-Fi', 2010, 'A thief who steals corporate secrets through dream-sharing technology.'),
    ('Pulp Fiction', 'Quentin Tarantino', 'Crime', 1994, 'The lives of two mob hitmen intertwine in tales of violence and redemption.'),
    ('The Dark Knight', 'Christopher Nolan', 'Action', 2008, 'Batman faces the Joker, a criminal mastermind who wants to plunge Gotham into anarchy.');
    `);
}

// Wrapper per compatibilità con il codice esistente che usa mysql2
const connection = {
    query: (sql, params, callback) => {
    if (typeof params === 'function') {
        callback = params;
        params = [];
    }
    try {
    const stmt = db.prepare(sql);
        if (sql.trim().toUpperCase().startsWith('SELECT')) {
        const results = stmt.all(params);
        callback(null, results);
        } else {
        const result = stmt.run(params);
        callback(null, { insertId: result.lastInsertRowid, affectedRows: result.changes });
        }
    } catch (err) {
        callback(err);
    }
    }
};

module.exports = connection;
