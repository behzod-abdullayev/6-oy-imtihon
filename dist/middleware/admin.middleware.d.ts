import type { NextFunction, Request, Response } from "express";
export declare const validateChangeRole: (req: Request, res: Response, next: NextFunction) => void;
export declare const restrictTo: (...roles: string[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=admin.middleware.d.ts.map