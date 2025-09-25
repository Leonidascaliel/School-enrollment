import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { DisciplinesComponent } from './disciplines-component/disciplines-component';
import { Discipline } from './disciplines';

@Injectable({
  providedIn: 'root'
})
export class DisciplinesService {
  apiUrl = "http://localhost:3000/Disciplines";
  
  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<Discipline[]>{
    return this.http.get<Discipline[]>(this.apiUrl);
  }
  save(product: Discipline): Observable<Discipline>{
    return this.http.post<Discipline>(this.apiUrl, product);
  }
  delete(product: Discipline): Observable<Discipline>{
    return this.http.delete<Discipline>(`${this.apiUrl}/${product.id}`);
  }
  update(product: Discipline): Observable<Discipline>{
    return this.http.put<Discipline>(`${this.apiUrl}/${product.id}`, product);
  } 
}

