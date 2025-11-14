import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order } from '../models/order.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
private apiurl ='http://localhost:3000/orders'

  constructor(private http:HttpClient) { }
  placeOrder(order: Order): Observable<Order> {
    return this.http.post<any>(this.apiurl, order);
  }
   getUserOrders(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiurl}?userId=${userId}`);
  }
  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.apiurl)}
 updateOrder(id: string, order: any): Observable<any> {
    return this.http.put<any>(`${this.apiurl}/${id}`, order);
  }

}
