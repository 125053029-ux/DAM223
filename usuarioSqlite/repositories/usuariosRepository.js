import { getDb } from '../database/database';

// Todas las consultas son parametrizadas (?) para evitar inyección SQL

export const insertarUsuario = async (nombre, edad) => {
  const db = await getDb();
  const result = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );
  return result.lastInsertRowId;
};

export const obtenerUsuarios = async () => {
  const db = await getDb();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC');
};

export const obtenerUsuarioPorId = async (id) => {
  const db = await getDb();
  return await db.getFirstAsync('SELECT * FROM usuarios WHERE id = ?', [id]);
};

export const actualizarUsuarioDB = async (id, nombre, edad) => {
  const db = await getDb();
  const result = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, id]
  );
  return result.changes;
};

export const eliminarUsuarioDB = async (id) => {
  const db = await getDb();
  const result = await db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
  return result.changes;
};