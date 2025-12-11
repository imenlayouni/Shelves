import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { shelf } from '../models/shelf.model';

@Injectable({
  providedIn: 'root',
})
export class ShelfService {
  private apiUrl='http://localhost:3000/shelves';

  constructor(private http:HttpClient) {}

  getAll(): Observable<shelf[]> {
    return this.http.get<shelf[]>(this.apiUrl);
  }

  getById(id:number | string):Observable<shelf>{
    return this.http.get<shelf>(`${this.apiUrl}/${id}`);
  }

  add(shelf: shelf): Observable<shelf>{
    return this.http.post<shelf>(this.apiUrl,shelf);
  }

  update(id:number | string, shelf: shelf): Observable<shelf>{
    return this.http.put<shelf>(`${this.apiUrl}/${id}`, shelf);
  }

  delete(id:number | string): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
