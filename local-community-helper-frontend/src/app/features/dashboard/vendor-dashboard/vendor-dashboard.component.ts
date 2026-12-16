import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Booking, BookingStatus, STATUS_STYLES } from '../../../core/models/booking.model';
import { BookingService } from '../../../core/services/booking.service';
import { HelperServiceService } from '../../../core/services/helper-service.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-vendor-dashboard',
  standalone: true,
  imports: [DatePipe, LoadingSpinnerComponent],
  template: `
  <div class="flex flex-wrap items-center justify-between gap-3">
    <h1 class="text-2xl font-extrabold text-primary">Incoming requests</h1>
    <button (click)="toggle()" role="switch" [attr.aria-checked]="available()"
      class="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-semibold">
      <span class="relative h-5 w-9 rounded-full transition" [class]="available() ? 'bg-accent' : 'bg-slate-300'">
        <span class="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all" [class]="available() ? 'left-4' : 'left-0.5'"></span></span>
      {{ available() ? 'Available for work' : 'Not available' }}
    </button>
  </div>
  @if (loading()) { <app-loading-spinner /> }
  @else if (items().length === 0) { <div class="card mt-4 text-center text-slate-500">No booking requests yet.</div> }
  @else {
    <div class="mt-4 space-y-3">
      @for (b of items(); track b.id) {
        <div class="card">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div><p class="font-bold text-primary">{{ b.serviceTitle }}</p>
              <p class="text-sm text-slate-500">{{ b.userName }} · {{ b.date | date:'medium' }}</p>
              @if (b.address) { <p class="text-sm text-slate-500">{{ b.address }}</p> }
              @if (b.notes) { <p class="mt-1 text-sm text-slate-600">"{{ b.notes }}"</p> }</div>
            <span class="rounded-full px-3 py-1 text-xs font-semibold" [class]="styles[b.status]">{{ b.status }}</span>
          </div>
          <div class="mt-3 flex gap-2">
            @if (b.status === 'PENDING') {
              <button class="btn-accent !py-1" (click)="set(b, 'ACCEPTED')">Accept</button>
              <button class="btn-danger !py-1" (click)="set(b, 'REJECTED')">Reject</button>
            }
            @if (b.status === 'ACCEPTED') { <button class="btn-primary !py-1" (click)="set(b, 'COMPLETED')">Mark complete</button> }
          </div>
        </div>
      }
    </div>
  }
  @if (error()) { <p class="err mt-3">{{ error() }}</p> }`
})
export class VendorDashboardComponent {
  private bookings = inject(BookingService);
  private services = inject(HelperServiceService);
  styles = STATUS_STYLES;
  items = signal<Booking[]>([]);
  available = signal(true);
  loading = signal(true);
  error = signal('');

  constructor() {
    this.load();
    this.services.getAvailability().subscribe({ next: r => this.available.set(r.available), error: () => {} });
  }
  load() {
    this.bookings.vendorBookings().subscribe({
      next: r => { this.items.set(r); this.loading.set(false); },
      error: () => { this.error.set('Could not load requests.'); this.loading.set(false); }
    });
  }
  set(b: Booking, status: BookingStatus) {
    this.bookings.updateStatus(b.id, status).subscribe({ next: () => this.load(), error: () => this.error.set('Could not update this request.') });
  }
  toggle() {
    const next = !this.available();
    this.available.set(next);
    this.services.setAvailability(next).subscribe({
      error: () => { this.available.set(!next); this.error.set('Could not change availability.'); }
    });
  }
}
