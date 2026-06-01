import { Component } from '@angular/core';
import { Usuario } from '../../interfaces/usuario';
import { UsuarioLista } from '../usuario-lista/usuario-lista';

@Component({
  selector: 'app-usuario-dashboard',
  imports: [UsuarioLista],
  templateUrl: './usuario-dashboard.html',
  styleUrl: './usuario-dashboard.css',
})
export class UsuarioDashboard {

  // Crear un variable que va a guardaar el numero de id que el hijo esta emitiendo

  // Puede casos donde se emitan o enviente datos null (vacios)

  idCapturado: number | null = null;

  // Tener un array de usuarios
  listaUsuarios: Usuario[] = [
    {
      id: 1,
      nombres: "Beymar Edwin" ,
      apellidoPaterno: "Vargas",
      apellidoMaterno: "Gutierrez", 
      ci: "12637555",
      numeroCelular: 63051151,
      edad: 22,
      estado: true
    },
    {
      id: 2,
      nombres: "Daniela" ,
      apellidoPaterno: "Villa",
      apellidoMaterno: "Nuñez",
      ci: "98126734",
      numeroCelular: 60396147, 
      edad: 27,
      estado: false
    },
    {
      id: 3,
      nombres: "Julian Alberto" ,
      apellidoPaterno: "Rodriguez",
      apellidoMaterno: "Mendez",
      ci: "56129012",
      numeroCelular: 76128912, 
      edad: 30,
      estado: true
    }
  ]

  // Crear un nuevo metodo que se va a encargar de ejecutar cuando el hijo dispara o emite su output
  capturarId(idUsuario: number){
    this.idCapturado = idUsuario;
  }
}