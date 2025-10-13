import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Company, CreateCompanyDto, UpdateCompanyDto } from '../models/company.model';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private readonly endpoint = '/companies';

  constructor(private apiService: ApiService) {}

  getAll(): Observable<Company[]> {
    return this.apiService.get<Company[]>(this.endpoint);
  }

  getById(id: string): Observable<Company> {
    return this.apiService.get<Company>(`${this.endpoint}/${id}`);
  }

  getEmployees(id: string): Observable<Company & { employees: Employee[] }> {
    return this.apiService.get<Company & { employees: Employee[] }>(`${this.endpoint}/${id}/employees`);
  }

  create(company: CreateCompanyDto): Observable<Company> {
    return this.apiService.post<Company>(this.endpoint, company);
  }

  update(id: string, company: UpdateCompanyDto): Observable<Company> {
    return this.apiService.patch<Company>(`${this.endpoint}/${id}`, company);
  }

  delete(id: string): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
