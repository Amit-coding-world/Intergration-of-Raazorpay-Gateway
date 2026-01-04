import express from "express";
import payment from './routes/productRoutes.js'
const app = express();

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use("/api/v1", payment);

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.get("/*path", (req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist/index.html"));
});

export default app;