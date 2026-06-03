import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { forkJoin, of } from 'rxjs';

@Component({
  selector: 'app-fork-join',
  imports: [],
  templateUrl: './fork-join.html',
  styleUrl: './fork-join.css',
})
export class ForkJoin {
  http = inject(HttpClient);

  //static way
  $cityList = of([' New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix']);
  $countryList = of(['USA', 'Canada', 'Mexico', 'Brazil', 'Argentina']);

  constructor() {
    forkJoin([this.$cityList, this.$countryList]).subscribe((res: any) => {
      console.log('forkjoin', res);
      // debugger;
    });

    //using api responses
    const $users = this.http.get('https://jsonplaceholder.typicode.com/users');
    const $posts = this.http.get('https://jsonplaceholder.typicode.com/posts');
    forkJoin([$users, $posts]).subscribe(
      (res: any) => {
        console.log("using api responses", res);
      },
      (error) => {
        console.error("Error in forkJoin", error);
      }
    );
    // here if any of the api fails then it will throw error and we will not get any response in the
    //  subscribe block. so we can handle it ising error handling operators like catchError
    //  or we can use the catchError operator in the individual api calls to handle the error and return
    //  a default value or an empty array so that the forkJoin will still emit a value and we can handle it in the subscribe block.  
  }
}
