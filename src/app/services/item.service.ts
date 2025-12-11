import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../models/item.model';

@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  private apiUrl='http://localhost:3000/items';

  constructor(private http:HttpClient) { }

  getAll(): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl);
}

getById(id: number | string): Observable<Item>{
  return this.http.get<Item>(`${this.apiUrl}/${id}`);
}

add(item:Item): Observable<Item>{
  return this.http.post<Item>(this.apiUrl, item);
}

update(id: number | string, item:Item): Observable<Item>{
  return this.http.put<Item>(`${this.apiUrl}/${id}`, item);
}

delete(id: number | string): Observable<void>{
  return this.http.delete<void>(`${this.apiUrl}/${id}`);  
}
}
