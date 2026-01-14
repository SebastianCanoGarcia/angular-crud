import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { tap, throwError, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {

  API = 'http://192.168.0.27:3000/api/products';

  constructor(private http: HttpClient) {}

  getAll() {
    const token = localStorage.getItem('token');
    var res = this.http.get<any[]>(this.API, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res;
  }


  getOne(id: string) {
    const token = localStorage.getItem('token');
    var res = this.http.get<any[]>(`${this.API}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res
  }

  create(data: any) {
    console.log('data');
    console.log(data);
    var token = localStorage.getItem('token');
    const headers = {
      Authorization: `Bearer ${token}`
    };

    var res = this.http.post<any>(
      this.API,
      data,
      { headers }
    );
    return res;
  }

  update(id: string, data: any) {
    var token = localStorage.getItem('token');
    var res = this.http.put<any[]>(`${this.API}/${id}`, data, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res

  }

  delete(id: string) {
    var token = localStorage.getItem('token');
    var res = this.http.delete(`${this.API}/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res;

  }
}
