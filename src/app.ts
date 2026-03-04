import express from "express";
import { connectDatabase, sequelize } from "./config/config.js";
import type { Application } from "express";
import { router } from "./routes/productRoute.js";
import cors from "cors";
const app: Application = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(router);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error corriendo el server", error);
  }
};

startServer();

export { app };
