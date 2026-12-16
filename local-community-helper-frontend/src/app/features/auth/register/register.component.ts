import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
  <div class="mx-auto max-w-md card mt-6">
    <h1 class="text-2xl font-extrabold text-primary">Create your account</h1>
    <form [formGroup]="form" (ngSubmit)="submit()" class="mt-4 space-y-4">
      <div class="grid grid-cols-2 gap-3">
        @for (r of roles; track r.value) {
          <label class="cursor-pointer rounded-lg border p-3 text-sm" [class]="form.value.role === r.value ? 'border-accent bg-accent-light' : 'border-slate-300'">
            <input type="radio" class="sr-only" formControlName="role" [value]="r.value" />
            <span class="block font-bold">{{ r.title }}</span><span class="text-slate-500">{{ r.hint }}</span>
          </label>
        }
      </div>
      <div><label class="label" for="name">Full name</label>
        <input id="name" class="input" formControlName="name" />
        @if (form.controls.name.touched && form.controls.name.invalid) { <p class="err">Name is required.</p> }</div>
      <div><label class="label" for="email">Email</label>
        <input id="email" class="input" type="email" formControlName="email" />
        @if (form.controls.email.touched && form.controls.email.invalid) { <p class="err">Enter a valid email.</p> }</div>
      <div><label class="label" for="pw">Password</label>
        <input id="pw" class="input" type="password" formControlName="password" />
        @if (form.controls.password.touched && form.controls.password.invalid) { <p class="err">Use at least 6 characters.</p> }</div>
      @if (error()) { <p class="err">{{ error() }}</p> }
      <button class="btn-accent w-full" [disabled]="form.invalid || loading()">{{ loading() ? 'Creating…' : 'Create account' }}</button>
    </form>
    <p class="mt-4 text-sm text-slate-500">Already registered? <a routerLink="/login" class="font-semibold text-primary">Log in</a></p>
  </div>`
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  loading = signal(false);
  error = signal('');
  roles = [
    { value: 'USER', title: 'I need help', hint: 'Book local helpers' },
    { value: 'VENDOR', title: 'I offer services', hint: 'Get booking requests' }
  ];
  form = this.fb.nonNullable.group({
    role: ['USER' as 'USER' | 'VENDOR', Validators.required],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true); this.error.set('');
    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/login']),
      error: e => { this.loading.set(false); this.error.set(e.error?.message || 'Could not create the account. Try a different email.'); }
    });
  }
}
