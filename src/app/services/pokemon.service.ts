import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'http://localhost:8080/pokemon'; // URL de tu backend en Spring Boot

  constructor(private http: HttpClient) {}

  getPokemon(nameOrId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${nameOrId}`);
  }
}
