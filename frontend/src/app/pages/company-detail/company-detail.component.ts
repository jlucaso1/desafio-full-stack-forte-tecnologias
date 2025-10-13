import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';

import { Company } from '../../models/company.model';
import { Employee } from '../../models/employee.model';
import { CompanyService } from '../../services/company.service';
import { CreateEmployeeDialogComponent } from '../../components/create-employee-dialog/create-employee-dialog.component';

@Component({
  selector: 'app-company-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatChipsModule
  ],
  templateUrl: './company-detail.component.html',
  styleUrl: './company-detail.component.scss'
})
export class CompanyDetailComponent implements OnInit {
  company = signal<Company | null>(null);
  employees = signal<Employee[]>([]);
  loading = signal(false);
  companyId: string;

  constructor(
    private route: ActivatedRoute,
    private companyService: CompanyService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.companyId = this.route.snapshot.paramMap.get('id') || '';
  }

  ngOnInit() {
    this.loadCompanyDetails();
  }

  loadCompanyDetails() {
    this.loading.set(true);
    this.companyService.getEmployees(this.companyId).subscribe({
      next: (data) => {
        this.company.set(data);
        this.employees.set(data.employees || []);
        this.loading.set(false);
      },
      error: (error) => {
        this.snackBar.open(`Erro ao carregar detalhes: ${error}`, 'Fechar', {
          duration: 5000
        });
        this.loading.set(false);
      }
    });
  }

  openCreateEmployeeDialog() {
    const dialogRef = this.dialog.open(CreateEmployeeDialogComponent, {
      width: '500px',
      data: { companyId: this.companyId }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadCompanyDetails();
      }
    });
  }

  formatCnpj(cnpj: string): string {
    return cnpj.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
  }

  formatCpf(cpf: string): string {
    return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
}
