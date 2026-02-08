export interface CreateCategoryDto {
    title: string;
    image: string;
    description: string;
    attributes?: Record<string, any>;
}
export interface UpdateCategoryDto {
    title?: string;
    image?: string;
    description?: string;
    attributes?: Record<string, any>;
}
//# sourceMappingURL=category.dto.d.ts.map