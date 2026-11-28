import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import produtoRoutes from "./routes/produto.routes";
import helmet from "helmet";
import cors from "cors";
import { loggerMiddleware } from "./middlewares/logger.middleware";
import limiter from "./middlewares/rateLimit.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use(loggerMiddleware);

app.get("/health", (req, res) => {
    return res.status(200).json({
        status: "OK",
        message: "API funcionando corretamente",
        timestamp: new Date()
    });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(limiter);

app.use(produtoRoutes);

app.use(errorMiddleware);

export default app;
