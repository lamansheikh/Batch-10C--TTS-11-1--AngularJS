import { Routes } from '@angular/router';
import { Home } from './components/pages/home/home';
import { Register } from './components/pages/auth/register/register';
import { Login } from './components/pages/auth/login/login';
import { ViewDeals } from './components/pages/view-deals/view-deals';
import { Contact } from './components/pages/contact/contact';



export const routes: Routes = [
     { path: '', component: Home },
     { path: 'register', component: Register },
     { path: 'login', component: Login },
     { path: 'viewdeals', component: ViewDeals },
     { path: 'contact', component: Contact },
     
     
]

