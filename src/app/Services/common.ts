import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Common {
  constructor(private http: HttpClient) {}

  getUserData() {
     return this.http.get('https://jsonplaceholder.typicode.com/users').pipe(
      map((res:any) => 
      res.map((user:any) =>{ return {id:user.id,name:user.name}}))
     );
  }

  getSingleUserData() {
    return this.http.get('https://jsonplaceholder.typicode.com/users/2').pipe(
      map((user:any) => {
        return {name : user.name,address: user.address}
      })
    );
  }
}
