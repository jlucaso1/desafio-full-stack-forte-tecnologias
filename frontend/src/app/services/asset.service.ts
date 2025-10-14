import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Asset, CreateAssetDto, UpdateAssetDto, AssignAssetDto } from '../models/asset.model';

@Injectable({
  providedIn: 'root'
})
export class AssetService {
  private readonly endpoint = '/assets';

  constructor(private apiService: ApiService) {}

  getAll(): Observable<Asset[]> {
    return this.apiService.get<Asset[]>(this.endpoint);
  }

  getAvailable(): Observable<Asset[]> {
    return this.apiService.get<Asset[]>(`${this.endpoint}/available`);
  }

  getById(id: string): Observable<Asset> {
    return this.apiService.get<Asset>(`${this.endpoint}/${id}`);
  }

  create(asset: CreateAssetDto): Observable<Asset> {
    return this.apiService.post<Asset>(this.endpoint, asset);
  }

  update(id: string, asset: UpdateAssetDto): Observable<Asset> {
    return this.apiService.patch<Asset>(`${this.endpoint}/${id}`, asset);
  }

  delete(id: string): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  // Funcionalidades críticas de associação
  assign(id: string, assignData: AssignAssetDto): Observable<Asset> {
    return this.apiService.post<Asset>(`${this.endpoint}/${id}/assign`, assignData);
  }

  unassign(id: string): Observable<Asset> {
    return this.apiService.post<Asset>(`${this.endpoint}/${id}/unassign`, {});
  }
}
