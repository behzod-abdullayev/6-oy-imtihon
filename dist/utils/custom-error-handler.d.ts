export default class CustomErrorHandler extends Error {
    status: number;
    errors: any[];
    constructor(status: number, message: string, errors?: any[]);
    static UnAuthorized(message: string, errors?: any[]): CustomErrorHandler;
    static BadRequest(message: string, errors?: any[]): CustomErrorHandler;
    static NotFound(message: string, errors?: any[]): CustomErrorHandler;
    static forbidden(message: string, errors?: any[]): CustomErrorHandler;
    static conflict(message: string, errors?: any[]): CustomErrorHandler;
}
//# sourceMappingURL=custom-error-handler.d.ts.map