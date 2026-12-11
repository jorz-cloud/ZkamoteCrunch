
export interface Product {
  id: string | number;
  name: string;
  flavor: string;
  price: number;
  weight: string;
  image: string;
  description: string;
  stock?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Customer {
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: "GCash" | "Cash on Delivery";
  orderType: "Retail" | "Wholesale";
}
