import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Booking, BookingRequest, BookingStatus } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private http = inject(HttpClient);
  private url = `${environment.baseUrl}/bookings`;

  create(b: BookingRequest) { return this.http.post<Booking>(this.url, b); }
  myBookings() { return this.http.get<Booking[]>(`${this.url}/my`); }
  vendorBookings() { return this.http.get<Booking[]>(`${this.url}/vendor`); }
  updateStatus(id: number, status: BookingStatus) { return this.http.patch<Booking>(`${this.url}/${id}/status`, { status }); }
  review(id: number, rating: number, comment: string) { return this.http.post<void>(`${this.url}/${id}/review`, { rating, comment }); }
}
