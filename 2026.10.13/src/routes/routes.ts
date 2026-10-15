import {Router} from "express";
import {run} from "../controller/run.ts" // ehhez kell a run.ts negvalósítása

const router = Router();
router.get("/", run);  // 

export default router;