import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/tickets/ticket.routes')
      .then(m => m.ticketRoutes)
  }
];