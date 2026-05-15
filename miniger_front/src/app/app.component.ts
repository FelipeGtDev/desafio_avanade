import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Recurso } from './models/recurso.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Cadastro de Recursos';

  // Lista reativa de recursos utilizando Signals
  recursos = signal<Recurso[]>([]);

  // Formulário reativo
  recursoForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Inicialização do formulário com validações
    this.recursoForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      quantidade: [null, [Validators.required, Validators.min(1)]],
      categoria: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  /**
   * Método responsável por adicionar um novo recurso na lista.
   */
  onSubmit(): void {
    if (this.recursoForm.valid) {
      // Capturando os dados do formulário
      const novoRecurso: Recurso = {
        nome: this.recursoForm.value.nome,
        quantidade: this.recursoForm.value.quantidade,
        categoria: this.recursoForm.value.categoria
      };

      // Atualizando o Signal com o novo recurso inserido no início da lista
      this.recursos.update(lista => [novoRecurso, ...lista]);

      // Limpando o formulário após o envio
      this.recursoForm.reset();
    }
  }
}
