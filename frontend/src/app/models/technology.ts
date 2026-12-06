import { resolveImage } from '../services/api';

export class Technology {
    id: number;
    name: string;
    price: string;
    /** Nombre de la foto en assets/images/technology o URL completa (el backend lo llama "filename") */
    filename: string;
}

/**
 * Ruta de la imagen de un producto.
 * @param filename nombre de un fichero de assets/images/technology o una URL http(s)
 */
export function productImage(filename: string): string {
    return resolveImage(filename, '/assets/images/technology/');
}
