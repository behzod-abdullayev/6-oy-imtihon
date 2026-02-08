import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
// Modellarni yuklash
import "./model/main.js";
import authRouter from "./router/auth.routes.js";
import errorHandler from "./middleware/error-handler.js";
import profileRouter from "./router/profile.routes.js";
import categoryRouter from "./router/catgory.routes.js";
import productRouter from "./router/product.routes.js";
import orderRouter from "./router/order.routes.js";
import likeRouter from "./router/like.routes.js";
import sequelize from "./config/config.js";
import adminRouter from "./router/admin.routes.js";
dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const swaggerDocument = YAML.load(path.join(process.cwd(), "swagger.yaml"));
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
// Router
app.use(likeRouter);
app.use(authRouter);
app.use(profileRouter);
app.use(categoryRouter);
app.use(productRouter);
app.use(orderRouter);
app.use(adminRouter);
app.use(errorHandler);
const PORT = process.env.PORT || 4001;
async function start() {
    try {
        await sequelize.authenticate();
        console.log("Bazaga ulanish muvaffaqiyatli.");
        await sequelize.sync({ alter: true });
        app.listen(PORT, () => {
            console.log(`Server: http://localhost:${PORT}`);
        });
    }
    catch (e) {
        console.log("Xatolik:", e);
    }
}
start();
//# sourceMappingURL=index.js.map