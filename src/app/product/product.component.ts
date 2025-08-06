import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductDetailService } from '../services/product-detail.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  isProduct:boolean=false;
  constructor(private route:Router,private productser:ProductDetailService) { }
  productData:any[]=[];
  ngOnInit(): void {
    this.isProduct=!this.isProduct;
    this.productser.ProductDetals.subscribe((data)=>{
      console.log(data);
      this.productData=data
      console.log(this.productData)
    });
  }
}