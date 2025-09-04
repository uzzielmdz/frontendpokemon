import { Component } from '@angular/core';
import { InicioComponent } from './inicio/inicio.component'; // Asegúrate de importar el HomeComponent
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: true, // Marca el componente como independiente
  imports: [RouterOutlet, HttpClientModule, InicioComponent], // 👈 agrega HttpClientModule aquí
  template: `<router-outlet></router-outlet>`
})
export class AppComponent {
  title = 'frontend';
}



