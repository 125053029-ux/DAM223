import {
  insertarUsuario,
  obtenerUsuarios,
  actualizarUsuarioDB,
  eliminarUsuarioDB,
} from '../repositories/usuariosRepository';

// Valida y normaliza los datos; lanza Error con el mensaje para mostrar al usuario
const validar = (nombre, edad) => {
  const nombreLimpio = (nombre ?? '').toString().trim();
  const edadTexto = (edad ?? '').toString().trim();

  if (nombreLimpio === '' || edadTexto === '') {
    throw new Error('Todos los campos son obligatorios.');
  }
  if (!/^\d+$/.test(edadTexto)) {
    throw new Error('La edad debe ser un número entero.');
  }
  const edadNum = parseInt(edadTexto, 10);
  if (edadNum < 1 || edadNum > 120) {
    throw new Error('La edad debe estar entre 1 y 120.');
  }
  return { nombre: nombreLimpio, edad: edadNum };
};

export const agregarUsuario = async (nombre, edad) => {
  const datos = validar(nombre, edad);
  return await insertarUsuario(datos.nombre, datos.edad);
};

export const listarUsuarios = async () => {
  return await obtenerUsuarios();
};

export const modificarUsuario = async (id, nombre, edad) => {
  const datos = validar(nombre, edad);
  return await actualizarUsuarioDB(id, datos.nombre, datos.edad);
};

export const borrarUsuario = async (id) => {
  return await eliminarUsuarioDB(id);
};