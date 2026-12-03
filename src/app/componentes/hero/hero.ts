import { Component } from '@angular/core';
import { Inscripcion } from '../inscripcion/inscripcion';

@Component({
  selector: 'app-hero',
  imports: [Inscripcion],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {

}
