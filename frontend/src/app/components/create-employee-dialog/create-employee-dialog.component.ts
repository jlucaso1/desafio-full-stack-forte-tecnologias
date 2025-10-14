import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { NgxMaskDirective } from 'ngx-mask';

import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-create-employee-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    NgxMaskDirective,
  ],
  templateUrl: './create-employee-dialog.component.html',
  styleUrl: './create-employee-dialog.component.scss',
})
export class CreateEmployeeDialogComponent {
  employeeForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private dialogRef: MatDialogRef<CreateEmployeeDialogComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: { companyId: string }
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      cpf: ['', [Validators.required, this.cpfValidator]],
    });
  }

  // Validador customizado para CPF
  cpfValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null; // Se vazio, deixa o required handle
    }

    // Remove todos os caracteres não numéricos
    const cpf = control.value.replace(/\D/g, '');

    // Verifica se tem exatamente 11 dígitos
    if (cpf.length !== 11) {
      return { cpfInvalid: true };
    }

    // Verifica se não são todos números iguais
    if (/^(\d)\1+$/.test(cpf)) {
      return { cpfInvalid: true };
    }

    return null; // CPF válido
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      this.loading = true;
      const formData = {
        ...this.employeeForm.value,
        cpf: this.employeeForm.value.cpf.replace(/\D/g, ''), // formatação para enviar apenas números
        companyId: this.data.companyId,
      };

      this.employeeService.create(formData).subscribe({
        next: () => {
          this.snackBar.open('Funcionário criado com sucesso!', 'Fechar', {
            duration: 3000,
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.snackBar.open(`Erro ao criar funcionário: ${error}`, 'Fechar', {
            duration: 5000,
          });
          this.loading = false;
        },
      });
    }
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}
