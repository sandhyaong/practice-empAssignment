import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  constructor(private route:Router){}
  product(){
    this.route.navigate(['/','product']);
  }
  home(event:any){
    this.route.navigate(['Home']);
  }
  contact(){
    this.route.navigate(['/','contact']);
  }
}
