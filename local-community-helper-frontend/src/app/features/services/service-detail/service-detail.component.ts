import { Component, inject, input, signal, effect } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HelperService } from '../../../core/models/service.model';
import { AuthService } from '../../../core/services/auth.service';
import { BookingService } from '../../../core/services/booking.service';
import { HelperServiceService } from '../../../core/services/helper-service.service';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-service-detail',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CurrencyPipe, DecimalPipe, LoadingSpinnerComponent],
  template: `
  @if (loading()) { <app-loading-spinner /> }
  @else if (service(); as s) {
    <a routerLink="/services" class="text-sm font-semibold text-primary">← Back to helpers</a>
    <div class="mt-3 grid gap-6 md:grid-cols-5">
      <section class="card md:col-span-3">
        <span class="rounded-full bg-primary-light px-2 py-0.5 text-xs font-semibold text-primary">{{ s.category }}</span>
        <h1 class="mt-2 text-2xl font-extrabold text-primary">{{ s.title }}</h1>
        <p class="mt-1 text-sm text-slate-500">{{ s.vendorName }} · {{ s.location }}</p>
        <p class="mt-4 text-slate-700">{{ s.description }}</p>
        <div class="mt-5 flex gap-6 text-sm">
          <span class="font-semibold text-amber-500">★ {{ s.rating | number:'1.1-1' }} @if (s.reviewCount) { ({{ s.reviewCount }}) }</span>
          <span class="font-bold">{{ s.price | currency:'INR':'symbol':'1.0-0' }}</span>
          <span [class]="s.available ? 'text-accent-dark' : 'text-slate-500'">{{ s.available ? 'Available now' : 'Currently busy' }}</span>
        </div>
      </section>

      <section class="card md:col-span-2">
        <h2 class="font-bold text-primary">Book this helper</h2>
        @if (!auth.isLoggedIn()) {
          <p class="mt-2 text-sm text-slate-600">Log in to send a booking request.</p>
          <a routerLink="/login" [queryParams]="{ returnUrl: router.url }" class="btn-primary mt-3 w-full">Log in to book</a>
        } @else if (auth.role() !== 'USER') {
          <p class="mt-2 text-sm text-slate-600">Helper accounts can't book services. Sign in as a resident to book.</p>
        } @else if (done()) {
          <p class="mt-3 rounded-lg bg-accent-light p-3 text-sm text-accent-dark">Request sent. The helper will confirm shortly.</p>
          <a routerLink="/dashboard/user" class="btn-outline mt-3 w-full">View my bookings</a>
        } @else {
          <form [formGroup]="form" (ngSubmit)="book(s)" class="mt-3 space-y-3">
            <div><label class="label" for="date">Preferred date and time</label>
              <input id="date" type="datetime-local" class="input" formControlName="date" />
              @if (form.controls.date.touched && form.controls.date.invalid) { <p class="err">Pick a date and time.</p> }</div>
            <div><label class="label" for="addr">Your address</label>
              <input id="addr" class="input" formControlName="address" />
              @if (form.controls.address.touched && form.controls.address.invalid) { <p class="err">Address is required.</p> }</div>
            <div><label class="label" for="notes">Notes (optional)</label>
              <textarea id="notes" rows="3" class="input" formControlName="notes"></textarea></div>
            @if (error()) { <p class="err">{{ error() }}</p> }
            <button class="btn-accent w-full" [disabled]="form.invalid || sending() || !s.available">
              {{ sending() ? 'Sending…' : 'Send booking request' }}</button>
            @if (!s.available) { <p class="text-xs text-slate-500">This helper is busy right now.</p> }
          </form>
        }
      </section>
    </div>
  } @else { <p class="mt-8 text-center text-slate-500">This service could not be found.</p> }`
})
export class ServiceDetailComponent {
  id = input.required<string>();
  auth = inject(AuthService);
  router = inject(Router);
  private fb = inject(FormBuilder);
  private api = inject(HelperServiceService);
  private bookings = inject(BookingService);
  service = signal<HelperService | null>(null);
  loading = signal(true);
  sending = signal(false);
  done = signal(false);
  error = signal('');
  form = this.fb.nonNullable.group({
    date: ['', Validators.required], address: ['', Validators.required], notes: ['']
  });

  constructor() {
    effect(() => {
      this.loading.set(true);
      this.api.getById(this.id()).subscribe({
        next: s => { this.service.set(s); this.loading.set(false); },
        error: () => { this.service.set(null); this.loading.set(false); }
      });
    });
  }
  book(s: HelperService) {
    if (this.form.invalid) return;
    this.sending.set(true); this.error.set('');
    this.bookings.create({ serviceId: s.id, ...this.form.getRawValue() }).subscribe({
      next: () => { this.sending.set(false); this.done.set(true); },
      error: e => { this.sending.set(false); this.error.set(e.error?.message || 'Booking failed. Please try again.'); }
    });
  }
}
