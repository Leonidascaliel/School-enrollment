import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { ProfessorsComponent } from './professors-component/professors-component';
import { DisciplinesComponent } from './disciplines-component/disciplines-component';
import { Professor } from './professor';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  apiUrl = "http://localhost:3000/products";
  
  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Professor[]>{
    return this.http.get<Professor[]>(this.apiUrl);
  }
  save(product: Professor): Observable<Professor>{
    return this.http.post<Professor>(this.apiUrl, product);
  }
  delete(product: Professor): Observable<Professor>{
    return this.http.delete<Professor>(`${this.apiUrl}/${product.id}`);
  }
  update(product: Professor): Observable<Professor>{
    return this.http.put<Professor>(`${this.apiUrl}/${product.id}`, product);
  } 
}

