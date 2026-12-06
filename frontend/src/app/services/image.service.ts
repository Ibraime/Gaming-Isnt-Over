import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_URL } from './api';

/** Tipos y tamano que acepta el backend (POST /images) */
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const IMAGE_MAX_BYTES = 2 * 1024 * 1024;

@Injectable({ providedIn: 'root' })
export class ImageService {
  constructor(private http: HttpClient) {}

  /**
   * Sube una imagen y devuelve el valor a guardar en el producto o empleado ("/images/...").
   * @param file imagen JPG, PNG o WebP de hasta 2 MB
   */
  upload(file: File): Observable<string> {
    const data = new FormData();
    data.append('file', file);
    // Sin Content-Type a mano: el navegador pone multipart/form-data con su boundary
    return this.http.post<{ fileName: string }>(API_URL + '/images', data).pipe(map((r) => r.fileName));
  }
}
