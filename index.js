import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.config.js";
import productRoutes from "./routes/product.routes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync({ force: false }).then(() => {
  console.log("Database synced");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => console.log("Error: " + err));
