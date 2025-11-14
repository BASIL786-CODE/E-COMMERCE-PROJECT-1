import { Component, OnInit } from '@angular/core';
import { OrderService } from 'src/app/core/services/order.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',

})
export class OrderComponent implements OnInit{
 orders:any[]=[]
   userId = 1;
   constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.orderService.getUserOrders(this.userId).subscribe(data => {
      this.orders = data;
    });
  }
}
