// Capa de almacenamiento: SOLO sabe guardar, leer y borrar en LocalStorage.
// No tiene validaciones ni conoce a los usuarios.

export const guardarDato = async (clave, valor) => {
  // LocalStorage solo guarda texto, por eso se convierte a JSON
  localStorage.setItem(clave, JSON.stringify(valor));
};

export const obtenerDato = async (clave) => {
  const dato = localStorage.getItem(clave);
  return dato ? JSON.parse(dato) : null;
};

export const eliminarDato = async (clave) => {
  localStorage.removeItem(clave);
};