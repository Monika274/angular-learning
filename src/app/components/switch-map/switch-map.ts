import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl,ReactiveFormsModule } from '@angular/forms';
import { exhaustMap, mergeMap, Subject } from 'rxjs';
import { switchMap } from 'rxjs/internal/operators/switchMap';

@Component({
  selector: 'app-switch-map',
  imports: [ReactiveFormsModule],
  templateUrl: './switch-map.html',
  styleUrl: './switch-map.css',
})
export class SwitchMap {
  
 http = inject(HttpClient);
 searchControl : FormControl = new FormControl();
 $loginClick = new Subject<void>();


  constructor() {
// this is executing for earch key stroke and making http call for each key stroke which is not good
      // this.searchControl.valueChanges.subscribe((search: string) => {
      //   this.http.get(`https://dummyjson.com/products/search?q=` +search).subscribe((results) => {
      //     console.log("results", results);
      //   });  
      // });


    //lets use switch map to avoid multiple http calls for each key stroke and only make http call for the latest search term
    // this.searchControl.valueChanges.pipe(
    //   switchMap((search: string) => this.http.get(`https://dummyjson.com/products/search?q=` +search))
    // ).subscribe((results) => {
    //   console.log("results", results);
    // });


   // just using merge map to show the difference between switch map and merge map
   //all the http calls will be made for each key stroke and we will get results for all the key strokes
   //they simultaneously execute and we will get results for all the key strokes
    this.searchControl.valueChanges.pipe(
      mergeMap((search:string) => this.http.get('https://dummyjson.com/products/search?q=' + search))
    ).subscribe((results)=> {
      console.log("results", results);
    })

    //similar way concatmap will also execute all the http calls for each key stroke bu
    // it it will execute them one by one in order and we will get results for all the key strokes but they will be executed one by one in order
    // this.searchControl.valueChanges.pipe(
    //   concatMap((search:string) => this.http.get('https://dummyjson.com/products/search?q=' + search))
    // ).subscribe((results)=> {
    //   console.log("results", results);
    // })


     this.$loginClick.pipe(
      exhaustMap(()=>
        this.http.get('https://jsonplaceholder.typicode.com/users')
      )
    ).subscribe((res:any) => {
      console.log("results", res);
    });
  }

  onLogin(){
    this.$loginClick.next();
  }
}
