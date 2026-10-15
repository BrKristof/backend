import express from "express";
import router from "../routes/routes.ts"; // kell valósítani a routes.ts-t a routes mappában
import animalRoutes from "../controller/animals/routes.ts" // meg kell valósítani az animal mappaban a routes.ts-t

const app = express();

app.use(express.json());
app.use(express.urlencoded())
app.use("/", router);
app.use("/", animalRoutes);

export default app;