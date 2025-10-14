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
import { MatTabsModule } from '@angular/material/tabs';

import { Employee } from '../../models/employee.model';
import { Asset, AssetType, AssetStatus } from '../../models/asset.model';
import { EmployeeService } from '../../services/employee.service';
import { AssetService } from '../../services/asset.service';
import { AssignAssetDialogComponent } from '../../components/assign-asset-dialog/assign-asset-dialog.component';
import { ConfirmationDialogComponent, ConfirmationDialogData } from '../../components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-employee-assets',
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
    MatChipsModule,
    MatTabsModule
  ],
  templateUrl: './employee-assets.component.html',
  styleUrl: './employee-assets.component.scss'
})
export class EmployeeAssetsComponent implements OnInit {
  employee = signal<Employee | null>(null);
  employeeAssets = signal<Asset[]>([]);
  availableAssets = signal<Asset[]>([]);
  loading = signal(false);
  employeeId: string;

  // Enums para o template
  AssetType = AssetType;
  AssetStatus = AssetStatus;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private assetService: AssetService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.employeeId = this.route.snapshot.paramMap.get('id') || '';
  }

  ngOnInit() {
    this.loadEmployeeAssets();
    this.loadAvailableAssets();
  }

  loadEmployeeAssets() {
    this.loading.set(true);
    this.employeeService.getAssets(this.employeeId).subscribe({
      next: (data) => {
        this.employee.set(data);
        this.employeeAssets.set(data.assets || []);
        this.loading.set(false);
      },
      error: (error) => {
        this.snackBar.open(`Erro ao carregar ativos: ${error}`, 'Fechar', {
          duration: 5000
        });
        this.loading.set(false);
      }
    });
  }

  loadAvailableAssets() {
    this.assetService.getAvailable().subscribe({
      next: (assets) => {
        this.availableAssets.set(assets);
      },
      error: (error) => {
        this.snackBar.open(`Erro ao carregar ativos disponíveis: ${error}`, 'Fechar', {
          duration: 5000
        });
      }
    });
  }

  openAssignDialog() {
    const dialogRef = this.dialog.open(AssignAssetDialogComponent, {
      width: '80vw',
      height: '80vh',
      maxWidth: '80vw',
      maxHeight: '80vh',
      data: { 
        employeeId: this.employeeId,
        availableAssets: this.availableAssets(),
        employeeAssets: this.employeeAssets()
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadEmployeeAssets();
        this.loadAvailableAssets();
      }
    });
  }

  unassignAsset(asset: Asset) {
    const dialogData: ConfirmationDialogData = {
      title: 'Desassociar Ativo',
      message: `Deseja realmente desassociar o ativo "${asset.name}" do funcionário ${this.employee()?.name}?`,
      confirmText: 'Desassociar',
      cancelText: 'Cancelar',
      type: 'warning',
      icon: 'link_off'
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '450px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.performUnassign(asset);
      }
    });
  }

  private performUnassign(asset: Asset) {
    this.assetService.unassign(asset.id).subscribe({
      next: () => {
        this.snackBar.open('Ativo desassociado com sucesso!', 'Fechar', {
          duration: 3000
        });
        this.loadEmployeeAssets();
        this.loadAvailableAssets();
      },
      error: (error) => {
        this.snackBar.open(`Erro ao desassociar ativo: ${error}`, 'Fechar', {
          duration: 5000
        });
      }
    });
  }

  getAssetTypeIcon(type: AssetType): string {
    switch (type) {
      case AssetType.NOTEBOOK:
        return 'laptop';
      case AssetType.MONITOR:
        return 'monitor';
      case AssetType.CELULAR:
        return 'smartphone';
      default:
        return 'devices_other';
    }
  }

  getAssetTypeColor(type: AssetType): string {
    switch (type) {
      case AssetType.NOTEBOOK:
        return '#2196f3';
      case AssetType.MONITOR:
        return '#4caf50';
      case AssetType.CELULAR:
        return '#ff9800';
      default:
        return '#9c27b0';
    }
  }

  hasNotebook(): boolean {
    return this.employeeAssets().some(asset => asset.type === AssetType.NOTEBOOK);
  }
}
