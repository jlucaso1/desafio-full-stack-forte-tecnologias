import { Employee } from './employee.model';

export enum AssetType {
  NOTEBOOK = 'NOTEBOOK',
  MONITOR = 'MONITOR',
  CELULAR = 'CELULAR',
  OUTROS = 'OUTROS'
}

export enum AssetStatus {
  DISPONIVEL = 'DISPONIVEL',
  EM_USO = 'EM_USO',
  EM_MANUTENCAO = 'EM_MANUTENCAO'
}

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  status: AssetStatus;
  employeeId: string | null;
  createdAt: string;
  updatedAt: string;
  employee?: Employee;
}

export interface CreateAssetDto {
  name: string;
  type: AssetType;
  status?: AssetStatus;
}

export interface UpdateAssetDto {
  name?: string;
  type?: AssetType;
  status?: AssetStatus;
}

export interface AssignAssetDto {
  employeeId: string;
}
