import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TicketService } from '../../../../core/ticket.service';
import { Ticket } from '../../../../core/ticket.model';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket-list.component.html',
  styleUrl: './ticket-list.component.css'

})
export class TicketListComponent implements OnInit {

  tickets: Ticket[] = [];

  constructor(
    private ticketService: TicketService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarTickets();
  }

  cargarTickets() {
    this.ticketService.getAll().subscribe({
      next: (data: Ticket[]) => {
        this.tickets = data;

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar tickets:', err);
      }
    });
  }

  irANuevoTicket() {
    this.router.navigate(['/new']);
  }
}
