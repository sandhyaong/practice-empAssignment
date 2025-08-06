import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
url:string='https://dummy.restapiexample.com/api/v1/employees';
// url:string='https://fakestoreapi.com/products';
  constructor(private http:HttpClient) {}
  
  getApi(url:string):Observable<any>{
    return this.http.get(this.url);
  }
  
}
