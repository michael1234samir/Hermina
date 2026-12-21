import { Routes } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Mainlib } from './mainlib/mainlib';

export const routes: Routes = [
  { path: '/login', component: Liblogin },
  { path: '/', component: Mainlib },
];
