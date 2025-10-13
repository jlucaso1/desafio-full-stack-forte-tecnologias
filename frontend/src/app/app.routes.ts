import { Routes } from '@angular/router';
import { CompaniesComponent } from './pages/companies/companies.component';
import { CompanyDetailComponent } from './pages/company-detail/company-detail.component';
import { EmployeeAssetsComponent } from './pages/employee-assets/employee-assets.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/companies',
    pathMatch: 'full'
  },
  {
    path: 'companies',
    component: CompaniesComponent
  },
  {
    path: 'companies/:id',
    component: CompanyDetailComponent
  },
  {
    path: 'employees/:id/assets',
    component: EmployeeAssetsComponent
  },
  {
    path: '**',
    redirectTo: '/companies'
  }
];
