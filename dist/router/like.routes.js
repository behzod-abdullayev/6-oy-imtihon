import { Router } from "express";
import { toggleLike, getMyLikes } from "../controller/like.controller.js";
import { checkAuth } from "../middleware/check.auth.middleware.js";
import { likeMiddleware } from "../middleware/like.middleware.js";
const likeRouter = Router();
likeRouter.get("/my_likes", checkAuth, getMyLikes);
likeRouter.post("/toggle", checkAuth, likeMiddleware, toggleLike);
export default likeRouter;
//# sourceMappingURL=like.routes.js.map