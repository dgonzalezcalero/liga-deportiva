import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';


export interface Arbitro {
    _id : string;
    nombre : string;
    deporte : string;
    partidos_arbitrados : number;
}

@Injectable({
    providedIn : 'root'
})
export class ArbitrosService {

    private http = inject(HttpClient);

    private url = 'http://localhost:3000/arbitros';

    obtenerArbitros(): Observable<Arbitro[]> {
        return this.http.get<Arbitro[]>(this.url);
    }

}

