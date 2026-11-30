import { afterNextRender, Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { finalize } from 'rxjs';
import { LibroForm } from './libro-form';
import { Libro, LibrosService } from './libros.service';

@Component({
  selector: 'app-root',
  imports: [LibroForm, ButtonModule, TableModule],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly libros = inject(LibrosService);
  protected readonly books = signal<Libro[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadFailed = signal(false);
  protected readonly columns = [
    { field: 'id', label: 'ID' },
    { field: 'titulo', label: 'Título' },
  ] as const;

  constructor() {
    afterNextRender(() => this.loadBooks());
  }

  protected loadBooks() {
    this.loading.set(true);
    this.loadFailed.set(false);
    this.libros
      .getAll()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (books) => this.books.set(books),
        error: () => this.loadFailed.set(true),
      });
  }
}
