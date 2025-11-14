import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, switchMap, Observable } from 'rxjs';
import { User } from '../models/user.model';
export interface newUser {
  id?: number|string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'suspended';
}
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/user';

  constructor(private http: HttpClient) {}
    

  getUserById(id: string | number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  updateCart(userId: string | number, cartItems: any[]): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${userId}`, { cart: cartItems });
  }

  /** ✅ Add new order to user’s order list */
  addOrder(userId: string | number, order: any): Observable<User> {
    return this.getUserById(userId).pipe(
      switchMap((user: User) => {
        const updatedOrders = [...(user.orders || []), order];
        return this.http.patch<User>(`${this.apiUrl}/${userId}`, { orders: updatedOrders });
      })
    );
  }

  clearCart(userId: string | number): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${userId}`, { cart: [] });
  }
   getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);}
 getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
   addUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
