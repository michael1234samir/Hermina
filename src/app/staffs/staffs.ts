import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-staffs',
  styleUrl: './staffs.css',
  templateUrl: './staffs.html',
})
export class Staffs {
  staffs = signal<staffs[]>([
    {
      img: '/New%20folder/_5.png',
      name: 'الكتب الدينية',
      qua: 20,
      color: 'ffdcc3',
    },
    {
      img: '/New%20folder/_3.png',
      name: 'الترانيم والهدايا',
      qua: 18,
      color: 'd7e2ff',
    },
    {
      img: '/New%20folder/_6.png',
      color: '6ffbbe',

      name: 'البخور',
      qua: 21,
    },
    {
      img: '/New%20folder/_1.png',
      color: 'ffdcc3',
      name: 'أدوات مدرسية',
      qua: 30,
    },
    {
      img: '/New%20folder/_5.png',
      color: 'd7e2ff',

      name: 'ألعاب مستوردة',
      qua: 15,
    },
    {
      img: '/New%20folder/_2.png',
      color: 'd7e2ff',

      name: 'صلبان وصور خشبية',
      qua: 22,
    },
  ]);
}
