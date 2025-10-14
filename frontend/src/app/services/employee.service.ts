import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Employee, CreateEmployeeDto, UpdateEmployeeDto } from '../models/employee.model';
import { Asset } from '../models/asset.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly endpoint = '/employees';

  constructor(private apiService: ApiService) {}

  getAll(): Observable<Employee[]> {
    return this.apiService.get<Employee[]>(this.endpoint);
  }

  getById(id: string): Observable<Employee> {
    return this.apiService.get<Employee>(`${this.endpoint}/${id}`);
  }

  getAssets(id: string): Observable<Employee & { assets: Asset[] }> {
    return this.apiService.get<Employee & { assets: Asset[] }>(`${this.endpoint}/${id}/assets`);
  }

  create(employee: CreateEmployeeDto): Observable<Employee> {
    return this.apiService.post<Employee>(this.endpoint, employee);
  }

  update(id: string, employee: UpdateEmployeeDto): Observable<Employee> {
    return this.apiService.patch<Employee>(`${this.endpoint}/${id}`, employee);
  }

  delete(id: string): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }
}
