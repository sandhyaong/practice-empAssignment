import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Emp2} from '../employee2';
@Component({
  selector: 'app-newemployee',
  templateUrl: './newemployee.component.html',
  styleUrls: ['./newemployee.component.css']
})
export class NewemployeeComponent implements OnInit {
Employee:Emp2[]=[];

  constructor(private apiservice : ApiService) { }
  ngOnInit(): void {
    this.apiservice.getApi('').subscribe((res)=>
    {
      console.log(res);
      this.Employee=res;
    });
   
  }

  

}
