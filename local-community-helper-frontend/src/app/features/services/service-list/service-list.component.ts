import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CATEGORIES, HelperService } from '../../../core/models/service.model';
import { HelperServiceService } from '../../../core/services/helper-service.service';
import { ServiceCardComponent } from '../../../shared/components/service-card/service-card.component';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [ReactiveFormsModule, ServiceCardComponent, LoadingSpinnerComponent],
  template: `
  <h1 class="text-2xl font-extrabold text-primary">Find a helper</h1>
  <form [formGroup]="form" (ngSubmit)="apply()" class="card mt-4 grid gap-3 md:grid-cols-4">
    <input class="input" placeholder="Search" formControlName="q" aria-label="Search" />
    <select class="input" formControlName="category" aria-label="Category">
      <option value="">All categories</option>
      @for (c of categories; track c.key) { <option [value]="c.key">{{ c.label }}</option> }
    </select>
    <input class="input" placeholder="Location" formControlName="location" aria-label="Location" />
    <div class="flex gap-2"><button class="btn-primary flex-1">Apply filters</button>
      <button type="button" class="btn-outline" (click)="reset()">Clear</button></div>
  </form>

  @if (loading()) { <app-loading-spinner /> }
  @else if (error()) { <p class="err mt-6">{{ error() }}</p> }
  @else if (items().length === 0) { <p class="mt-8 text-center text-slate-500">No helpers match these filters. Try a wider area or another category.</p> }
  @else {
    <p class="mt-4 text-sm text-slate-500">{{ items().length }} helper(s) found</p>
    <div class="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      @for (s of items(); track s.id) { <app-service-card [service]="s" /> }
    </div>
  }`
})
export class ServiceListComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(HelperServiceService);
  categories = CATEGORIES;
  items = signal<HelperService[]>([]);
  loading = signal(true);
  error = signal('');
  form = this.fb.nonNullable.group({ q: [''], category: [''], location: [''] });

  constructor() {
    this.route.queryParams.subscribe(p => {
      this.form.patchValue({ q: p['q'] ?? '', category: p['category'] ?? '', location: p['location'] ?? '' }, { emitEvent: false });
      this.load();
    });
  }
  private load() {
    this.loading.set(true); this.error.set('');
    this.api.getAll(this.form.getRawValue()).subscribe({
      next: r => { this.items.set(r); this.loading.set(false); },
      error: () => { this.error.set('Could not load helpers. Check that the server is running.'); this.loading.set(false); }
    });
  }
  apply() {
    const v = this.form.getRawValue();
    this.router.navigate([], { queryParams: { q: v.q || null, category: v.category || null, location: v.location || null } });
  }
  reset() { this.form.reset(); this.apply(); }
}
