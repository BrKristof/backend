import { Router } from "express";
import { getAllAnimals } from "./controller.ts";

const router : Router = Router()
router.get("/animals",getAllAnimals)

export default router