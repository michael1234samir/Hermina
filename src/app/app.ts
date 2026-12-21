import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Liblogin } from './liblogin/liblogin';
import { Lib } from './lib';
import { Mainlib } from './mainlib/mainlib';

@Component({
  imports: [RouterOutlet, Mainlib, Liblogin],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Hermina');
}
