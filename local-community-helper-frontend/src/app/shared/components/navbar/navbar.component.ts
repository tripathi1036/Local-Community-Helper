import { Component, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  template: `
  <header class="bg-primary text-white shadow">
    <nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <a routerLink="/" class="text-lg font-extrabold">Local Community <span class="text-accent">Helper</span></a>
      <button class="md:hidden" (click)="open.set(!open())" aria-label="Toggle menu">☰</button>
      <div class="hidden items-center gap-5 text-sm font-medium md:flex">
        <ng-container *ngTemplateOutlet="links" />
      </div>
    </nav>
    @if (open()) {
      <div class="flex flex-col gap-3 border-t border-white/10 px-4 py-3 text-sm md:hidden" (click)="open.set(false)">
        <ng-container *ngTemplateOutlet="links" />
      </div>
    }
  </header>
  <ng-template #links>
    <a routerLink="/services" routerLinkActive="text-accent">Find helpers</a>
    @if (auth.isLoggedIn()) {
      <a [routerLink]="auth.dashboardLink()" routerLinkActive="text-accent">Dashboard</a>
      <span class="text-blue-200">Hi, {{ auth.user()?.name }}</span>
      <button class="btn-outline !py-1" (click)="auth.logout()">Log out</button>
    } @else {
      <a routerLink="/login">Log in</a>
      <a routerLink="/register" class="btn-accent !py-1">Sign up</a>
    }
  </ng-template>`
})
export class NavbarComponent {
  auth = inject(AuthService);
  open = signal(false);
}
