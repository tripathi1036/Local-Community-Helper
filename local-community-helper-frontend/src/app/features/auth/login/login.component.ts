import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="mx-auto max-w-md card mt-6">
    <h1 class="text-2xl font-extrabold text-primary">Welcome back</h1>
    <form [formGroup]="form" (ngSubmit)="submit()" class="mt-4 space-y-4">
      <div><label class="label" for="email">Email</label>
        <input id="email" class="input" type="email" formControlName="email" />
        @if (form.controls.email.touched && form.controls.email.invalid) { <p class="err">Enter a valid email.</p> }</div>
      <div><label class="label" for="pw">Password</label>
        <input id="pw" class="input" type="password" formControlName="password" />
        @if (form.controls.password.touched && form.controls.password.invalid) { <p class="err">Password is required.</p> }</div>
      @if (error()) { <p class="err">{{ error() }}</p> }
      <button class="btn-primary w-full" [disabled]="form.invalid || loading()">{{ loading() ? 'Logging in…' : 'Log in' }}</button>
    </form>
    <p class="mt-4 text-sm text-slate-500">New here? <a routerLink="/register" class="font-semibold text-primary">Create an account</a></p>
  </div>`
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  loading = signal(false);
  error = signal('');
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true); this.error.set('');
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => this.router.navigateByUrl(this.route.snapshot.queryParams['returnUrl'] || this.auth.dashboardLink()),
      error: e => { this.loading.set(false); this.error.set(e.error?.message || 'Email or password is incorrect.'); }
    });
  }
}
