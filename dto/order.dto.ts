export interface CreateOrderDto {
  productId: number;
  quantity: number;
  address: string;
  phoneNumber?: string;
}