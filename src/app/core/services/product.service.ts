import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

 
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

 
  getProductsByCategory(category: string): Observable<any[]> {
    const url = category ? `${this.apiUrl}?category=${category}` : this.apiUrl;
    return this.http.get<any[]>(url);
  }

 
  searchProducts(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?q=${query}`);
  }
  getProductById(id: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/${id}`);
}
getProductspage(page: number = 1, limit: number = 6) {
  const params = new HttpParams()
    .set('_page', page)
    .set('_limit', limit);

  return this.http.get<any[]>(this.apiUrl, { params, observe: 'response' });
}
addProduct(product: any) {
  return this.http.post(this.apiUrl, product);
}

updateProduct(id: number, product: any) {
  return this.http.put(`${this.apiUrl}/${id}`, product);
}

deleteProduct(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}
}
