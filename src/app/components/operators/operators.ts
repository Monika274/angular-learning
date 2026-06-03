import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { filter, map, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { Common } from '../../Services/common';

@Component({
  selector: 'app-operators',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './operators.html',
  styleUrl: './operators.css',
})
export class Operators {
  rollNumbers$ = of(1, 2, 3, 4, 5,6,7,8,9,10);
  // data: any;

  constructor(private http: HttpClient, private commonService: Common) {
    // this.rollNumbers$.pipe(filter(num => num % 2 === 0)).subscribe(res => console.log(res));

// this.rollNumbers$.pipe(map(num =>num*2)).subscribe(res =>{console.log(res);});

this.commonService.getUserData().subscribe((res:any) => {console.log(res);});

this.commonService.getSingleUserData().subscribe((res:any) => {console.log(res);});
}
}
