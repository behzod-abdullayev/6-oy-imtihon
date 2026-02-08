import type { NextFunction, Request, Response } from "express";
export declare const getAllCategories: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getOneCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
interface AuthRequest extends Request {
    user?: {
        id: number;
        [key: string]: any;
    };
}
export declare const addCategory: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const updateCategory: (req: AuthRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteCategory: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=category.controller.d.ts.map