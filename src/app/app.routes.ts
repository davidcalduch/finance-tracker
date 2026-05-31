import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'transactions', loadChildren: () => import('./pages/transactions/transactions.routes').then(m => m.routes) },
  { path: 'add-transaction', loadChildren: () => import('./pages/add-transaction/add-transaction.routes').then(m => m.routes) }
];
