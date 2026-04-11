import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  constructor() {
    const data = localStorage.getItem('user');
    if (data) {
      this.userSubject.next(JSON.parse(data));
    }
  }

  login(username: string, password: string): boolean {
    const users = [
      {
        username: 'admin',
        password: '123',
        nombre: 'KEVIN',
        apellido: 'MARTINEZ',
        rol: 'Administrador',
        genero: 'M',
      },
      {
        username: 'maria',
        password: '123',
        nombre: 'MARIA',
        apellido: 'LOPEZ',
        rol: 'Usuario',
        genero: 'F',
      },
      {
        username: 'juan',
        password: '123',
        nombre: 'JUAN',
        apellido: 'PEREZ',
        rol: 'Supervisor',
        genero: 'M',
      },
    ];

    const found = users.find(
      (u) => u.username === username && u.password === password,
    );

    if (found) {
      localStorage.setItem('user', JSON.stringify(found));
      this.userSubject.next(found); // actualiza toda la app
      return true;
    }

    return false;
  }

  logout() {
    localStorage.removeItem('user');
    this.userSubject.next(null);
  }

  getUser() {
    return this.userSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.userSubject.value;
  }
}
