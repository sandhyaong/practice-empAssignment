import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent {
  empList:any[]=[[1,'abc', 'xyz',200,20/20/2000,'abc@gmail.com'],
   [2,'abc', 'xyz',200,20/20/2000,'abc@gmail.com'],
   [3,'abc', 'xyz',200,20/20/2000,'abc@gmail.com'],
   [,'abc', 'xyz',200,20/20/2000,'abc@gmail.com']
  ]
  }

