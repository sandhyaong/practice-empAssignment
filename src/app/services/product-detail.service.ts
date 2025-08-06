import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductDetailService {
ProductDetals:BehaviorSubject<any> =  new BehaviorSubject({});

  constructor() { }
  getProduct(){
    this.ProductDetals.next('');
  }
  
}
