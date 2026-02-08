import { Model } from "sequelize";
export declare class Product extends Model {
    id: number;
    title: string;
    price: number;
    categoryId: number;
    quantity: number;
    description: string;
    image: string;
    attributes: object;
}
//# sourceMappingURL=product.model.d.ts.map