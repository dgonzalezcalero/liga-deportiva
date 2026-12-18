import { Component, signal } from '@angular/core';

import { Header } from './componentes/header/header';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [Header, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyecto-liga');
}
