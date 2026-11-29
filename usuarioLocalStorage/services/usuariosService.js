// Capa de servicio: validaciones y lógica de usuarios.
// Usa storage/localStorage.js para persistir.
import { guardarDato, obtenerDato } from '../storage/localStorage';

const CLAVE = 'usuarios';

export const validarUsuario = (nombre, edad) => {
  const nombreLimpio = String(nombre ?? '').trim();
  const edadTexto = String(edad ?? '').trim();

  if (nombreLimpio === '' || edadTexto === '') {
    return { ok: false, mensaje: 'Todos los campos son obligatorios.' };
  }
  if (nombreLimpio.length < 3) {
    return { ok: false, mensaje: 'El nombre debe tener al menos 3 caracteres.' };
  }
  if (!/^\d+$/.test(edadTexto)) {
    return { ok: false, mensaje: 'La edad debe ser un número entero.' };
  }
  const edadNum = parseInt(edadTexto, 10);
  if (edadNum < 1 || edadNum > 120) {
    return { ok: false, mensaje: 'La edad debe estar entre 1 y 120.' };
  }
  return { ok: true, nombre: nombreLimpio, edad: edadNum };
};

export const obtenerUsuarios = async () => {
  return (await obtenerDato(CLAVE)) || [];
};

export const agregarUsuario = async (nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.ok) return v;

  const usuarios = await obtenerUsuarios();
  usuarios.push({ id: Date.now().toString(), nombre: v.nombre, edad: v.edad });
  await guardarDato(CLAVE, usuarios);
  return { ok: true, mensaje: 'Usuario guardado correctamente.' };
};

export const actualizarUsuario = async (id, nombre, edad) => {
  const v = validarUsuario(nombre, edad);
  if (!v.ok) return v;

  const usuarios = await obtenerUsuarios();
  const nuevos = usuarios.map((u) =>
    u.id === String(id) ? { ...u, nombre: v.nombre, edad: v.edad } : u
  );
  await guardarDato(CLAVE, nuevos);
  return { ok: true, mensaje: 'Usuario actualizado correctamente.' };
};

export const eliminarUsuario = async (id) => {
  const usuarios = await obtenerUsuarios();
  await guardarDato(CLAVE, usuarios.filter((u) => u.id !== String(id)));
  return { ok: true, mensaje: 'Usuario eliminado correctamente.' };
};