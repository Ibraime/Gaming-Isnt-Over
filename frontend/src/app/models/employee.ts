import { resolveImage } from '../services/api';

export class Employee {
  id: number;
  name: string;
  /** Nombre de la foto en assets/images/employees o URL completa */
  fileName: string;
  /** Puesto del empleado */
  description: string;
}

/**
 * Ruta de la foto de un empleado.
 * @param fileName nombre de un fichero de assets/images/employees o una URL http(s)
 */
export function employeeImage(fileName: string): string {
  return resolveImage(fileName, '/assets/images/employees/');
}
