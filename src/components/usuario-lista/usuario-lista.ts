import { Component, input, output } from '@angular/core';
import { Usuario } from '../../interfaces/usuario';

@Component({
  selector: 'app-usuario-lista',
  imports: [],
  templateUrl: './usuario-lista.html',
  styleUrl: './usuario-lista.css',
})
export class UsuarioLista {

  // Variable que va a recibir los usuarios
  listaUsuarios = input<Usuario[]>();

  // Crear un variable que se encarge de almacenar el id del usuario que vamos a emitir o enviar
  idUsuarioEmitido = output<number>();

  // Método o función que se encargue de emitir o enviar el usuario que se obtenga, y este método debe funcionar cuando se haga click en el boton creado en la plantilla html}

  // Los eventos emiten
  emitirIdUsuario(idUsuario: number){
    // Testear, console.log()
    // Obtiene correctamente el id, ahora falta el proceso de emision del id
    console.log("Id Obtenido: " +idUsuario)

    this.idUsuarioEmitido.emit(idUsuario)
  } 

  // Onclick
  // MouseMove
  // MouseHover
  // KeyDown
  // DbClick
  // SubMit
  // Scroll
  // Keyup
}