import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Booking, STATUS_STYLES } from '../../../core/models/booking.model';
import { BookingService } from '../../../core/services/booking.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [DatePipe, FormsModule, RouterLink, LoadingSpinnerComponent],
  template: `
  <h1 class="text-2xl font-extrabold text-primary">My bookings</h1>
  @if (loading()) { <app-loading-spinner /> }
  @else if (items().length === 0) {
    <div class="card mt-4 text-center text-slate-500">You haven't booked anyone yet.
      <a routerLink="/services" class="font-semibold text-primary">Find a helper</a></div>
  } @else {
    <div class="mt-4 space-y-3">
      @for (b of items(); track b.id) {
        <div class="card">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div><a [routerLink]="['/services', b.serviceId]" class="font-bold text-primary">{{ b.serviceTitle }}</a>
              <p class="text-sm text-slate-500">{{ b.vendorName }} · {{ b.date | date:'medium' }}</p></div>
            <span class="rounded-full px-3 py-1 text-xs font-semibold" [class]="styles[b.status]">{{ b.status }}</span>
          </div>
          <div class="mt-3 flex gap-2">
            @if (b.status === 'PENDING' || b.status === 'ACCEPTED') {
              <button class="btn-danger !py-1" (click)="cancel(b)">Cancel booking</button>
            }
            @if (b.status === 'COMPLETED' && !b.reviewed) {
              <button class="btn-accent !py-1" (click)="reviewing.set(reviewing() === b.id ? null : b.id)">Leave a review</button>
            }
          </div>
          @if (reviewing() === b.id) {
            <div class="mt-3 grid gap-2 sm:grid-cols-4">
              <select class="input" [(ngModel)]="rating" aria-label="Rating">
                @for (n of [5,4,3,2,1]; track n) { <option [ngValue]="n">{{ n }} ★</option> }
              </select>
              <input class="input sm:col-span-2" placeholder="How was the service?" [(ngModel)]="comment" aria-label="Comment" />
              <button class="btn-primary" (click)="submitReview(b)">Submit review</button>
            </div>
          }
        </div>
      }
    </div>
  }
  @if (error()) { <p class="err mt-3">{{ error() }}</p> }`
})
export class UserDashboardComponent {
  private api = inject(BookingService);
  styles = STATUS_STYLES;
  items = signal<Booking[]>([]);
  loading = signal(true);
  error = signal('');
  reviewing = signal<number | null>(null);
  rating = 5;
  comment = '';

  constructor() { this.load(); }
  load() {
    this.api.myBookings().subscribe({
      next: r => { this.items.set(r); this.loading.set(false); },
      error: () => { this.error.set('Could not load your bookings.'); this.loading.set(false); }
    });
  }
  cancel(b: Booking) {
    this.api.updateStatus(b.id, 'CANCELLED').subscribe({ next: () => this.load(), error: () => this.error.set('Could not cancel this booking.') });
  }
  submitReview(b: Booking) {
    this.api.review(b.id, this.rating, this.comment).subscribe({
      next: () => { this.reviewing.set(null); this.comment = ''; this.rating = 5; this.load(); },
      error: () => this.error.set('Could not save your review.')
    });
  }
}
