import { Router, type RequestHandler } from "express";
import { toggleLike, getMyLikes } from "../controller/like.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { likeMiddleware } from "../middleware/like.middleware.js";

const likeRouter = Router();


likeRouter.get("/my_likes", checkAuth as RequestHandler, getMyLikes as RequestHandler);

likeRouter.post(
  "/toggle", 
  checkAuth as RequestHandler, 
  likeMiddleware as RequestHandler, 
  toggleLike as RequestHandler
);

export default likeRouter;