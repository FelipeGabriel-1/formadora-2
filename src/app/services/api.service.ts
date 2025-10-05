import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonsGen1(): Observable<any> {
    return this.http.get(`${this.baseUrl}/pokemon?limit=151&offset=0`);
  }
}
