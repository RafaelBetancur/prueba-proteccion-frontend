export interface Usuario {
    id: number;
    nombre?: string;
    cedula?: string;
  }
  
  export interface Ticket {
    id?: number;
    tipo: 'INCIDENTE' | 'REQUERIMIENTO' | 'CONSULTA';
    prioridadManual: number;
    fechaCreacion?: string;
    usuario: Usuario;
    descripcion: string;
  }

  export interface TicketCreateRequest {
    tipo: 'INCIDENTE' | 'REQUERIMIENTO' | 'CONSULTA';
    prioridadManual: number;
    descripcion: string;
    usuarioId: number;
  }