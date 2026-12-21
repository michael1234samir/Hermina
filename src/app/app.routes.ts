import { Routes } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Mainlib } from './mainlib/mainlib';
import { Staffs } from './staffs/staffs';
import { Component } from '@angular/core';

export const routes: Routes = [
  { path: 'login', component: Liblogin },
  { path: '', component: Mainlib },
  { path: 'staff', component: Staffs },
];
