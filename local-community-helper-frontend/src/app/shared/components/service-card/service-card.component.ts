import { Component, input } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HelperService } from '../../../core/models/service.model';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe, DecimalPipe],
  template: `
  <a [routerLink]="['/services', service().id]" class="card block transition hover:border-accent hover:shadow-md">
    <div class="flex items-start justify-between gap-2">
      <h3 class="font-bold text-primary">{{ service().title }}</h3>
      <span class="rounded-full px-2 py-0.5 text-xs font-semibold"
        [class]="service().available ? 'bg-accent-light text-accent-dark' : 'bg-slate-200 text-slate-600'">
        {{ service().available ? 'Available' : 'Busy' }}</span>
    </div>
    <p class="mt-1 text-sm text-slate-500">{{ service().vendorName }} · {{ service().location }}</p>
    <p class="mt-2 line-clamp-2 text-sm text-slate-600">{{ service().description }}</p>
    <div class="mt-3 flex items-center justify-between text-sm">
      <span class="font-semibold text-amber-500">★ {{ service().rating | number:'1.1-1' }}</span>
      <span class="font-bold">{{ service().price | currency:'INR':'symbol':'1.0-0' }}</span>
    </div>
  </a>`
})
export class ServiceCardComponent { service = input.required<HelperService>(); }
