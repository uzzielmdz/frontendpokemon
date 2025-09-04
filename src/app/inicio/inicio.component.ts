import { Component } from '@angular/core';
import { PokemonService } from '../services/pokemon.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
  standalone: true ,// Marca el componente como independiente
  imports: [FormsModule, CommonModule] // 👈 añade esto

})
export class InicioComponent {
  title = 'pokedex';
  searchTerm: string = '';
  pokemon: any = null;
  error: string = '';

  constructor(private pokemonService: PokemonService) {}

  buscarPokemon() {
    this.error = '';
    this.pokemon = null;
    if (!this.searchTerm) {
      this.error = 'Ingresa un nombre o ID de Pokémon.';
      return;
    }
    this.pokemonService.getPokemon(this.searchTerm.toLowerCase().trim())
      .subscribe({
        next: (data) => {
          this.pokemon = data;
        },
        error: () => {
          this.error = 'Pokémon no encontrado.'; 
        }
      });

        }

        getEstadisticas() {
  if (!this.pokemon || !this.pokemon.estadistias) {
    return [];
  }
  return Object.entries(this.pokemon.estadistias).map(([key, value]) => ({
    key,
    value
  }));
}
}