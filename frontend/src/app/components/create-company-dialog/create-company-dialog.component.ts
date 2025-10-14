import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { NgxMaskDirective } from 'ngx-mask';

import { CompanyService } from '../../services/company.service';

@Component({
  selector: 'app-create-company-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    NgxMaskDirective
  ],
  templateUrl: './create-company-dialog.component.html',
  styleUrl: './create-company-dialog.component.scss'
})
export class CreateCompanyDialogComponent {
  companyForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private dialogRef: MatDialogRef<CreateCompanyDialogComponent>,
    private snackBar: MatSnackBar
  ) {
    this.companyForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      cnpj: ['', [Validators.required, this.cnpjValidator]]
    });
  }

  // Validador customizado para CNPJ
  cnpjValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null; // Se vazio, deixa o required handle
    }

    // Remove todos os caracteres não numéricos
    const cnpj = control.value.replace(/\D/g, '');
    
    // Verifica se tem exatamente 14 dígitos
    if (cnpj.length !== 14) {
      return { cnpjInvalid: true };
    }

    // Verifica se não são todos números iguais
    if (/^(\d)\1+$/.test(cnpj)) {
      return { cnpjInvalid: true };
    }

    return null; // CNPJ válido
  }

  onSubmit() {
    if (this.companyForm.valid) {
      this.loading = true;
      const formData = {
        ...this.companyForm.value,
        cnpj: this.companyForm.value.cnpj.replace(/\D/g, '') // Remove formatação para enviar apenas números
      };
      
      this.companyService.create(formData).subscribe({
        next: () => {
          this.snackBar.open('Empresa criada com sucesso!', 'Fechar', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.snackBar.open(`Erro ao criar empresa: ${error}`, 'Fechar', {
            duration: 5000
          });
          this.loading = false;
        }
      });
    }
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}
