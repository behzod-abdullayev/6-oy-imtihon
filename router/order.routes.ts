import { Router, type RequestHandler } from "express";
import { 
  createOrder, 
  getAllOrders, 
  getOneOrder, 
  updateOrderStatus 
} from "../controller/order.controller.js";
import { orderMiddleware } from "../middleware/order.midleware.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { checkRole } from "../middleware/check-roles.middleware.js";


const orderRouter = Router();

orderRouter.get("/all", checkAuth as RequestHandler, getAllOrders as RequestHandler);
orderRouter.get("/:id", checkAuth as RequestHandler, getOneOrder as RequestHandler);
orderRouter.post("/create", checkAuth as RequestHandler, orderMiddleware as RequestHandler, createOrder as RequestHandler);
orderRouter.patch("/status/:id", checkAuth as RequestHandler, checkRole(["admin", "superAdmin"]) as RequestHandler, updateOrderStatus as RequestHandler);

export default orderRouter;