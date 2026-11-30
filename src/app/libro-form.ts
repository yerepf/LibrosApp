import { Component, inject, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { finalize } from 'rxjs';
import { LibrosService } from './libros.service';

@Component({
  selector: 'app-libro-form',
  imports: [ReactiveFormsModule, ButtonModule, InputTextModule],
  templateUrl: './libro-form.html',
})
export class LibroForm {
  private readonly libros = inject(LibrosService);
  readonly listLoading = input(false);
  readonly saved = output<void>();
  protected readonly saving = signal(false);
  protected readonly feedback = signal('');
  protected readonly saveFailed = signal(false);
  protected readonly titulo = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.pattern(/\S/), Validators.maxLength(80)],
  });

  protected readonly form = new FormGroup({ titulo: this.titulo });

  protected save() {
    if (this.saving() || this.listLoading()) return;

    this.titulo.markAsTouched();
    this.feedback.set('');
    if (this.titulo.invalid) return;

    this.saving.set(true);
    this.libros
      .create(this.titulo.value.trim())
      .pipe(finalize(() => this.saving.set(false)))
      .subscribe({
        next: () => {
          this.titulo.reset();
          this.saveFailed.set(false);
          this.feedback.set('Libro guardado.');
          this.saved.emit();
        },
        error: () => {
          this.saveFailed.set(true);
          this.feedback.set('No se pudo guardar el libro. Inténtalo de nuevo.');
        },
      });
  }
}
