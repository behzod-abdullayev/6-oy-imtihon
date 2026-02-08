import { Router } from "express";
import { createOrder, getAllOrders, getOneOrder, updateOrderStatus } from "../controller/order.controller.js";
import { orderMiddleware } from "../middleware/order.midleware.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";
const orderRouter = Router();
orderRouter.get("/all", checkAuth, getAllOrders);
orderRouter.get("/:id", checkAuth, getOneOrder);
orderRouter.post("/create", checkAuth, orderMiddleware, createOrder);
orderRouter.patch("/status/:id", checkAuth, checkRole(["admin", "superAdmin"]), updateOrderStatus);
export default orderRouter;
//# sourceMappingURL=order.routes.js.map