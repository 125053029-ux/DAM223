import * as SQLite from 'expo-sqlite';

// Se guarda la PROMESA de la conexión para abrir/inicializar una sola vez
let dbPromise = null;

const inicializarBD = async () => {
  const db = await SQLite.openDatabaseAsync('usuarios.db');

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      edad INTEGER NOT NULL
    );
  `);

  return db;
};

// Devuelve la conexión lista (abre y crea tablas solo la primera vez)
export const getDb = () => {
  if (!dbPromise) {
    dbPromise = inicializarBD();
  }
  return dbPromise;
};