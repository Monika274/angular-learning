import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-events',
  imports: [],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events {
  //Event Binding with signals = updating previous count variable as signal
  count = signal(0);
  increment(){
    this.count.update((c=> c+1));
  }


  showEvent(e:any){
    console.log(e);
  }


  userName ="";

  updateUser(value:string){
     this.userName=value;
  }

handleSubmit(e:any){
e.preventDefault();
console.log("form submitted")
}
}
