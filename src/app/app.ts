import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Main } from './main/main';
import { Liblogin } from './liblogin/liblogin';

@Component({
  imports: [RouterOutlet, Main, Liblogin],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Hermina');
}
