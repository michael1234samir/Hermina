import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-liblogin',
  styleUrl: './liblogin.css',
  templateUrl: './liblogin.html',
})
export class Liblogin {
  login = signal<boolean>(false);
  selected1 = signal<boolean>(false);
  selected2 = signal<boolean>(false);
  select1(number:number){
    if(number==0){
       this.selected2.set(false);

      this.selected1.set(true);
    }
     if (number == 2) {
       this.selected2.set(true);
       this.selected1.set(false);
     }
  }
}
