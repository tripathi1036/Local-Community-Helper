import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, RegisterRequest, Role, User } from '../models/user.model';

const KEY = 'lch_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private _user = signal<User | null>(this.load());

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => !!this._user());
  readonly role = computed<Role | null>(() => this._user()?.role ?? null);
  readonly dashboardLink = computed(() => (this.role() === 'VENDOR' ? '/dashboard/vendor' : '/dashboard/user'));

  get token(): string | null { return this._user()?.token ?? null; }

  login(body: LoginRequest) {
    return this.http.post<User>(`${environment.baseUrl}/auth/login`, body).pipe(tap(u => this.save(u)));
  }
  register(body: RegisterRequest) {
    return this.http.post<unknown>(`${environment.baseUrl}/auth/register`, body);
  }
  logout() {
    localStorage.removeItem(KEY);
    this._user.set(null);
    this.router.navigate(['/login']);
  }
  private save(u: User) { localStorage.setItem(KEY, JSON.stringify(u)); this._user.set(u); }
  private load(): User | null {
    try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; }
  }
}
