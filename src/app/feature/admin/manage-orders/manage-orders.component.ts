import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-manage-orders',
  templateUrl: './manage-orders.component.html',

})
export class ManageOrdersComponent implements OnInit {
  orders: any[] = [];
  loading = false;
  statuses = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];

  constructor(
    private orderService: OrderService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this.orderService.getOrders().subscribe({
      next: (res) => {
        this.orders = res;
        this.loading = false;
      },
      error: () => {
        this.toastr.error('Failed to load orders');
        this.loading = false;
      }
    });
  }

  updateStatus(order: any, newStatus: string) {
    const updatedOrder = { ...order, status: newStatus };

    this.orderService.updateOrder(order.id, updatedOrder).subscribe({
      next: () => {
        order.status = newStatus;
        this.toastr.success('Order status updated successfully');
      },
      error: () => this.toastr.error('Failed to update order')
    });
  }
}
