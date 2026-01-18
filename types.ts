
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
