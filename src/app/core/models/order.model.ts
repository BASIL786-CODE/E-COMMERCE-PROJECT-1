export interface Order {

  id?: number;
  userId: number;
  items: any[];
  totalAmount: number;
  orderDate: string;
  status: string;
}