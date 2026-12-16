import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { HelperService, ServiceFilters } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class HelperServiceService {
  private http = inject(HttpClient);
  private url = `${environment.baseUrl}/services`;

  getAll(f: ServiceFilters = {}) {
    let params = new HttpParams();
    Object.entries(f).forEach(([k, v]) => { if (v) params = params.set(k, v); });
    return this.http.get<HelperService[]>(this.url, { params });
  }
  getById(id: number | string) { return this.http.get<HelperService>(`${this.url}/${id}`); }
  getTopRated() { return this.http.get<HelperService[]>(`${this.url}/top-rated`); }
  getAvailability() { return this.http.get<{ available: boolean }>(`${environment.baseUrl}/vendors/me/availability`); }
  setAvailability(available: boolean) {
    return this.http.patch<{ available: boolean }>(`${environment.baseUrl}/vendors/me/availability`, { available });
  }
}
