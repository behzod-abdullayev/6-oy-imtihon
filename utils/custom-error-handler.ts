export default class CustomErrorHandler extends Error {
    public status: number;
    public errors: any[];

    constructor(status: number, message: string, errors: any[] = []) {
        super(message);
        this.status = status;
        this.errors = errors;

        Object.setPrototypeOf(this, CustomErrorHandler.prototype);
    }

    static UnAuthorized(message: string, errors: any[] = []): CustomErrorHandler {
        return new CustomErrorHandler(401, message, errors);
    }

    static BadRequest(message: string, errors: any[] = []): CustomErrorHandler {
        return new CustomErrorHandler(400, message, errors);
    }

    static NotFound(message: string, errors: any[] = []): CustomErrorHandler {
        return new CustomErrorHandler(404, message, errors);
    }

    static forbidden(message: string, errors: any[] = []): CustomErrorHandler {
        return new CustomErrorHandler(403, message, errors);
    }

    static conflict(message: string, errors: any[] = []): CustomErrorHandler {
        return new CustomErrorHandler(409, message, errors);
    }
}
