export interface CreateProductDto {
    title: string;
    price: number;
    quantity: number;
    categoryId: number;
    description: string;
    image: string;
    attributes?: Record<string, any>;
}
export interface UpdateProductDto {
    title?: string;
    price?: number;
    quantity?: number;
    categoryId?: number;
    description?: string;
    image?: string;
    attributes?: Record<string, any>;
}
//# sourceMappingURL=product.dto.d.ts.map