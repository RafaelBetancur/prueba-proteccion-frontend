import { Routes } from '@angular/router';
import { TicketListComponent } from './pages/ticket-list/ticket-list.component';
import { TicketFormComponent } from './components/ticket-form/ticket-form.component';

export const ticketRoutes: Routes = [
  { 
    path: '',
    component: TicketListComponent 
  },
  { 
    path: 'new',
    component: TicketFormComponent 
  }
];