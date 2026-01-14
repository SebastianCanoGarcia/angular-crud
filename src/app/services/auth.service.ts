import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  API = 'http://192.168.0.27:3000/api/auth';

  constructor(private http: HttpClient) {}
//*
  login(email: string, password: string) {
    return this.http.post<any>(`${this.API}/login`, { email, password }).pipe(
      tap(res => localStorage.setItem('token', res.token))
    );
  }
  //*/


  register(email: string, password: string) {
    return this.http.post(`${this.API}/register`, { email, password });
  }

  logout() {
    localStorage.removeItem('token');
  }

  isLogged() {
    return !!localStorage.getItem('token');
  }
}
