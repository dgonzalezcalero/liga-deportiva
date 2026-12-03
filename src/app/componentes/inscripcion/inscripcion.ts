import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscripcion',
  imports: [FormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {

  modalAbierto = false;

  nombre = '';
  correo = '';
  tlfno = '';

  abrirModal() {
    this.modalAbierto = true;
    console.log("entro");
  }

  cerrarModal () {
    this.modalAbierto = false;
  }

  enviarInscripcion () {
    console.log(this.nombre);
    console.log(this.correo);
    console.log(this.tlfno);

    this.cerrarModal();
  }
}
