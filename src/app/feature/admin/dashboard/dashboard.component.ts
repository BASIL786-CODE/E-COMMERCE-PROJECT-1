import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { UserService } from '../../../core/services/userservice.service';
import { OrderService } from '../../../core/services/order.service';
import { ChartData, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
 
})
export class DashboardComponent implements OnInit {
  totalProducts = 0;
  totalUsers = 0;
  totalOrders = 0;
  totalRevenue = 0;

  constructor(
    private productService: ProductService,
    private userService: UserService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.productService.getProducts().subscribe(products => {
      this.totalProducts = products.length;
    });

    this.userService.getUsers().subscribe(users => {
      this.totalUsers = users.length;
    });

    this.orderService.getOrders().subscribe(orders => {
      this.totalOrders = orders.length;
      this.totalRevenue = orders.reduce((sum: number, o: any) => sum + o.totalAmount, 0);
    });
  }
  public salesData: ChartData<'bar'> = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{ label: 'Sales', data: [200, 450, 300, 600, 800, 500, 700], backgroundColor: '#3b82f6' }]
};
}
