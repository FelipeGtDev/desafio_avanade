import { Component, signal, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Recurso } from './models/recurso.model';
import { RecursoService } from './services/recurso.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Cadastro de Recursos';

  recursos = signal<Recurso[]>([]);
  recursoForm: FormGroup;

  private recursoService = inject(RecursoService);

  constructor(private fb: FormBuilder) {
    // Inicialização do formulário com validações
    this.recursoForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      quantidade: [null, [Validators.required, Validators.min(1)]],
      categoria: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {
    this.carregarRecursos();
  }

  carregarRecursos(): void {
    this.recursoService.getRecursos().subscribe({
      next: (dados) => {
        // Atualiza o Signal com a lista vinda do backend
        this.recursos.set(dados);
      },
      error: (erro) => {
        console.error('Erro ao buscar recursos:', erro);
      }
    });
  }

  onSubmit(): void {
    if (this.recursoForm.valid) {
      // Capturando os dados do formulário
      const novoRecurso: Recurso = {
        nome: this.recursoForm.value.nome,
        quantidade: this.recursoForm.value.quantidade,
        categoria: this.recursoForm.value.categoria
      };

      this.recursoService.addRecurso(novoRecurso).subscribe({
        next: () => {
          this.carregarRecursos();
          this.recursoForm.reset();
        },
        error: (erro) => {
          console.error('Erro ao salvar o recurso:', erro);
          alert('Não foi possível salvar o recurso. Tente novamente mais tarde.');
        }
      });
    }
  }
}
