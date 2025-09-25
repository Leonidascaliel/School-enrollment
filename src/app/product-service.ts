import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Professors } from './professor';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  apiUrl = "http://localhost:3000/Professor";
  
  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Professors[]>{
    return this.http.get<Professors[]>(this.apiUrl);
  }
  save(product: Professors): Observable<Professors>{
    return this.http.post<Professors>(this.apiUrl, product);
  }
  delete(product: Professors): Observable<Professors>{
    return this.http.delete<Professors>(`${this.apiUrl}/${product.id}`);
  }
  update(product: Professors): Observable<Professors>{
    return this.http.put<Professors>(`${this.apiUrl}/${product.id}`, product);
  } 
}

