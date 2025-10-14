import { Company } from './company.model';

export interface Employee {
  id: string;
  name: string;
  email: string;
  cpf: string;
  companyId: string;
  createdAt: string;
  updatedAt: string;
  company?: Company;
}

export interface CreateEmployeeDto {
  name: string;
  email: string;
  cpf: string;
  companyId: string;
}

export interface UpdateEmployeeDto {
  name?: string;
  email?: string;
  cpf?: string;
  companyId?: string;
}
