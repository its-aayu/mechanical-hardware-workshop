export type CartItem = {
  cartItemId: string;
  productId: string;
  name: string;
  price?: number;
  quantity: number;

  specifications?: Record<string, string>;

  image?: string;
};