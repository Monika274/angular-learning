
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { from, of } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Component({
  selector: 'app-rxjs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rxjs.html',
  styleUrls: ['./rxjs.css'],
})
export class Rxjs {

  cityList: string[] = ["Delhi", "Mumbai", "Chennai", "Kolkata"]; //normal variable
  cityList$ = of(["Delhi", "Mumbai", "Chennai", "Kolkata"]); //observable variable, we can subscribe to this variable and get the data
  cities$ = from(["Delhi", "Mumbai", "Chennai", "Kolkata"]);

constructor() {

this.cityList$.subscribe((cityData:string[]) => {
  // debugger;
  console.log(cityData);
})

this.cities$.subscribe((city:string)=>{
  // debugger;
  console.log(city);
})

  const myObs$ = new Observable(value =>{
    value.next("demo text")
  })

  myObs$.subscribe(message => {
    // debugger;
    console.log(message);
  })
}
}
