import { Component, Inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { Asset, AssetType } from '../../models/asset.model';
import { AssetService } from '../../services/asset.service';

interface DialogData {
  employeeId: string;
  availableAssets: Asset[];
  employeeAssets: Asset[];
}

@Component({
  selector: 'app-assign-asset-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './assign-asset-dialog.component.html',
  styleUrl: './assign-asset-dialog.component.scss'
})
export class AssignAssetDialogComponent {
  loading = false;
  AssetType = AssetType;

  // Controles de filtro
  searchControl = new FormControl('');
  typeControl = new FormControl('');

  // Lista de tipos para o select
  assetTypes = [
    { value: '', label: 'Todos os tipos' },
    { value: AssetType.NOTEBOOK, label: 'Notebooks' },
    { value: AssetType.MONITOR, label: 'Monitores' },
    { value: AssetType.CELULAR, label: 'Celulares' },
    { value: 'OUTROS', label: 'Outros' }
  ];

  // Assets filtrados - inicializado no constructor
  filteredAssets = signal<Asset[]>([]);

  // Método para aplicar filtros
  applyFilters() {
    let assets = this.data.availableAssets;
    const searchTerm = this.searchControl.value?.toLowerCase() || '';
    const selectedType = this.typeControl.value || '';

    // Filtrar por tipo
    if (selectedType) {
      assets = assets.filter(asset => asset.type === selectedType);
    }

    // Filtrar por busca
    if (searchTerm) {
      assets = assets.filter(asset => 
        asset.name.toLowerCase().includes(searchTerm)
      );
    }

    this.filteredAssets.set(assets);
  }

  // Método para limpar filtros
  clearFilters() {
    this.searchControl.setValue('');
    this.typeControl.setValue('');
    this.filteredAssets.set(this.data.availableAssets);
  }

  constructor(
    private assetService: AssetService,
    private dialogRef: MatDialogRef<AssignAssetDialogComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {
    // Inicializar com todos os assets disponíveis
    this.filteredAssets.set(this.data.availableAssets);
  }

  assignAsset(asset: Asset) {
    // Verificar regra de negócio no frontend também
    if (asset.type === AssetType.NOTEBOOK && this.hasNotebook()) {
      this.snackBar.open(
        'Este funcionário já possui um notebook associado. Um funcionário só pode ter um notebook por vez.',
        'Fechar',
        { duration: 5000 }
      );
      return;
    }

    this.loading = true;
    this.assetService.assign(asset.id, { employeeId: this.data.employeeId }).subscribe({
      next: () => {
        this.snackBar.open(`Ativo "${asset.name}" associado com sucesso!`, 'Fechar', {
          duration: 3000
        });
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.snackBar.open(`Erro ao associar ativo: ${error}`, 'Fechar', {
          duration: 5000
        });
        this.loading = false;
      }
    });
  }

  onCancel() {
    this.dialogRef.close(false);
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
    return this.data.employeeAssets.some(asset => asset.type === AssetType.NOTEBOOK);
  }

  canAssignNotebook(asset: Asset): boolean {
    return asset.type !== AssetType.NOTEBOOK || !this.hasNotebook();
  }
}
