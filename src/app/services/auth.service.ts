import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000/users';
  private storageKey = 'shelves_user';

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<boolean> {
    return this.http.get<any[]>(`${this.apiUrl}?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`)
      .pipe(
        map(users => {
          if (users && users.length > 0) {
            const user = { id: users[0].id, username: users[0].username };
            localStorage.setItem(this.storageKey, JSON.stringify(user));
            return true;
          }
          return false;
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
    this.router.navigate(['/login']);
  }

  get isLoggedIn(): boolean {
    return !!localStorage.getItem(this.storageKey);
  }

  get currentUser(): { id: number; username: string } | null {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : null;
  }
}
