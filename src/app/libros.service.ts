import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Libro {
  id: number;
  titulo: string | null;
}

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/libros';

  getAll() {
    return this.http.get<Libro[]>(this.url);
  }

  create(titulo: string) {
    return this.http.post<Libro>(this.url, { titulo });
  }
}
