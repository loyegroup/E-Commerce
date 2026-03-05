export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  cartQty: number;
}