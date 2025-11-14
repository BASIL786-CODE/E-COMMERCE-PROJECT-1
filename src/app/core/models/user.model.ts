export interface User {
  length: number;
  
  id: string | number;
  name: string;
  email: string;
password:number;
 role: 'admin' | 'user'
cart?:any[]
orders?:any
status:string;
}