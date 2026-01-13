import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../../../core/ticket.service';
import { TicketCreateRequest } from '../../../../core/ticket.model';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ticket-form.component.html',
  styleUrl: './ticket-form.component.css'
})
export class TicketFormComponent {

  ticket: TicketCreateRequest = {
    tipo: 'INCIDENTE',
    prioridadManual: 1,
    descripcion: '',
    usuarioId: 1
  };

  constructor(
    private ticketService: TicketService,
    private router: Router
  ) {}

  guardar() {
    this.ticketService.create(this.ticket).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => console.error(err)
    });
  }

  cancelar() {
    this.router.navigate(['/']);
  }
}
