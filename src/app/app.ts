import { Component, signal } from '@angular/core';
import { UsuarioDashboard } from '../components/usuario-dashboard/usuario-dashboard';

@Component({
  selector: 'app-root',
  imports: [UsuarioDashboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('salida-datos');
}