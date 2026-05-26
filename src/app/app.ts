import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
  count:number = 0;

  // handleAdd(){
  //   this.count++;
  // }

  //  handleMinus(){
  //   if(this.count > 0){
  //     this.count--;
  //   }
  // }

  //  handleReset(){
  //   this.count =0;
  // }


  handle(value:string){
    if(value ==='plus'){
      this.count++;
    }
    else if(value ==='minus'){
      if(this.count > 0){
        this.count--;
       }
    }
    else{
      this.count=0;
    }
  }
}
