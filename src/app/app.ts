import { Component, Inject, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Lib } from './lib';
import { Mainlib } from './mainlib/mainlib';
import { Staffs } from './staffs/staffs';
import { HtmlParser } from '@angular/compiler';

@Component({
  imports: [RouterOutlet, Mainlib, Liblogin, Staffs],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  router = inject(Router);
  protected readonly title = signal('Hermina');
  route(number: number) {
    if (number == 0) {
      this.router.navigate(['/']);
    }
    if (number == 1) {
      this.router.navigate(['staff']);
    }
    if (number == 2) {
      this.router.navigate(['/']);
    }
  }
}
