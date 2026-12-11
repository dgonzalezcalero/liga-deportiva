import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser'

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

  async enviarInscripcion () {
    
    // Datos que enviar al servicio de EMAILJS
    const datos = {
      nombre : this.nombre,
      correo : this.correo,
      tlfno : this.tlfno
    };
    
    try {

      await emailjs.send('service_id', 'template_id', datos , {publicKey : 'public_key'});

      alert("Inscripción realizada correctamente!!");

      this.nombre = '';
      this.correo = '';
      this.tlfno = '';

      this.cerrarModal();

    } catch (error) {
      alert("Error al enviar la inscripcion");
      console.log(error);
    }
  }
}
