import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CATEGORIES, HelperService } from '../../core/models/service.model';
import { HelperServiceService } from '../../core/services/helper-service.service';
import { ServiceCardComponent } from '../../shared/components/service-card/service-card.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ServiceCardComponent, LoadingSpinnerComponent],
  template: `
  <section class="rounded-2xl bg-primary px-6 py-12 text-white md:px-12">
    <h1 class="max-w-xl text-3xl font-extrabold leading-tight md:text-5xl">Trusted help from people down your street.</h1>
    <p class="mt-3 max-w-lg text-blue-100">Book plumbers, electricians, cooks, carpenters and cleaners in your neighbourhood.</p>
    <form [formGroup]="form" (ngSubmit)="search()" class="mt-6 flex max-w-2xl flex-col gap-2 rounded-xl bg-white p-2 sm:flex-row">
      <input class="input border-0 text-slate-800" placeholder="What do you need? e.g. leaking tap" formControlName="q" aria-label="Service" />
      <input class="input border-0 text-slate-800" placeholder="Area or city" formControlName="location" aria-label="Location" />
      <button class="btn-accent">Search</button>
    </form>
  </section>

  <section class="mt-10">
    <h2 class="text-xl font-bold text-primary">Browse by category</h2>
    <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      @for (c of categories; track c.key) {
        <a [routerLink]="['/services']" [queryParams]="{ category: c.key }" class="card text-center transition hover:border-accent hover:shadow-md">
          <div class="text-3xl">{{ c.icon }}</div><div class="mt-2 text-sm font-semibold">{{ c.label }}</div>
        </a>
      }
    </div>
  </section>

  <section class="mt-10">
    <h2 class="text-xl font-bold text-primary">Top-rated helpers</h2>
    @if (loading()) { <app-loading-spinner /> }
    @else if (top().length === 0) { <p class="mt-3 text-slate-500">No helpers listed yet. Check back soon.</p> }
    @else {
      <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        @for (s of top(); track s.id) { <app-service-card [service]="s" /> }
      </div>
    }
  </section>`
})
export class HomeComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private api = inject(HelperServiceService);
  categories = CATEGORIES;
  top = signal<HelperService[]>([]);
  loading = signal(true);
  form = this.fb.nonNullable.group({ q: [''], location: [''] });

  constructor() {
    this.api.getTopRated().subscribe({
      next: r => { this.top.set(r.slice(0, 6)); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
  search() {
    const { q, location } = this.form.getRawValue();
    this.router.navigate(['/services'], { queryParams: { q: q || null, location: location || null } });
  }
}
