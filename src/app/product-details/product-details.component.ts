import { Component, OnInit } from '@angular/core';
import { ProductDetailService } from '../services/product-detail.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {

  constructor(private prdservice:ProductDetailService) {
    // this.prdservice.ProductDetals.next(this.Product_List);
   }

  ngOnInit(): void {
  }
  
  sendProduct(){}
  Product_List:any[]=[
    {
      Id:1,
    Name:'Nokia',
    description:'Good Phone',
    price:'2000$',
    image:"https://www.mytrendyphone.eu/images/Nokia-110-Factory-Refurbished-Black-03092019-01-p.jpg",
  },
  {
    Id:2,
    Name:'computer',
    description:'Good Phone',
    price:'2000$',
    image:'http://3.bp.blogspot.com/-EV1HIphEtKM/UqBJbVzmw-I/AAAAAAAAAT8/907_c800Cik/s1600/nokia_asha_200.jpg'
  },
  {
    Id:3,
    Name:'Book',
    description:'Good Phone',
    price:'2000$',
    image:'http://3.bp.blogspot.com/-EV1HIphEtKM/UqBJbVzmw-I/AAAAAAAAAT8/907_c800Cik/s1600/nokia_asha_200.jpg',
  },
  
  {
    Id:4,
    Name:'Pen',
    description:'Good Phone',
    price:'2000$',
    image:'https://www.mytrendyphone.eu/images/Nokia-110-Factory-Refurbished-Black-03092019-01-p.jpg',
  }
  ];
}
