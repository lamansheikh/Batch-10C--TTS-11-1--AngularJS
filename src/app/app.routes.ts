import { Routes } from '@angular/router';
import { Home } from './components/pages/home/home';
import { Login } from './components/auth/login/login';

export const routes: Routes = [
     { path: '', component: Home },
     {
    path: 'login',
   
    children: [
      { path: '', component: Login }
    ]}
];
