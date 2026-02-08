import { Model } from "sequelize";
export declare class Order extends Model {
    id: number;
    userId: number;
    productId: number;
    quantity: number;
    totalPrice: number;
    address: string;
    status: "pending" | "completed" | "cancelled";
}
//# sourceMappingURL=order.model.d.ts.map