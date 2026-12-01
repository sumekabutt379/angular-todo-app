import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  {
    path: 'users',
    loadComponent: () =>
      import('./users-grid/users-grid').then((m) => m.UsersGrid),
  },
];