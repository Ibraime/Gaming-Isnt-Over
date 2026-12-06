/** Direccion del backend */
export const API_URL = 'http://localhost:8080';

/**
 * Convierte el valor guardado de una imagen en una ruta que el navegador puede cargar.
 * @param name URL http(s), imagen subida ("/images/...") o nombre de un fichero de assets
 * @param assetsDir carpeta de assets donde estan las fotos originales
 */
export function resolveImage(name: string, assetsDir: string): string {
  if (!name) {
    return '';
  }
  if (/^https?:\/\//i.test(name)) {
    return name;
  }
  if (name.startsWith('/images/')) {
    return API_URL + name;
  }
  return assetsDir + name;
}
