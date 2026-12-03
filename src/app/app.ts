import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './componentes/header/header';
import { Hero } from './componentes/hero/hero';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Hero],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('proyecto-liga');
}
