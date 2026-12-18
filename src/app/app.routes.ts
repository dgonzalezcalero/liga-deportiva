import { Routes } from '@angular/router';

import { Hero } from './componentes/hero/hero';
import { Arbitros } from './componentes/arbitros/arbitros';

export const routes: Routes = [

{
    path: '',
    component: Hero
},
{
    path: 'arbitros',
    component : Arbitros
}



];
